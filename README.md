# Skyclasp

[Play in English](https://eazyhood.github.io/skyclasp/) · [Jugar en español](https://eazyhood.github.io/skyclasp/?lang=es) · [Booth kit](https://github.com/EazyHood/skyclasp/releases/download/v1.2.1/skyclasp-booth.zip) · [How the game was built](AI_SHOWCASE.md)

An alpine air race for an esports booth. One button per pilot. Read the jet’s speed, tap as the gold diamond crosses the ring, and let every red X go by. When the clouds roll in, estimate the crossing from the last stretch of visible flight.

**Play 1.2 locally.** In the booth kit, open `skyclasp.html`. In a source checkout run `node tools/serve.mjs` and visit [the flight deck](http://127.0.0.1:5482/skyclasp/). The checked-in site works without an install.

![Select Solo or 1 v 1 on the new two-seat flight deck](story/night.jpg)

## One station, two pilots

![An approach on the night circuit with two independent pilot controls](story/approach.jpg)

Choose **1 v 1**. Two pilots press A and L to arm the same course. A closer hit earns the flag. Skip the red X. Watch the jet disappear into cloud on the last four approaches. If the final press decides it, both people can see why.

The moon button or **N** switches circuits from the start screen. Night projects the same aircraft into a set of poses using a software depth buffer. It works without WebGL. An unavailable hardware context on the default setting also selects night.

## Stop the race at either keypress

![Review of the late press on the deciding jet](story/crossing.jpg)

Press **R** at the duel result. The flight plays at one eighth speed with the cloud lifted. Press **A** to jump to the left pilot’s tap, **L** for the right pilot’s tap or **0** to see the exact crossing. The time scale runs from early to late even when the jet travels from right to left. A pilot who let the plane pass has no tap to inspect.

Use **←** and **→** for another pass, **Space** to pause or play and **Esc** for the score. The result cannot change. With reduced motion the review opens still at the center. See the [duel guide](DUEL.md) for scoring, setup and a 5–4 example.

## One run, two screens

A player at the front of a line gets about 30 seconds. Everyone behind them gets a contest to watch. Open **Live board** and put that window on the second monitor connected to the same computer. The score and point difference update as each pass is decided. At the finish, the audience chart highlights the pass that settled the lead. The daily leader becomes the opponent in the next round, even when the Wi-Fi drops.

| Pilot reviewing the decisive pass | Audience at the finish |
| --- | --- |
| ![Pilot comparing pass 11](story/result.jpg) | ![Audience board showing the local top scores and the result of a flight](story/audience.jpg) |

![The gold marker is approaching the scoring ring](story/flight.jpg)

1. Choose **Solo** or press **Space**. Tap anywhere in the play area or press Space once per pass. The first input counts. The closer to center, the more points.
2. Nine jets carry a diamond. Three carry an X. Hitting an X costs 450 points. Each of the final four passes takes the jet behind a bank of cloud. The course changes with the local date.
3. Check the point swing after the race. Use **←** and **→** to compare your timing with the previous leader. Choose **Replay** to see the flight with the leader’s taps marked in blue.
4. **Next pilot** hands off immediately. After 16.9 seconds without interaction on the result screen, the booth returns to the start on its own. Practice, interrupted flights and runs with no presses stay out of the standings.

### A race decided on pass 11

In the recorded Edge run, HARRIER trailed FALCON by 263 points going into the last two passes. FALCON had pressed 81 ms late on pass 11. HARRIER hit the center at 0 ms. That earned 1,000 points against 723, for a 14-point lead. Both pilots earned 1,000 on the last pass. The chart also lets you find the biggest loss, 187 points on pass 4, and decide what to change next time.

![The cloud is about to hide the jet. HARRIER trails FALCON by 263.](story/cloud.jpg)

These callsigns identify timed keyboard tests on a local board. The numbers come from actual game runs. No claims about human performance or transfer to another game are implied.

## Running the booth

The supported setup is a current desktop browser with Canvas 2D, one input station and an optional second monitor. No sign-in, database, extension, API key or game account is needed. See [the bilingual operator guide](START-HERE.md) for offline use, controls, recording and recovery.

From this repository, start the checked-in build with Node.js 22 or newer.

```sh
node tools/serve.mjs
```

Open [the local game](http://127.0.0.1:5482/skyclasp/). WebGL 2 enables the daylight view. The server only listens on the loopback interface. Running this build requires no network access or npm install. To use the hosted version offline, visit it once and wait for **Ready offline** before disconnecting. The game can run without storage, with a temporary board. The replay desk needs a saved board and browser support for WebCodecs.

In **How to play → Replays**, staff can turn a saved solo flight into a video from the pilot or audience perspective. Export runs locally and includes the game’s synthesized effects. A separate [operator capture mode](http://127.0.0.1:5482/skyclasp/?capture) records the actual game canvases and their audio, never the desktop or microphone.

## Implementation

- [Flight.kt](flight/Flight.kt) defines the course, the timing windows, the first-input rule and scoring. The [export bridge](flight/Bridge.kt) exposes Kotlin to the browser. The same source also runs on the JVM. The project includes IntelliJ IDEA module, inspection and formatting settings.
- [finish.mjs](src/finish.mjs) takes a sealed pair of taps and the selected gate. [photo.mjs](src/photo.mjs) lines up both instants with the same flight path that the pilot saw.
- [duel.mjs](src/duel.mjs) compares two independent Kotlin flights using per-gate flags. It withholds each pair of offsets from the audience until the result is settled. Duel results stay out of persistent standings and exports from the replay desk.
- [project.mjs](src/project.mjs) projects the K-09 with a depth test and material shading. [night.mjs](src/night.mjs) combines these poses with seeded terrain, two turbine wakes and a cloud density field. The approach curve is shared with daylight.
- [race.mjs](src/race.mjs) reconstructs each flight from twelve signed millisecond offsets and a day. The best 18 runs are kept locally. Ties go to more perfect hits, then to the earlier entrant. The spectator view in [booth.mjs](src/booth.mjs) receives local events through BroadcastChannel, with a storage fallback. Each window recomputes the score.
- [kestrel.mjs](src/kestrel.mjs) builds the twin turbines, airfoils and paint seams. [gantry.mjs](src/gantry.mjs) constructs the three-dimensional gate and batches the six masts. [cloud.mjs](src/cloud.mjs) ray-marches a small moving density field. The sizing of the 2D scoring ring and the 3D trajectory share the same calculation.
- [pacing.mjs](src/pacing.mjs) samples browser timing during the countdown. If callbacks stall or frequent frames run long, the game lowers the 3D resolution before the first pass, leaving text and input timing unchanged. A long interruption during a pass pauses the round and removes it from competition.
- [film.mjs](src/film.mjs) plays a saved tape back against the previous leader. The game keeps only the extra timing records needed to reconstruct the eight visible positions before each of the 18 exportable flights. [encoder.mjs](src/encoder.mjs) uses a browser encoder only when requested. [worker.js](src/worker.js) caches the release assets under a content-derived version.

## Build and verify

For web changes, run `npm ci`, `npm test` and `npm run build`. This uses the checked-in Kotlin/JS module. The cross-target test skips itself until the JVM fixture file has been generated. To rebuild the engine, point `IDEA_HOME` to IntelliJ IDEA with the bundled Kotlin compiler or set `KOTLIN_HOME` directly. Put JDK 21 on PATH and set JAVA_HOME. The verified tool versions and commands are in [Verification](VERIFY.md).

```sh
npm ci
npm run verify
```

The full command rebuilds Kotlin, generates JVM fixtures, runs the tests, rebuilds the web and single-file editions, then checks the asset manifest. The MIT [license](LICENSE) covers the original project. See [credits and third-party licenses](CREDITS.md) for the tools, generated artwork, open-source libraries, fonts and audio.
