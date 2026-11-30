#!/usr/bin/env python3
"""Prepare voice, BGM and transition whooshes for the mix."""
from __future__ import annotations
import json, math, pathlib, re, subprocess
import numpy as np
import soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 24000
SFX = ROOT / "assets/audio/sfx"
BGM = ROOT / "assets/audio/bgm"
BGM_PREP = ROOT / "assets/audio/bgm_prepared"
AUDIO = ROOT / "audio"

def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit(f"cmd failed: {' '.join(cmd)}\n{p.stderr[-2000:]}")
    return p.stderr

def ffmpeg_json_loudnorm(src: pathlib.Path):
    err = run(["ffmpeg","-hide_banner","-nostats","-i",str(src),"-af","loudnorm=I=-14:TP=-1:LRA=7:print_format=json","-f","null","-"])
    m = re.search(r"\{[^{}]*\"input_i\"[\s\S]*?\}", err)
    if not m: raise SystemExit("loudnorm measurement not found")
    return json.loads(m.group(0))

def normalize_voice():
    src = ROOT / "audio.wav"
    out = AUDIO / "voice_norm.wav"
    m = ffmpeg_json_loudnorm(src)
    af = (
        "loudnorm=I=-14:TP=-1:LRA=7:"
        f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:"
        f"offset={m['target_offset']}:linear=true,"
        "aresample=24000"
    )
    run(["ffmpeg","-v","error","-y","-i",str(src),"-af",af,"-ac","1","-c:a","pcm_s16le",str(out)])
    return out

def normalize_bgm():
    BGM_PREP.mkdir(parents=True, exist_ok=True)
    for src in sorted(BGM.glob("*.wav")):
        out = BGM_PREP / src.name
        run(["ffmpeg","-v","error","-y","-i",str(src),"-af","loudnorm=I=-30:TP=-6:LRA=7,aresample=24000","-ac","1","-c:a","pcm_s16le",str(out)])
        print("bgm", src.name)

def load(name):
    y, sr = sf.read(SFX / name, dtype="float32")
    if y.ndim > 1: y = y.mean(1)
    y = y - float(np.mean(y))
    y /= (np.max(np.abs(y)) + 1e-9)
    return y

def place(dst, src, peak_t, gain, trim=None):
    if trim:
        a,b = trim
        src = src[int(a*SR):int(b*SR)]
    pi = int(np.argmax(np.abs(src)))
    start = int(peak_t*SR) - pi
    if start < 0:
        src = src[-start:]; start = 0
    end = min(start+len(src), len(dst))
    dst[start:end] += src[:end-start] * gain

def sub_thump(dur=.45, freq=55):
    n = int(dur*SR); t = np.arange(n)/SR
    y = np.sin(2*np.pi*freq*t)*np.exp(-t/.12) + .3*np.sin(2*np.pi*freq*2*t)*np.exp(-t/.06)
    return y/(np.max(np.abs(y))+1e-9)

def make_whooshes():
    # soft cut
    dst = np.zeros(int(.72*SR), dtype=np.float32)
    place(dst, load("whoosh_swipe.wav"), .12, .95, (0,.45))
    place(dst, load("whoosh_low.wav"), .12, .55, (.40,1.15))
    place(dst, sub_thump(), .12, .28)
    a=int(.005*SR); b=int(.03*SR)
    dst[:a]*=np.linspace(0,1,a,endpoint=False); dst[-b:]*=np.linspace(1,0,b,endpoint=False)
    dst *= 10**(-6/20)/(np.max(np.abs(dst))+1e-9)
    sf.write(SFX/"trans_whoosh_soft.wav", dst, SR, subtype="PCM_16")

    # act change
    dst = np.zeros(int(1.55*SR), dtype=np.float32)
    place(dst, load("whoosh_air.wav"), .22, .9, (0,.80))
    place(dst, load("whoosh_deep.wav"), .22, .55, (.28,1.55))
    place(dst, load("whoosh_swipe.wav"), .22, .35, (0,.45))
    place(dst, sub_thump(.55,48), .22, .35)
    a=int(.005*SR); b=int(.04*SR)
    dst[:a]*=np.linspace(0,1,a,endpoint=False); dst[-b:]*=np.linspace(1,0,b,endpoint=False)
    dst *= 10**(-6/20)/(np.max(np.abs(dst))+1e-9)
    sf.write(SFX/"trans_whoosh_act.wav", dst, SR, subtype="PCM_16")
    print("whooshes done")

if __name__ == "__main__":
    AUDIO.mkdir(exist_ok=True)
    normalize_voice(); print("voice normalized")
    normalize_bgm(); print("bgm normalized")
    make_whooshes()
