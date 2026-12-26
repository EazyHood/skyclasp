# Checking Skyclasp

## A two-minute acceptance test

Use a recent desktop browser with WebGL 2. Open the [flight deck](https://eazyhood.github.io/skyclasp/?lang=en). The public build does not require credentials. For the local installation, use [the booth guide](START-HERE.md).

1. Click **Live board**. Put the audience window beside the game, return focus to the game and start a race. Keep both windows visible.
2. At the first gold diamond, hit Space as it reaches the middle of the hoop. Tap twice on the next pass. Check that only the first press scores. Skip the X symbols. Follow the speed into the last four clouds.
3. Check the score on both screens. Press **Next pilot** and play again. Compare your signed timing offsets with the previous leader using the arrows. Replay and exit. The number of ranked runs must not increase when replaying.
4. Start a flight and press **P** or switch tabs. Resume. Both screens should distinguish the unranked flight. An abandoned pause returns to the front after 30 seconds. Finish screens reset after 16.9 seconds without interaction.
5. To test recovery, close the spectator window and open it again. With local storage enabled, reload the main window. The current day's best scores should survive. Try **Practice**. It has no cloud cover and cannot displace a ranked flight.

## Reproduce the engine checks

The full suite runs 30 automated tests. The original build used Node.js 24.16.0, npm 11.13.0, Microsoft OpenJDK 21.0.11, IntelliJ IDEA 2026.3.2 (IU-263.9005.84) and the bundled Kotlin 2.4.10 compiler on Windows. The project asks for no IDE login or cloud service at runtime. For a development rebuild, install the matching compiler and JDK. Set `JAVA_HOME`, put its `bin` directory on PATH, and set either `KOTLIN_HOME` to the compiler directory containing `bin` and `lib/kotlin-stdlib-js.klib` or `IDEA_HOME` to the IDE installation. Start in the repository root.

```sh
npm ci
npm run verify
```

The command builds a JVM judge, runs it, compiles the game engine for JavaScript and exercises both targets. A shorter `npm test` uses the committed engine but skips the cross-target comparison until `npm run kotlin` has created the local fixtures. If changing Kotlin, always run the full check. The generated runtime lives in `src/engine/flight.mjs`. The static site is in `docs/`.

| Check | Outcome |
| --- | --- |
| JVM judge | 12,000 numeric seed cases, 48,000 runs, 138,979 sampled test presses |
| Ranked duration in that sample | 28,758 to 30,128 ms, including the countdown |
| JVM and JavaScript | Course data, accepted offsets and final totals match for all 512 emitted fixtures |
| Handoff and storage | 3,000 successive simulated turns, including practice and abandoned runs, and a separate 10,000-entry board test |
| Replay history | Historical top-eight comparisons after a leader falls out of the top 18, including ties and repeated reloads across 420 entries |
| Web build | Content hash over ten offline assets, CSS and HTML references, and the worker cache list |
| Optional single-file experiment | Static checks for syntax, licenses and embedded assets only. Use the served build or booth ZIP for play. |

The seeds exercise the numeric generator, including values outside a real calendar. These are program tests. There was no live event or user study.

## Browser checks

The game was exercised in Microsoft Edge on Windows with timed keyboard inputs, pointer controls and two local views. The recorded race uses the local December 25, 2026 course. New dates give different approaches. None of these scores is preloaded for visitors.

| Pass | FALCON 01 | HARRIER 01 |
| --- | ---: | ---: |
| 04 | 14 ms late, +1,000 | 62 ms early, +813 |
| After 10 | 6,901 | 6,638 |
| 11 | 81 ms late, +723 | Exactly on time, +1,000 |
| 12 | 11 ms early, +1,000 | 2 ms late, +1,000 |
| Final | **8,624** | **8,638** |

- In a separate two-view check, an interrupted flight showed **Sin puesto** with zero entries. The next two runs finished at 7,218 and 8,630. The public board showed the same scores, order and pass comparison. Replaying left the count at two. In a subsequent test with the local game server stopped, KITE finished at 7,844, 794 points below HARRIER. Both views showed the same total and kept the three placements on handoff.
- The worker cache was tested by stopping the local HTTP server and reloading from the same address. A full flight, a second spectator window, reset and a 720p export worked with the server stopped. Both 1080p60 camera exports of HARRIER were decoded separately. Each contained 3,278 frames with stereo AAC. A browser can choose WebM on other machines.
- In a timed run with the optional recorder on, the draw meter sampled 1,640 intervals. Median 16.0 ms, p95 21.5 ms, p99 31.9 ms, none over 100 ms. Other loads can produce longer gaps. These are browser draw intervals, not measurements of physical presentation or input latency. Use `?meter` on the event machine before opening the line.
- Layout checks included 360 × 680, 390 × 844, 768 × 768, 842 × 388, 1,366 × 768 and a 32:9 browser frame. These were desktop browser checks. A physical phone or a particular monitor refresh rate is not required for judging.

The local board assumes one supervised input window per computer. Anyone with control of the device can alter local storage. Scores are recomputed from accepted inputs to reject damaged data. This is not tamper-proof tournament infrastructure.
