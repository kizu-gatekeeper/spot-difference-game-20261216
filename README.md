[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kizu-gatekeeper/spot-difference-game-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kizu-gatekeeper/spot-difference-game-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400

# The Verdigris Observatory — Spot the Twin

A clockwork botanical observatory keeps a twin portrait of every garden it
tends — and its brass twin-engine has started misprinting small details.
Compare the **ORIGINAL** and the **TWIN** side by side, ring every misprint,
and keep the observatory ledger honest.

![Cover: the Dawn Observatory mid-game, five of nine misprints ringed on both pictures](screenshots/1-cover.jpg)

## How to play

- Click a difference on **either** picture to ring it on both. The counter
  always shows how many you have found and how many remain.
- A wrong click costs 25 points (and 5 seconds against the clock) and breaks
  your streak. Consecutive finds build a streak worth bonus points.
- **Hints** pulse a brass ring around a remaining misprint. Press **H** for a
  hint, **P** to pause, **R** to restart, **M** for the garden map, **S** for
  sound. Arrow keys move a crosshair, **Tab** swaps pictures, **Enter** rings.

![The garden map: eight portraits on a winding brass path, with stars and best scores](screenshots/2-map.jpg)

## The eight gardens

Each garden is a fully procedural canvas painting — layered sky, mountains,
a landmark building, orchard, cottage, keeper, cat and a hundred small
details — with **9 misprints** hiding in the twin: a sun that blushed coral,
a vanished cloud, a repainted door, a cat that padded sideways, a lamp gone
dark, a scarf gone missing, and more.

1. **Dawn Observatory** — first light over the brass dome and its telescope
2. **Glasshouse Noon** — steam, orchids and polished panes
3. **Windmill Meadow** — slow sails over the barley
4. **Lighthouse Dusk** — the lamp wakes before the stars
5. **Night Train Halt** — the 23:40 to the pine forests
6. **Market Morning** — plums, ribbons and brass scales
7. **Harbour of Paper Boats** — every tide launches a fleet
8. **Library in the Pines** — autumn leaves, overdue stars

![Lighthouse Dusk mid-game: markers on both twins, four found, five remaining](screenshots/3-scene.jpg)

## Systems

- **Scene map** with unlock progression, per-garden stars (1–3) and best
  score/time, all kept in `localStorage`
- **Three difficulties** — Relaxed (no clock, 5 hints), Classic (4:00,
  3 hints), Blitz (2:00, 2 hints, double score)
- Score, streak multiplier, mistake penalties, time bonus, pause, win screen
  with animated stars and a next-garden button
- WebAudio chimes (no audio files), with a mute toggle
- One self-contained `game/index.html`: no network, no external assets,
  keyboard and mouse, works offline

![Title screen with difficulty selector over the Dawn Observatory postcard](screenshots/4-title.jpg)

## Run it

```sh
node serve.ts            # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the dossier
```

Screenshot staging for the dossier images: `?shot=cover`, `?shot=map`,
`?shot=scene2`, `?shot=title` render fixed deterministic moments.
