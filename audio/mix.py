#!/usr/bin/env python3
"""Mix voice, CC0 BGM and the P1/P2 SFX cue sheet."""
from __future__ import annotations
import json, math, pathlib, re, subprocess
import numpy as np
import soundfile as sf
from scipy import signal

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 24000
SFX_DIR = ROOT / "assets/audio/sfx"
EAR = SFX_DIR / "earshot"
BGM_DIR = ROOT / "assets/audio/bgm_prepared"
CUE_JSON = ROOT / "sfx_cues.json"
VOICE = ROOT / "audio/voice_norm.wav"
OUT = ROOT / "audio_mix.wav"
RAW = ROOT / "audio/_mix_raw.wav"

# Bring the prepared BGM tracks to about -30 LUFS before section gain.
TRACK_GAIN = {"warm": -4.9, "dark": -3.1, "pulse": -3.0, "reveal": -3.2}
BGM_BUS_GAIN_DB = -9.0  # final dB under the voice
UI_LIFT_DB = 2.0       # keeps short UI clicks audible on laptop speakers
BGM_SECTIONS = [
    ("warm", 0.00, 25.22, -1.0),
    ("dark", 25.22, 46.14, -1.0),
    ("warm", 46.14, 155.92, 0.0),
    ("dark", 155.92, 305.88, -2.0),
    ("pulse", 310.00, 353.30, -2.0),
    ("warm", 353.30, 567.50, 0.0),
    ("pulse", 567.50, 704.28, -1.0),
    ("reveal", 704.28, 881.36, -0.5),
    ("warm", 881.36, 1004.82, -1.0),
]
BGM_DIPS = [
    (229.82, 255.10, -5.0),
    (623.90, 645.04, -6.0),
    (717.26, 724.08, -5.0),
    (948.12, 949.60, -4.0),
]
BGM_SWELLS = [
    (382.46, 2.0, 1.5), (496.72, 2.0, 1.5), (663.12, 2.0, 1.5),
    (754.58, 2.0, 1.5), (777.28, 2.0, 1.5), (830.78, 2.0, 1.5),
    (999.26, 3.0, 2.0),
]

SOUND_FILES = {
    "typing": SFX_DIR / "typing.wav",
    "pop": SFX_DIR / "bubble_pop.wav",
    "paper": SFX_DIR / "paper_slide.wav",
    "stopwatch": SFX_DIR / "stopwatch.wav",
    "whoosh_soft": SFX_DIR / "trans_whoosh_soft.wav",
    "whoosh_act": SFX_DIR / "trans_whoosh_act.wav",
    "cup": EAR / "cup_soft.wav",
    "marimba": EAR / "ui_marimba_pluck.wav",
    "click": EAR / "ui_click_muted.wav",
    "tick": EAR / "ui_tick_soft.wav",
    "latch": EAR / "ui_latch.wav",
    "chime": EAR / "success_chime2.wav",
    "thud": EAR / "error_thud.wav",
    "crackle": EAR / "error_crackle.wav",
    "coin": EAR / "coin_soft.wav",
    "riser": EAR / "riser_soft.wav",
    "boom": EAR / "boom_low.wav",
    "scratch": EAR / "scratch_soft.wav",
}
WHOOSH_ACT = {"H05", "B01", "T01", "F01", "A05", "R01", "C01"}
TRIM = {
    "marimba": 0.28, "click": 0.15, "latch": 0.30, "chime": 0.95,
    "thud": 0.12, "crackle": 0.40, "coin": 0.25, "riser": 1.16,
    "boom": 0.34, "cup": 0.80, "scratch": 0.65,
}
LOWPASS = {
    "marimba": 6000, "click": 6000, "tick": 6000, "latch": 6000,
    "chime": 6000, "pop": 6000, "coin": 6000, "cup": 6000,
    "paper": 6000, "typing": 6000, "scratch": 6000,
    "whoosh_soft": 7000, "whoosh_act": 7000, "riser": 7000,
    "thud": 1500, "boom": 1500, "crackle": 5000, "stopwatch": 4000,
}

# Full multi-layer events. These override the cue's single-sound row.
LAYERS = {
    "H05": [("whoosh_act", 25.22, -15), ("thud", 25.30, -22)],
    "H06": [("latch", 38.54, -15), ("chime", 39.00, -18)],
    "T06": [("latch", 198.62, -15), ("chime", 201.16, -18)],
    "T11": [("paper", 274.34, -18), ("tick", 275.06, -24), ("tick", 275.54, -24), ("tick", 276.32, -24), ("tick", 276.64, -24)],
    "T14": [("boom", 309.20, -12), ("latch", 310.00, -15)],
    "F04": [("chime", 383.60, -16), ("latch", 384.60, -18)],
    "F08": [("marimba", 429.02, -20), ("chime", 430.72, -18)],
    "F11": [("paper", 468.80, -22), ("click", 475.10, -22)],
    "F12": [("chime", 486.88, -20), ("chime", 496.72, -18)],
    "A01": [("marimba", 497.98, -22), ("thud", 506.08, -20)],
    "A03": [("paper", 527.84, -22), ("paper", 531.68, -20)],
    "A05": [("whoosh_act", 567.50, -17), ("latch", 576.92, -20)],
    "A06": [("marimba", 592.96, -22), ("latch", 597.12, -20)],
    "A08": [("thud", 623.90, -16), ("tick", 636.30, -24), ("tick", 636.76, -24), ("tick", 637.44, -24)],
    "A09": [("marimba", 645.04, -20), ("chime", 663.12, -18)],
    "A10": [("marimba", 666.14, -20), ("latch", 681.52, -20), ("chime", 694.36, -20), ("chime", 700.30, -18)],
    "R01": [("whoosh_act", 704.28, -17), ("thud", 717.26, -13), ("crackle", 722.54, -18)],
    "R02": [("riser", 724.08, -20), ("marimba", 729.84, -20), ("tick", 736.28, -22)],
    "R03": [("marimba", 743.46, -22), ("tick", 745.14, -22), ("tick", 747.20, -22)],
    "R04": [("whoosh_soft", 754.58, -17), ("chime", 756.28, -20)],
    "R05": [("click", 769.60, -18), ("chime", 773.12, -16), ("boom", 777.28, -13), ("chime", 788.86, -18)],
    "R06": [("marimba", 792.54, -22), ("chime", 799.12, -20), ("chime", 806.76, -20)],
    "R07": [("marimba", 808.28, -22), ("thud", 812.68, -20), ("marimba", 820.74, -20), ("chime", 823.72, -18)],
    "R08": [("riser", 828.78, -22), ("thud", 829.88, -16), ("chime", 842.50, -20)],
    "R09": [("marimba", 844.24, -22), ("chime", 848.50, -18), ("tick", 852.84, -22), ("tick", 854.00, -22), ("tick", 854.90, -22), ("tick", 856.36, -22)],
    "R10": [("marimba", 857.92, -22), ("crackle", 865.90, -20), ("chime", 872.08, -18)],
    "R11": [("marimba", 875.90, -22), ("latch", 878.78, -20), ("chime", 879.84, -16)],
    "C01": [("whoosh_act", 881.36, -17), ("marimba", 886.32, -20), ("click", 891.88, -20)],
    "C02": [("boom", 904.78, -13), ("tick", 907.04, -22), ("tick", 907.64, -22), ("tick", 908.20, -22), ("tick", 908.78, -22), ("tick", 909.16, -22), ("thud", 914.80, -16)],
    "C03": [("marimba", 927.46, -22), ("latch", 938.08, -18), ("chime", 941.66, -20)],
    "C04": [("boom", 948.12, -13), ("chime", 950.74, -16)],
    "C05": [("marimba", 952.68, -22), ("thud", 960.28, -18), ("tick", 964.94, -22), ("tick", 965.90, -22), ("tick", 966.64, -22), ("tick", 967.18, -22), ("thud", 975.98, -20)],
    "C06": [("chime", 977.26, -18), ("latch", 980.08, -18), ("marimba", 983.32, -22), ("latch", 986.48, -20), ("thud", 991.30, -18)],
    "C07": [("chime", 999.26, -20), ("chime", 1000.90, -18), ("chime", 1003.30, -16)],
}

KEYWORDS = ["whoosh", "marimba", "bubble", "thud", "latch", "chime", "paper", "tick", "coin", "crackle", "riser", "typing", "cup", "click", "scratch", "boom", "stopwatch"]
SOUND_FOR_KEYWORD = {
    "whoosh": "whoosh_soft", "marimba": "marimba", "bubble": "pop",
    "thud": "thud", "latch": "latch", "chime": "chime", "paper": "paper",
    "tick": "tick", "coin": "coin", "crackle": "crackle", "riser": "riser",
    "typing": "typing", "cup": "cup", "click": "click", "scratch": "scratch",
    "boom": "boom", "stopwatch": "stopwatch",
}

def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f"cmd failed: {' '.join(cmd)}\n{p.stderr[-2000:]}")
    return p.stderr

def measure(path):
    err = run(["ffmpeg","-hide_banner","-nostats","-i",str(path),"-filter_complex","ebur128=peak=true","-f","null","-"])
    lufs = peak = None
    lines = err.splitlines()
    for i, line in enumerate(lines):
        if "I:" in line:
            try: lufs = float(line.split("I:")[1].strip().split()[0])
            except: pass
        if "Peak:" in line and "True peak" not in line:
            try: peak = float(line.split("Peak:")[1].strip().split()[0])
            except: pass
    # fall back to the final True peak block
    for i, line in enumerate(lines):
        if "True peak:" in line:
            for j in range(i+1, min(i+4, len(lines))):
                if "Peak:" in lines[j]:
                    try: peak = float(lines[j].split("Peak:")[1].strip().split()[0])
                    except: pass
    return lufs, peak

def load_raw(path):
    y, sr = sf.read(path, dtype="float32", always_2d=False)
    if y.ndim > 1: y = y.mean(axis=1)
    if sr != SR: y = signal.resample_poly(y, SR, sr)
    y = y - float(np.mean(y))
    y /= (np.max(np.abs(y)) + 1e-9)
    return y

def lowpass(y, cutoff):
    if not cutoff: return y
    sos = signal.butter(2, cutoff, btype="lowpass", fs=SR, output="sos")
    return signal.sosfilt(sos, y).astype(np.float32)

def prepare(sound):
    y = load_raw(SOUND_FILES[sound])
    if sound in TRIM:
        y = y[: int(TRIM[sound] * SR)].copy()
    y = lowpass(y, LOWPASS.get(sound))
    return y

def pitch_shift(y, ratio):
    if abs(ratio - 1.0) < 1e-4: return y
    n = max(8, int(len(y) / ratio))
    return signal.resample(y, n).astype(np.float32)

def place(bus, y, t, target_peak, align="peak", pitch=1.0, gain_var=0.0):
    y = pitch_shift(y, pitch)
    peak = float(np.max(np.abs(y))) + 1e-9
    gain = 10 ** ((target_peak + gain_var - (20 * math.log10(peak))) / 20.0)
    y = y * gain
    if align == "peak":
        start = int(round(t * SR)) - int(np.argmax(np.abs(y)))
    elif align == "end":
        start = int(round(t * SR)) - len(y)
    else:
        start = int(round(t * SR))
    if start >= len(bus): return
    if start < 0:
        y = y[-start:]; start = 0
    end = min(start + len(y), len(bus))
    y = y[: end - start]
    a = min(int(0.004 * SR), len(y) // 2)
    b = min(int(0.008 * SR), len(y) // 2)
    if a: y[:a] *= np.linspace(0, 1, a, endpoint=False)
    if b: y[-b:] *= np.linspace(1, 0, b, endpoint=False)
    bus[start:end] += y

def bed(bus, sound, start, end, target_peak, lowpass_hz=6000):
    y = load_raw(SOUND_FILES[sound])
    if sound == "typing":
        y = y[int(5.5 * SR): int(12.5 * SR)]
    elif sound == "stopwatch":
        y = y[: int((end - start) + 0.5) * SR]
    need = int(round((end - start) * SR))
    if len(y) < need:
        y = np.pad(y, (0, need - len(y)))
    y = y[:need].copy()
    y = lowpass(y, lowpass_hz)
    peak = float(np.max(np.abs(y))) + 1e-9
    y *= 10 ** ((target_peak - 20 * math.log10(peak)) / 20.0)
    a = min(int(0.25 * SR), len(y) // 2)
    b = min(int(0.8 * SR), len(y) // 2)
    if a: y[:a] *= np.linspace(0, 1, a, endpoint=False)
    if b: y[-b:] *= np.linspace(1, 0, b, endpoint=False)
    i = int(round(start * SR))
    end_i = min(i + len(y), len(bus))
    bus[i:end_i] += y[: end_i - i]

def loop_to_length(x, n, crossfade=1.5):
    if len(x) >= n: return x[:n].copy()
    fade = int(crossfade * SR)
    out = np.zeros(n, dtype=np.float32)
    take = min(len(x), n)
    out[:take] = x[:take]
    pos = len(x) - fade
    while pos < n:
        take = min(len(x), n - pos)
        if take <= 0: break
        ov = min(fade, take)
        u = np.linspace(0, 1, ov, endpoint=False, dtype=np.float32)
        out[pos:pos+ov] = out[pos:pos+ov] * (1 - u) + x[:ov] * u
        if take > ov:
            out[pos+ov:pos+take] = x[ov:take]
        pos += len(x) - fade
    return out

def limit_array(y, limit=0.35):
    tmp = ROOT / "audio" / "_bgm_tmp.wav"
    out = ROOT / "audio" / "_bgm_lim.wav"
    sf.write(tmp, np.clip(y, -1, 1), SR, subtype="PCM_16")
    run(["ffmpeg","-v","error","-y","-i",str(tmp),"-af",f"alimiter=limit={limit}:attack=5:release=80:level=disabled","-ar","24000","-ac","1","-c:a","pcm_s16le",str(out)])
    z, _ = sf.read(out, dtype="float32", always_2d=False)
    tmp.unlink(missing_ok=True); out.unlink(missing_ok=True)
    return z.astype(np.float32)


def bgm_bed(n):
    bed = np.zeros(n, dtype=np.float32)
    cache = {}
    fade = 1.5
    for idx, (track, start, end, gain_db) in enumerate(BGM_SECTIONS):
        if track not in cache:
            cache[track] = load_raw(BGM_DIR / f"bgm_{track}.wav")
        src = cache[track]
        prev_end = BGM_SECTIONS[idx - 1][2] if idx else 0.0
        pre = 0.0 if idx == 0 or start - prev_end > 0.1 else fade
        length = int((end - start + pre + fade) * SR)
        seg = loop_to_length(src, length, 1.5)
        seg *= 10 ** ((TRACK_GAIN[track] + gain_db) / 20.0)
        if pre:
            # equal-power fade-in over the overlap with the previous section
            a = int(pre * SR)
            u = np.linspace(0, 1, a, endpoint=False, dtype=np.float32)
            seg[:a] *= np.sqrt(u)
        a = int((fade if idx < len(BGM_SECTIONS) - 1 else 4.0) * SR)
        if a > 0 and a < len(seg):
            u = np.linspace(1, 0, a, endpoint=False, dtype=np.float32)
            seg[-a:] *= np.sqrt(u)
        i = max(0, int(round((start - pre) * SR)))
        end_i = min(i + len(seg), n)
        bed[i:end_i] += seg[: end_i - i]
    # section dips
    for a, b, depth in BGM_DIPS:
        i, j = int(a * SR), min(n, int(b * SR))
        if j > i:
            env = np.linspace(0, 0, 0)  # no-op
            # smooth edges over 0.5 s
            shape = np.ones(j - i, dtype=np.float32)
            edge = min(int(0.5 * SR), (j - i) // 2)
            if edge:
                shape[:edge] = np.linspace(0, 1, edge)
                shape[-edge:] = np.linspace(1, 0, edge)
            bed[i:j] *= 10 ** (depth * shape / 20.0)
    # gentle act swells
    for t, width, gain in BGM_SWELLS:
        i = max(0, int((t - width / 2) * SR)); j = min(n, int((t + width / 2) * SR))
        if j > i:
            shape = np.hanning(j - i).astype(np.float32)
            bed[i:j] *= 10 ** (gain * shape / 20.0)
    return bed

def duck_curve(voice, depth_db=-6.0, attack_ms=150, release_ms=600):
    frame = int(0.02 * SR)
    nf = max(1, len(voice) // frame)
    rms = np.sqrt(np.mean(voice[: nf * frame].reshape(nf, frame) ** 2, axis=1))
    db = 20 * np.log10(rms + 1e-9)
    target = np.clip((db + 45.0) / 20.0, 0, 1) * depth_db
    a = 1 - math.exp(-frame / (attack_ms * 0.001 * SR))
    r = 1 - math.exp(-frame / (release_ms * 0.001 * SR))
    out = np.zeros(nf, dtype=np.float32); cur = 0.0
    for i, v in enumerate(target):
        c = a if v < cur else r
        cur += (v - cur) * c
        out[i] = cur
    return np.interp(np.arange(len(voice)) / SR, np.arange(nf) * frame / SR, out).astype(np.float32)

def main():
    cues = json.load(open(CUE_JSON))["cues"]
    voice = load_raw(VOICE)
    n = len(voice)
    sfx = np.zeros(n, dtype=np.float32)
    play = {c["id"]: c for c in cues}

    # Beds that are not one-shots
    bed(sfx, "typing", 2.84, 9.80, -22.0, 6000)
    bed(sfx, "stopwatch", 229.82, 243.00, -24.0, 4000)
    bed(sfx, "stopwatch", 626.56, 632.80, -26.0, 4000)

    for cid, c in play.items():
        if cid in ("H01", "T08"):
            continue
        if cid in LAYERS:
            layers = LAYERS[cid]
            for k, (sound, t, peak) in enumerate(layers):
                if cid == "A08" and sound == "stopwatch":
                    continue
                pitch = 1.0; gv = 0.0
                if len(layers) > 1:
                    rng = np.random.default_rng(abs(hash(cid)) % (2**32) + k)
                    if sound in ("tick", "click", "marimba", "pop", "coin"):
                        pitch = 1.0 + rng.uniform(-0.05, 0.05)
                        gv = rng.uniform(-1.5, 1.5)
                align = "peak"
                if sound.startswith("whoosh"): align = "peak"
                if sound == "riser": align = "end"
                if sound in ("marimba", "click", "tick", "latch", "pop", "coin"):
                    peak += UI_LIFT_DB
                place(sfx, prepare(sound), t, peak, align=align, pitch=pitch, gain_var=gv)
            continue
        s = c["sound"].lower()
        key = next((k for k in KEYWORDS if k in s), None)
        if not key:
            continue
        sound = SOUND_FOR_KEYWORD[key]
        if sound == "whoosh_soft" and cid in WHOOSH_ACT:
            sound = "whoosh_act"
        peak = -20.0
        m = re.search(r"peak\s*(-?\d+(?:\.\d+)?)", c["target"])
        if m: peak = float(m.group(1))
        times = [h["time"] for h in c.get("hits", [])] or [c["time"]]
        for k, t in enumerate(times):
            pitch = 1.0; gv = 0.0
            if len(times) > 1:
                rng = np.random.default_rng(abs(hash(cid)) % (2**32) + k)
                if sound in ("tick", "click", "marimba", "pop", "coin"):
                    pitch = 1.0 + rng.uniform(-0.05, 0.05)
                    gv = rng.uniform(-1.5, 1.5)
            align = "peak"
            if sound.startswith("whoosh"): align = "peak"
            if sound == "riser": align = "end"
            if sound in ("marimba", "click", "tick", "latch", "pop", "coin"):
                peak += UI_LIFT_DB
            place(sfx, prepare(sound), t, peak, align=align, pitch=pitch, gain_var=gv)

    # Gentle SFX bus shaping: high-pass, presence, +2 dB lift.
    sfx = signal.sosfilt(signal.butter(2, 80, btype="highpass", fs=SR, output="sos"), sfx).astype(np.float32)
    f0, gdb, q = 3000.0, 2.0, 1.0
    a = 10 ** (gdb / 40.0); w0 = 2 * np.pi * f0 / SR; alpha = np.sin(w0) / (2 * q)
    b = [1 + alpha * a, -2 * np.cos(w0), 1 - alpha * a]
    aa = [1 + alpha / a, -2 * np.cos(w0), 1 - alpha / a]
    sfx = signal.sosfilt(signal.tf2sos(b, aa), sfx).astype(np.float32) * 10 ** (2.0 / 20.0)

    bgm = limit_array(bgm_bed(n), 0.35)
    duck = duck_curve(voice, -6.0, 150, 600)
    bgm *= 10 ** ((duck + BGM_BUS_GAIN_DB) / 20.0)

    sf.write(ROOT / "audio/_sfx_stem.wav", np.clip(sfx, -1, 1), SR, subtype="PCM_16")
    sf.write(ROOT / "audio/_bgm_stem.wav", np.clip(bgm, -1, 1), SR, subtype="PCM_16")
    mix = voice + sfx + bgm
    # gentle bus trim before mastering
    peak = float(np.max(np.abs(mix))) + 1e-9
    if peak > 0.98: mix *= 0.98 / peak
    sf.write(RAW, np.clip(mix, -1, 1), SR, subtype="PCM_16")

    lufs, tp = measure(RAW)
    run(["ffmpeg","-v","error","-y","-i",str(RAW),"-af","loudnorm=I=-13.5:TP=-1:LRA=7,alimiter=limit=0.84:attack=5:release=80:level=disabled","-ar","24000","-ac","1","-c:a","pcm_s16le",str(OUT)])
    lufs2, tp2 = measure(OUT)
    report = {
        "output": str(OUT),
        "duration": round(n / SR, 4),
        "voice_lufs": measure(VOICE)[0],
        "raw_lufs": lufs, "raw_true_peak": tp,
        "master_chain": "loudnorm I=-13.5 TP=-1 LRA=7 + alimiter 0.84",
        "final_lufs": lufs2, "final_true_peak": tp2,
        "sfx_peak_dbfs": round(20 * math.log10(float(np.max(np.abs(sfx))) + 1e-9), 2),
        "sfx_rms_dbfs": round(20 * math.log10(math.sqrt(float(np.mean(sfx * sfx))) + 1e-9), 2),
        "bgm_peak_dbfs": round(20 * math.log10(float(np.max(np.abs(bgm))) + 1e-9), 2),
        "bgm_rms_dbfs": round(20 * math.log10(math.sqrt(float(np.mean(bgm * bgm))) + 1e-9), 2),
    }
    (ROOT / "audio/mix_report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))

if __name__ == "__main__":
    main()
