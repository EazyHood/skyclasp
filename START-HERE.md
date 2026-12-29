# Skyclasp · Event desk / Puesto del evento

## One screen, no installation

Open **skyclasp.html** in the extracted 1.2 kit. Choose **Solo** or **1 v 1**. The [duel guide](DUEL.md) covers controls and decisions. Use the moon button or **N** at the start to change circuits in the same tab. On a machine with no usable hardware context, the default display falls back to night. Use the A and L keys to check both sides before admitting a pair.

## Offline station with optional second screen

1. Unzip the whole booth archive. Use a computer with Node.js 22+ already installed and a current desktop browser with Canvas 2D. No npm install is necessary.
2. Open a terminal inside the extracted directory. Run `node tools/serve.mjs` and leave the terminal open. The server listens only on this computer.
3. Visit [the flight deck](http://127.0.0.1:5482/skyclasp/). If using an audience monitor, click **Live board** to open its window. Drag it onto the second monitor. If popups are blocked, open [the audience board](http://127.0.0.1:5482/skyclasp/?wall&lang=en) in a separate window of the same browser profile.
4. Put the game window in front, keep both windows visible, and check that the board follows a practice flight. Keep one game window per station. Separate computers and browser profiles have separate scores. No venue Wi-Fi or inbound firewall rule is needed.
5. To close, exit both windows and press **Ctrl+C** in the terminal.

The [hosted game](https://eazyhood.github.io/skyclasp/) needs one successful visit before you go offline. Wait for **Ready offline**. Private windows, disk cleanup or browser policies may evict saved data. Keep the unzipped copy for an event. Hosted and local builds use different origins and therefore different standings.

## Controls

| Intent | Control |
| --- | --- |
| Start a solo race | Solo, Space or Enter |
| Start a duel | 1 v 1. A and L or independent touches in the two halves. Each player presses once to arm the countdown. |
| Switch day or night | N or the moon or sun at the start. Keeps the board and switches in the same tab. |
| Catch a diamond in solo | Click or tap in the play area, Space or Enter |
| Skip a decoy | Let the X pass without pressing |
| Pause or resume | P or the pause control. A pause, hidden tab or long mid-flight interruption removes the run from ranking. |
| Practice | Practice on the start screen. Slower jets, no cloud, no rank. |
| Inspect results | Arrow keys or the chevrons on the chart |
| Inspect a finished duel | R opens the selected pass. A and L jump to recorded presses, 0 to center, Space to play or pause, Esc back to the result. |
| See the same solo run | Replay. Blue triangles mark the prior leader’s taps. |
| Hand off | Next pilot or Space. The results close after 16.9 s of inactivity. An abandoned pause closes after 30 s. |
| Sound, fullscreen, language | M, F, EN / ES. Fullscreen also depends on browser support. |

If the daylight renderer is interrupted during play, the station holds the flight and prepares the night view. Resume with Space. The normal 30-second pause timeout still applies. A resumed solo race is unranked.

In solo, the first press per pass counts. A center hit within ±16 ms earns 1,000. Hits at the outer edge earn 300. An X costs 450 even when the running total displayed is zero. The displayed score always floors at zero. The course is seeded by the local calendar day. The top 18 flights and number of entries are kept on that browser for the active day, along with the timing records needed to reconstruct their previous top eight. The monitor shows the top eight where space permits. There is no identity check or remote anti-cheat. This is a friendly supervised station.

## Operator checks

- Use the [frame meter](http://127.0.0.1:5482/skyclasp/?meter). Use a separate browser profile to rehearse with both monitors visible. Normal races in meter mode count. It measures intervals between game draws, not monitor refresh. [Light mode](http://127.0.0.1:5482/skyclasp/?quality=light) reduces the 3D workload. Use the normal game URL during competition.
- **Scores in memory** means this browser has blocked or exhausted storage. The board still works during the session if BroadcastChannel is available. Reloading may lose those results. Keep the same browser profile and origin all day.
- The [replay desk](http://127.0.0.1:5482/skyclasp/?desk&lang=en) reads a snapshot of the saved board. Refresh for new flights. Pick a flight and angle, choose quality, then **Create replay** and **Download**. The video includes synthesized effects. It never uploads automatically. Save wanted films before the local day changes. Export between sessions to spare the graphics card.
- The optional [live capture](http://127.0.0.1:5482/skyclasp/?capture) records the game canvases and their own audio until you stop, the game returns to the start and settles, or 70 s elapse. It does not record the desktop, microphone or a player’s face. Start it from the home screen. A saved replay is preferable for smooth 60 fps videos. Both video tools require a compatible browser encoder and available memory. Start with 720p on modest equipment.
- Do not move the clock during play. The first new race after a date change uses a new course and board. Keep one input station per board. There is no cross-device sync.

## Una sola pantalla

Extrae el kit 1.2 y abre **skyclasp.html**. Elige **ES** para jugar en español. El modo individual se llama **Solo**. Para dos personas selecciona **1 v 1** y pulsa A a la izquierda y L a la derecha. También puedes usar dos toques independientes. Al terminar el duelo, pulsa **R** para ver un cruce a cámara lenta. **A** y **L** van al instante de cada toque, **0** al centro, **Espacio** reproduce o pausa y **Esc** vuelve al resultado. La [guía de duelos](DUEL.md) explica las banderas. La luna o **N** cambian el circuito en la misma pestaña. Sin WebGL compatible, el juego elige la noche.

## Puesto sin internet con segundo monitor opcional

1. Extrae todo el ZIP. En un equipo con Node.js 22 o posterior y un navegador de escritorio con Canvas 2D, abre una terminal dentro de la carpeta extraída y ejecuta `node tools/serve.mjs`. Deja la terminal abierta. La aplicación funciona en el propio equipo.
2. Entra a [la cabina en español](http://127.0.0.1:5482/skyclasp/?lang=es). Si usas un segundo monitor, pulsa **Marcador** y mueve allí la ventana. Si el navegador bloquea la ventana, abre [el marcador](http://127.0.0.1:5482/skyclasp/?wall&lang=es) en otra ventana del mismo perfil. Mantén las dos visibles y una sola cabina de juego por equipo.
3. Pulsa **Solo**. Con un toque o la barra espaciadora, atrapa el rombo dorado al cruzar el aro. Deja pasar las equis. Cuenta el primer intento de cada cruce. El centro da 1.000 puntos, el borde 300 y pulsar una equis resta 450. En los últimos cuatro cruces, anticipa la trayectoria cuando el avión entre en la nube.
4. Las flechas permiten comparar cada cruce con el líder. **Siguiente** entrega la cabina al otro jugador. También se reinicia sola. La práctica, las partidas interrumpidas y las rondas sin pulsaciones quedan fuera de la clasificación.
5. Si aparece **Resultados temporales**, deja la ventana abierta. Para conservar el ranking se necesita almacenamiento local disponible. El marcador guarda los 18 mejores vuelos del día y los tiempos necesarios para reconstruir los ocho puestos anteriores de cada uno. Usa otro perfil para los ensayos. Cada equipo, perfil y dirección web tiene su propia tabla.
6. En **Cómo jugar → Vídeos**, elige el vuelo y la cámara, crea el vídeo y descárgalo antes de cambiar de día. Se requiere un navegador con codificador compatible. El archivo queda en el equipo. Para cerrar, sal de las ventanas y presiona **Ctrl+C** en la terminal.

También puedes usar [la versión web](https://eazyhood.github.io/skyclasp/?lang=es). Cárgala con internet y espera a que indique **Disponible sin conexión** antes de desconectar la red.
