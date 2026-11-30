# Audio assets — review list

No audio files have been mixed into the preview yet. This is the asset plan for
the spotting sheet (`../../sfx_spotting_sheet.md`).

## Folders

```
assets/audio/
  bgm/     ambient music loops (CC0)
  sfx/     dry UI, transitions, foley, errors, successes
```

All files will be delivered as **24 kHz mono WAV**, peak-normalized to -6 dBFS
before cue gain. Source MP3s stay in `assets/audio/source/` and every file gets a
metadata/credit entry.

## SFX list

| File | Role | Source | Query / prompt | Status |
|---|---|---|---|---|
| `ui_marimba_pluck.wav` | UI pluck | earshot (local) | "soft wooden marimba pluck, dry, muted, short, no reverb, 120 ms" | acquired |
| `ui_click_muted.wav` | UI click | earshot | "muted mechanical click, soft, dry, 60 ms" | acquired |
| `ui_pop_bubble.wav` | UI pop | Openverse: Bubble Pop — Mafon2 | `bubble pop` · CC0 · https://freesound.org/people/Mafon2/sounds/253956 | acquired |
| `ui_tick_soft.wav` | UI tick | earshot | "soft wooden tick, quiet, dry, 50 ms" | acquired |
| `ui_latch.wav` | UI latch | earshot | "soft latch click, muted, dry, 120 ms" | acquired |
| `success_chime2.wav` | Success | earshot | "warm muted two-note chime, felt piano, no reverb, 900 ms" | acquired |
| `error_thud.wav` | Error | earshot | "low dull thud, soft, no reverb, 250 ms" | acquired |
| `error_crackle.wav` | Error texture | earshot | "muted vinyl crackle, soft, 400 ms" | acquired |
| `tension_stopwatch.wav` | Tension | Openverse: Stopwatch Ticking I — Kevin.Gamble.Audio | `stopwatch tick` · CC0 · https://freesound.org/people/Kevin.Gamble.Audio/sounds/674233 | acquired |
| `trans_whoosh_soft.wav` | Transition | Openverse layers: qubodup / Kinoton / moogy73 | `whoosh` + `low whoosh` · CC0 · 60007 / 427823 / 425700 | acquired |
| `trans_paper_slide.wav` | Transition/Foley | Openverse: Paper slide — Kingofgamers_cz | `paper slide` · CC0 · https://freesound.org/people/Kingofgamers_cz/sounds/352914 | acquired |
| `foley_typing.wav` | Story Foley | Openverse: typing on a laptop keyboard — supersnd | `typing laptop` · CC0 · https://freesound.org/people/supersnd/sounds/215744 | acquired |
| `foley_cup.wav` | Story Foley | earshot | "small ceramic cup clink, soft, dry, 300 ms" | acquired |
| `foley_marker.wav` | Story Foley | Openverse: Sharpie marker drawing circle 01 — elliott.klein | `marker drawing` · CC0 · https://freesound.org/people/elliott.klein/sounds/321137 | acquired |
| `foley_phone_buzz.wav` | Story Foley | Openverse: phone short buzz — richwise | `phone short buzz` · CC0 · https://freesound.org/people/richwise/sounds/476836 | acquired |
| `foley_wheel.wav` | Story Foley | Openverse: Wheel Spin Click Slow Down — pooky1 | `wheel spin click` · CC0 · https://freesound.org/people/pooky1/sounds/398235 | acquired |
| `riser_soft.wav` | Transition | earshot | "soft airy riser, dark, no melody, 1.5 s" | acquired |
| `boom_low.wav` | Impact | earshot | "low soft cinematic boom, no music, 1.2 s" | acquired |
| `scratch_soft.wav` | Metaphor | earshot/Openverse | "soft short scratch / paper slide, dry" | placeholder |

The phone, marker, wheel, cup and typing sounds are the only literal story
Foley. They are used once or twice, not as a bed.

**Acquisition status (2026-11-30):** all P1 assets are in place. Earshot files
were generated locally; Openverse files were downloaded as CC0 and converted to
24 kHz mono; BGM was normalized to about -30 LUFS. `scratch_soft.wav` is still a
generated placeholder.

## BGM candidates

All CC0, from Openverse/Freesound. The first three are the intended palette; the
fourth is an alternate pulse.

| File | Track | Creator | Length | Use | Source |
|---|---|---|---:|---|---|
| `bgm_warm.wav` | Soft Synth Pad Chord Progression 95 bpm | tyballer92 | 45.5 s | main warm bed | https://freesound.org/people/tyballer92/sounds/449742 |
| `bgm_dark.wav` | synth pad loop (d minor) | JoaoSousa1988 | 32.1 s | tax/tension sections | https://freesound.org/people/JoaoSousa1988/sounds/388839 |
| `bgm_reveal.wav` | Unpretentious Reveal (no drums) | Drakensson | 59.4 s | results/resolution swell | https://freesound.org/people/Drakensson/sounds/529381 |
| `bgm_pulse.wav` | Minimal Ambient | gabymmp | 27.0 s | alternate sparse pulse | https://freesound.org/people/gabymmp/sounds/541865 |

BGM is looped with 2-second crossfades, low-passed at 4–5 kHz, and ducked 6 dB
under the voice. The Tokenization Tax reveal (305.9–310.0) drops to silence.

## Placeholders to swap later

- `scratch_soft.wav` — if the generated scratch sounds synthetic, replace with a
  CC0 DJ scratch or a short paper slide.
- `foley_wheel.wav` — the roulette/wheel recording may be too literal; a quieter
  click-slow-down is preferred.
- `bgm_reveal.wav` — if the reveal loop is too melodic under dense narration,
  use `bgm_warm.wav` only.

## Credits

Every Openverse/Freesound file gets title, creator, license, and landing page in
`assets/audio/CREDITS.md` when acquired. No paid generative service is used.
