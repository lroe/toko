# Parity-Aware BPE — live explainer preview

A 16:45 word-synced explainer about tokenization fairness, built as a live
Canvas 2D piece. The localhost preview is the master; an optional 2K Colab
renderer is included. No full MP4 was rendered locally; an 80-second 2K test
reel is in `review/test_reel_80s.mp4`.


![preview](docs/poster.png)

## Run it

```bash
./start.sh
# open http://localhost:4173/
```

The server supports HTTP Range, so seeking the 48 MB mix is instant. The preview
plays `audio_mix.wav`; `audio.wav` is the untouched narration master.

Rebuild the sound mix from the source assets:

```bash
/home/jeevankumar/.venvs/earshot/bin/python audio/prepare.py
/home/jeevankumar/.venvs/earshot/bin/python audio/mix.py
```

## Scene review

The local preview uses the shared engine at
`/home/jeevankumar/Videos/VIDEO-ENGINE`. A floating **Review** button opens a
panel where you can pause on a scene, write the fix, and add a note. Notes store
the scene id, time, 30 fps frame, text and a canvas screenshot in `review/`.
**Fix all** writes `review/fix_request.md` and starts the local coding agent;
progress is streamed into the panel.

The review UI is skipped for `?capture=1`, so the Colab renderer does not need
the engine. A standalone clone can use any static server for the preview.

**Controls:** space play/pause · ←/→ 5s · J/L 10s · S next scene · B previous
scene · M mute · F fullscreen. Drag the scrubber to seek.

## Capture stills

```
http://localhost:4173/preview/?capture=1&t=153&scale=1.333   # 2560×1440
http://localhost:4173/preview/?capture=1&t=153&scale=2        # 3840×2160
```

`t` is seconds. `capture=1` hides the player chrome. Stills are the review
surface; the preview is the master.

## Render 2K on Colab

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/lroe/toko/blob/main/render_2k_colab.ipynb)

Open `render_2k_colab.ipynb` in Google Colab. The notebook:

- asks for Google Drive access before writing anything;
- clones this repo and installs Chromium + ffmpeg;
- renders **2560×1440 at 30 fps** in 20-second chunks;
- writes chunks, progress and the final MP4 to `MyDrive/toko_2k/`;
- resumes from completed chunks after a disconnect;
- streams frame/fps/ETA progress while it runs.

Output: `MyDrive/toko_2k/toko_2k.mp4`, with the narration + sound design mix.

## What is in the frame

- 59 scenes, 16:44.8, 0 timeline gaps; every scene starts on a narration line.
- Design grid **1920×1080**, internal canvas **2560×1440 minimum**; the flat
  `#282A36` background is painted at the output resolution.
- Space Grotesk + Inter loaded locally. No network fonts.
- English falling back to Noto Tamil / Devanagari / CJK for the script beats.
- Mobile-readability floor is **40 px** at 1080p; most labels are 42–72, key
  numbers 96–190. Every label is horizontal.
- Flat fills only: no grain, dither, gradients, glows, vignettes, or shadows.
- Word-level timing from faster-whisper `small.en`, aligned to the supplied
  script (98% similarity), with every reveal keyed through `at()`.
- Sound design: 75 cues (62 P1 + 13 P2) + 9 BGM sections. Voice is normalized to -14 LUFS, BGM sits about -37 LUFS under it, and the final mix is -14.5 LUFS / -1.3 dBTP. See `sfx_spotting_sheet.md` and `assets/audio/`.

The scenes are grouped by act:

1. **Hook** — two friends, the same AI, a 4× token bill, the tokenizer at the
   front door.
2. **BPE** — text → tokens, bytes, the merge loop, the merge table.
3. **The tax** — the popularity contest, a lopsided dictionary, `understanding`
   vs a Tamil word, the Tokenization Tax, why balancing the data fails.
4. **The fix** — a different question, the one-line change, the scoreboard, the
   classroom, the four steps.
5. **The fair test** — apples/oranges bytes, parallel sentences, 100 sentences,
   the three safety nets (hybrid, timeout, no-translations).
6. **The results** — the training run, 12 × 22, Gini `0.064 → 0.007`, the `−89%`
   drop and the flat compression line, unchanged compression, utilization,
   14 up / 6 down / 2 tied, English `43.04 → 44.15`, perplexity.
7. **The close** — 7,000 languages, the bill, one rule change, limits, the
   boilerplate takeaway, the paper.

## Numbers ledger

| Claim | Value on screen | Source |
|---|---:|---|
| BPE byte alphabet | 256 | narration + paper |
| Vocabulary | 128,000 | narration + paper |
| Gini, Classical → Parity | 0.064 → 0.007 | paper Table 1 |
| Inequality reduction | −89% | paper / narration |
| Compression, Classical → Parity | 0.0275 → 0.0276 | paper Table 1 |
| Vocabulary utilization | 67% → ≈72% | narration; paper base 70.4%, window 71.6% |
| Downstream | 14 up · 6 down · 2 tied | paper §6.2 / narration |
| English | 43.04 → 44.15 | paper Table 2 |
| Model | 3.3B params · 100B tokens | paper §5.2.2 / §F.3 |
| Hardware | 256 × H100 · ~18 h / 100B | paper §F.3 |
| Evaluation | 22 languages · 12 benchmarks | paper §5.2.2 |
| Tokenizer set | 30 languages | paper §5.1 |
| Parallel dev set | ≈1,000 sentences; 100 enough | narration; paper §C.3 |
| Timeout window | last 100 merges; cap ≈1/15; 50–200 tested | narration / paper §4.3 |
| Fallback | ~40% reduction vs 89% | narration |
| Languages | ≈7,000 | narration |
| Hook multiplier | 4× | narration (illustrative) |

The hook’s “2 seconds / 4×” is the narration’s illustrative example, not a
measurement from the paper. Relative charts are labeled “relative”.

## Paper

Negar Foroutan, Clara Meister, Debjit Paul, Joel Niklaus, Sina Ahmadi,
Antoine Bosselut, Rico Sennrich. **Parity-Aware Byte-Pair Encoding: Improving
Cross-lingual Fairness in Tokenization.** ACL 2026. arXiv:2508.04796.
Code: `swiss-ai/parity-aware-bpe`.

## Files

```
audio.wav                     supplied narration
voiceover.txt                 supplied script
audio_mix.wav                 voice + BGM + SFX preview mix
visualguide.txt               supplied visual brief
align.py                      whisper → script alignment
whisper_words.json            faster-whisper word timings
render/render-2k.mjs          2K frame renderer + ffmpeg pipe
render_2k_colab.ipynb         Colab render notebook
SCENEMAP.md                   59-scene map
sfx_spotting_sheet.md         SFX/BGM cue sheet
sfx_cues.json                 machine-readable cues
assets/audio/                 source audio, BGM, SFX, credits
audio/mix.py                  mix + mastering
audio/prepare.py             voice/BGM/whoosh prep
review/                      local review notes + shots (gitignored)
preview/                      the live piece
preview/js/kit.js             drawing kit
preview/js/motifs.js          bespoke diagrams
preview/js/scenes/*.js        the 59 scenes
preview/js/data/timeline.js   word-synced timeline
tools/shots.mjs               still capture helper
tools/qa.mjs                  draw sweep, seeks, stills
stills/                       review stills
```

## QA performed

- Full-timeline draw sweep at 0.5s: **0 errors**.
- Scene gap check: **0 gaps**, end exactly `1004.82`.
- Start + 0.4s stills for every scene, reviewed.
- Midpoint stills for every scene, reviewed.
- Audio play/seek at 0/300/600/900/1003: canvas and audio follow.
- Mix: 24 kHz mono, 1004.82 s, -14.5 LUFS, -1.3 dBTP; voice -14.8 LUFS, BGM -36.9 LUFS.
- Canvas at 2K; background checked at 1:1 for flat `#282A36`.
- Mobile portrait player checked at 390×844; controls fit and the canvas
  letterboxes.
