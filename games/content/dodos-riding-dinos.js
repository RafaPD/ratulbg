BGWiki.registerContent({
id: "dodos-riding-dinos",
en: { guide: `
# Goal
A race. At the end of the round in which someone completes the lap, the racer **furthest past the finish line** wins. Tie → most cards in hand → shared win.

# Setup
1. Pick a track (inner lane for 5–6 players, outer for 4 or fewer).
2. Everyone takes a racer; the fastest real-life runner gets the first-player marker.
3. Line up behind the finish: last two players on the 1st hex behind it, next two on the 2nd, the rest on the 3rd.
4. Deal **6 Movement cards** each. Projectiles and dice within reach.

# Your hand is your energy
- **Damage = discard that many cards** (you choose).
- **0 cards** → at the end of that turn, **go back 3 hexes and draw 5**.
- No hand limit.

# A round
**1. Scheming (simultaneous)** — everyone picks a **Normal** or **Aggressive** card face down; reveal together. If **2 or more Aggressive** cards appear (3+ with 6 players), those players are **enraged**: their Aggressive effects are cancelled (speed still counts).

**2. Running (first player, then clockwise)**
1. Move your card's **Speed**.
2. Anyone may play **Reaction** cards (even on others' turns).
3. Resolve your card's effect (unless cancelled), then discard it.

**3. End of round**
1. End-of-round powers.
2. The **leader moves 1** hex.
3. Everyone else **draws 1** card.
4. Empty hands recover (back 3, draw 5). Pass the first-player marker left.

# Projectiles — the fun part
| Item | How to throw | Who it hits |
|---|---|---|
| **Meteorite** | Drop it from ~30 cm | Everything it touches (you too) |
| **Egg** | Flick with one finger from your hex | Everything it touches |
| **Banana** | Elbow on the table, wrist-only throw | Everything it touches (you too) |
| **Feather** | Toss from your open palm | Only the first racer it touches |
| **Log** | Roll it off your open hand | Everything it touches |
Each hit deals the damage printed on the card.

# Block & Megablock
Reaction cards that cancel a card's **effect** — never its Speed.

# Special tracks
Volcano flames (enter only with an exact move), iceberg shortcuts (roll 4–6 to take them), sky ramps (flick an egg to land on the far side). See Full rules.
`},
es: {
subtitle: "Carreras de karts con destreza y proyectiles",
blurb: "Elige en secreto cartas de movimiento, corre con dodos montados en dinos y avienta plátanos, huevos y meteoritos a tus rivales.",
guide: `
# Objetivo
Es una carrera. Al final de la ronda en que alguien completa la vuelta, gana el corredor **que haya llegado más lejos pasando la meta**. Empate → más cartas en mano → victoria compartida.

# Preparación
1. Elijan una pista (carril interior para 5–6 jugadores, exterior para 4 o menos).
2. Cada quien toma un corredor; quien corra más rápido en la vida real recibe el marcador de primer jugador.
3. Fórmense detrás de la meta: los dos últimos jugadores en el 1.er hexágono detrás de ella, los dos siguientes en el 2.º, el resto en el 3.º.
4. Repartan **6 cartas de Movimiento** a cada quien. Proyectiles y dados a la mano.

# Tu mano es tu energía
- **Daño = descarta esa cantidad de cartas** (tú eliges cuáles).
- **0 cartas** → al final de ese turno, **retrocede 3 hexágonos y roba 5**.
- No hay límite de mano.

# Una ronda
**1. Maquinar (todos a la vez)** — cada quien elige una carta **Normal** o **Agresiva** boca abajo; se revelan juntas. Si salen **2 o más Agresivas** (3+ con 6 jugadores), esos jugadores quedan **furiosos**: se cancelan sus efectos agresivos (la velocidad sí cuenta).

**2. Correr (primer jugador y luego en sentido horario)**
1. Avanza la **Velocidad** de tu carta.
2. Cualquiera puede jugar cartas de **Reacción** (incluso en turno ajeno).
3. Resuelve el efecto de tu carta (si no se canceló) y descártala.

**3. Fin de ronda**
1. Poderes de fin de ronda.
2. El **líder avanza 1** hexágono.
3. Todos los demás **roban 1** carta.
4. Las manos vacías se recuperan (retroceden 3, roban 5). El marcador de primer jugador pasa a la izquierda.

# Proyectiles — lo más divertido
| Objeto | Cómo se lanza | A quién le pega |
|---|---|---|
| **Meteorito** | Suéltalo desde unos 30 cm | A todo lo que toque (a ti también) |
| **Huevo** | Dale un golpecito con un dedo desde tu hexágono | A todo lo que toque |
| **Plátano** | Codo en la mesa, lanzando solo con la muñeca | A todo lo que toque (a ti también) |
| **Pluma** | Lánzala desde la palma abierta | Solo al primer corredor que toque |
| **Tronco** | Rúedalo desde tu mano abierta | A todo lo que toque |
Cada golpe hace el daño impreso en la carta.

# Bloqueo y Megabloqueo
Cartas de Reacción que cancelan el **efecto** de una carta — nunca su Velocidad.

# Pistas especiales
Llamas del volcán (solo se entra con movimiento exacto), atajos del iceberg (tira 4–6 para tomarlos), rampas del cielo (lanza un huevo para aterrizar del otro lado). Más detalles en Reglas completas.
`,
rules: `
> [!NOTE]
> Resumen basado en una transcripción del reglamento oficial. Los efectos de cada carta vienen impresos en las cartas.

# Componentes
2 tableros de doble cara (4 pistas, cada una con carril interior y exterior), 64 cartas de Movimiento (Normales, Agresivas y de Reacción), 16 cartas de Potenciador, 12 cartas de Corredor con miniaturas, 2 dados, fichas de proyectil (plátano, huevo, meteorito, pluma, tronco), marcador de primer jugador.

# Preparación
1. Tablero al centro; elijan carril interior (5–6 jugadores) o exterior (≤4).
2. Cada quien toma una carta de Corredor y su miniatura. Con menos de 3 jugadores, agreguen corredores Retadores (ver variantes).
3. Quien corra más rápido en la vida real toma el marcador de primer jugador.
4. En sentido antihorario desde el último jugador, pongan los corredores detrás de la meta: los dos últimos en el primer hexágono detrás de ella, los dos siguientes en el segundo, los demás en el tercero.
5. Repartan 6 cartas de Movimiento a cada quien; el resto es el mazo.

# Estructura de la ronda
## Fase de maquinación
- Al mismo tiempo, cada quien elige una carta **Normal** o **Agresiva** y la pone boca abajo (las de Reacción no se pueden elegir). Se revelan juntas.
- Si se revelan dos o más cartas Agresivas (tres o más con 6 jugadores), sus dueños quedan **furiosos**: los efectos de esas cartas se cancelan esta ronda (su Velocidad sí cuenta).

## Fase de carrera
Desde el primer jugador en sentido horario, cada quien:
1. Avanza la Velocidad de su carta.
2. Cualquier jugador puede jugar cartas de Reacción (incluso fuera de su turno) y las descarta.
3. Resuelve el efecto de su carta si no se canceló.
4. Descarta la carta jugada.
5. Si se quedó sin cartas, se **recupera** al final del turno: retrocede 3 hexágonos y roba 5.

## Fin de ronda
1. Resuelvan las habilidades de "fin de ronda" desde el primer jugador en sentido horario.
2. El **corredor líder** avanza 1 hexágono.
3. Todos los demás roban 1 carta (empezando por el primer jugador, o el de su izquierda si él es el líder).
4. Quien no tenga cartas se recupera (retrocede 3, roba 5).
5. El marcador de primer jugador pasa a la izquierda.

# Daño y cartas
- Recibir X de daño = eliges y descartas X cartas.
- Si un efecto hiciera más daño que las cartas que tienes, ese efecto de daño se cancela; si dañan a un corredor que tiene menos cartas que el daño, descarta todo y se recupera al final del turno.
- Sin límite de mano. Mazo vacío → barajen el descarte.
- Los efectos de "robar" toman una carta al azar sin ver, salvo que diga otra cosa.

# Bloqueo y Megabloqueo
Cartas de Reacción que cancelan el *efecto* de cualquier carta de Movimiento (incluso otro Bloqueo). Nunca cancelan la Velocidad ni pueden deshacer un proyectil/dado ya lanzado o un daño ya descartado.

# Proyectiles
Antes de lanzar puedes acomodar tu corredor dentro de su hexágono. Todos menos la Pluma hacen el daño de la carta a cada corredor que golpean.
- **Meteorito:** sostenlo a unos 30 cm del tablero y suéltalo; todo corredor que toque recibe el golpe — incluido el tuyo.
- **Huevo:** aparta los corredores de tu hexágono, pon el huevo ahí y dale un golpecito con un dedo (sin apoyar el pulgar).
- **Plátano:** codo en la mesa, antebrazo levantado, lanza solo con la muñeca; también te puede pegar.
- **Pluma:** ponla en tu palma a unos 30 cm de la orilla de la mesa y lánzala en arco; solo golpea al primer corredor que toque.
- **Tronco:** sostenlo en el puño arriba de tu corredor, abre la mano para que ruede sobre ella, con los dedos tocando a tu corredor.

# Habilidades de corredor
Acuerden antes de empezar si se usan. Al activarse, el dueño elige resolverla antes, durante o después de la carta que la activó. Las simultáneas se resuelven en sentido horario desde el primer jugador.

# Fin de la carrera
Al final de cualquier ronda en que al menos un corredor haya completado la vuelta, gana el que esté más lejos pasando la meta. Empates: más cartas en mano; si sigue, se comparte.

# Pistas
- **Isla Dodino:** sin hexágonos especiales.
- **Cielo Boreal (rampas de cristal):** para cruzar, lanza un huevo desde la rampa hacia los hexágonos de aterrizaje (con huellas); cada intento cuesta 1 de movimiento. Si atinas, pon tu corredor ahí y sigue. Si fallas todos: recibe 2 de daño y ve al hexágono de huella más chica, o detente en la rampa.
- **Volcán Ignis (llamas):** solo entras a una llama con movimiento exacto (nunca hacia atrás). Si terminas en una: toma cualquier carta del descarte (**Cenizas**) o haz 1 de daño a todos los corredores a 2 hexágonos (**Bolas de fuego**).
- **Iceberg Polaria (atajos):** al caer en una señal de atajo, tira un dado: 4–6 tomas el atajo; 1–3 recibes 1 de daño y sigues el camino normal. La nieve profunda del carril interior resta 1 a la Velocidad de las cartas.

# Modo Copa (4 carreras)
Isla Dodino → Volcán Ignis → Iceberg Polaria → Cielo Boreal. 1.º: 2 Fans; 2.º: 1 Fan; 3.º–6.º: roban una carta de Potenciador (boca arriba, sin límite). Quien gana una carrera empieza la siguiente. Gana quien tenga más Fans (empates: Potenciadores sin usar, luego cartas en mano).

# 1–2 jugadores: Retadores
Agreguen corredores Retadores (dos con 1 jugador, uno con 2). Cada ronda revelen la carta de arriba de la mano de cada Retador: Normal → Velocidad + modificador azul; Agresiva → Velocidad × modificador rojo y, si no está furioso, todos los demás reciben 2 de daño; Reacción → tira tantos dados como su valor verde y avanza eso. Los Retadores ignoran efectos, habilidades y hexágonos especiales, y se recuperan robando 6.

# Derby de 8 jugadores
Equipos de dos (jugadores 1 y 5, 2 y 6…); los jugadores 1–4 corren en el carril interior y 5–8 en el exterior. Si ambos compañeros juegan el mismo tipo de carta → los dos +1 hexágono. Se necesitan cinco cartas Agresivas para enfurecer. Fin de ronda: el líder de cada carril +2 hexágonos, el 2.º +1 y roba 1, los demás roban 2.
`,
faq: `
# ¿Mi propio meteorito o plátano me puede pegar?
Sí.

# Regresaron al corredor que ya había cruzado la meta, ¿termina la carrera?
No, la carrera sigue.

# No tengo cartas para la Maquinación
Retrocede 3 hexágonos y roba 5.

# ¿Una carta con Velocidad 0 o negativa?
Simplemente no te mueves.

# ¿Cuántos corredores caben por hexágono?
Sin límite.

# ¿Volver a tirar un dado reactiva habilidades?
No.

# ¿Puedo jugar Reacciones en el turno de otro?
Sí, las Reacciones se juegan en cualquier turno.

# ¿Y si un corredor se cae o sale volando del tablero?
El reglamento no lo cubre — vuelve a pararlo en el hexágono donde estaba.
`,
},
});
