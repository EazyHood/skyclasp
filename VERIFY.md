# Checking Skyclasp

## Version 1.2.1 in one window

Open the extracted `skyclasp.html` in a desktop browser. A checkout also includes the static site and [local server](START-HERE.md). Use **N** to try the night circuit without WebGL if the day view is active.

1. Select **1 v 1**. Press A twice. The right seat should still be waiting. Press L to arm the countdown. Touching the two halves on a multitouch device works too.
2. Tap both keys at nearly the same time. On a later pass, deliberately press A early. The marker should stay up for L. Leave the X alone. Try a single-sided X press and verify the opposite flag.
3. Finish, inspect both offsets using the arrows and press **R**. Jump to a tap using A or L. The time has to agree with the result screen. A missing tap has no jump target. Press **0** to find the crossing. Use the arrows to change passes. Press **Esc**, choose **Rematch**, then **Esc**. Confirm the solo board did not change. A result resets in 16.9 seconds, a lobby or paused match in 30.
4. Start solo and complete an uninterrupted flight with at least one press. Only that flight should appear in the replay desk. Saved flights require local storage. For a second monitor, run the local server on the same computer and open **Live board**.

### Inspecting a finish

The finish camera is a reconstruction from the just-completed match. The game reruns neither pilot’s inputs when a viewer scrubs. The flight path and offsets are taken from the completed round. Clouds and the post-hit bank are removed for the comparison. The spectator still sees the verdict.

Run `node --test test/finish.test.mjs` to exercise timing, permissions by game state, keyboard actions at the controller boundary, the two-language status text and score stability. The sweep covers 32 seeds × 8 pairs of input patterns × 12 passes. On every gate it compares the time and track of each available pin, checks both tapes for changes and rebuilds the result from the board message. The test uses synthetic timings.

### Replay the recorded 5–4 finish

The film uses timed test inputs. The course date is 27 December 2026. The pilots arm a first duel, return to the menu and arm another. The second seed is 31620. Each pair below is **A / L**, in milliseconds after center. A dash means the pilot let the jet go by.

| Pass | 1 | 2 | 3 | 4 (X) | 5 | 6 | 7 (X) | 8 | 9 (X) | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Taps | 0 / 0 | 40 / 0 | 0 / 40 | – / – | 0 / 48 | 55 / 0 | 0 / – | 0 / 30 | – / 0 | 0 / 0 | 50 / 0 | 0 / 50 |
| Flags | 0–0 | 0–1 | 1–1 | 1–1 | 2–1 | 2–2 | 2–3 | 3–3 | 4–3 | 4–3 | 4–4 | 5–4 |

In pass 7, A presses on the X and gives L the flag. On pass 12, both hit a diamond. The finish selects the lead change. **R** opens the flight, **A** locates the center hit and **L** shows the late one. The verdict stays intact. Run the [test](test/finish.test.mjs) from the project root with Node.js 24 and dependencies installed.

```sh
node --test --test-name-pattern="recorded 5" test/finish.test.mjs
```

### K-09 markings and the approach camera in 1.2.1

The wing numbers use the same stencil. Inspect the aircraft from each wingtip. The stripes should stay on the same side of the upright digits on both wings. The tests inspect the two decal meshes, their normals and texture coordinates. They also check the airship on the start screen and its return to the original flight line after a camera change. Neither adjustment changes the race rules.

### Desktop checks on version 1.2.1

The offline build has SHA-256 `6c5e322d66615567fca1d2da432b8c20d26c0463fe9248311723420b846414b5`. These checks used a desktop browser in a clean test profile.

- In Chrome 159, a web session cached ten resources, stopped the local server and switched the browser offline. The service worker handled the reload. A full duel, both pins, an untouched key on a decoy, idle reset and a fresh pair were checked in that session.
- A separate 390 × 844 portrait run used touch emulation in Spanish with reduced motion. Replay opened still at center. At 1863 × 810 the left and right labels were checked at −687 ms on pass 12 and −866 ms on pass 5. The pointer stayed on the jet. A keyboard event with printed L at physical P selected L.
- The same 5–4 input sequence passed 58 checks at 1424 × 801 in Chrome with the daylight circuit and the light preset. The active WebGL 2 drawing buffer was 1313 × 738. The session logged no warnings or errors. This checks the visible result and the handoff. Measure frame timing on the actual station.
- A separate review of 1,426 combinations of viewport, language and game state checked for text that did not fit, overlapping controls and undersized touch targets.
- In a separate 1280 × 720 run with WebGL disabled and no clock substitution, the round lasted 29.67 seconds. The in-game meter observed 1,639 draw intervals. Median 16.6 ms, p95 18.0 ms, p99 18.6 ms. No interval over 100 ms. The sampled peak of private memory for the isolated Chrome process tree was 270.63 MiB.

These are local measurements and controlled inputs. The draw meter cannot measure physical display refresh or key latency. Check the actual keyboard or touchscreen and displays before opening a booth.

### Prior checks on 1.1

The 1.1 checks used scripted inputs in isolated desktop Chromium on Windows. No public data or preloaded winners are required.

- On the December 27 test date a first duel was interrupted. Both pilots started the next circuit in the same session. Day and night both ended 5–4. Pilot A hit the center on pass 12 against L at +50 ms. The input sequence included keyboard, touchscreen emulation and a synthetic second pointer. The device clock was controlled for these comparisons.
- A separate test cached the ten assets, disabled network access and ran the station. BroadcastChannel messages were received on the spectator route in the same tab sequentially. It showed 1–0, 1–1 and 1–2. A subsequent solo flight scored 8,316. The replay desk showed just one flight. This exercise covers local messages, offline navigation and rendering. A physical two-monitor rehearsal is still useful at the venue.
- Checks covered 20 canvas sizes, two languages and 23 states, including ties, no-contest results, cloud, decoy and public score views. The 46 night flight poses and the title view were checked for clipped surfaces.
- With local storage disabled, a 1,000-point score survived three circuit switches and a forced WebGL context loss. A duel resumed on the night circuit in the same document. A separate failed scenery-load test also started a duel on the fallback renderer.
- A separate real-clock run with `?quality=night&meter`, WebGL disabled, sampled 1,631 intervals at 1280 × 720. Median 16.7 ms, p95 18.0 ms, p99 20.1 ms. Zero intervals exceeded 100 ms. Peak sampled private memory across the isolated Chromium processes was about 213 MiB at roughly one sample per second. Browser timings are between draw calls. The figures describe one run, with no physical display or input-latency measurement.

## Acceptance test for the original solo game

Use a recent desktop browser with WebGL 2. Open the [flight deck](https://eazyhood.github.io/skyclasp/?lang=en). The public build does not require credentials. For the local installation, use [the booth guide](START-HERE.md).

1. Click **Live board**. Put the audience window beside the game, return focus to the game and start a race. Keep both windows visible.
2. At the first gold diamond, hit Space as it reaches the middle of the hoop. Tap twice on the next pass. Check that only the first press scores. Skip the X symbols. Follow the speed into the last four clouds.
3. Check the score on both screens. Press **Next pilot** and play again. Compare your signed timing offsets with the previous leader using the arrows. Replay and exit. The number of ranked runs must not increase when replaying.
4. Start a flight and press **P** or switch tabs. Resume. Both screens should distinguish the unranked flight. An abandoned pause returns to the front after 30 seconds. Finish screens reset after 16.9 seconds without interaction.
5. To test recovery, close the spectator window and open it again. With local storage enabled, reload the main window. The current day's best scores should survive. Try **Practice**. It has no cloud cover and cannot displace a ranked flight.

## Reproduce the engine checks

The full suite runs 66 automated tests. The original build used Node.js 24.16.0, npm 11.13.0, Microsoft OpenJDK 21.0.11, IntelliJ IDEA 2026.3.2 (IU-263.9005.84) and the bundled Kotlin 2.4.10 compiler on Windows. The project asks for no IDE login or cloud service at runtime. For a development rebuild, install the matching compiler and JDK. Set `JAVA_HOME`, put its `bin` directory on PATH, and set either `KOTLIN_HOME` to the compiler directory containing `bin` and `lib/kotlin-stdlib-js.klib` or `IDEA_HOME` to the IDE installation. Start in the repository root.

```sh
npm ci
npm run verify
```

The command builds a JVM judge, runs it, compiles the game engine for JavaScript and exercises both targets. A shorter `npm test` uses the committed engine but skips the cross-target comparison until `npm run kotlin` has created the local fixtures. If changing Kotlin, always run the full check. The generated runtime lives in `src/engine/flight.mjs`. The static site is in `docs/`.

| Check | Outcome |
| --- | --- |
| JVM judge | 12,000 numeric seed cases, 48,000 runs, 138,979 sampled test presses |
| Two-pilot decisions | 144,000 gates across 12,000 numeric seeds with swapped dispatch order and swapped seats, plus 5,000 single-sided handoffs |
| Ranked duration in that sample | 28,758 to 30,128 ms, including the countdown |
| JVM and JavaScript | Course data, accepted offsets and final totals match for all 512 emitted fixtures |
| Handoff and storage | 3,000 successive simulated turns, including practice and abandoned runs, and a separate 10,000-entry board test |
| Replay history | Historical top-eight comparisons after a leader falls out of the top 18, including ties and repeated reloads across 420 entries |
| Web build | Content hash over ten offline assets, CSS and HTML references, and the worker cache list |
| Single-file edition | Embedded assets, license notices and syntax verified. See Desktop checks on version 1.2.1 for the tests on the playable file. |

The seeds exercise the numeric generator, including values outside a real calendar. These are program tests. There was no live event or user study.

## Original version 1.0 browser checks

The game was exercised in Microsoft Edge on Windows with timed keyboard inputs, pointer controls and two local views. The recorded race uses the local December 25, 2026 course. New dates give different approaches. None of these scores is preloaded for visitors.

| Pass | FALCON 01 | HARRIER 01 |
| --- | ---: | ---: |
| 04 | 14 ms late, +1,000 | 62 ms early, +813 |
| After 10 | 6,901 | 6,638 |
| 11 | 81 ms late, +723 | Exactly on time, +1,000 |
| 12 | 11 ms early, +1,000 | 2 ms late, +1,000 |
| Final | **8,624** | **8,638** |

- In a separate two-view check, an interrupted flight showed **Sin puesto** with zero entries. The next two runs finished at 7,218 and 8,630. The public board showed the same scores, order and pass comparison. Replaying left the count at two. In a subsequent test with the local game server stopped, KITE finished at 7,844. Both views showed the same total and kept the three placements on handoff.
- The worker cache was tested by stopping the local HTTP server and reloading from the same address. A full flight, a second spectator window, reset and a 720p export worked with the server stopped. Both 1080p60 camera exports of HARRIER were decoded separately. Each contained 3,278 frames with stereo AAC. A browser can choose WebM on other machines.
- In a timed run with the optional recorder on, the draw meter sampled 1,640 intervals. Median 16.0 ms, p95 21.5 ms, p99 31.9 ms, none over 100 ms. Other loads can produce longer gaps. These are browser draw intervals, not measurements of physical presentation or input latency. Use `?meter` on the event machine before opening the line.
- Layout checks included 360 × 680, 390 × 844, 768 × 768, 842 × 388, 1,366 × 768 and a 32:9 browser frame. These were desktop browser checks. A physical phone or a particular monitor refresh rate is not required for judging.

The local board assumes one supervised input window per computer. Anyone with control of the device can alter local storage. Scores are recomputed from accepted inputs to reject damaged data. This is not tamper-proof tournament infrastructure.
