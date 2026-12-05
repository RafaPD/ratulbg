BGWiki.registerContent({
id: "death-may-die",
en: { guide: `
# Goal
Each game = one **Episode** (map + tasks) + one **Elder One** (boss). **Disrupt the ritual** by completing the episode's tasks → the Elder One is summoned and becomes attackable → **defeat its Final Stage**.

# You lose if
- Anyone **dies or goes insane before** the Elder One is summoned; or
- **Everyone** is dead/insane after it's summoned; or
- The **Progression token** reaches the end of the Summoning track.

# Setup in brief
1. Elder One figure at the start of the Summoning track; its Stage cards in order.
2. Build the Episode's map. Shuffle its 8 Mythos cards with the Elder One's 8 (16-card deck). Discovery cards face down.
3. Place enemies/tokens as the Episode says.
4. Each player: board, figure, markers on skill level 1 and at the left of the wound, stress and sanity tracks; 1 **Insanity** card face up.

# Your board
- **Wounds** → skull = dead. **Stress** → spend to reroll. **Sanity** → goes down; at the end you're insane.
- **Insanity thresholds:** each time sanity reaches one, your Insanity card triggers, you **level up a skill**, and some give a **permanent extra die**. Sanity loss stops at each threshold.

# Your turn
**1. Take 3 actions** (repeats allowed)
| Action | Effect |
|---|---|
| **Run** | Up to 3 spaces. Enemies in the space you leave **follow you**. Leaving Fire: take its Fire tokens. |
| **Attack** | One enemy in your space. Each success = 1 wound. |
| **Rest** | Only in a **safe** space (no enemies): heal 3 total of stress/wounds. |
| **Trade** | Items/companions with investigators in your space. |
| **Episode actions** | The 2 actions printed on the Episode card. |

**2. Draw a Mythos card** and resolve it top to bottom (enemy moves, summons, summoning symbols).

**3. Investigate or fight:** in a safe space draw a **Discovery** card (items, companions, choices); otherwise **every enemy in your space attacks you**.

**4. End of turn:** your effects → roll **Fire** (1 die per token) → if the Mythos discard shows **3 summoning symbols**, the Elder One advances and the discard is reshuffled → summoning check → Elder One effects.

# Dice
Roll **3 black dice** + any green bonus dice.
- ★ **Success** — 1 wound / 1 success.
- **Elder Sign** — only used by skills and cards.
- **Tentacle** — lose 1 sanity, on **every** roll (attacking, defending, anything). Green dice have no tentacles.
- **Reroll:** take 1 stress per die.

# The Elder One
Can't be damaged until the ritual is disrupted. Once on the map it attacks anyone who **ends their turn in its space**, rolling dice from every revealed Stage. Beat each Stage's health to reveal the next; beat the Final Stage to win.
`},
es: {
subtitle: "Cooperativo de episodios para repartir golpes a monstruos · Temporadas 1–3",
blurb: "Los investigadores se vuelven locos a propósito para hacerse más fuertes, interrumpen el ritual y luego le dan con todo a un Primigenio.",
guide: `
# Objetivo
Cada partida = un **Episodio** (mapa + tareas) + un **Primigenio** (jefe). **Interrumpan el ritual** cumpliendo las tareas del episodio → el Primigenio es invocado y ya se le puede atacar → **derroten su Etapa Final**.

# Pierden si
- Alguien **muere o enloquece antes** de que invoquen al Primigenio; o
- **Todos** mueren/enloquecen después de la invocación; o
- La **ficha de Progresión** llega al final del track de Invocación.

# Preparación rápida
1. Figura del Primigenio al inicio del track de Invocación; sus cartas de Etapa en orden.
2. Armen el mapa del Episodio. Barajen sus 8 cartas de Mitos con las 8 del Primigenio (mazo de 16). Cartas de Descubrimiento boca abajo.
3. Coloquen enemigos/fichas como indica el Episodio.
4. Cada jugador: tablero, figura, marcadores en el nivel 1 de sus habilidades y a la izquierda de los tracks de heridas, estrés y cordura; 1 carta de **Locura** boca arriba.

# Tu tablero
- **Heridas** → calavera = muerto. **Estrés** → se gasta para repetir dados. **Cordura** → baja; al final, enloqueces.
- **Umbrales de locura:** cada vez que tu cordura llega a uno, se activa tu carta de Locura, **subes una habilidad** y algunos dan un **dado extra permanente**. La pérdida de cordura se detiene en cada umbral.

# Tu turno
**1. Haz 3 acciones** (se pueden repetir)
| Acción | Efecto |
|---|---|
| **Correr** | Hasta 3 espacios. Los enemigos del espacio que dejas **te siguen**. Si sales del Fuego, tomas sus fichas de Fuego. |
| **Atacar** | A un enemigo en tu espacio. Cada éxito = 1 herida. |
| **Descansar** | Solo en un espacio **seguro** (sin enemigos): cura 3 en total entre estrés y heridas. |
| **Intercambiar** | Objetos/compañeros con investigadores en tu espacio. |
| **Acciones del episodio** | Las 2 acciones impresas en la carta de Episodio. |

**2. Roba una carta de Mitos** y resuélvela de arriba hacia abajo (movimientos de enemigos, invocaciones, símbolos de invocación).

**3. Investiga o pelea:** en un espacio seguro roba un **Descubrimiento** (objetos, compañeros, decisiones); si no, **todos los enemigos de tu espacio te atacan**.

**4. Fin de turno:** tus efectos → tira por **Fuego** (1 dado por ficha) → si el descarte de Mitos muestra **3 símbolos de invocación**, el Primigenio avanza y se rebaraja el descarte → revisión de invocación → efectos del Primigenio.

# Dados
Tira **3 dados negros** + los dados verdes de bonus que tengas.
- ★ **Éxito** — 1 herida / 1 éxito.
- **Signo Arcano** — solo lo usan habilidades y cartas.
- **Tentáculo** — pierdes 1 de cordura, en **cualquier** tirada (atacando, defendiendo, lo que sea). Los dados verdes no tienen tentáculos.
- **Repetir:** toma 1 de estrés por dado.

# El Primigenio
No se le puede dañar hasta interrumpir el ritual. Ya en el mapa, ataca a quien **termine su turno en su espacio**, tirando los dados de todas las Etapas reveladas. Superen la vida de cada Etapa para revelar la siguiente; derroten la Etapa Final para ganar.
`,
rules: `
> [!NOTE]
> Las reglas base (Temporada 1) están resumidas del reglamento de CMON. Los reglamentos de las Temporadas 2 y 3 no se pudieron leer en línea — revisa la pestaña Expansiones y los libros de esas cajas para palabras clave nuevas.

# Resumen
Cada partida combina un **Episodio** (mapa, 8 cartas de Mitos del episodio, 15 cartas de Descubrimiento, fichas, 2 acciones especiales y tareas para interrumpir el ritual) con un **Primigenio** (figura, cartas de Etapa, 8 cartas de Mitos y esbirros).

# Preparación
1. Elijan un Primigenio: su figura al inicio del track de Invocación; sus cartas de Etapa en orden, boca arriba.
2. Elijan un Episodio: armen su mapa. Barajen sus 8 cartas de Mitos con las 8 del Primigenio → mazo de Mitos de 16 cartas. Sus 15 Descubrimientos boca abajo.
3. Figuras de enemigos y fichas según el episodio y las cartas de referencia.
4. Cada jugador: tablero de investigador y figura; 6 marcadores de tentáculo — 3 en el primer nivel de tus habilidades y 3 a la izquierda de los tracks de heridas, estrés y cordura.
5. Repartan a cada quien 1 carta de **Locura** boca arriba.
6. Primer jugador al azar. **En solitario:** controlas 2 investigadores y alternas turnos.

# Tablero de investigador
- **Heridas:** si llegas a la calavera, mueres.
- **Estrés:** toma 1 de estrés para repetir 1 dado (cuantas veces quieras, hasta llegar al máximo). Con el estrés al máximo ya no puedes tomar más (algunos efectos te hieren en su lugar).
- **Cordura:** avanza a la derecha al perderla; al llegar al final, enloqueces (quedas eliminado).
- **Habilidades:** una exclusiva de tu personaje + dos comunes, empezando en nivel 1.

# Dados
Tira **3 dados negros + dados verdes de bonus**.
- **Éxito:** cada uno = 1 herida al atacar (o cuenta para un objetivo).
- **Signo Arcano:** no hace nada salvo que una habilidad o carta lo use.
- **Tentáculo:** pierdes 1 de cordura — en **cualquier** tirada (atacar, defender, lo que sea). Los dados verdes no tienen tentáculos.
- **Blanco:** nada.
Orden: aplica éxitos, luego otros efectos, luego tentáculos.

# Cordura y locura
- Los umbrales de locura están marcados en el track. La pérdida de cordura se **detiene** en el siguiente umbral (el exceso se ignora).
- Al llegar a un umbral: (a) se activa el síntoma de tu carta de **Locura** (y de nuevo en cada umbral posterior), (b) **subes una habilidad**, (c) en los umbrales marcados con un dado verde ganas un **dado de bonus permanente**.
- La cordura no se recupera descansando.

# Turno
## 1. Haz 3 acciones
- **Correr:** muévete hasta 3 espacios por pasajes (escaleras/túneles conectan espacios iguales). **Cuando dejas un espacio con enemigos, todos te siguen.** Si sales de un espacio con Fuego, toma 1 ficha de Fuego por cada Fuego que haya.
- **Atacar:** a un enemigo en tu espacio; tira; cada éxito = 1 herida. Al Primigenio solo se le puede atacar después de interrumpir el ritual.
- **Descansar:** solo en un espacio seguro: cura hasta 3 en total entre estrés y heridas.
- **Intercambiar:** Objetos y Compañeros (no Condiciones) con investigadores en tu espacio.
- **Acciones del episodio:** las 2 que vienen en la carta de Episodio.

## 2. Roba una carta de Mitos
Resuélvela de arriba hacia abajo y descártala boca arriba. Puede traer símbolos de Invocación (se cuentan al final del turno — que se vean), movimiento de enemigos (por la ruta más corta) e **Invocar enemigos** en una Puerta de color (si quedan figuras).

## 3. Investiga o pelea
- **Espacio seguro** (sin enemigos): roba una carta de Descubrimiento — decisiones, costos de estrés, objetos, compañeros, condiciones.
- **No seguro:** cada enemigo de tu espacio te ataca (tú eliges el orden). Tira sus dados indicados: cada éxito = 1 herida, cada tentáculo = 1 de cordura. Puedes gastar estrés para repetir y usar habilidades defensivas.

## 4. Fin de turno (en orden)
1. Tus efectos de fin de turno.
2. **Fuego:** tira 1 dado por cada ficha de Fuego en tu tablero — éxito = herida, tentáculo = cordura — y luego descártalas.
3. **Revisa el descarte de Mitos:** si muestra **3 símbolos de Invocación**, el Primigenio avanza 1 (o la ficha de Progresión, si ya fue invocado); resuelve los efectos de avance de Etapa/Episodio; baraja el descarte de vuelta al mazo.
4. **Revisa la invocación:** si el Primigenio llegó al primer espacio rojo, **o** se interrumpió el ritual en este turno, es invocado: revela su siguiente carta de Etapa, resuelve sus efectos de revelación y coloca la ficha de Progresión.
5. Efectos de fin de turno del Primigenio de las Etapas visibles.

# El Primigenio
- Hasta que se interrumpe el ritual no se le puede dañar.
- Ya en el mapa, ataca a los investigadores que **terminen su turno en su espacio**, tirando los dados de todas las Etapas reveladas.
- Cada Etapa tiene su propia vida, un efecto al revelarse, un efecto permanente y dados extra. Al derrotar una Etapa se revela la siguiente (las heridas sobrantes se pierden; los efectos de Etapas anteriores siguen).
- Derrota la **Etapa Final** para ganar (la victoria gana sobre cualquier derrota simultánea).

# Muerte
- Antes de invocar al Primigenio: cualquier muerte o locura = **derrota inmediata**.
- Después: los demás siguen peleando; se descartan las cartas del caído. Si pasó en su turno, se salta el resto excepto la revisión del descarte de Mitos.

# Enemigos, Puertas y Fuego
3 Puertas por mapa (roja, amarilla, azul). No hay límite de figuras por espacio. Un espacio sin enemigos es **seguro**. Las fichas de Fuego castigan a quien camina por ellas.

# Objetos, compañeros y condiciones
Salen de los Descubrimientos y se guardan bajo tu tablero. Los Compañeros absorben heridas y se descartan al llenarse. Las Condiciones no se intercambian.
`,
faq: `
# ¿De verdad me siguen los enemigos al correr?
Sí — todos los enemigos del espacio que dejas se vienen contigo (¡que un tanque los mantenga ocupados!).

# ¿Puedo recuperar cordura?
No descansando. Perder cordura es lo que te hace subir de nivel.

# ¿Qué pasa con la cordura que se pasa de un umbral?
Se detiene en el umbral y lo demás se ignora. Los umbrales son escalones seguros.

# ¿Puedo repetir los dados del enemigo?
Sí, tú tiras por los enemigos y puedes gastar estrés para repetir sus dados también.

# ¿Puedo atacar al Primigenio antes de interrumpir el ritual?
No, no se le puede dañar hasta entonces.

# ¿Mueren dos investigadores a la vez después de la invocación?
Solo pierden cuando **todos** han caído (después de la invocación).

# ¿Qué cajas necesitan una caja base?
La Temporada 2 necesita una caja base (Temporada 1 o Fear of the Unknown) para tableros, fichas y reglas. La comunidad describe la Temporada 3 como independiente.
`,
expansions: `
# Temporada 2
Agrega nuevos **Episodios**, **Primigenios** e **investigadores**; usa las reglas y componentes base de la Temporada 1. Los monstruos nuevos aparecen y se activan con las cartas de Mitos del Primigenio y del Episodio, igual que los de la Temporada 1. La interrupción del ritual cambia según el episodio: algunos dicen que se ignoran los efectos restantes tras la interrupción y otros mantienen las fichas activas — sigan el texto de cada episodio.

# Temporada 3
Otro conjunto de Episodios, Primigenios e investigadores con sus propios componentes base. Las palabras clave y efectos nuevos vienen en el reglamento y las cartas de esa caja.

> [!TIP]
> Se pueden mezclar temporadas: cualquier Episodio funciona con cualquier Primigenio, y los investigadores de todas las temporadas son compatibles.
`,
},
});
