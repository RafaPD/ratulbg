BGWiki.registerContent({
id: "slay-the-spire",
en: { guide: `
# Goal
Climb the Spire together and beat the **Act III boss** (or Act IV if you gather all 3 keys). **If any player reaches 0 HP, everyone loses.**

# Setup in brief
- Each player picks a character (Ironclad, Silent, Defect, Watcher): starter deck, card-reward deck and rare deck (shuffled), cubes at **Energy 3, Block 0, max HP**.
- Act I decks out (don't shuffle the summons deck). Random Act I map with tokens; random boss face down on the boss icon; boot at the bottom.
- **Neow's Blessing:** each player takes the red reward and picks one of three blue options. Solo: also gold + the Loaded Die relic.

# The climb
Move the boot up one connected room at a time:
**Encounter** (fight) · **Elite** (harder fight, relic) · **Event (?)** · **Campfire** (Rest: heal 3, or Smith: upgrade a card) · **Treasure** (relic) · **Merchant** (buy cards/relics/potions, remove a card) · **Boss**.

# A combat round
**Players' turn (everyone at once)**
1. Energy back to **3**, Block to **0**, draw **5** cards.
2. **Roll the die once** — it sets the intent of every die-based enemy this round.
3. Play cards, potions and abilities in any order. Talk it through together!
4. End of turn: end-of-turn effects, then discard your hand (Retain cards stay; Ethereal cards are exhausted).

**Enemies' turn** — enemy block clears; rows act from the top, left to right; the **boss acts last**. Each enemy attacks the player **in its own row**.

**Targeting:** you may target **any** enemy, in any row. "ALL enemies" hits one row **plus the boss**.

# Tokens
| Token | Effect | Max |
|---|---|---|
| Block | Prevents damage; resets each turn | 20 |
| Strength | +1 damage per hit | 8 |
| Vulnerable | Doubles a hit's damage, then −1 token | 3 |
| Weak | −1 damage per hit, then −1 token | 3 |
| Poison | Lose 1 HP per token at end of the players' turn (ignores Block) | 30 total |
| Shiv | A free 1-damage attack | 5 |
| Miracle | +1 Energy | 5 |
Weak + Vulnerable on the same attack **cancel**: neither applies, remove one of each.

# Rewards after a fight
Gold · a **card** (reveal 3 from your reward deck, add 1 or skip) · maybe a **potion** (max 3) · elites/treasure give **relics** · bosses give a rare card and a **boss relic**. Only potions can be traded between players.

# Between Acts
Heal to full, swap in the next Act's decks and map. You can save and stop between Acts.
`},
es: {
subtitle: "Roguelike cooperativo de construcción de mazos",
blurb: "Suban juntos la Aguja: armen sus mazos, elijan su camino y venzan al jefe de cada Acto. Si alguien cae, pierden todos.",
time: "45 min por Acto",
guide: `
# Objetivo
Suban juntos la Aguja y venzan al **jefe del Acto III** (o del Acto IV si juntan las 3 llaves). **Si cualquier jugador llega a 0 de vida, todos pierden.**

# Preparación rápida
- Cada jugador elige personaje (Ironclad, Silent, Defect, Watcher): mazo inicial, mazo de recompensas y mazo de raras (barajados), cubos en **Energía 3, Bloqueo 0 y vida máxima**.
- Mazos del Acto I (no barajen el mazo de invocaciones). Mapa del Acto I al azar con sus fichas; jefe al azar boca abajo en el icono de jefe; la bota hasta abajo.
- **Bendición de Neow:** cada quien toma la recompensa roja y elige una de tres opciones azules. En solitario: también oro y la reliquia Loaded Die.

# La escalada
Suban la bota una sala conectada a la vez:
**Encuentro** (pelea) · **Élite** (pelea difícil, reliquia) · **Evento (?)** · **Hoguera** (Descansar: cura 3, o Herrería: mejora una carta) · **Tesoro** (reliquia) · **Mercader** (compra cartas/reliquias/pociones, quita una carta) · **Jefe**.

# Una ronda de combate
**Turno de los jugadores (todos a la vez)**
1. Energía de vuelta a **3**, Bloqueo a **0**, roba **5** cartas.
2. **Tiren el dado una sola vez** — define la intención de todos los enemigos que dependen del dado esta ronda.
3. Jueguen cartas, pociones y habilidades en cualquier orden. ¡Platíquenlo entre todos!
4. Fin de turno: efectos de fin de turno y luego descarten la mano (las cartas con Retener se quedan; las Etéreas se agotan).

**Turno de los enemigos** — se quita el bloqueo enemigo; las filas actúan de arriba hacia abajo, de izquierda a derecha; **el jefe actúa al final**. Cada enemigo ataca al jugador **de su propia fila**.

**Objetivos:** puedes atacar a **cualquier** enemigo, de cualquier fila. "TODOS los enemigos" golpea una fila **más el jefe**.

# Fichas
| Ficha | Efecto | Máx. |
|---|---|---|
| Bloqueo | Evita daño; se reinicia cada turno | 20 |
| Fuerza | +1 de daño por golpe | 8 |
| Vulnerable | Duplica el daño de un golpe y luego −1 ficha | 3 |
| Débil | −1 de daño por golpe y luego −1 ficha | 3 |
| Veneno | Pierde 1 de vida por ficha al final del turno de los jugadores (ignora el Bloqueo) | 30 en total |
| Shiv | Un ataque gratis de 1 de daño | 5 |
| Milagro | +1 de Energía | 5 |
Débil + Vulnerable en el mismo ataque **se anulan**: no aplica ninguno y se quita una de cada.

# Recompensas tras una pelea
Oro · una **carta** (revela 3 de tu mazo de recompensas y agrega 1 o ninguna) · a veces una **poción** (máx. 3) · élites/tesoros dan **reliquias** · los jefes dan una carta rara y una **reliquia de jefe**. Solo las pociones se pueden intercambiar entre jugadores.

# Entre Actos
Cúrense por completo y cambien a los mazos y el mapa del siguiente Acto. Pueden guardar la partida y parar entre Actos.
`,
rules: `
# Componentes
4 tableros de jugador y miniaturas (Ironclad, Silent, Defect, Watcher), mapas de Acto, tablero del mercader, tablero de vida, dado, bota; mazos de encuentro, élite, invocación, evento, estado, aturdimiento, Bendición de Neow y jefe para cada Acto; 381 cartas de jugador; reliquias, reliquias de jefe y pociones; fichas y cubos. Las cartas de Ascensión empiezan bloqueadas.

# Preparación
1. Cada jugador elige un personaje: tablero, miniatura, **mazo inicial**, **mazo de recompensas de cartas** y **mazo de raras** (baraja cada uno).
2. En tu tablero, cubos en Energía 3, Bloqueo 0 y la vida en el valor impreso más alto.
3. Preparen los mazos del Acto I (encuentro, élite, evento, reliquia, poción, reliquia de jefe, aturdimiento, estado, maldición). **No barajen el mazo de invocaciones.**
4. Elijan al azar un mapa del Acto I; barajen sus fichas boca abajo en los espacios oscuros/claros correspondientes y volteen.
5. Jefe del Acto I al azar boca abajo en el icono de jefe; la bota hasta abajo.
6. **Bendición de Neow:** cada jugador saca una, toma la recompensa roja y elige una de tres opciones azules.
7. En solitario: además, oro y la reliquia de solitario **Loaded Die**.
8. Preparen el primer encuentro (usen las cartas de "¡1er Encuentro!").

Nuevo Acto: cambien a los mazos de ese Acto, mapa y jefe nuevos, todos **se curan por completo** y se rebarajan los mazos de recompensas (incluidas las cartas descartadas; las raras no se barajan).

# Salas del mapa
- **Encuentro:** cada jugador saca un encuentro para su fila.
- **Élite:** saquen una; las élites ocupan la fila de abajo; todos reciben las recompensas.
- **Evento:** una carta; cada jugador resuelve su propia elección. Opciones entre corchetes amarillos: cada jugador elige una.
- **Hoguera:** cada jugador **Descansa** (cura 3) o hace **Herrería** (mejora una carta).
- **Tesoro:** cada jugador gana una reliquia.
- **Mercader:** 3 reliquias y 3 pociones en el tablero; cada jugador revela 3 cartas de su mazo de recompensas; la reliquia de arriba a la izquierda cuesta 1 de oro menos; una eliminación de carta por jugador por visita.
- **Jefe:** derrótenlo para terminar el Acto; todos reciben las recompensas.

# Combate
## Disposición
Cada jugador tiene una fila de enemigos. Los jefes no están en una fila: cuentan como presentes en todas las filas y van a la derecha. Los enemigos con barra verde de invocación ponen sus invocaciones en juego al inicio del combate (al azar entre invocaciones del mismo nombre).

## Turno de los jugadores (todos a la vez)
1. **Inicio:** Energía a 3, Bloqueo a 0, roba 5 (sin límite de mano; baraja el descarte cuando haga falta). **Tiren el dado una vez** para la ronda (primero las habilidades que cambian el dado). Resuelvan efectos de inicio de turno / de combate / reliquias de dado.
2. **Jugar:** cartas, pociones y habilidades en cualquier orden. Para jugar una carta: paga su costo, elige objetivos, resuélvela de arriba hacia abajo y luego límpiala (al descarte / Poder en juego / pila de Agotadas). Las activaciones esperan a que termine la carta.
3. **Fin:** efectos de fin de turno en cualquier orden y luego descarta tu mano.

## Turno de los enemigos
1. Se quita el bloqueo enemigo.
2. Los enemigos actúan desde la fila de arriba, de izquierda a derecha; los jefes (y los que "actúan al final") al último.
3. Los enemigos con patrón de cubo deslizan su cubo.

## Patrones de intención
- **Único:** la misma acción cada turno.
- **Dado:** hacen la acción junto al resultado del dado de esta ronda.
- **Cubo:** el cubo empieza en el espacio de arriba; cada turno hacen la acción junto a él y luego baja; al llegar abajo regresa al espacio rojo más alto (las acciones grises no se repiten).
Los jefes con modos (p. ej. Guardian) solo usan las acciones del modo actual.

## Objetivos
Los jugadores pueden atacar a cualquier enemigo. Los efectos de área golpean a todos los enemigos de una fila y siempre incluyen al jefe. Los enemigos atacan al jugador de su fila; sus efectos de área golpean a todos los jugadores.

## Fin del combate
Cuando todos los enemigos mueren (y no hay invocación pendiente al morir): efectos de fin de combate → recompensas (las del encuentro, del enemigo de la fila donde terminó el combate; las de élite/jefe, para todos) → poderes, descarte y pila de agotadas regresan a tu mazo; las cartas de estado/aturdimiento regresan a sus mazos → se reinician Bloqueo/Energía, pierdes todas las fichas menos el oro, Defect pierde sus Orbes, Watcher pasa a Neutral. Los jugadores pueden cambiar de fila antes de la siguiente pelea.

# Palabras clave
- **Bloqueo:** evita daño 1 a 1 (máx. 20). No evita "pierde X de vida".
- **Fuerza:** +1 de daño por golpe por ficha (máx. 8). Los enemigos también pueden tener.
- **Vulnerable** (máx. 3): el daño de cada golpe se duplica (después de la Fuerza); luego se quita una ficha. Los ataques de varios golpes quitan una ficha al terminar todo el ataque.
- **Débil** (máx. 3): cada golpe hace 1 menos; luego el atacante quita una ficha (una por ataque).
- **Débil + Vulnerable juntos:** no aplica ninguno; se quita una de cada.
- **Varios golpes:** todos al mismo objetivo; Fuerza/Débil/Vulnerable aplican a cada uno.
- **Agotar:** sale por el resto del combate. **Retener:** se queda en la mano. **Etérea:** se agota si sigue en la mano al final del turno.
- **Aturdimiento (Daze):** pon una carta de Aturdimiento encima de tu mazo. **Estado:** usa solo el efecto que coincide con el icono del enemigo que la dio; va a tu descarte. **Injugable:** si te obligan a jugarla, solo se descarta.
- **Escrutar X:** mira las X de arriba, descarta las que quieras y regresa las demás en orden.
- **Energía:** máx. 6. Las cartas de costo X se pueden jugar por 0.

## Mecánicas de cada personaje
- **Ironclad:** sinergias de Fuerza y Agotar; la vida más alta.
- **Silent — Veneno:** fichas sobre los enemigos; al final del turno de los jugadores pierden 1 de vida por ficha (ignora el Bloqueo; nunca baja). Máx. 30 entre todos los enemigos. **Shivs:** fichas (máx. 5) — cada una es un ataque separado de 1 de daño que puedes usar cuando podrías jugar una carta; no son cartas. ¿Sin fichas? Haz el daño de inmediato o renuncia.
- **Defect — Orbes:** Canalizar pone un cubo de Orbe en un espacio vacío (amarillo Relámpago, azul Escarcha, morado Oscuridad); si están llenos, primero Evoca uno. Evocar quita el Orbe que elijas y aplica su efecto (los espacios no tienen orden). Relámpago/Escarcha tienen efectos de fin de turno.
- **Watcher — Milagros** (máx. 5): gástalos en cualquier momento por +1 de Energía (puedes pasar de 6 si lo gastas de inmediato). **Posturas:** empiezas en Neutral; no puedes entrar a la postura en la que ya estás. Salir de **Calma** = +2 de Energía. **Ira** = +1 de daño por golpe, pero recibes 1 de daño al final del turno si sigues en Ira.

# Recompensas
Tómalas en cualquier orden y omite las que quieras; las pociones se pueden intercambiar entre jugadores fuera del combate — nada más.
- **Carta:** revela 3 de tu mazo de recompensas y agrega 1 o ninguna (las demás al fondo). El Golden Ticket agrega a la elección la rara de arriba.
- **Rara:** revela 3 del mazo de raras.
- **Poción:** máx. 3 (2 en Ascensión 4).
- **Reliquia / Reliquia de jefe:** las de jefe revelan una por jugador + 1 (3 en solitario); cada jugador puede tomar una.
- **Oro:** puede pagar la compra de otro jugador.
- **Quitar / Mejorar / Transformar** (Transformar: quita una carta que no sea Maldición y agrega la de arriba de tu mazo de recompensas).

# Acto IV
Requiere las tres llaves al terminar el Acto III: **Rubí** (todos renuncian a actuar en una Hoguera), **Zafiro** (todos renuncian a una reliquia en un tesoro/mercader), **Esmeralda** (venzan a la Élite Ardiente). El mapa del Acto IV viene en la carta del jefe.

# Ascensión
Se desbloquea la A1 al vencer a un jefe del Acto II (Acto III en solitario). Cada nivel agrega un modificador e incluye los anteriores: 1 élites más difíciles · 2 −1 de vida máxima · 3 eventos más difíciles · 4 límite de 2 pociones · 5 maldición Ascender's Bane · 6 solo curas 4 tras los jefes · 7 encuentros más difíciles · 8 quitar cartas cuesta 4 · 9 empiezas dañado · 10 jefes más difíciles · 11 Acto IV más difícil · 12 élites más difíciles · 13 doble jefe del Acto III.

# Ganar, perder y guardar
- **Ganan:** al vencer al jefe final al que estén jugando.
- **Pierden:** en el momento en que **cualquier** jugador llega a 0 de vida.
- **Opcional — La Última Resistencia:** si un jugador muere en una pelea de jefe, los demás siguen; si alguien sobrevive, el Acto cuenta como superado, pero no pueden seguir.
- **Guardar:** entre Actos, guarden el mazo/reliquias/pociones/oro de cada jugador y continúen después.

# Variantes
Escalada Diaria (dos modificadores al azar) · Partida Personalizada · Inicio Rápido (empezar en el Acto II+) · Turnos Secuenciales (la fila 1 primero; el dado se tira una vez por ronda) · Elige tu Reliquia (el grupo elige entre una reliquia por jugador).
`,
faq: `
# ¿Puedo atacar a un enemigo de la fila de otro jugador?
Sí, puedes atacar a cualquier enemigo. Solo los enemigos atacan dentro de su propia fila.

# ¿El dado se tira por cada jugador?
No — una vez por ronda, y ese resultado mueve a todos los enemigos que dependen del dado.

# ¿El Bloqueo detiene "pierde vida"?
No. Solo se bloquea el daño.

# ¿Y si se me acaban las fichas (p. ej. de Veneno)?
El efecto se ignora (los Shivs sí se pueden hacer como daño inmediato).

# Murió el invocador — ¿se van sus invocaciones?
No, se quedan en el combate.

# ¿Buffer contra varios golpes?
Buffer aplica a cada golpe por separado.

# ¿Copias de cartas (Burst, Double Tap…)?
Las copias no cuestan, usan la X de la original y Vulnerable/Débil les afectan por separado. Las copias no se pueden copiar, y solo un efecto de "jugar varias veces" aplica a una carta.

# ¿Me obligan a jugar una carta que no se puede jugar (Clash, etc.)?
El efecto se ignora y la carta se descarta.

# ¿Cartas de otros personajes?
Funcionan normal usando sus fichas (los límites se comparten). Si así ganas Orbes o Posturas, recibes la reliquia Prismatic Shard.

# ¿Podemos intercambiar cartas u oro?
Solo pociones (fuera del combate). El oro sí puede pagar la compra de otro.
`,
},
});
