BGWiki.registerContent({
id: "exploding-kittens",
en: { guide: `
# Goal
Be the **last player who hasn't exploded**.

# Setup
1. Take out all **Exploding Kittens** and **Defuse** cards.
2. Deal **7 cards** to each player, then give everyone **1 Defuse** (8 cards each).
3. Shuffle Exploding Kittens back in: **one fewer than the number of players**.
4. Shuffle the remaining Defuses in too (with 2–3 players use only 2 of them).
5. Deck face down in the middle.

# Your turn
1. Play **as many cards as you want** — or none — following each card's instructions.
2. **End your turn by drawing one card.**
- Drew an **Exploding Kitten**? Show it. Play a **Defuse** and secretly put the kitten back **anywhere** in the deck. No Defuse → you're out.

# The cards
| Card | What it does |
|---|---|
| **Defuse** | Saves you from a kitten; hide the kitten back in the deck |
| **Skip** | End your turn without drawing |
| **Attack** | End your turn without drawing; the next player takes **2 turns**. Attacks stack |
| **See the Future** | Look at the top 3 cards privately, put them back in order |
| **Shuffle** | Shuffle the draw pile |
| **Favor** | A player of your choice gives you a card of *their* choice |
| **Nope** | Cancel any action except a Kitten or Defuse — any time, even on others' turns. You can Nope a Nope |
| **Cat cards** | Useless alone; play them in combos |

# Combos
- **Two of a kind:** steal a random card from any player.
- **Three of a kind:** name a card; if that player has it, they must give it to you.
- **Five different cards:** take any card from the discard pile.
Any identical cards work, but they lose their normal power when used as a combo. Combos can be Noped.

# Tips
- If you were attacked, a Skip only cancels **one** of your two turns.
- Hide the kitten somewhere mean — right on top is legal.
`},
es: {
subtitle: "Ruleta rusa felina en cartas",
blurb: "Roba hasta que a alguien le salga un Gatito Explosivo — a menos que tenga un Desactivar. Salta, ataca y espía para sobrevivir.",
guide: `
# Objetivo
Ser el **último jugador que no ha explotado**.

# Preparación
1. Saquen todos los **Gatitos Explosivos** y las cartas **Desactivar**.
2. Repartan **7 cartas** a cada quien y luego denle a cada uno **1 Desactivar** (8 cartas cada quien).
3. Vuelvan a meter Gatitos Explosivos: **uno menos que el número de jugadores**.
4. Barajen también los Desactivar que sobran (con 2–3 jugadores usen solo 2).
5. Mazo boca abajo en el centro.

# Tu turno
1. Juega **todas las cartas que quieras** — o ninguna — siguiendo sus instrucciones.
2. **Termina tu turno robando una carta.**
- ¿Te salió un **Gatito Explosivo**? Enséñalo. Juega un **Desactivar** y mete el gatito en secreto **donde quieras** del mazo. Sin Desactivar → quedas fuera.

# Las cartas
| Carta | Qué hace |
|---|---|
| **Desactivar** | Te salva de un gatito; escondes el gatito de nuevo en el mazo |
| **Saltar** | Terminas tu turno sin robar |
| **Atacar** | Terminas tu turno sin robar; el siguiente jugador juega **2 turnos**. Los ataques se acumulan |
| **Ver el futuro** | Miras en secreto las 3 de arriba y las regresas en orden |
| **Barajar** | Barajas el mazo |
| **Favor** | El jugador que elijas te da una carta que *él* escoja |
| **Nope** | Cancela cualquier acción menos un Gatito o un Desactivar — en cualquier momento, incluso en turno ajeno. Se le puede hacer Nope a un Nope |
| **Cartas de gato** | Solas no sirven; se juegan en combos |

# Combos
- **Pareja:** róbale una carta al azar a cualquier jugador.
- **Trío:** di el nombre de una carta; si ese jugador la tiene, te la tiene que dar.
- **Cinco cartas distintas:** toma cualquier carta del descarte.
Sirve cualquier carta repetida, pero pierde su poder normal al usarla en combo. A los combos se les puede hacer Nope.

# Consejos
- Si te atacaron, un Saltar solo cancela **uno** de tus dos turnos.
- Esconde el gatito en un lugar bien malvado — justo hasta arriba también se vale.
`,
rules: `
# Preparación
1. Saquen todos los Gatitos Explosivos y los Desactivar.
2. Repartan 7 cartas a cada jugador y luego denle a cada uno **1 Desactivar** (8 cartas en total).
3. Vuelvan a meter Gatitos Explosivos al mazo: **uno menos que el número de jugadores**. Retiren los que sobren.
4. Metan al mazo los Desactivar restantes (en las reglas originales, solo 2 extra con 2–3 jugadores; con 4–5 todos).
5. Barajen; el mazo va boca abajo en el centro.

# Turno
- Juega cartas de tu mano a la pila de descarte y sigue sus instrucciones, tantas como quieras y en el orden que quieras.
- Termina tu turno robando la carta de arriba del mazo (salvo que una carta como Saltar o Atacar haya terminado tu turno sin robar).

# Gatitos Explosivos
Si te sale uno, enséñalo de inmediato. Si tienes un Desactivar, juégalo y luego mete el Gatito al mazo en la posición que quieras, en secreto. Si no, explotas y quedas fuera — deja el Gatito boca arriba frente a ti.

# Detalles de las cartas
- **Atacar:** tu turno termina sin robar; el siguiente jugador juega 2 turnos seguidos. Si la víctima juega un Atacar en cualquiera de esos turnos, los ataques se acumulan: el siguiente jugador debe jugar los turnos que quedaban más 2.
- **Saltar:** termina un turno sin robar. Si te atacaron, un Saltar solo termina uno de tus dos turnos.
- **Favor:** el jugador elegido escoge una carta de su mano para dártela.
- **Barajar:** baraja el mazo.
- **Ver el futuro:** mira en secreto las 3 cartas de arriba y regrésalas en el mismo orden.
- **Nope:** detiene cualquier acción excepto un Gatito Explosivo o un Desactivar. Se puede jugar en cualquier momento, incluso fuera de turno. A un Nope se le puede hacer Nope.
- **Cartas de gato** (Tacocat, Cattermelon, etc.): sin poder propio; se usan en combos.

# Combos
- **Pareja:** elige a un jugador y róbale una carta al azar.
- **Trío:** di el nombre de una carta; si el jugador la tiene, debe dártela (si no, no recibes nada).
- **Cinco cartas distintas** (cinco con títulos diferentes): toma cualquier carta del descarte.
- A los combos se les puede hacer Nope. Sirve cualquier carta igual — no solo las de gato — pero pierde su efecto normal al usarse en combo.

# Fin
Gana el último jugador vivo.
`,
faq: `
# ¿Puedo jugar una carta después de robar?
No. Robar termina tu turno.

# Atacar sobre Atacar — ¿cuántos turnos?
Se acumulan: el siguiente jugador juega los turnos que quedaban más 2 (p. ej., si te atacaron por 2 y juegas Atacar de inmediato, el siguiente juega 4, según las reglas actuales).

# ¿Puedo hacerle Nope a un Desactivar?
No. A los Desactivar y a los Gatitos Explosivos no se les puede hacer Nope.

# ¿Puedo mentir sobre dónde puse el Gatito?
No tienes que decir nada. Esconde dónde lo pusiste.

# ¿Tengo que enseñarle mi mano a quien me pide Favor?
No — tú eliges qué carta das.

# ¿Puedo usar dos Saltar como pareja?
Sí, dos cartas iguales forman pareja, pero pierden el efecto de Saltar.
`,
},
});
