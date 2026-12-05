BGWiki.registerContent({
id: "magical-athlete",
en: { guide: `
# Goal
Score the most points over **4 races**. In each race, the 1st racer across the line takes the top **gold** chip and the 2nd takes the top **silver** — later races pay more.

# Setup
Track Mild side up. Stack the gold and silver chips with the **largest values at the bottom**. Shuffle the racer deck; everyone takes a die.

# Draft your team (twice)
1. Reveal **twice as many racer cards as players**.
2. Everyone rolls; highest picks first.
3. **Snake draft:** A-B-C-D-D-C-B-A → 2 racers each.
4. Repeat with a fresh row (start shifts one player left) → **4 racers each**. Each racer runs **once** per game.

# Each race
1. Everyone **secretly picks one racer**; reveal together; tokens on Start.
2. On your turn **roll your die and move** that many spaces — your **main move**.
3. **Powers trigger all the time.** "Can" powers are optional; everything else is mandatory. When several trigger at once: track spaces → current player → others clockwise.
4. The race ends **the instant the 2nd racer crosses the finish**.
5. Pay out gold/silver; remove that race's racers; **flip the track** (Mild → Wild → Mild → Wild). The racer that finished furthest behind starts the next race. Wild-track stars pay bronze 1-point chips.

# Words that matter
- **Main move** = your normal roll-and-move. Some powers only care about main moves.
- **Pass** = start a move behind someone and end ahead of them.
- **Warp** = placed on a space; not a move, doesn't pass anyone.
- **Trip** = lay your token down; skip your next main move (powers still work).
- Moving 0 spaces is not moving. Start counts as a space; past the finish doesn't.
- Infinite loop? Do it once, then stop. Rules dispute? Roll off.

# A few racers to know
Banana (trips anyone who passes her) · Coach (+1 to everyone on her space) · Gunk (others −1) · Hare (+2, but skips if alone in the lead) · Scoocher (moves 1 whenever any other power triggers) · Huge Baby (nobody can share its space) · Magician (reroll up to twice).
`},
es: {
subtitle: "Draft y carreras con poderes absurdos",
blurb: "Arma un equipo de cuatro corredores rarísimos y manda uno a cada una de las cuatro carreras, donde los poderes se encadenan en puro caos.",
players: "2–5 (6 con variante)",
guide: `
# Objetivo
Sumar más puntos en **4 carreras**. En cada carrera, el 1.º en cruzar la meta se lleva la ficha de **oro** de arriba y el 2.º la de **plata** — las carreras finales pagan más.

# Preparación
Pista por el lado Mild. Apilen las fichas de oro y plata con **los valores más grandes abajo**. Barajen el mazo de corredores; cada quien toma un dado.

# Arma tu equipo (dos veces)
1. Revelen **el doble de cartas de corredor que jugadores**.
2. Todos tiran; el más alto escoge primero.
3. **Draft en serpiente:** A-B-C-D-D-C-B-A → 2 corredores cada quien.
4. Repitan con una fila nueva (el inicio se recorre un jugador a la izquierda) → **4 corredores cada quien**. Cada corredor corre **una sola vez** por partida.

# Cada carrera
1. Cada quien **elige en secreto un corredor**; se revelan juntos; fichas en la Salida.
2. En tu turno **tira tu dado y avanza** esa cantidad — tu **movimiento principal**.
3. **Los poderes se activan todo el tiempo.** Los que dicen "puede" son opcionales; lo demás es obligatorio. Si se activan varios a la vez: casillas de la pista → jugador en turno → los demás en sentido horario.
4. La carrera termina **en el instante en que el 2.º corredor cruza la meta**.
5. Paguen oro/plata; retiren los corredores de esa carrera; **volteen la pista** (Mild → Wild → Mild → Wild). El corredor que quedó más atrás empieza la siguiente carrera. Las estrellas de la pista Wild pagan fichas de bronce de 1 punto.

# Palabras importantes
- **Movimiento principal** = tu tirada y avance normal. Algunos poderes solo se fijan en el principal.
- **Rebasar** = empezar un movimiento detrás de alguien y terminarlo delante.
- **Teletransporte** = te colocan en una casilla; no es moverse y no rebasa a nadie.
- **Tropezar** = acuesta tu ficha; te saltas tu siguiente movimiento principal (los poderes siguen funcionando).
- Moverse 0 casillas no es moverse. La Salida cuenta como casilla; lo que está pasando la meta, no.
- ¿Ciclo infinito? Háganlo una vez y paren. ¿Discusión de reglas? Tiren dados.

# Algunos corredores para conocer
Banana (hace tropezar a quien la rebase) · Coach (+1 a todos en su casilla) · Gunk (los demás −1) · Hare (+2, pero se salta si va solo a la cabeza) · Scoocher (avanza 1 cada vez que se activa otro poder) · Huge Baby (nadie puede compartir su casilla) · Magician (repite hasta dos veces).
`,
rules: `
# Componentes
Pista de doble cara (Mild Mile / Wild Wilds), fichas de puntos de trofeo de oro y roseta de plata, fichas de bronce de 1 punto, cartas y fichas de corredor, un dado por jugador.

# Preparación
1. Pista al centro, lado Mild arriba.
2. Apilen las fichas de oro y plata en orden, con el valor más grande abajo (así la primera carrera paga menos).
3. Barajen el mazo de corredores. Cada jugador toma un dado.

# Reclutamiento (draft)
1. Volteen tantas cartas de corredor como **el doble del número de jugadores**.
2. Todos tiran; el más alto escoge primero (empates: el siguiente más alto; si todos empatan, vuelvan a tirar).
3. Draft en serpiente en sentido horario: el último jugador escoge dos veces seguidas y luego se invierte el orden. Cada quien termina con 2 corredores.
4. Repitan con una fila nueva, empezando por el jugador a la izquierda del primero anterior. Cada quien termina con 4 corredores.

# La carrera
- Antes de la primera carrera, tiren para ver quién empieza.
- Cada jugador **al mismo tiempo** elige un corredor de su mano y lo revela; pongan las fichas en la Salida. Cada corredor corre una sola vez por partida.
- Los turnos van en sentido horario: tira tu dado y avanza esas casillas — tu **movimiento principal**.
- La carrera termina en el momento en que el **segundo** corredor cruza la meta. El primero en cruzar = 1.er lugar; el segundo = 2.º.

# Poderes
- Los poderes con "puede" son opcionales; los demás son obligatorios.
- Activaciones simultáneas: primero las casillas de la pista, luego el jugador en turno, luego los demás en sentido horario.
- Los poderes dejan de funcionar cuando el corredor termina o sale de la carrera, salvo que se indique otra cosa.

# Después de cada carrera
1. El 1.er lugar toma la ficha de oro de arriba; el 2.º la de plata.
2. Retiren las cartas y fichas de esa carrera.
3. Volteen la pista (orden Mild, Wild, Mild, Wild — o acuerden otro orden antes de empezar).
4. Revelen al mismo tiempo los nuevos corredores. Empieza el jugador cuyo corredor quedó más atrás (o fue eliminado primero) en la carrera anterior.
5. Las estrellas de la pista Wild dan fichas de bronce de 1 punto.

# Fin
Después de la carrera 4 gana quien tenga más puntos; los empates se comparten.

# Definiciones
- **Adelante/atrás:** más cerca de la meta = adelante. En la misma casilla = ninguno va adelante.
- **Mover vs. movimiento principal:** solo el movimiento cuenta como "moverse"; moverse 0 no es moverse.
- **Teletransporte:** te colocan en otra casilla; no es moverse y no rebasa.
- **Rebasar:** empezaste un movimiento detrás de un corredor y lo terminaste delante.
- **Tropezar:** te saltas tu siguiente movimiento principal (los poderes se siguen activando; tropezar no interrumpe el movimiento actual). Acuesta la ficha y en tu siguiente turno la paras en vez de moverte.
- **Volver a tirar:** solo cuenta la última tirada.
- Los poderes de "antes de mi movimiento principal" ocurren una vez por turno.
- La Salida cuenta como casilla; lo que está más allá de la meta no.
- **Ciclos infinitos:** se hacen una vez y se paran. Las cadenas (como Scoocher + Suckerfish) no son ciclos.
- **Discusiones:** tiren dados.

# Variantes
- **2 jugadores:** cada quien usa dos corredores y dos dados por carrera, con reglas de draft/orden ajustadas.
- **3 jugadores, corredores dobles:** cada quien elige 8 corredores y corre con 2 por carrera, moviéndolos en el orden que quiera.
`,
faq: `
# ¿Gunk impide que Lackey se active con un 6?
No. Gunk reduce el *movimiento*, no el resultado del dado, así que el 6 sí salió.

# ¿El "avanza 5" de Legs es movimiento principal?
Sí — así que Gunk y Coach lo modifican.

# ¿Scoocher se activa con las tiradas repetidas de Magician?
Sí: Scoocher avanza 1 cada vez que se activa el poder de otro corredor, incluida cada repetición, aunque no se use.

# ¿Copycat contra Huge Baby si se contradicen?
Gana el poder de Huge Baby.

# ¿Romantic con Suckerfish moviéndose juntos?
Romantic se activa una vez por cada corredor que se detiene en la casilla que cumple.

# ¿Un corredor que tropezó puede usar su poder?
Sí. Tropezar solo hace que te saltes el siguiente movimiento principal.

# Poderes de ejemplo
| Corredor | Poder (en resumen) |
|---|---|
| Alchemist | Si saca 1 o 2 en su movimiento principal → avanza 4 |
| Banana | Hace tropezar a quien la rebase |
| Blimp | +3 al movimiento principal antes de la segunda curva, −1 después |
| Centaur | Al rebasar a un corredor, ese corredor retrocede 2 |
| Cheerleader | Antes de su movimiento: el último lugar avanza 2 y ella 1 |
| Coach | Todos en su casilla (ella incluida) +1 al movimiento principal |
| Copycat | Copia el poder del líder actual |
| Dicemonger | Cualquiera puede volver a tirar una vez; él avanza 1 cuando lo hacen |
| Duelist | Al compartir casilla → duelo; el más alto avanza 2 (Duelist gana empates) |
| Flip Flop | Se salta su tirada para intercambiar lugar con otro corredor |
| Genius | Predice su tirada; si acierta, juega un turno extra |
| Gunk | Los demás corredores −1 al movimiento principal |
| Hare | +2 al movimiento principal, pero se lo salta si va solo a la cabeza |
| Huge Baby | Nadie puede compartir su casilla (salvo la Salida) |
| Hypnotist | Antes de su movimiento, teletransporta a un corredor a su casilla |
| Inchworm | Cuando otro saca 1, ese no avanza e Inchworm avanza 1 |
| Lackey | Cuando otro saca 6, Lackey avanza 2 primero |
| Leaptoad | Se salta las casillas ocupadas al moverse |
| Legs | Puede no tirar y avanzar 5 |
| Magician | Puede repetir su movimiento principal hasta dos veces (usa la última) |
| Mastermind | Predice al ganador en su primer turno; si acierta, la carrera acaba y él queda 2.º |
| Rocket Scientist | Puede avanzar el doble de su tirada y luego tropieza |
| Romantic | Avanza 2 cada vez que un corredor se detiene en una casilla con exactamente otro corredor |
| Scoocher | Avanza 1 cada vez que se activa el poder de otro corredor |
| Sisyphus | Empieza con 4 fichas; si saca 6 regresa a la Salida y pierde una ficha |
| Skipper | Cuando alguien saca 1, Skipper juega después |
| Stickler | Debe llegar exacto a la meta |
| Suckerfish | Avanza junto con los corredores que empiezan a moverse desde su casilla |
| Third Wheel | Antes de su movimiento, puede teletransportarse a una casilla con exactamente dos corredores |
`,
},
});
