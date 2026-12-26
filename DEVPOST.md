## Why two screens?

The person with a hand on the button gets a game. What does everyone behind them get?

Skyclasp turns the queue into a crowd. Put the flight deck in front of one fan and the live board where the line can see it. The next pilot races the best set of taps anyone has made on that computer today. No one has to sign in or type a name.

## Read the approach

Press Space or tap as the gold diamond crosses the ring. Let the three red X jets pass. A second press cannot fix an early one. In the last four passes a cloud hides the jet on its approach. You have to judge speed, anticipate the crossing and resist tapping at a decoy.

After about 30 seconds, the timing chart lets you compare each pass with the leader. The blue triangle is their tap. The gold mark is yours. Start the next turn immediately or let the game reset itself.

## A lead change inside a cloud

In the recorded keyboard test, both pilots caught nine diamonds and skipped all three decoys. HARRIER still trailed FALCON by 263 points going into pass 11.

FALCON was 81 milliseconds late there. HARRIER hit the exact center and gained 277 points. Both got full points on the last pass. The result was **8,638 to 8,624**. A glance at pass 4 explains how HARRIER almost lost it. One early tap had cost 187 points against FALCON.

These are timed test inputs on a working local board. The demonstration makes no claim about human reaction times.

## How it works at a booth

IntelliJ IDEA's bundled Kotlin compiler builds one set of rules for the browser and a JVM test harness. A flight is recorded as twelve signed offsets on a dated course. That lets the second window rebuild the score, lets another pilot challenge the leader and gives staff two angles for exporting a local video.

The 3D jet, gantry and moving cloud bank are drawn in WebGL. The marker and the jet follow the same path. The sound comes from synthesized air, engine and contact effects. Shape cues and timing feedback also work with sound off.

The short setup is one computer, a current desktop browser and an optional second monitor. The booth ZIP runs on localhost with Node.js. The scoreboard works without venue Wi-Fi. Practice, flights with no inputs and interrupted races stay out of the rankings.

## What had to be fixed

An IDE inspection suggested removing a Kotlin annotation. The JVM tests never compile the browser bridge. The JavaScript build caught the missing opt-in at `@JsExport`. Keeping both builds in a single check caught that mistake. A later two-window test caught a different problem. A paused flight could look ranked to the audience. Both screens now announce that it is unranked. A separate check exercised 3,000 simulated turns. The two-window browser test included a full run with the local server stopped.

The [workflow story](https://github.com/EazyHood/skyclasp/blob/main/AI_SHOWCASE.md) shows the inspection, the compiler diagnostic and the cross-platform checks. The [test guide](https://github.com/EazyHood/skyclasp/blob/main/VERIFY.md) includes the scoring breakdown and a two-screen walkthrough.

## Tools and credits

This is a new, AI-assisted project. OpenAI Codex helped develop and test the game, write the code and prepare the demonstration and documentation. OpenAI image generation supplied the static mountain background. The jet, gate, cloud shader, interface, rules and effects were created for Skyclasp. Library and font licenses are listed in the [credits](https://github.com/EazyHood/skyclasp/blob/main/CREDITS.md).
