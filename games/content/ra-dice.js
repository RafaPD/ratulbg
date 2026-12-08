BGWiki.registerContent({
id: "ra-dice",
es: {
subtitle: "El clásico egipcio de Knizia como un juego rápido de tirar y guardar dados",
blurb: "Tira cinco dados hasta tres veces para avanzar faraones, crecidas del Nilo, civilizaciones y monumentos — pero cada Sol que sale acerca a Ra al final de la época.",
guide: `
# Objetivo
Más puntos tras **3 épocas**. Avanza en los tracks de Faraón y Nilo, junta Civilizaciones en cada época y construye Monumentos para el final del juego.

# Tu turno
1. **Tira los 5 dados.** Cada **Sol** va al track del Sol frente a Ra — los Soles se quedan fijos.
2. **Vuelve a tirar** los dados que quieras, **hasta 2 veces más**. Los Soles nuevos también se quedan fijos.
3. **Usa los dados**, en el orden que quieras, cada dado una vez.

# Qué hace cada cara
| Cara | Efecto |
|---|---|
| Faraón | +1 en el track de Faraón por dado |
| Nilo | +1 en el track del Nilo por dado — o **3 Nilos = Crecida** (marcador extra en tu casilla del Nilo) |
| Civilización | 3 dados = 1 marcador · 4 = 2 · 5 = 3 (color del dado = color de la casilla) |
| Monumento | 1 dado = 1 marcador en una casilla vacía de ese color; +2 dados por cada marcador extra |
| Anj (Ankh) | comodín para Faraón, Nilo, Civilización o Monumento (necesitas al menos un dado real de ese tipo) — o **2 Anj = 2 puntos** |
| Sol | 1–2 Soles: Ra avanza esas casillas · 3 Soles: **+3 puntos**, Ra no se mueve · 4–5 Soles: Ra no se mueve y puedes provocar un **Desastre** |

# La época termina cuando
Ra llega al final del track del Sol. Termina tu turno y luego se puntúa.

# Puntuación de cada época
| Track | Puntos |
|---|---|
| Faraón | el más avanzado **+5** (luego retrocede 2) · el último **−2** (luego avanza 1) |
| Nilo | solo si hiciste crecida: puntúas el valor de tu casilla y te quedas con un solo marcador |
| Civilización | 0 marcadores **−5** · 1–2 → 0 · 3 → +5 · 4 → +10 · 5 → +15, y luego se quitan |

# Fin del juego
Tras la época 3 también se puntúan los **Monumentos**: según en cuántas columnas estás (hasta 6 → 1 punto cada una, 7 → 10, 8 → 15) más **+5 / +10 / +15** por tener 3 / 4 / 5 marcadores tuyos en una columna. Gana quien tenga más puntos.

> [!TIP]
> Ra solo avanza con 1 o 2 Soles. Sacar 3 Soles son puntos gratis y le da tiempo a todos — y con 4 o más puedes pegarles a los demás con un Desastre.
`,
rules: `
> [!NOTE]
> Resumen basado en la transcripción del reglamento y las preguntas frecuentes de RulesPal. Algunos detalles vienen impresos en el tablero (la casilla inicial de Ra según el número de jugadores, la tabla de Monumentos entre 2 y 6 columnas) — revísalo si hay dudas.

# Componentes
Tablero (track del Sol, track de Faraón, track del Nilo, track de puntos, zona de Civilización, zona de Monumentos), 5 dados de cinco colores, 1 figura de Ra, marcadores de madera de los colores de cada jugador y tarjetas de resumen.

## Los dados
Cada dado tiene **Sol**, **Faraón**, **Nilo**, **Civilización**, **Monumento** y **Anj**. Las caras de Civilización y Monumento tienen **el color del dado**, que decide qué casilla de color puedes marcar.

# Preparación
1. Pon a Ra en la casilla del track del Sol marcada con el **número de jugadores**.
2. Cada quien toma una tarjeta de resumen y los marcadores de su color.
3. Todos ponen un marcador en la casilla **0** del track de Faraón y otro en la casilla **0** del track del Nilo (a la izquierda de la primera casilla impresa).
4. En el track de puntos: quien empieza en **10**, el siguiente en **11**, luego **12**, y así.

# Un turno
1. Tira los 5 dados. Pon cada Sol en el track del Sol, uno por casilla, empezando frente a Ra (más allá del final si hace falta). Los Soles no se vuelven a tirar.
2. Puedes volver a tirar cualquiera de los otros dados. Los Soles nuevos van al track.
3. Puedes volver a tirar una vez más (3 tiradas en total). Los Soles nuevos van al track.
4. Usa tus dados en el orden que quieras. Cada dado se usa una vez; no tienes que usarlos todos.

# Cómo se usan los dados
## Faraón
Cada Faraón avanza tu marcador de Faraón 1 casilla (máximo 12). Si usas al menos un Faraón real, los Anj pueden sumar más pasos.

## Nilo y Crecida
- Cada Nilo avanza tu marcador del Nilo 1 casilla (máximo 12). Los Anj pueden sumar pasos si usas al menos un Nilo real.
- **Crecida:** en vez de avanzar, gasta **3 Nilos** (los Anj pueden reemplazar 1 o 2) para poner un **marcador extra** encima de tu marcador del Nilo. Puedes hacer crecida más de una vez, incluso estando en la casilla 0.

## Civilización
- **3** dados de Civilización → pones **1** marcador; **4** → **2** marcadores; **5** → **3** marcadores. Los Anj cuentan, pero al menos un dado debe ser una Civilización real.
- Cada marcador va en una casilla cuyo color coincida con uno de los dados de Civilización reales que usaste.
- Máximo un marcador tuyo por casilla de color, y cada casilla admite como máximo **jugadores − 1** marcadores.

## Monumento
- **1** dado de Monumento de un color → 1 marcador en una casilla de Monumento **vacía** de ese color.
- Cada marcador extra en el mismo turno cuesta **2 dados más** (2 Monumentos, o 1 Monumento + 1 Anj). Debe ir en una columna donde todavía no tengas marcador, en un color que coincida con uno de los dados de Monumento reales. Dos Anj solos no alcanzan.

## Anj
Comodín: cuenta como Faraón, Nilo, Civilización o Monumento (un uso por dado), siguiendo las reglas de arriba. O gasta **2 Anj** juntos para ganar **2 puntos** al momento.

## Sol
| Soles en el turno | Efecto |
|---|---|
| 1 o 2 | Ra avanza 1 o 2 casillas |
| 3 | +3 puntos; Ra **no** se mueve |
| 4 o 5 | Ra no se mueve; puedes provocar **un Desastre** |

# Desastres
Los Desastres afectan a **todos los demás**:
- **Faraón:** retroceden 2 en el track de Faraón (no menos de 0).
- **Nilo:** devuelven un marcador de crecida. Quien solo tenga su marcador del Nilo retrocede 2 (no menos de 0).
- **Civilización:** recuperan 2 de sus marcadores de Civilización (a su elección; 1 si solo tienen 1).
- **Monumento:** recuperan 2 de sus marcadores de Monumento (a su elección; 1 si solo tienen 1).

# Fin de una época
Cuando Ra llega o pasa la última casilla del track del Sol, quien está jugando termina su turno y se puntúa la época:
- **Faraón:** el marcador más avanzado gana **+5** y retrocede 2 casillas; el menos avanzado pierde **2** puntos y avanza 1 casilla. En empate, todos ganan o todos pierden. Si todos están empatados, no pasa nada.
- **Nilo:** quien tenga más de un marcador en el track del Nilo (o sea, que hizo crecida) puntúa el valor de su casilla y luego recupera todos menos uno. Quien tenga un solo marcador no puntúa y se queda donde está.
- **Civilización:** cuenta tus marcadores en la zona: 0 → **−5**, 1–2 → 0, 3 → **+5**, 4 → **+10**, 5 → **+15**. Luego se quitan todos los marcadores de Civilización.
- Los Monumentos se quedan y **todavía no** se puntúan.

Ra regresa a su casilla inicial. Quien terminó la época le pasa los dados al siguiente jugador, que empieza la nueva época.

# Fin del juego
Después de puntuar la tercera época, se puntúan los **Monumentos**:
| Columnas distintas con tus marcadores | 1–6 | 7 | 8 |
|---|---|---|---|
| Puntos | 1 por columna | 10 | 15 |

Además, por cada columna donde tengas **3 / 4 / 5** marcadores: **+5 / +10 / +15**.

Gana quien tenga más puntos.
`,
faq: `
# ¿Los marcadores de Faraón y Nilo empiezan en 0 o en 1?
En **0**, la casilla justo antes del primer número impreso. Una imagen de preparación que muestra el 1 es una errata.

# ¿Puedo hacer crecida si mi marcador del Nilo está en 0?
Sí, incluso en tu primer turno.

# ¿Qué pasa si mi marcador ya está en 12?
Se queda ahí. Igual puntúa normalmente al final de la época.

# ¿Ra avanza con 3 Soles?
No. Solo 1 o 2 Soles mueven a Ra. Tres Soles dan 3 puntos; cuatro o cinco permiten un Desastre.

# ¿Dos Anj pagan un segundo Monumento?
No. Cada Monumento extra necesita 2 dados con al menos un Monumento real, y el color del marcador debe coincidir con un dado de Monumento real.

# ¿A quién afecta un Desastre?
A todos menos a quien lo sacó. Normalmente se resuelve en orden de turno, empezando a la izquierda de quien tiró.

# Se me acabaron los marcadores.
Se supone que son ilimitados — usa lo que tengas a la mano.

# ¿En qué se diferencia de Ra?
Mismos temas e ideas de puntuación (Faraones, Nilo y Crecidas, Civilizaciones, Monumentos, tres épocas que termina Ra), pero sin subastas ni losetas: tiras y guardas dados. Es más corto y más fácil de explicar.
`,
},
});
