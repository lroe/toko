# SFX spotting sheet — Parity-Aware BPE

**Project:** `toko` · 16:44.8 · 59 scenes · 30 fps render · narration only at source

**Purpose:** add a cohesive, non-fatiguing SFX and BGM layer without crowding the voiceover. This sheet is the review copy; no audio has been mixed into the preview yet.

## How this was built

- Read `preview/js/scenes/*.js`, `preview/js/data/timeline.js`, `SCENEMAP.md`, and the narration script.
- Used the scene-local `at()` cues to place every hit on the spoken phrase, then converted to 30 fps frames.
- Kept only key visual state changes, data-flow starts, errors, resolutions, transitions, and metaphors. Minor text reveals are left silent.
- **75 rows, 62 P1 + 13 P2.** The reference mix uses all 75. P1 is the safe core; P2 is optional texture that can be dropped for a leaner mix.
- Rapid clusters are one row with multiple internal hits. They get seeded pitch/gain variation at mix time, not new files.

## Voice and mix targets

- Voiceover: normalize to **-14 LUFS integrated, -1.0 dBTP**; voice always wins.
- BGM: **-35 to -40 LUFS under the voice**, ducked 6 dB with **150 ms attack / 600 ms release**; swell only in gaps and at chapter resets.
- SFX: target peaks **-13 to -24 dBFS**, i.e. roughly **12–23 dB below the voice peak**. UI/click bus gets a **6 kHz low-pass** so it does not fight consonants.
- Anti-repetition: repeated UI hits get **±4–6% pitch** and **±1.5 dB gain** variation, seeded so the mix is reproducible.
- Final ceiling: **below -1.0 dBTP**; measure the finished WAV and the muxed MP4.

## SFX cue sheet

### Hook — two friends, front door, one rule

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| H01 (P1) | 2.84s / f85 | `hook-two-friends` | same laptop / same AI app | Foley | soft laptop typing bed, 2.8–9.8s · **RMS -30 dBFS** | Openverse: typing on a laptop keyboard — supersnd (CC0) | low level, high-pass 180 Hz; no key click on every word |
| H02 (P1) | 6.34s / f190 | `hook-two-friends` | exact same question bracket | UI | wooden marimba pluck · **peak -22 dBFS** | earshot: soft wooden marimba pluck, dry, muted, 120 ms | single note; pitch from cue sheet |
| H03 (P1) | 12.10s / f363 | `hook-two-friends` | English reply lands | UI | soft bubble pop · **peak -23 dBFS** | Openverse: Bubble Pop — Mafon2 (CC0) | short, low-pass 6 kHz |
| H04 (P1) | 21.14s / f634 | `hook-two-friends` | reply takes four times longer | Error/Tension | low dull thud · **peak -18 dBFS** | earshot: low soft thud, no reverb, 250 ms | let the voice carry the number; no riser |
| H05 (P1) | 25.22s / f757 | `hook-front-door` | front door reveal / cut | Transition | short airy whoosh + low thud · **peak -15 dBFS** | Openverse whoosh layers: qubodup / Kinoton / moogy73 (CC0) | peak on cut; tail under next line; low-pass 7 kHz |
| H06 (P1) | 38.54s / f1156 | `hook-front-door` | called a tokenizer | Success | soft latch + warm two-note chime · **peak -15 dBFS** | earshot: latch click + muted two-note felt chime | latch at 38.54, chime at 39.0; no bright bell |
| H07 (P2) | 44.70s / f1341 | `hook-one-rule` | over coffee | Foley | small ceramic cup clink · **peak -24 dBFS** | earshot: ceramic cup clink, soft, dry | under the word, not after it; low-pass 5.5 kHz |

### Act 1 — the tokenizer and BPE basics

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| B01 (P1) | 46.14s / f1384 | `basics-tokenizer-step` | chapter reset | Transition | airy whoosh · **peak -17 dBFS** | Openverse short swipe + low body (CC0) | peak on cut; 0.6 s tail |
| B02 (P1) | 49.98s / f1499 | `basics-tokenizer-step` | hidden unfairness | Error | low dull thud · **peak -20 dBFS** | earshot: low soft thud | short; no pitch drop |
| B03 (P2) | 65.08s / f1952 | `basics-tokenizer-step` | from_pretrained line | UI | soft latch click · **peak -22 dBFS** | earshot: muted latch click, 100 ms | dry, low-pass 6 kHz |
| B04 (P1) | 70.80s / f2124 | `basics-pipeline` | text in → tokens out | Transition | airy whoosh · **peak -19 dBFS** | Openverse short swipe (CC0) | soft; no rise |
| B05 (P1) | 75.12s / f2254 | `basics-pipeline` | tokenizer splits / chunks / IDs | UI | three bubble pops (cluster) · **peak -22 dBFS** | Openverse Bubble Pop — Mafon2 (CC0) | hits at 75.12, 76.00, 76.80; pitch +0%, +5%, -3%; gain ±1.5 dB |
| B06 (P1) | 89.66s / f2690 | `basics-bpe-bytes` | BPE / byte pair encoding | UI | marimba pluck · **peak -20 dBFS** | earshot: soft wooden marimba pluck | one note; low-pass 6 kHz |
| B07 (P1) | 110.42s / f3313 | `basics-loop` | the merge loop starts | Transition | airy whoosh · **peak -17 dBFS** | Openverse short swipe + low body (CC0) | peak on cut |
| B08 (P2) | 122.48s / f3674 | `basics-loop` | glue pair / add token | UI | soft latch click · **peak -22 dBFS** | earshot: muted latch click | single; no tick under every loop step |
| B09 (P1) | 130.58s / f3917 | `basics-merge-table` | merge table | Success | warm muted chime · **peak -20 dBFS** | earshot: warm felt chime, single note | let it ring under the line |
| B10 (P1) | 144.72s / f4342 | `basics-pivot` | massive problem | Error | low dull thud · **peak -13 dBFS** | earshot: low soft cinematic thud, no reverb | the biggest error hit of the first act |
| B11 (P2) | 148.86s / f4466 | `basics-pivot` | not a bug | UI | muted click · **peak -20 dBFS** | earshot: muted mechanical click | dry; follows the thud |

### Act 2 — the popularity contest and the tax

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| T01 (P1) | 155.92s / f4678 | `tax-pile` | big pile of text | Transition | airy whoosh · **peak -17 dBFS** | Openverse short swipe + low body (CC0) | peak on cut |
| T02 (P1) | 158.64s / f4759 | `tax-pile` | billions of web pages | Foley | paper slide · **peak -20 dBFS** | Openverse: Paper slide — Kingofgamers_cz (CC0) | soft, low-pass 5.5 kHz |
| T03 (P1) | 167.36s / f5021 | `tax-pile` | giant pile lands | Error | low thud · **peak -18 dBFS** | earshot: low soft thud | short; no boom |
| T04 (P2) | 177.02s / f5311 | `tax-one-question` | the only question | UI | soft tick · **peak -22 dBFS** | earshot: soft wooden tick, 50 ms | single; dry |
| T05 (P1) | 188.38s / f5651 | `tax-th-wins` | winner is T next to H | Success/UI | bright marimba pluck · **peak -18 dBFS** | earshot: soft wooden marimba pluck | slightly brighter than UI |
| T06 (P1) | 198.62s / f5959 | `tax-th-wins` | merge number one | Success | soft latch + warm chime · **peak -15 dBFS** | earshot: latch + warm felt chime | latch on word; chime at 201.16 |
| T07 (P1) | 218.04s / f6541 | `tax-pattern` | notice a pattern | Success | warm two-note chime · **peak -20 dBFS** | earshot: muted two-note felt chime | no bell; long tail |
| T08 (P1) | 229.82s / f6895 | `tax-popularity` | Tamil text at the bottom | Tension | low thud + soft stopwatch bed 229.8–243.0 · **peak -18 / bed RMS -32 dBFS** | Openverse: Stopwatch Ticking I — Kevin.Gamble.Audio (CC0) | stopwatch low-pass 4 kHz; never piercing |
| T09 (P2) | 244.10s / f7323 | `tax-popularity` | merge after merge after merge | UI | three muted clicks (cluster) · **peak -24 dBFS** | earshot: muted click | hits at 244.10, 244.70, 245.54; pitch -4%, 0%, +4% |
| T10 (P1) | 260.24s / f7807 | `tax-lopsided` | completely lopsided | Error | low dull thud · **peak -16 dBFS** | earshot: low soft thud | short; no boom |
| T11 (P1) | 274.34s / f8230 | `tax-word-shards` | Tamil word shredded | Foley/Error | paper tear + four tiny ticks · **peak -18 / -24 dBFS** | Openverse paper + earshot ticks | tear at 274.34; ticks 275.06, 275.54, 276.32, 276.64; pitch ±5% |
| T12 (P1) | 287.06s / f8612 | `tax-money` | tokens are literally money | Foley/UI | soft coin/cash click · **peak -18 dBFS** | earshot: warm coin click, muted | hits at 287.06, 289.66; second one quieter |
| T13 (P1) | 304.60s / f9138 | `tax-money` | bigger bills | Error | low thud · **peak -18 dBFS** | earshot: low soft thud | under the word; no tail |
| T14 (P1) | 309.20s / f9276 | `tax-name` | Tokenization Tax | Error/Success | low boom + soft latch · **peak -12 / -15 dBFS** | earshot: low boom + latch | boom at 309.20, latch at 310.00; 1.2 s tail |
| T15 (P2) | 323.08s / f9692 | `tax-balance` | balance the training data | UI | muted click · **peak -22 dBFS** | earshot: muted mechanical click | dry |
| T16 (P1) | 328.76s / f9863 | `tax-balance` | made things worse | Error | low thud · **peak -16 dBFS** | earshot: low soft thud | short; no pitch drop |
| T17 (P1) | 352.04s / f10561 | `tax-the-rule` | the problem is the rule | Error/Transition | low thud + latch · **peak -16 dBFS** | earshot: low thud + latch | thud then latch into next act |

### Act 3 — the different question and the fix

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| F01 (P1) | 353.30s / f10599 | `fix-two-questions` | different question | Transition | airy whoosh · **peak -17 dBFS** | Openverse short swipe + low body (CC0) | peak on cut |
| F02 (P2) | 364.24s / f10927 | `fix-two-questions` | classical BPE recap | UI | muted click · **peak -24 dBFS** | earshot: muted click | P2 |
| F03 (P1) | 376.14s / f11284 | `fix-who-struggles` | who is struggling the most | Tension | low dull thud · **peak -18 dBFS** | earshot: low soft thud | under the question |
| F04 (P1) | 383.60s / f11508 | `fix-one-line` | Parity-Aware BPE | Success | warm two-note chime + latch · **peak -16 dBFS** | earshot: chime + latch | chime on 'Parity', latch on 'BPE' |
| F05 (P2) | 387.26s / f11618 | `fix-one-line` | surprisingly small | UI | muted click · **peak -20 dBFS** | earshot: muted click | dry; tiny |
| F06 (P1) | 399.34s / f11980 | `fix-step1` | check the scoreboard | UI | marimba pluck · **peak -20 dBFS** | earshot: soft wooden marimba pluck | single |
| F07 (P2) | 418.24s / f12547 | `fix-step2` | listen to that language | UI | soft latch click · **peak -22 dBFS** | earshot: muted latch click | dry |
| F08 (P1) | 429.02s / f12871 | `fix-step3` | share it | Success | marimba + warm chime · **peak -20 dBFS** | earshot: marimba + chime | marimba 429.02, chime 430.72 |
| F09 (P1) | 447.34s / f13420 | `fix-step3` | one shared dictionary | Success | warm muted chime · **peak -20 dBFS** | earshot: warm felt chime | single; long tail |
| F10 (P2) | 453.98s / f13619 | `fix-step4` | repeat | UI | soft latch click · **peak -22 dBFS** | earshot: muted latch click | dry |
| F11 (P1) | 468.80s / f14064 | `fix-classroom-classical` | teacher in a classroom | Foley/UI | paper slide + muted click · **peak -22 dBFS** | Openverse paper slide + earshot click | paper 468.80, click 475.10 |
| F12 (P1) | 486.88s / f14606 | `fix-classroom-parity` | falling behind / same level | Success | two warm chimes · **peak -20 / -18 dBFS** | earshot: warm felt chime | chimes at 486.88 and 496.72; second louder |

### Act 4 — fair comparison and the three safety nets

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| A01 (P1) | 497.98s / f14939 | `fair-apples` | apples and oranges | UI/Error | marimba + low thud · **peak -22 / -20 dBFS** | earshot: marimba + thud | marimba 497.98, thud 506.08 |
| A02 (P1) | 512.70s / f15381 | `fair-apples` | one byte / three bytes | UI | three marimba plucks (cluster) · **peak -22 dBFS** | earshot: marimba plucks | hits 512.70, 515.78, 519.24; pitch +0%, +4%, -3% |
| A03 (P1) | 531.68s / f15950 | `fair-parallel` | thousand sentences / translated | Foley | paper slide + paper flip · **peak -22 / -20 dBFS** | Openverse paper slide + paper flip | slides at 527.84 and 531.68 |
| A04 (P1) | 542.08s / f16262 | `fair-parallel` | compare fairly | Success | warm chime · **peak -18 dBFS** | earshot: warm felt chime | single; let tail ring |
| A05 (P1) | 567.50s / f17025 | `fair-three-nets` | three safety nets | Transition/UI | whoosh + latch · **peak -17 / -20 dBFS** | Openverse whoosh + earshot latch | whoosh 567.50, latch 576.92 |
| A06 (P2) | 592.96s / f17789 | `fair-hybrid-dj` | first half / flip / second half | UI | two plucks + latch · **peak -22 / -20 dBFS** | earshot: marimba + latch | 592.96, 597.12, 599.34 |
| A07 (P1) | 601.12s / f18034 | `fair-hybrid-dj` | DJ set | Transition/Foley | soft scratch/whoosh · **peak -18 dBFS** | Openverse short swipe + paper slide | short; no harsh vinyl |
| A08 (P1) | 623.90s / f18717 | `fair-timeout-bug` | hit a wall / over and over | Error/Tension | low thud + tick cluster · **peak -16 / -24 dBFS** | earshot thud + ticks | thud 623.90; ticks 636.30, 636.76, 637.44; stopwatch 626.56–632.8 |
| A09 (P1) | 645.04s / f19351 | `fair-timeout-fix` | the fix / it just works | Success | marimba + warm chime · **peak -20 / -18 dBFS** | earshot: marimba + chime | marimba 645.04, chime 663.38 |
| A10 (P1) | 666.14s / f19984 | `fair-no-translations` | three / fallback / backup | Success | marimba + latch + two chimes · **peak -20 / -20 / -18 dBFS** | earshot: marimba, latch, chime | 666.14, 681.52, 694.36, 700.30 |

### Act 5 — the training run and the results

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| R01 (P1) | 704.28s / f21128 | `results-foundation` | foundation / falls apart / crack | Transition/Error | whoosh + low thud + crackle · **peak -17 / -13 / -18 dBFS** | Openverse whoosh + earshot thud/crackle | 704.28, 717.26, 722.54 |
| R02 (P1) | 724.08s / f21722 | `results-training` | training run | Transition/UI | riser + marimba + tick · **peak -20 / -20 / -22 dBFS** | earshot: soft riser + marimba + tick | 724.08, 729.84, 736.28 |
| R03 (P2) | 743.46s / f22304 | `results-bench` | 12 benchmarks / 22 languages | UI | marimba + two ticks · **peak -22 dBFS** | earshot: marimba + ticks | 743.46, 745.14, 747.20 |
| R04 (P1) | 754.58s / f22637 | `results-gini` | here's what came out | Transition/Success | whoosh + warm chime · **peak -17 / -20 dBFS** | Openverse whoosh + earshot chime | whoosh 754.58, chime 756.28 |
| R05 (P1) | 769.60s / f23088 | `results-gini` | 0.064 / 0.007 / 89% / flat line | Success | click + two chimes + low boom · **peak -18 / -16 / -13 / -18 dBFS** | earshot: click, chime, boom | 769.60, 773.12, 777.28, 788.86 |
| R06 (P1) | 792.54s / f23776 | `results-compression` | compression holds | Success | marimba + chime · **peak -22 / -20 dBFS** | earshot: marimba + chime | 792.54, 799.12, 806.76 |
| R07 (P1) | 808.28s / f24248 | `results-vocab` | dead weight / 67% / 72% | UI/Error/Success | marimba + thud + pluck + chime · **peak -22 / -20 / -20 / -18 dBFS** | earshot: marimba, thud, pluck, chime | 808.28, 812.68, 820.74, 823.72 |
| R08 (P1) | 828.78s / f24863 | `results-accuracy` | dumber? / statistically a wash | Transition/Error/Success | riser + thud + chime · **peak -22 / -16 / -20 dBFS** | earshot: riser, thud, chime | 828.78, 829.88, 842.50 |
| R09 (P1) | 844.24s / f25327 | `results-english` | English up / Tamil / Telugu / German / Korean | UI/Success | marimba + chime + four ticks · **peak -22 / -18 / -22 dBFS** | earshot: marimba, chime, ticks | 844.24, 848.50; ticks 852.84, 854.00, 854.90, 856.36 |
| R10 (P1) | 857.92s / f25738 | `results-perplexity` | ugly spikes / smoothed out | Error/Success | marimba + crackle + chime · **peak -22 / -20 / -18 dBFS** | earshot: marimba, crackle, chime | 857.92, 865.90, 872.08 |
| R11 (P1) | 875.90s / f26277 | `results-quality` | quality / speed / code / HuggingFace | Success | marimba + latch + chime · **peak -22 / -20 / -16 dBFS** | earshot: marimba, latch, chime | 875.90, 878.78, 879.84 |

### Act 6 — the close

| ID | Time / frame | Scene | Trigger | Category | Sound & target | Source / prompt | Notes |
|---|---|---|---|---|---|---|---|
| C01 (P1) | 881.36s / f26441 | `close-7000` | pull back / 7,000 languages / English | Transition/UI/Error | whoosh + marimba + click · **peak -17 / -20 / -20 dBFS** | Openverse whoosh + earshot marimba/click | 881.36, 886.32, 891.88 |
| C02 (P1) | 904.78s / f27143 | `close-billions` | billions of people / paying more | Error | low boom + five ticks + low thud · **peak -13 / -22 / -16 dBFS** | earshot: boom, ticks, thud | 904.78; ticks 907.04–909.16; thud 914.80 |
| C03 (P1) | 927.46s / f27824 | `close-no-overhaul` | no overhaul / one rule | Success | marimba + latch + chime · **peak -22 / -18 / -20 dBFS** | earshot: marimba, latch, chime | 927.46, 938.08, 941.66 |
| C04 (P1) | 948.12s / f28444 | `close-one-rule` | one rule change / 89% | Success/Impact | low boom + warm chime · **peak -13 / -16 dBFS** | earshot: boom + chime | 948.12, 950.74 |
| C05 (P1) | 952.68s / f28580 | `close-limits` | honest / limits / not perfect | Error | marimba + thud + four ticks + thud · **peak -22 / -18 / -22 / -20 dBFS** | earshot: marimba, thud, ticks | 952.68, 960.28, 967.0, 975.98; ticks 964.94, 965.90, 966.64, 967.18 |
| C06 (P1) | 977.26s / f29318 | `close-takeaway` | work done / code public / boilerplate / quietly deciding | Success/Error | chime + latch + marimba + latch + thud · **peak -18 / -18 / -22 / -20 / -18 dBFS** | earshot: chime, latch, marimba, thud | 977.26, 980.08, 983.32, 986.48, 991.30 |
| C07 (P1) | 999.26s / f29978 | `close-final` | solved problem / one small change / fixes most | Success | three warm chimes · **peak -20 / -18 / -16 dBFS** | earshot: warm felt chimes | 999.26, 1000.90, 1003.30; last one longest |

## BGM spotting

| ID | In / out | Act | Intensity | Target under VO | Source | Notes |
|---|---|---|---|---|---|---|
| BGM01 | 0.00–25.22s | `hook-two-friends` | sparse warm pad | -38 LUFS under VO | Soft Synth Pad Chord Progression 95 bpm — tyballer92 (CC0) | fade in 2s; no pulse until 25s |
| BGM02 | 25.22–46.14s | `hook-front-door` | low drone + pulse | -37 LUFS under VO | synth pad loop (d minor) — JoaoSousa1988 (CC0) | thin at 38.54 for the tokenizer reveal |
| BGM03 | 46.14–155.92s | `basics` | light warm pulse | -36 LUFS under VO | Soft Synth Pad Chord Progression 95 bpm — tyballer92 (CC0) | swell 1 dB at 70.80 and 110.42; duck 6 dB |
| BGM04 | 155.92–305.88s | `tax` | dark, thin pad | -39 LUFS under VO | synth pad loop (d minor) — JoaoSousa1988 (CC0) | thin further 229.8–255.1; drop to silence 305.9–310.0 |
| BGM05 | 310.00–353.30s | `tax-name/balance` | low tension pulse | -40 LUFS under VO | Minimal Ambient — gabymmp (CC0) | return after title hit; no melody |
| BGM06 | 353.30–567.50s | `fix` | warm hopeful pulse | -36 LUFS under VO | Soft Synth Pad Chord Progression 95 bpm — tyballer92 (CC0) | swell 2 dB at 382.46 and 496.72 |
| BGM07 | 567.50–704.28s | `fair` | lighter pulse | -37 LUFS under VO | Minimal Ambient — gabymmp (CC0) | drop/thin 623.9–645.0; swell at 663.12 |
| BGM08 | 704.28–881.36s | `results` | warm results swell | -35 LUFS under VO | Unpretentious Reveal (no drums) — Drakensson (CC0) | thin 717.3–724.1; swell at 754.58, 777.28, 830.78 |
| BGM09 | 881.36–1004.82s | `close` | warm resolve | -36 LUFS under VO | Soft Synth Pad Chord Progression 95 bpm — tyballer92 (CC0) | drop at 948.12; final swell 999.26; fade out to 1004.82 |

## Sound palette rules

| Role | Sound | Duration | Treatment |
|---|---|---:|---|
| Data flow / UI | soft wooden marimba pluck, muted mechanical click, soft bubble pop | 50–150 ms | dry, low-pass 6 kHz, ±5% pitch on repeats |
| Transitions / zooms | subtle airy whoosh, soft paper/chalk slide | 400–900 ms | peak on the cut, tail under the next line |
| Success / resolution | warm muted two-note chime, soft latch click | 300–900 ms | felt/wood, no bright bell |
| Error / tension | low dull thud, muted crackle, soft stopwatch tick | 80–500 ms | no harsh buzzer, no piercing high end |
| Story Foley | typing, phone buzz, wheel spin, marker draw, cup | 0.3–10 s | only when the physical metaphor is on screen |
| BGM | warm ambient electronic/synth pulse, no drums, no lead vocal | 27–59 s loops | duck 6 dB; thin/drop in tension; swell on resolution |

## Rendered result (test mix)

- Voice: `audio/voice_norm.wav`, **-14.8 LUFS**, true peak -0.8 dBTP.
- BGM stem: **-36.9 LUFS**, peak -19.2 dBFS.
- SFX stem: peak **-11.3 dBFS**, RMS -43.3 dBFS; UI bus carries **+2 dB** over the listed targets.
- Final `audio_mix.wav`: **-14.5 LUFS**, **-1.3 dBTP**, 24 kHz mono, 1004.82 s.
- Test reel: 80 s from 0–20, 300–320, 756–776, 940–960; 2560×1440, 30 fps, H.264/AAC. Audio correlation against the master at each segment: **1.000**.
- The current preview loads `audio_mix.wav?v=8`.

## Source and render plan

1. **Asset acquisition** — Openverse CC0/PDM for real Foley and BGM loops; earshot locally for soft UI, chimes, thuds, clicks, risers and whoosh layers. Openverse anonymous API is enough for this volume. Every file gets a `metadata.json` entry and a credit line.
2. **BGM arrangement** — use the four CC0 candidates in `assets/audio/README.md`. Loop with 2 s crossfades, low-pass each section (4–5 kHz), duck under the voice, and drop to silence for the Tokenization Tax reveal. No synthesized score.
3. **SFX prep** — trim, mono, 24 kHz, peak-normalize to -6 dBFS, fade edges 5 ms, then apply the cue target. UI bus low-pass 6 kHz. Repeated cluster hits use a seeded pitch/gain table.
4. **Mix** — voice normalized to -14 LUFS / -1 dBTP; BGM sidechained 150 ms/600 ms; SFX bus compressed gently and kept under the voice; final limiter at -1 dBTP. Output `audio_mix.wav`, preview loads it via `../audio_mix.wav`.
5. **Test render** — 2–3 minutes across hook, tax, fix and results; verify sync, no clipping, voice intelligibility on laptop speakers; then full 2K render via the Colab notebook.
6. **Review** — show the asset list and the test mix before the full render. The current preview stays narration-only until approval.

## Machine-readable cue sheet

`sfx_cues.json` contains the same 75 cues + 9 BGM sections with `time`, `frame`, `scene`, `trigger`, `category`, `target`, `source`, `notes`, `priority`, and optional `hits`.

## Asset list

See `assets/audio/README.md` for the file names, source queries, licences and placeholder flags.

