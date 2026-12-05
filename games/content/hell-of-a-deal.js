BGWiki.registerContent({
id: "hell-of-a-deal",
en: { guide: `
# Goal
Co-op Texas Hold'em against Hell's bosses: **4 Minions → Nick Hauss → The Devil Himself**. Each player plays their own hand **against the Boss**, never against each other. You win if at least one player beats The Devil.

# Setup in brief
- Community board; Favor, Curse and standard decks shuffled. Temptation tokens on 0. 4 Devilish Offering tokens ready.
- **1 Soul per player** in the Souls pot.
- Boss stack: 4 Minions (first game: Dedly Aloor, Eenie Meanie, Miss Fortune, Demona), then Nick Hauss, then a random Devil Himself.
- Each player: a mat with **7 chips**, and 1 secret Favor card. Dealer button to someone.

# A round
1. **Reveal the Boss** — read its rule and its printed **minimum hand**.
2. **Resolve Curses** (not round 1).
3. **Deal:** you get **3** hidden cards; the Boss gets **2**.
4. **Four betting steps** — Pre-flop → Flop (3 cards) → Turn (1) → River (1). Burn one card face up before each deal. At each step everyone still in must **bet one chip** or **fold** (no checking). After betting you may play Favor cards.
5. **Showdown:** make your best 5-card hand using **one or two** of your hidden cards + the board. The Boss uses the better of its real hand (at least one hidden card) or its printed minimum.
6. **Compare** each player against the Boss: beat it = win; lose = penalties; exact tie = push (nothing happens).

# Your chips (one per betting step)
| Chip | Bonus when you bet it | Penalty if you lose |
|---|---|---|
| Earn a Soul (×2) | +1 Soul to the pot if you win | 1 Temptation |
| Heal | Any player −1 Temptation | 2 Temptation |
| Devilish Offering | Use a shared Offering (peek at a Boss card, dig 2 cards, swap, take from discard) | 2 Temptation |
| Draw a Favor | Draw a Favor (hold max 3) | a Curse |
| Reveal 2 | Show 2 of your cards | a Curse |
| Wild | Counts as any chip (pay 1 Temptation now) | a Curse |
**Folding** counts as losing: all your bet chips' penalties + roll the Bones die.

# Losing to a Boss
Minion: **−2 Souls** per losing player. Nick / Devil: **−4 Souls** each — if the pot can't pay, the team loses.

# Temptation & Curses
- Temptation track 0–10 with barriers at 5 and 10 (healing can't go back past one you crossed). **Two players at 10 = team loses.**
- Max 3 Curses each; Curses activate next round.

# Table talk
Only public info (board, discard pile, revealed cards). Vague vibes are fine ("feeling good"); specifics about hidden cards are not.
`},
es: {
subtitle: "Texas Hold'em cooperativo contra los jefes del Infierno",
blurb: "Hagan equipo en la mesa de póker, superen la mano de cada jefe demoníaco y hagan trampa para salir — pero cada trampa tiene su precio.",
guide: `
# Objetivo
Texas Hold'em cooperativo contra los jefes del Infierno: **4 Esbirros → Nick Hauss → El Mismísimo Diablo**. Cada jugador juega su propia mano **contra el Jefe**, nunca entre ustedes. Ganan si al menos un jugador vence al Diablo.

# Preparación rápida
- Tablero común; barajen los mazos de Favores, Maldiciones y la baraja normal. Fichas de Tentación en 0. Las 4 fichas de Ofrenda Diabólica listas.
- **1 Alma por jugador** en el bote de Almas.
- Pila de Jefes: 4 Esbirros (primera partida: Dedly Aloor, Eenie Meanie, Miss Fortune, Demona), luego Nick Hauss y luego un Diablo al azar.
- Cada jugador: un tapete con **7 fichas** y 1 carta de Favor secreta. El botón de repartidor para alguien.

# Una ronda
1. **Revelen al Jefe** — lean su regla y su **mano mínima** impresa.
2. **Resuelvan Maldiciones** (no en la ronda 1).
3. **Repartan:** tú recibes **3** cartas ocultas; el Jefe **2**.
4. **Cuatro pasos de apuesta** — Pre-flop → Flop (3 cartas) → Turn (1) → River (1). Antes de cada reparto se quema una carta boca arriba. En cada paso, todos los que siguen deben **apostar una ficha** o **retirarse** (no se puede pasar). Después de apostar puedes jugar cartas de Favor.
5. **Enfrentamiento:** arma tu mejor mano de 5 con **una o dos** de tus cartas ocultas + la mesa. El Jefe usa lo mejor entre su mano real (con al menos una carta oculta) o su mínimo impreso.
6. **Comparen** a cada jugador contra el Jefe: superarlo = ganas; perder = castigos; empate exacto = empate (no pasa nada).

# Tus fichas (una por paso de apuesta)
| Ficha | Beneficio al apostarla | Castigo si pierdes |
|---|---|---|
| Ganar un Alma (×2) | +1 Alma al bote si ganas | 1 de Tentación |
| Curar | Cualquier jugador −1 de Tentación | 2 de Tentación |
| Ofrenda Diabólica | Usa una Ofrenda compartida (ver una carta del Jefe, revisar 2 cartas, intercambiar, tomar del descarte) | 2 de Tentación |
| Robar un Favor | Robas un Favor (máx. 3 en mano) | una Maldición |
| Revelar 2 | Enseñas 2 de tus cartas | una Maldición |
| Comodín | Cuenta como cualquier ficha (pagas 1 de Tentación ya) | una Maldición |
**Retirarse** cuenta como perder: castigos de todas tus fichas apostadas + tiras el dado de Huesos.

# Perder contra un Jefe
Esbirro: **−2 Almas** por cada jugador que pierde. Nick / Diablo: **−4 Almas** cada uno — si el bote no alcanza, pierde el equipo.

# Tentación y Maldiciones
- Track de Tentación de 0 a 10 con barreras en 5 y 10 (curarte no te regresa más allá de una barrera que ya cruzaste). **Dos jugadores en 10 = pierde el equipo.**
- Máximo 3 Maldiciones cada quien; se activan en la siguiente ronda.

# Plática en la mesa
Solo información pública (mesa, descarte, cartas reveladas). Comentarios vagos sí ("me siento bien"); detalles de cartas ocultas, no.
`,
rules: `
> [!NOTE]
> Resumen basado en una transcripción del reglamento oficial y una reseña publicada. El texto exacto de Jefes y Favores viene en las cartas — el texto de la carta manda sobre esta página.

# Componentes
Baraja de 52 cartas, 35 cartas de Favor, 16 de Maldición, 14 de Jefe (10 Esbirros, Nick Hauss, 3 versiones del Mismísimo Diablo), 4 juegos de fichas (7 cada uno), 4 tapetes de jugador, tapetes de mesa común, botón de repartidor, 4 fichas de Ofrenda Diabólica, fichas de Alma (de 1 y de 6), 4 fichas de Tentación, dado de Huesos.

# Preparación
1. Mesa común; mazos de Favor y Maldición barajados boca abajo; baraja normal barajada.
2. Ficha de Tentación de cada jugador en **0**.
3. Las cuatro fichas de Ofrenda Diabólica por el lado de "lista".
4. **1 Alma por jugador** en el bote de Almas; el resto es la reserva.
5. Pila de Jefes: cuatro Esbirros (primera partida sugerida, de arriba hacia abajo: Dedly Aloor, Eenie Meanie, Miss Fortune, Demona), luego Nick Hauss y luego un Diablo boca abajo al azar. En partidas posteriores pueden elegir Esbirros libremente.
6. Cada jugador toma un tapete y su juego de fichas (las 2 de Ganar un Alma apiladas en su espacio).
7. A cada jugador 1 carta de Favor boca abajo (la ve en secreto).
8. Botón de repartidor para el anfitrión / quien haya jugado póker más recientemente.

# Avance de Jefes
- Cada ronda se enfrenta al Jefe de arriba. Un Esbirro se descarta después de una ronda **le hayan ganado o no**.
- Nick Hauss y el Mismísimo Diablo se quedan hasta que **al menos un jugador les gane**.

# Secuencia de la ronda
1. **Revelen al Jefe** — lean sus reglas; fíjense en su **mano por defecto (mínima)** impresa en el centro.
2. **Resuelvan Maldiciones** — volteen las Maldiciones boca abajo y apliquen (no con el primer Jefe).
3. **Repartan** — 3 cartas boca abajo a cada jugador; 2 al Jefe salvo que se indique otra cosa.
4. **Pasos de apuesta**, empezando a la izquierda del repartidor; cada jugador actúa completo antes del siguiente:
   - **Pre-flop:** apuesta una ficha o retírate.
   - Quema 1 carta **boca arriba** al descarte público y reparte el **Flop** (3). Apuesta o retírate.
   - Quema y reparte el **Turn** (1). Apuesta o retírate.
   - Quema y reparte el **River** (1). Apuesta o retírate.
   - Después de apostar en un paso, puedes jugar las cartas de Favor que quieras (pagando su precio). Los Favores con icono **Instantáneo** se juegan en cualquier momento.
5. **Enfrentamiento:** cada jugador que sigue arma su mejor mano de 5 usando **una o dos** cartas ocultas más las comunes (nunca las tres, salvo que un Favor lo permita). El Jefe usa la mejor entre: su mejor mano con al menos una carta oculta, o su mano por defecto impresa. La mano por defecto es fija — nunca se combina con las cartas de la mesa.
6. **Comparen** cada jugador contra el Jefe por separado: más fuerte gana, más débil pierde. Los desempates de póker normales aplican; un empate que no se rompe es **empate (push)**: sin premio ni castigo y no cuenta como vencer al Jefe. Un Jefe con su mano por defecto no tiene cartas de desempate.
7. **Cobren** premios/castigos según las fichas, paguen Almas por las derrotas y luego **Limpieza**: descarten Maldiciones activas, volteen las Ofrendas, reinicien fichas y pasen el botón de repartidor.

# Apuestas y fichas
- Apostar = pasar una ficha no usada de tu tapete a tu zona de Apuesta. Una ficha por paso de apuesta (máx. 4 por ronda), salvo que un efecto diga otra cosa. Cada ficha una vez por ronda.
- Cada ficha tiene un beneficio al frente (al apostarla) y un castigo atrás (solo si pierdes la mano).
- No se mueve dinero — las fichas solo afectan Almas, Tentación y Maldiciones.

## Las fichas
- **Ganar un Alma** (×2): si ganas → +1 Alma al bote. Si pierdes → 1 de Tentación.
- **Curar:** baja 1 la Tentación de cualquier jugador (sin cruzar una barrera que ya pasó). Si pierdes → 2 de Tentación.
- **Ofrenda Diabólica:** usa una de las cuatro Ofrendas compartidas (cada una una vez por ronda, cualquiera la puede usar). Si pierdes → 2 de Tentación.
  - Revela una de las cartas ocultas del Jefe (se queda boca arriba).
  - Mira las 2 cartas de arriba del mazo, quédate 1 en tu mano y descarta la otra boca arriba.
  - Intercambia una de tus cartas (incluso un Favor) con un jugador que acepte — sin decir cuál.
  - Toma una carta del descarte a tu mano.
- **Robar un Favor:** roba un Favor (máx. 3 en mano; si tendrías 4, descarta). Si pierdes → una Maldición boca abajo.
- **Revelar 2 cartas:** pon dos de tus cartas (de juego o Favor) boca arriba en tu tapete — se vuelven información pública. Si pierdes → una Maldición.
- **Comodín:** cuenta como cualquier ficha; pagas 1 de Tentación al instante. Si pierdes → una Maldición.

## Retirarse
Retirarse cuenta como perder: volteas todas las fichas de tu zona de Apuesta para aplicar sus castigos y luego tiras el dado de **Huesos** (resultados: robar un Favor, 1 de Tentación o una Maldición).

# Tentación
- Track de 0 a 10 con **barreras de fuego en 5 y 10**: Curar no te puede regresar más allá de una barrera que ya cruzaste.
- En 10 ya nunca bajas de 10. Toda Tentación que recibirías la asigna el equipo a otros jugadores.
- **Dos jugadores en 10 = pierde el equipo.**

# Maldiciones
- Se reciben boca abajo; se activan en el paso de Resolver Maldiciones de la siguiente ronda.
- Máximo 3 Maldiciones (activas + boca abajo). Una 4.ª se vuelve 1 de Tentación.
- Las Maldiciones activas se descartan en la Limpieza.

# Almas
- Perder contra un Esbirro: −2 Almas por jugador que pierde (si el bote se vacía, no hay más castigo).
- Perder contra Nick Hauss o el Diablo: −4 Almas por jugador que pierde — si no pueden pagar, el equipo pierde.

# Comunicación
- Nunca reveles ni insinúes cartas ocultas (tus cartas, Favores sin revelar, cartas del Jefe que viste en secreto).
- Nada de hablar de la fuerza exacta de tu mano; los comentarios generales sí se valen.
- La información pública — mesa, descarte, cartas reveladas — se puede comentar libremente.

# Ranking de manos
Normal: Escalera real > Escalera de color > Póker > Full > Color > Escalera > Tercia > Dos pares > Par > Carta alta. El As puede ser alto o bajo. Con efectos comodín se puede hacer **Quintilla** (la mejor posible).

# Jefes (ejemplos)
- **Dedly Aloor** (por defecto 10-9-8-7-6): puedes robar cartas extra tomando 1 de Tentación por cada una; si no, Dedly también roba una.
- **Eenie Meanie:** nadie puede usar el valor de la carta más alta de la mesa.
- **Jack Potts:** después de cada revelación común, volteen 3 cartas; las que coincidan con un valor de la mesa se apilan sobre ella.
- **Miss Fortune:** cada Favor que juegues te da una Maldición boca abajo.
- **Demona:** cada corazón en la mesa obliga a tomar 1 de Tentación o retirarse; quien se quede puede apostar dos fichas en el siguiente paso.
- **The Boatman:** un valor de Peaje boca arriba no se puede usar sin pagar 1 Alma por carta.
- **Red Jack:** un mini-blackjack (pasarte de 21 = Tentación + Maldición; exactamente 21 = +1 Alma).
- **Nick Hauss:** recibe 3 cartas ocultas, todas usables; no se puede curar; perder cuesta 4 Almas.
- **El Mismísimo Diablo:** 3 cartas ocultas, todas usables; se descartan los Favores ya robados; **no se puede retirar**; perder cuesta 4 Almas.
`,
faq: `
# ¿Los jugadores compiten entre sí?
No. Cada uno compara solo contra el Jefe, así que varios pueden ganar o perder en la misma ronda.

# ¿Puedo pasar sin apostar?
No. Cada paso de apuesta es apostar una ficha o retirarse.

# Un empate — ¿le ganamos al Jefe?
No. El empate no da premio ni castigo y no cuenta como vencer a Nick o al Diablo.

# ¿Puedo usar mis tres cartas ocultas?
Solo si un Favor lo permite. Normalmente una o dos.

# La mano por defecto del Jefe es Q-Q-10-10 y hay una Reina en la mesa — ¿full?
No. La mano por defecto es fija y nunca se combina con las cartas comunes.

# Me retiré después de apostar dos fichas. ¿Qué pasa?
Aplican los castigos de ambas fichas y luego tiras el dado de Huesos.

# Estoy en 10 de Tentación y me toca más
Te quedas en 10; el equipo decide qué otros jugadores la reciben — toda se tiene que asignar.

# Nuestra primera partida fue brutal — ¿algún consejo?
Una reseña comenta que la editorial sugirió un inicio más amable (The Brothers Dreadful, The Boatman, Demona, Burnie) para reimpresiones; úsenlo si su copia trae esos Esbirros.
`,
},
});
