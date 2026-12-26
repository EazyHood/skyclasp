# Skyclasp credits

Skyclasp is an original game by EazyHood, developed with OpenAI Codex. The project used AI assistance throughout design, implementation, testing, copy and release preparation. The original distribution is available under the [MIT license](LICENSE), subject to the separate notices below.

## What is on screen

The aircraft, engine internals, markings, ring, masts, animated approach, trail, scoring display and audience graphics are built in code for this game. OpenAI image generation provided the alpine sky and mountain backdrop in `assets/kestrel-basin.png`. The renderer samples this still for reflections. The cloud that occludes a pass is a separate volume rendered in a shader. The in-game sounds come from generated noise, oscillators and filters synchronized to flight events. There is no recorded song, sampled sound pack or third-party game footage.

The public screenshots and demonstration use the working browser game and timed keyboard tests. Callsigns are assigned by the program. They do not represent named people. Every replay comes from game inputs.

## Included software

[The combined notices](docs/credits.txt) travel with the playable edition. Source versions are pinned in the repository lockfile. Font files are bundled locally.

| Component | Use | License and source |
| --- | --- | --- |
| Three.js 0.188.0 | WebGL geometry and lighting | [MIT](https://www.npmjs.com/package/three/v/0.188.0) |
| Kotlin 2.4.10 | Generated JavaScript includes Kotlin runtime code | [Apache 2.0](https://github.com/JetBrains/kotlin) with notice |
| Mediabunny 1.66.8 | Optional browser recording and MP4 output | MPL 2.0, [unmodified library source](https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz) |
| Barlow Condensed | Display lettering | [Barlow Project Authors](https://github.com/jpt/barlow), SIL OFL 1.1 |
| Space Grotesk | Interface and guidance | [Space Grotesk Project Authors](https://github.com/floriankarsten/space-grotesk), SIL OFL 1.1 |
| JetBrains Mono | Race data | [JetBrains Mono Project Authors](https://github.com/JetBrains/JetBrainsMono), SIL OFL 1.1 |

IntelliJ IDEA and its Kotlin compiler were used for development. Node.js runs the local server and tests. esbuild produces the browser bundles. These tools are not included in the booth ZIP. No analytics or advertising SDK is included.
