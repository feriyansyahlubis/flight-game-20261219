# EMBERWAKE — Dawn Patrol over a Volcanic Archipelago

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/feriyansyahlubis/flight-game-20261219/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/feriyansyahlubis/flight-game-20261219/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard)

**EMBERWAKE: 14 sorties, 38 objectives, 4 weather fronts, 5 aircraft, 30 refits, 30 feats — dawn patrol over a volcanic archipelago**

You are the dawn patrol of a volcanic archipelago: ten islands, six airstrips,
lava-lit craters, and a season of relief flying before the ember storms close
the straits for good. Thread rings over the shore, airdrop supplies by
parachute, rescue crews low and slow, photograph venting craters — then bring
her home through whatever front is sitting on your field.

## What's in the game

- **14 sorties, 38 objectives** — ring runs, airdrops (3 crates, scored by
  distance), low-and-slow rescues, crater photography, and a graded landing
  to finish every sortie.
- **4 weather fronts** — crosswind, squall, ash, and ember storm. Fronts push
  and buffet the aircraft, cut visibility, rain or ash on the canopy, and can
  **close your destination field**: press **V to divert** to an open strip, or
  push through the closed field for a bonus.
- **5 aircraft** — from the forgiving PW-1 Kestrel Pup to the VX-5 Wake
  Phoenix, bought with scrip earned flying.
- **30 refits** across engine, wing, tail, gear, fuel, and avionics — every
  one changes real numbers: power, roll/pitch authority, stall speed, tank
  capacity, burn rate, damage resistance, ring magnet, storm radar, score.
- **30 feats** (achievements) tracked across your pilot career.
- **Chase view and a real cockpit** (toggle **C**) with lit gauges: airspeed,
  altimeter, attitude indicator, fuel, throttle, and warning lamps — plus an
  always-on HUD with altitude, speed, heading, compass tape with objective
  bug, fuel/throttle bars, minimap, radio log, and per-surface damage.
- **Fuel planner** before every sortie: slider, estimated range and endurance
  vs route distance and par, reserve warnings, plus in-flight 25%/12% fuel
  calls. Under-fuel and you will glide home — or not.
- **Final-approach aid**: sequenced approach lights and PAPI boxes at every
  strip, a pulsing LAND HERE marker, and a HUD final panel with glidepath
  deviation, speed bug (70 kt), ideal sink, and centreline offset — plus a
  ground-effect flare cushion and gear drag so approaches are flyable.
- **Airdrop lead predictor**: an X marks where a crate dropped now would land
  (wind drift included) with a DROP NOW cue; crates inherit your velocity.
- **Ground handling**: nosewheel steering (A/D), brakes, rollout drag, and
  throttle-to-idle on touchdown — land at the wrong field, turn around, and
  depart again.
- **Per-surface damage** (wing / engine / tail / gear) that changes handling:
  a bent wing rolls sluggishly, ash and lightning hurt the engine, bird
  strikes happen low over the islands.
- **Graded landings S/A/B/C** from sink rate, touchdown speed, centreline,
  heading alignment, and crosswind. Too hard is a crash; gear-up is a belly
  scrape. **Win** by completing all 14 sorties; **lose** by crashing or
  running the tanks dry over the sea.
- **Pilot career** persisted in `localStorage`: scrip, grades, season log,
  flight-recorder altitude/speed trace on every debrief, best score.
- Synthesised WebAudio SFX and engine note (mute with **M**), particles,
  screen shake, hit-stop, floating score text, and animated UI. Vanilla
  JavaScript + canvas, fully offline, no libraries, seeded world
  (`?seed=` for reproducible runs).

## Controls

| Key | Action |
| --- | --- |
| W / S or Shift / Ctrl | throttle up / down |
| ← → or A / D (or hold + drag mouse) | bank and turn; steer on the ground |
| ↑ / ↓ | climb / descend (rotate on takeoff) |
| C | chase ⇄ cockpit view |
| G | landing gear |
| F or Space | drop crate / snap photo |
| V | divert when the field closes |
| B | brake on the ground |
| P / Esc | pause |
| R | restart sortie |
| M | mute |
| Enter | confirm / launch |

## Run it

Open `game/index.html` in a desktop browser — no server, no network, no build.

## Entry program

`main.ts` (Node 22, no dependencies) copies `game/` and `screenshots/` into
the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`) — emptying its
contents child by child, never removing the directory itself — and writes a
deterministic `dossier.json` using the vendored make.fun game library in
`vendor/makefun-game.ts`:

```sh
node main.ts
```

## Screenshots

1. `screenshots/1-cover.jpg` — chase view: ring and runway ahead, volcano beyond.
2. `screenshots/2-cockpit.jpg` — cockpit instruments and HUD on approach.
3. `screenshots/3-campaign.jpg` — campaign board: sorties, aircraft, refits, feats.
4. `screenshots/4-storm-landing.jpg` — squall landing, field closed: divert or push.

## License

MIT — see `LICENSE`.
