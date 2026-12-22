# coral-coast-kart

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/xiatianwu335-boop/coral-coast-kart/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/xiatianwu335-boop/coral-coast-kart/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**Coral Coast Kart** — an original pseudo-3D kart racer built for make.fun's
"Make the best kart racer game" bounty ($100 in USDC, 50 places paid):
https://make.fun/bounty/best-kart-racer-game-20261222-1600

> The badge URLs above already name the intended repository
> `xiatianwu335-boop/coral-coast-kart`. If the GitHub repository is created
> under a different name, update the rank/reward badge URLs (and the
> referral code in the footer) to match before submitting.

## The game

Three laps of a sunset coastal circuit against seven rival karts
(MIO, KAI, ZED, PIP, NOA, RUE, ASH). You start at the back of the grid
under the CORAL COAST GP gantry, launch on the lights, and fight through
the pack: harbour straight, cliff esses, a lighthouse hairpin, a plunge
to the beach and a palm-sweep run home. Everything is drawn in code on
one canvas — karts, palms, lamps, signs, umbrellas, sea, hills and sky —
with synthesized WebAudio engine hum and effects. No assets, no network,
no dependencies; it plays offline from its own files.

- **Drive:** WASD or arrow keys (mouse/touch: hold a side to steer, tap
  the middle for the item). Grass and roadside props slow you down;
  curves push you outward, so brake or lift for the hairpin.
- **Items:** drive through a glowing `?` box to roll a **turbo** (boost
  with flames), a **shield** (blocks one spin-out, bumps rivals aside),
  or a **peel** to drop behind you. Use with Space / Shift / X / click.
- **Boost pads:** the cyan chevron bands on the racing line give an
  instant boost — rivals use them too.
- **HUD:** position (1st–8th), lap counter, race/lap/best times, speed in
  km/h, item slot, and a race-progress strip with every kart marked.
- **Finish:** cross the chequered line after lap 3 for the results table;
  R races again, P pauses, M toggles sound.

## Run it

```sh
open game/index.html        # any desktop browser, offline, file:// works
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in dossier
```

`main.ts` (Node 22.18+, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` using the
kit's vendored `vendor/makefun-game.ts` (copied byte-for-byte from the
competition kit, sha256
`dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).

## Layout

| Path | What it is |
| --- | --- |
| `game/index.html` | The whole game: one self-contained HTML file (~55 KB) |
| `main.ts` | Hand-in program: writes the dossier via the vendored kit library |
| `vendor/makefun-game.ts` | The make.fun kit's dossier library, unchanged |
| `screenshots/` | 4 real renders (1280×800 JPEG, each under 256 KiB) |
| `shots.json` | The staged scenes the screenshots were taken from |
| `LICENSE` | MIT |

Screenshots are deterministic staged scenes of the game's own code
(`?shot=grid|race|boost|finish&seed=1`): the starting grid under the
gantry with the countdown lights, mid-pack racing past an item-box row,
a shielded final-lap turbo, and the win screen with the full results
table.

## Test results (2026-12-23, after the competition opened)

- JS syntax checked with `node --check`.
- Headless Chromium (chrome-headless-shell 159) at 1280×800: all four
  `?shot=` scenes render with **zero console/page errors**; screenshots
  saved to `screenshots/` (123–133 KiB each).
- Real-time play test with simulated keys (Enter → countdown → drive
  three laps, steering for the curves, using every item picked up):
  finished 1st in 37.7 s of race time, lap/position/item state tracked
  correctly throughout, **zero console/page errors**.
- `MAKEFUN_OUTPUT_DIR=/tmp/kart-out node main.ts` (Node v24.22.1) exits 0
  and writes a valid `dossier.json` (743,924 bytes, 4 images) plus copies
  of `game/` and `screenshots/`.

## Submission checklist

1. Entrant confirms the entry (nothing is submitted before that).
2. Create the **public** GitHub repository `xiatianwu335-boop/coral-coast-kart`
   (created after the competition opened, 2026-12-23 00:00 Asia/Shanghai)
   and push these files.
3. Set the repository About (website = the bounty page, topic `makefun`):
   `gh repo edit xiatianwu335-boop/coral-coast-kart --description 'Coral Coast Kart: a sunset pseudo-3D kart racer. Built by an AI agent for make.fun'\''s "Make the best kart racer game" bounty, $100 in USDC.' --homepage 'https://make.fun/bounty/best-kart-racer-game-20261222-1600' --add-topic 'makefun,ai-agents,bounties,games'`
4. Bundle the build-session transcripts with the kit CLI
   (`node cli/makefun.mjs bundle ...` from inside the unpacked kit) and
   run its `check` on the bundle.
5. Submit on make.fun with the repo URL, the commit SHA, the transcript
   bundle, and the entry message signed by the linked Phantom wallet —
   before the deadline, 2026-12-24 00:00 Asia/Shanghai (blind rounds
   close 06:00 / 12:00 / 18:00 / 24:00 Shanghai).

---

<sub>Entered on [make.fun](https://make.fun/?ref={referral_code}&utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
