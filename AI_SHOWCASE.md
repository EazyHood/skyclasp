# The warning a race could not afford to lose

**Skyclasp · Best AI-Powered Workflow Story**

[Play the game](https://eazyhood.github.io/skyclasp/) · [Inspect the shared rules](flight/Flight.kt) · [Run the checks](VERIFY.md)

A pilot presses a key near the center of the ring. A spectator sees the lead change. Later, someone exports the race as a film. All three views have to agree, even when the computer was busy drawing a cloud at the instant of the press.

Consider a test flight on the local board. HARRIER entered pass 11 trailing FALCON by 263 points. HARRIER hit 0 milliseconds. FALCON had pressed 81 milliseconds late. That made a 277-point difference, just enough to take the lead. Both earned 1,000 on the last pass. Without a reproducible trace that 14-point win is just a number.

![HARRIER and FALCON on the same pass](story/result.jpg)

## One rulebook, two targets

OpenAI Codex helped turn the game design into Kotlin, a browser renderer and a test harness. IntelliJ IDEA 2026.3.2 was the JetBrains tool in this workflow. Its bundled Kotlin compiler builds [the course and scoring model](flight/Flight.kt) for both JVM and JavaScript. The browser runs the compiled model directly. A recording stores a day and twelve signed offsets. The wall and the film each reconstruct the race independently.

The useful place to aim AI was the seam between those targets. Instead of writing the expected score into each browser test, Codex helped build [a small JVM judge](test/Judge.kt) that emits input times, course details, accepted taps and scores. The [browser-engine test](test/core.test.mjs) feeds those input times to the JavaScript build. It checks the intermediate decisions too. An ignored second press can hide behind a correct total.

## What the IDE caught

The IDEA formatter processed all three Kotlin files. Running the IDEA inspector with the [Flight profile](.idea/inspectionProfiles/Flight.xml) exposed two different kinds of cleanup.

- **Remove a property.** The `Course` constructor needs its arguments while building the twelve legs. It does not need to keep them as fields. Making them plain parameters resolved the `CanBeParameter` inspection.
- **Keep an annotation.** In the JVM-oriented module, IDEA considered the file-level opt-in in [Bridge.kt](flight/Bridge.kt) redundant. The JVM checks still passed after the removal because they compile only `Flight.kt` and `Judge.kt`. The JavaScript compiler also builds the bridge. With warnings promoted to errors it stopped at `@JsExport`.

```text
error: warnings found and -Werror specified
flight\Bridge.kt:5:2: warning: this declaration needs opt-in.
```

Two excerpts from the inspection XML, with project-relative filenames, show the difference.

```xml
<!-- flight/Flight.kt, original inspection -->
<problem_class id="CanBeParameter" severity="WARNING" attribute_key="WARNING_ATTRIBUTES">Constructor parameter is never used as a property</problem_class>
<!-- flight/Bridge.kt, after cleanup -->
<problem_class id="UnnecessaryOptInAnnotation" severity="WEAK WARNING" attribute_key="INFO_ATTRIBUTES">Unnecessary '@OptIn' annotation</problem_class>
```

The annotation is back. The exporter needs it. Another inspection flagged symbols called from JavaScript. Checking the actual callers uncovered a separate problem. The briefing had a handwritten penalty even though Kotlin already exposed it. The briefing now [reads the rule from Kotlin](src/race.mjs), with a regression test covering 240 course variations.

## What can be checked

Run `npm run verify` with the toolchain in [Verification](VERIFY.md). The JVM run exercises four input patterns across 12,000 numeric seeds. The two builds agree on 512 generated cases. The test suite also checks handoff, replay and audience scores. These are automated checks. The recorded flight is a timed input test, and there is no estimate here of hours saved or players trained.
