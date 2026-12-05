BGWiki.registerContent({
id: "party-panda-pirates",
en: { guide: `
# Goal
Collect the most **treasure chests** after **6 rounds**. Tie → most coins → earliest in turn order.

# Setup
1. Sea board in the middle with the **Turtle Ship** launcher at its centre; the Treasure Map above it.
2. Each player: **2 pandas**, 5 dice, a prediction token, **2 coins** and **3 party cards**.
3. On the map: a chest on spaces 1 and 2; everyone's panda on space 5.
4. Captain = whoever went to a kids' party most recently.
5. Starting with the Captain, players place party cards next to the islands until **6 cards** are out, spread evenly. (First game: use cards 1–6.)

# A round (×6)
**1. Navigation**
- From the Captain clockwise, **launch** one of your pandas with the Turtle Ship toward an island that still has a party card. (You may slide the ship around the big central circle first, without touching an island.)
- Every panda touching an island's **centre circle** earns **1 coin**.
- The Captain picks a party card from the island with the **most pandas** (ties: Captain chooses among them). Pandas come back.

**2. Pirate Prediction** — only if the card shows it: put your prediction token in front of the player you think will finish **first** (or **last**, as the card says). Right = +1 coin.

**3. Party!** — play the minigame (rules in the Navigation Log, or scan the QR code for a video). Put pandas on the **Position track** by result (eliminated players go on as soon as they're out; ties → earlier in turn order). The card leaves the game.

**4. Treasure Hunt** — from 1st place down: take your place bonus, roll a die and move on the map (skip occupied spaces).
- Reach or pass a **chest** → take it; a new chest appears on the next empty numbered space.
- End on a **red arrow** → roll: 1–2 = lose a coin.
- End on a **black arrow** or empty number → +1 coin.
- Any time: **7 coins → 1 chest**.

Pass the Captain marker left.

# Variants
- **Alternate Islands:** flip the Sea board; islands give rewards.
- **Player Powers:** each player gets a random one-shot Captain card.
`},
es: {
subtitle: "Lanzamiento de destreza + 24 minijuegos de fiesta",
blurb: "Lanza pandas desde un barco tortuga a las islas para elegir el siguiente minijuego, y luego corre por el mapa del tesoro tras los cofres.",
guide: `
# Objetivo
Juntar más **cofres del tesoro** después de **6 rondas**. Empate → más monedas → quien vaya antes en el orden de turno.

# Preparación
1. Tablero del Mar en el centro con el lanzador **Barco Tortuga** en medio; el Mapa del Tesoro arriba.
2. Cada jugador: **2 pandas**, 5 dados, una ficha de predicción, **2 monedas** y **3 cartas de fiesta**.
3. En el mapa: un cofre en las casillas 1 y 2; el panda de cada quien en la casilla 5.
4. Capitán = quien haya ido más recientemente a una fiesta infantil.
5. Empezando por el Capitán, pongan cartas de fiesta junto a las islas hasta tener **6 cartas**, repartidas parejo. (Primera partida: usen las cartas 1–6.)

# Una ronda (×6)
**1. Navegación**
- Desde el Capitán en sentido horario, **lanza** uno de tus pandas con el Barco Tortuga hacia una isla que todavía tenga carta de fiesta. (Antes puedes mover el barco dentro del gran círculo central, sin tocar ninguna isla.)
- Cada panda que toque el **círculo central** de una isla gana **1 moneda**.
- El Capitán elige una carta de fiesta de la isla con **más pandas** (empate: elige entre ellas). Los pandas regresan.

**2. Predicción pirata** — solo si la carta lo indica: pon tu ficha de predicción frente al jugador que creas que quedará **primero** (o **último**, según la carta). Si aciertas = +1 moneda.

**3. ¡Fiesta!** — jueguen el minijuego (reglas en la Bitácora de Navegación o escaneen el QR para ver un video). Pongan los pandas en el **track de Posiciones** según el resultado (los eliminados entran en cuanto quedan fuera; empates → quien vaya antes en el turno). La carta sale del juego.

**4. Búsqueda del tesoro** — del 1.er lugar hacia abajo: toma tu bonus de posición, tira un dado y avanza en el mapa (saltando casillas ocupadas).
- Llegas o pasas un **cofre** → lo tomas; aparece uno nuevo en la siguiente casilla numerada vacía.
- Terminas en una **flecha roja** → tira: 1–2 = pierdes una moneda.
- Terminas en una **flecha negra** o número vacío → +1 moneda.
- En cualquier momento: **7 monedas → 1 cofre**.

El marcador de Capitán pasa a la izquierda.

# Variantes
- **Islas alternativas:** volteen el tablero del Mar; las islas dan recompensas.
- **Poderes de jugador:** cada quien recibe una carta de Capitán al azar de un solo uso.
`,
rules: `
# Componentes
12 pandas pirata (2 por jugador), 30 dados (5 por jugador), 6 fichas de predicción, 6 cartas de capitán (variante de poderes), 24 cartas de fiesta (minijuegos), 48 cartas de mapa (para los minijuegos), 20 cofres, 56 monedas (de 1 y de 3), tablero del Mapa del Tesoro con track de Posiciones, tablero del Mar con islas, lanzador Barco Tortuga, marcador de Capitán, reloj de arena de 30 segundos, Bitácora de Navegación (reglas de todos los minijuegos), carta de referencia de variantes.

# Preparación
1. Tablero del Mar al centro con el Barco Tortuga en medio; el Mapa del Tesoro arriba.
2. Barajen las cartas de fiesta y las de mapa en mazos separados; cofres, monedas y reloj a la mano.
3. Cada jugador: 2 monedas, 3 cartas de fiesta, 2 pandas, 5 dados y una ficha de predicción de su color.
4. Mapa del Tesoro: un cofre en la casilla 1 y otro en la 2; el panda de cada jugador en la casilla 5.
5. Quien haya ido más recientemente a una fiesta infantil es el Capitán.
6. Desde el Capitán en sentido horario, cada jugador pone una carta de fiesta de su mano junto a una isla hasta tener 6 cartas junto al tablero del Mar, repartidas por igual entre las islas. Regresen a la caja las cartas sobrantes y el resto del mazo de fiesta.
- Primera partida: usen las cartas de fiesta 1–6. Después: quiten las cartas cuyo número sugerido de jugadores no coincida.

# Ronda (×6)
## Fase 1 — Navegación
- Desde el Capitán en sentido horario, cada jugador lanza uno de sus pandas disponibles con el Barco Tortuga hacia el centro de una isla que tenga carta de fiesta. Los pandas pueden compartir isla.
- El Barco Tortuga se puede reacomodar en cualquier parte dentro del gran círculo central, siempre que no toque una isla.
- Después de todos los lanzamientos, cada panda que toque el círculo central de una isla le da 1 moneda a su dueño.
- El Capitán elige una carta de fiesta de la isla con más pandas (empates: de cualquier isla empatada).
- Cada quien recupera sus pandas.

## Fase 2 — Predicción pirata
Si la carta elegida muestra predicción: desde el Capitán en sentido horario, cada jugador pone su ficha (lado de primer o último lugar, según la carta) frente a otro jugador.

## Fase 3 — ¡Fiesta!
- Lean el minijuego en la Bitácora de Navegación o escaneen el QR de la carta para ver un video, y jueguen.
- Pongan el panda de cada jugador en el track de Posiciones según su lugar final. En minijuegos de eliminación, el panda entra al track en cuanto su jugador queda fuera.
- Empates: el jugador empatado que va antes en el orden de turno obtiene el mejor lugar.
- Recuperen las fichas de predicción; cada predicción correcta gana 1 moneda.
- Regresen la carta de fiesta a la caja.

## Fase 4 — Búsqueda del tesoro
- En el orden del track de Posiciones (del 1.º al último), cada jugador toma el bonus impreso para su lugar, tira un dado y mueve su panda por las flechas. Las casillas ocupadas por otros pandas se saltan.
- Llegar a un cofre o pasarlo: tómalo y luego pon un cofre nuevo de la reserva en la siguiente casilla numerada vacía de número mayor (después del 5 sigue el 1).
- Terminar en una flecha roja: tira; con 1 o 2 pierdes 1 moneda.
- Terminar en una flecha negra o en una casilla numerada vacía: gana 1 moneda.
- Cualquier jugador puede cambiar **7 monedas por 1 cofre**, tantas veces como le alcance.
- El marcador de Capitán pasa en sentido horario; los jugadores recuperan sus pandas.

# Fin
Después de la ronda 6 gana quien tenga más cofres. Empates: más monedas, luego quien va antes en el orden de turno.

# Variantes
- **Islas alternativas:** volteen el tablero del Mar; las islas dan recompensas de la carta de variantes.
- **Poderes de jugador:** repartan a cada jugador una carta de capitán al azar, de un solo uso por partida.
`,
faq: `
# ¿Carta de capitán o marcador de Capitán?
Son cosas distintas. El marcador = primer jugador y quien elige la carta de fiesta. Las *cartas* de capitán son poderes de un uso, solo en la variante de Poderes de jugador.

# ¿Y si ningún panda cae en ninguna isla?
El reglamento no lo cubre — regla de la casa: vuelvan a lanzar, o que el Capitán elija cualquier carta de fiesta.

# ¿Pandas que se salen del tablero?
No cubierto — simplemente no cuentan como en una isla. No toquen el tablero al lanzar.

# ¿Las monedas dan puntos?
No, solo los cofres. Las monedas compran cofres (7 → 1) y desempatan.

# ¿Las casillas ocupadas que me salto cuentan para mi tirada?
Tómenlas como saltadas, no contadas.
`,
},
});
