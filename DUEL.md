# Skyclasp 1.2 · Wing to Wing

**One screen, two fans, about thirty seconds.** Open `skyclasp.html` from the extracted booth kit. Choose **1 v 1**. Each pilot presses their key once to signal ready. Both see the same approach, the same cloud and the same instant of crossing.

![Both pilots are tied at four flags as the final cloud hides the jet](story/duel.jpg)

## Run the station

| Left seat | Right seat | Either player |
| --- | --- | --- |
| A or tap the left half | L or tap the right half | Let each red X go by |
| Gold key, A flag | Blue key, L flag | Follow the white crossing line inside the hoop |

Use a keyboard that can register A and L together or a screen that supports two independent contacts. If only a mouse is available, try **Solo**. Test the keys at the ready screen. A single ready key cannot start the race on its own. Both players must press again during play.

Every pilot gets one attempt per pass. A closer valid hit earns one flag. Ties earn none, including two center hits within ±16 ms. One pilot pressing an X gives the flag to the other pilot. If both press the X, neither gets a flag. A press after the gate closes is ignored. The final four passes briefly hide the jet. Read the speed before it disappears.

The most flags wins. A level finish stays level. When one side registers no in-flight presses, the result is **No contest**. No separate sign-up, persistent duel history or changes to solo rankings.

## The call on pass 12

![The two timing pins and the decisive pass in an actual scripted match](story/finish-duel.jpg)

In this controlled game, the score was 4–4 before the last pass. A hit the center. L was 50 ms late. On the chart, each pin shows the first accepted press relative to the center line. The pale central strip is the perfect zone. Large errors keep their millisecond value with a chevron at the edge.

The result opens on the last change of leader or return to a tie. If there was no lead change, it selects the closest pair of valid hits, or the first pass when no pair hit together. **←** and **→** inspect all twelve gates. **Rematch** gives both pilots a new approach in the same session. **Space** on the results screen hands the booth back to the line. Inactivity resets a result after 16.9 seconds and a waiting or paused pair after 30 seconds.

## Where was the plane?

In the last cloud of the example above, the two button presses were 50 milliseconds apart. Press **R** or choose **Slow replay** from that result. A flight at one eighth speed makes the 50-millisecond interval last 400 milliseconds. Tap a control to hold the exact instant on screen for longer.

| Inspect | On the keyboard | On the screen |
| --- | --- | --- |
| Pilot’s registered tap | **A** or **L** | Gold or blue tile with its signed time |
| Center of the gate | **0** | Center tile |
| Pause, continue or restart at the end | **Space** or **R** | Playback button at bottom right |
| Different gate | **←** or **→** | Arrows at the top right |
| Result | **Esc** | Close at top left |

The crossing stays at 0 ms. A negative number means early and a positive number means late. The strip runs left to right in time. The plane can fly in either direction. The green band on a diamond pass is the ±16 ms center zone. When A and L both land inside it they tie. The planes marked X have no scoring zone. A tap on an X is always a mistake.

The review projects the original approach with the cloud and post-hit bank removed. A very early press can precede the jet’s entry into the picture. The arrow at the side indicates its direction off screen. If a pilot did not tap, that control gives the outcome and cannot jump to an invented time. The result and the two tap offsets on the optional audience board remain visible while the pilots inspect a pass.

The review opens still at center if the browser requests reduced motion. The 16.9-second handoff runs from the last action, including in review. The next pilot cannot recover a previous duel.

## One display or two

**N** on the start screen switches the day and night circuits in the same tab. The board stays in memory while the graphics change. On a machine without a usable WebGL 2 context the game offers the night circuit automatically. The control can be hidden on that machine. Open the file directly in a current browser if a preview pane blocks scripts.

Night uses the 31,000-triangle K-09 model. A small software renderer prepares 46 racing views plus the title pose, with the correct direction, surfaces and lighting. The two circuits use the same timing logic. No external model download is required.

For an audience monitor, use the optional [local server](START-HERE.md) and choose **Live board** on that computer. A single operator should control each station. Place the board, then return focus to the pilot window before arming a race. For a diamond, each pad acknowledges a press. On an X the pads stay neutral until the result so a premature tap won't give away a mistake. A duel flag appears when both inputs are in or the last eligible event has had time to arrive. The board receives only settled offsets. At the finish, both screens follow the pilot’s review arrows. Scoring and playback on the daily board remain exclusive to solo racing.

---

# Ala con ala

Extrae el kit y abre `skyclasp.html`. Elige **ES** si hace falta. En **1 v 1** cada piloto pulsa una vez para indicar que está listo. El izquierdo juega con **A** y el derecho con **L**. En una pantalla multitáctil cada persona toca su mitad. Comprueba antes que el teclado admita las dos teclas simultáneas. Con un solo ratón, elige **Solo**.

En cada cruce cuenta el primer toque de cada persona. Apunta al centro del aro. El mejor acierto gana una bandera. Si ambos se quedan a 16 ms o menos del centro, hay empate. Deja pasar las equis. Si solo uno cae en la trampa, el otro se lleva la bandera. Los últimos cuatro aviones se ocultan brevemente. Calcula el cruce por la velocidad de entrada.

Gana quien consiga más banderas. Si alguno no pulsa ni una vez en vuelo, no se declara ganador. Las flechas recorren los doce cruces y muestran qué decidió cada bandera. En la partida ilustrada llegaron al último cruce 4–4. A acertó el centro, L llegó 50 ms tarde y ganó A por 5–4. Se usaron entradas de prueba.

**Revancha** cambia el recorrido en esa sesión. **Espacio** desde los resultados devuelve el puesto al inicio. Si la pareja se va, la partida se borra a los 16,9 segundos en resultados o a los 30 segundos en espera o en pausa. Los duelos quedan fuera del registro individual.

**¿Dónde estaba el avión?** En el resultado, pulsa **R** o elige **Cámara lenta**. **A** y **L** congelan el vuelo en los respectivos toques. Si no hubo toque, la casilla solo muestra el resultado. **0** busca el centro exacto y **Espacio** pausa o reanuda. Con las flechas se cambia de cruce y con **Esc** se vuelve al resultado. La nube se despeja y el avión sigue su trayectoria de entrada. La escala siempre avanza de antes a después, incluso si el avión viaja de derecha a izquierda. Con movimiento reducido la imagen empieza detenida en el centro.

Para jugar sin WebGL, usa la luna o **N** en el inicio. El circuito cambia en la misma pestaña y se conserva la clasificación temporal. Si el navegador carece de aceleración compatible, se activa la noche automáticamente. El [marcador para el público](START-HERE.md) es opcional.
