# When deleting one annotation broke the browser build

**Skyclasp · Best AI-Powered Workflow Story**

[Play](https://eazyhood.github.io/skyclasp/) · [Kotlin source](flight/Flight.kt) · [Reproduce the checks](VERIFY.md)

HARRIER entered the eleventh pass 263 points behind FALCON. HARRIER hit the center. FALCON was 81 milliseconds late. That swing of 277 points let HARRIER win by 14.

The player, the crowd and anyone watching the exported recording should see the same 14-point win. How do you check all three?

![Comparing both inputs after the solo race](story/result.jpg)

## One course, two compilers

OpenAI Codex helped implement the flight rules in Kotlin and build a second way to exercise them. The [JVM judge](test/Judge.kt) emits input times, accepted taps, course details and scores. The [browser test](test/core.test.mjs) feeds the same inputs to Kotlin compiled for JavaScript. It checks each decision. An ignored second press can hide behind a correct final total.

IntelliJ IDEA 2026.3.2 supplied the Kotlin compiler for both builds. After formatting, the IDE inspector ran with the [Flight inspection profile](.idea/inspectionProfiles/Flight.xml). It suggested two cleanups.

- In `Course`, constructor values were used only to build the twelve legs. Changing the properties to plain parameters worked.
- IDEA also marked a file-level opt-in in [Bridge.kt](flight/Bridge.kt) as unnecessary. Removing it left the JVM checks green. The JavaScript build failed.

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

The JVM job compiles only `Flight.kt` and `Judge.kt`. JavaScript also compiles the bridge. Its `@JsExport` declaration needs the annotation. The fix was to restore the opt-in and keep both builds in the verification command. The same review caught a hand-written penalty in the briefing. It now reads [the Kotlin value](src/race.mjs).

## A result behind a cloud

In a two-player test, A and L were tied after eleven passes. A hit the exact center on pass 12. L pressed 50 milliseconds later. Both pilots had seen a cloud.

![The crossing with L stopped 50 milliseconds late](story/crossing.jpg)

Codex helped implement a [finish camera](src/finish.mjs) that reads the two signed times without accepting another press. The camera lifts the cloud on a copy of the approach. It omits the bank after a successful hit so either keypress can be compared against the same path. The [tests](test/finish.test.mjs) check both tapes across 3,072 gates and reconstruct the 5–4 match in the film.

## The extra screen that revived an old result

A review with Codex found a missed case. Hide the game after a match. Wait 16.95 seconds. Ask for a new spectator screen. With animation suspended, the old result went straight to the new screen. A 31-second pause had the same problem.

The [desk](src/booth.mjs) now checks for inactivity before answering an audience request. A test makes the request without ticking a single frame. The answer is the home screen, ready for the next two pilots.

Run `npm run verify` with the [toolchain](VERIFY.md). The two builds agreed on all 512 generated fixtures. The scores and timings here come from controlled tests.
