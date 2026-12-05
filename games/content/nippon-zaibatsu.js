BGWiki.registerContent({
id: "nippon-zaibatsu",
en: { guide: `
> [!WARN]
> The Zaibatsu rulebook PDF was too large to read online, so this page uses the **original Nippon** rules as its backbone, with known Zaibatsu changes flagged. Double-check costs on your player aid.

# Goal
Run a Meiji-era conglomerate. Most **VP** after the **3rd scoring** wins. VP come from influence majorities in four regions, ships, contracts, Emperor's rewards and end-game achievements.

# Setup in brief
Each player: 8 contracts, a value-1 blueprint, 10 influence tiles (values 1–7), starting money and coal, trains and ships on your board, tracks at coal 2 / money 12 / knowledge 1. All 48 workers (6 colours) in a bag; 3 on each action slot and 3 on each worker row.

# Your turn — do ONE
- **Take a worker** from an action slot and do that action **1–3 times** (only if you can complete it). Your board holds **6 workers** max.
- **Consolidate** (mandatory once your 6th worker is placed).
Anytime: discard blueprints worth 3 to raise money, coal or knowledge by one step.

# The actions
| Action | What it does |
|---|---|
| **Invest** | Build a factory (needs knowledge 2/4/6 for level 1/2/3; blueprints cover a shortfall) |
| **Machinery** | Install +1 machines or upgrade them to +2 (5 per improvement) |
| **Produce** | Run factories: pay their coal → goods cubes into storage |
| **Knowledge / Mines** | Raise the knowledge or coal track (1, 3 or 6 money for 1–3 steps) |
| **Trains / Ships** | Place on map regions (each in a different region) |
| **Export** | Pay a contract's exact goods → money or VP |
| **Local market** | Spend goods → place influence tiles next to cities in one region; take the region bonus |

# Consolidate
1. **Budget:** discard leftover money and coal, then take your income from the money and coal tracks.
2. **Emperor's reward** (3+ workers): take a reward tile up to the level of your rightmost worker.
3. **Workforce:** pay 3 for each **different worker colour**, then return all workers.

# The game clock
When an action slot can't be refilled from the worker rows, the bag refills everything and the **scoring marker moves**. Scorings happen at the marked spaces; reaching the gold space gives everyone **3 more turns** before the final scoring.

# Scoring a region
Your strength = influence tiles **+ trains** there (trains only count if you have an influence tile there). Top three positions score; ties split. Ships pay their VP to the 1st and 2nd player in that region.
`},
es: {
subtitle: "Conglomerados industriales de la era Meiji (reimplementación de Nippon)",
blurb: "Toma trabajadores, construye y opera fábricas, manda bienes a las regiones para ganar influencia — y elige bien cuándo consolidar.",
guide: `
> [!WARN]
> El reglamento de Zaibatsu era demasiado pesado para leerlo en línea, así que esta página usa las reglas del **Nippon original** como base y marca los cambios conocidos de Zaibatsu. Revisa los costos en tu ayuda de juego.

# Objetivo
Dirige un conglomerado de la era Meiji. Gana quien tenga más **PV** tras la **3.ª puntuación**. Los PV salen de mayorías de influencia en cuatro regiones, barcos, contratos, recompensas del Emperador y logros finales.

# Preparación rápida
Cada jugador: 8 contratos, un plano de valor 1, 10 fichas de influencia (valores 1–7), dinero y carbón iniciales, trenes y barcos en su tablero, tracks en carbón 2 / dinero 12 / conocimiento 1. Los 48 trabajadores (6 colores) en una bolsa; 3 en cada espacio de acción y 3 en cada fila de trabajadores.

# Tu turno — haz UNA
- **Toma un trabajador** de un espacio de acción y haz esa acción **1–3 veces** (solo si puedes completarla). Tu tablero admite **6 trabajadores** como máximo.
- **Consolida** (obligatorio en cuanto colocas tu 6.º trabajador).
En cualquier momento: descarta planos que sumen 3 para subir un paso dinero, carbón o conocimiento.

# Las acciones
| Acción | Qué hace |
|---|---|
| **Invertir** | Construye una fábrica (requiere conocimiento 2/4/6 para nivel 1/2/3; los planos cubren lo que falte) |
| **Maquinaria** | Instala máquinas +1 o mejóralas a +2 (5 por mejora) |
| **Producir** | Opera fábricas: paga su carbón → cubos de bienes a su almacén |
| **Conocimiento / Minas** | Sube el track de conocimiento o de carbón (1, 3 o 6 de dinero por 1–3 pasos) |
| **Trenes / Barcos** | Colócalos en regiones del mapa (cada uno en una región distinta) |
| **Exportar** | Paga los bienes exactos de un contrato → dinero o PV |
| **Mercado local** | Gasta bienes → pon fichas de influencia junto a ciudades de una región; toma el bonus de la región |

# Consolidar
1. **Presupuesto:** descarta el dinero y carbón sobrantes y toma tu ingreso según los tracks de dinero y carbón.
2. **Recompensa del Emperador** (con 3+ trabajadores): toma una ficha de recompensa hasta el nivel de tu trabajador de más a la derecha.
3. **Mano de obra:** paga 3 por cada **color distinto de trabajador** y luego regresa todos los trabajadores.

# El reloj del juego
Cuando un espacio de acción no se puede rellenar desde las filas de trabajadores, la bolsa rellena todo y el **marcador de puntuación avanza**. Las puntuaciones ocurren en las casillas marcadas; al llegar a la casilla dorada, todos juegan **3 turnos más** antes de la puntuación final.

# Puntuar una región
Tu fuerza = fichas de influencia **+ trenes** ahí (los trenes solo cuentan si tienes una ficha de influencia en esa región). Puntúan los tres primeros lugares; los empates se reparten. Los barcos pagan sus PV al 1.º y 2.º de esa región.
`,
rules: `
> [!WARN]
> La base son las reglas del **Nippon** original (fuente verificada). Lo específico de Zaibatsu viene de una reseña y está marcado como *(Zaibatsu)*. Tómalo como no verificado hasta revisarlo con tu reglamento.

# Resumen
Los jugadores dirigen zaibatsu en el Japón Meiji: construyen fábricas, las operan para producir bienes, exportan a contratos o abastecen mercados locales para ganar influencia en cuatro regiones. Tres puntuaciones; la partida termina después de la tercera.

# Preparación (Nippon original)
1. Cada jugador elige color: 8 contratos (boca arriba), un plano de valor 1 y 10 fichas de influencia (valores 1–7).
2. Primer jugador al azar; marcadores de PV en 10/11/12/13 según el orden de turno.
3. Tablero de jugador: dinero inicial y 2 cubos en la zona de presupuesto, barcos y trenes por su lado inicial, marcadores en carbón 2, dinero 12, conocimiento 1.
4. Fábricas separadas por bien (6 bienes), lado de plano arriba; fichas de recompensa en pilas por nivel; fichas de ciudad al azar en los espacios de ciudad.
5. Los 48 trabajadores (6 colores) en la bolsa; 3 en cada espacio de acción y 3 en cada fila de trabajadores.
6. Maquinaria, planos, cubos y dinero como reserva general.

# Turno
En sentido horario. **Toma un trabajador** (de un espacio de acción y haz esa acción completa — solo puedes tomarlo si puedes completarla; si el espacio muestra dos, elige una) **o consolida**.
- Tu tablero admite hasta 6 trabajadores; después de poner el 6.º, debes consolidar en tu siguiente turno.
- **En cualquier momento:** descarta planos que sumen 3 para subir un paso dinero, carbón o conocimiento.
- **Rellenar:** si el espacio del que tomaste quedó vacío, rellénalo desde la fila de trabajadores más alta que tenga. Si ninguna fila puede rellenarlo: completen todos los espacios de acción a 3 desde la bolsa, rellenen las filas desde arriba y **avancen 1 el marcador de puntuación**. Eso es lo que mueve el reloj del juego.

# Acciones
- **Invertir (construir una fábrica):** paga el costo y toma cualquier fábrica (no dos del mismo bien). El conocimiento es un **requisito**, no un costo: nivel 1 pide 2, nivel 2 pide 4, nivel 3 pide 6; los planos pueden cubrir lo que falte. *(Zaibatsu: un track de I+D define el nivel de las fábricas.)*
- **Maquinaria (1–3):** instala máquinas +1 en espacios vacíos o mejora +1 → +2. Debes mejorar fábricas existentes si se puede; si no, compra máquinas a tu reserva para tu próxima fábrica.
- **Producir (operar 1–3 fábricas):** paga el carbón indicado, agrega 1 cubo de bien al almacén de esa fábrica más su bonus de maquinaria, hasta su capacidad. Cada fábrica una vez por turno.
- **Conocimiento / Minas (1–3 pasos):** costo escalonado; sube conocimiento o carbón.
- **Trenes / Barcos (1–3):** toma fichas de tu tablero de izquierda a derecha y ponlas en espacios vacíos de tren/barco del mapa; varios en una misma acción van a **regiones distintas**. Revelar una columna completa puede subir tu track de dinero. *(Zaibatsu: trenes/barcos se pueden pagar en parte con acero.)*
- **Exportar (cumplir 1–3 contratos):** descarta de tus almacenes los bienes exactos de una sola vez, cobra el bonus (dinero o PV) y la posible subida de dinero, y voltea el contrato.
- **Mercado local (1–3 fichas de influencia, una región):** descarta 1–3 cubos de un bien que coincida con una ciudad, pon una ficha de influencia de valor adecuado junto a esa ciudad (en un espacio vacío, o encima de una ficha de menor valor — que regresa a su dueño) y toma de inmediato el bonus de la región (dinero, carbón, planos o PV).

# Consolidar
1. **Presupuesto:** descarta el dinero y carbón sobrantes y toma dinero y carbón según el nivel de tus tracks.
2. **Recompensa del Emperador:** con al menos 3 trabajadores, toma una ficha de recompensa de nivel no mayor a tu espacio de trabajador ocupado de más a la derecha; cobra su bonus y ponla por el lado de PV en un espacio de logro. Si no hay ficha adecuada → toma un multiplicador ×2 (si quedan).
3. **Mano de obra:** paga por cada **color distinto** de trabajador en tu tablero (pierdes PV por cada color que no pagues). Regresa todos los trabajadores a la bolsa.
*(Zaibatsu: consolidar desbloquea fichas marcadoras que definen la puntuación final; el color de los trabajadores también podría afectar el ingreso.)*

# Puntuación
Se activa cuando el marcador de puntuación llega a los símbolos de puntuación; al llegar a la casilla dorada, todos juegan exactamente 3 turnos más antes de la tercera puntuación.
- **Cada región:** la fuerza de cada jugador = valores de sus fichas de influencia + sus trenes ahí (los trenes solo cuentan si tiene al menos una ficha de influencia en esa región). Las "compañías extranjeras" cuentan como un jugador extra con fuerza igual a los valores de los espacios de influencia vacíos. Los tres primeros lugares puntúan según el tablero; los empates se reparten redondeando hacia abajo.
- **Barcos:** los jugadores en 1.º y 2.º lugar de una región también cobran los PV de sus barcos ahí.
- **Final:** espacios de logro (con multiplicadores), menos castigos. Empate → quien jugó el último turno, luego el más cercano en sentido antihorario.

# En solitario *(Zaibatsu)*
Un automa con tres niveles de dificultad; se juega para superar tu puntuación. Revisa el reglamento.

# Módulos opcionales *(Zaibatsu)*
Tablero de objetivos compartidos, fábricas de final de partida, contratos privados y barcos de la misión Iwakura para comercio en el extranjero.
`,
faq: `
# ¿El conocimiento se gasta al construir?
No — es un requisito. Solo se gastan los planos que usas para cubrir lo que falte.

# ¿Puedo operar la misma fábrica dos veces en un turno?
No. Y tampoco puede operar si no tiene espacio en el almacén.

# ¿Puedo tomar un trabajador si no puedo completar la acción?
No — debes poder completarla.

# ¿Los trenes ayudan si no tengo ficha de influencia en esa región?
No. Los trenes solo suman donde tienes al menos una ficha de influencia.

# ¿Qué pasa con una ficha de influencia que tapo?
Poner una ficha más alta sobre una más baja regresa la baja a su dueño (puedes ser tú).

# ¿Cuándo avanza el reloj del juego?
Solo cuando un espacio no se puede rellenar desde las filas de trabajadores — entonces el marcador de puntuación avanza un paso.
`,
},
});
