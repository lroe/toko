# 2K renderer

Renders the live canvas at **2560×1440, 30 fps** and muxes `audio_mix.wav`. No frame
dump: each JPEG frame is piped straight into ffmpeg. Chunks are written and
copied to Google Drive as they finish, so a Colab disconnect costs at most one
20-second chunk.

## Build the mix

```bash
python audio/prepare.py
python audio/mix.py
```

## Local test

```bash
node render/render-2k.mjs \
  --url http://127.0.0.1:4173/preview/ \
  --audio audio_mix.wav \
  --work-dir /tmp/toko_render \
  --chrome-path /path/to/chrome \
  --fps 30 --width 2560 --height 1440 \
  --chunk-frames 30 --duration 2 --resume
```

## Full render

```bash
node render/render-2k.mjs \
  --url http://127.0.0.1:4173/preview/ \
  --audio audio_mix.wav \
  --work-dir /content/toko_render \
  --drive-dir /content/drive/MyDrive/toko_2k \
  --chrome-path /root/.cache/ms-playwright/chromium-*/chrome-linux*/chrome \
  --fps 30 --width 2560 --height 1440 \
  --chunk-frames 600 --duration 1004.82 --resume
```

`--chunk-frames 600` is 20 seconds at 30 fps. The final output is
`toko_2k.mp4` in the work and Drive directories. Use `--start` and `--duration`
for a test segment; the audio is trimmed to the same range.

## Progress

The renderer prints one JSON line per update:

```text
@@RENDER@@ {"status":"rendering","chunk":4,"chunks":51,"frame":2160,"total_frames":30145,"percent":7.16,"fps":14.2,"eta":"34m 12s"}
```

`progress.json` is written to the work and Drive directories. The Colab notebook
parses the JSON lines into a live `tqdm` bar.

## Resume

Re-run the same command with `--resume`. Completed chunks are copied from Drive
and skipped. `render_state.json` checks that fps, size, duration and total frames
match; use `--force` only when you intend to start over.

## Encoder

- Input: JPEG frames at quality 95, piped to ffmpeg.
- H.264: `libx264`, `ultrafast`, `-tune animation`, CRF 18, `yuv420p`.
- Audio: AAC 192 kbps, 48 kHz, from the supplied narration.
- `-movflags +faststart` on chunks and the final file.
