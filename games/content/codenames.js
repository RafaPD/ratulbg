BGWiki.registerContent({
id: "codenames",
en: { guide: `
# Goal
Two teams race to contact **all their agents** on a 5×5 grid of words. Touch the **assassin** and your team loses on the spot.

# Setup
1. Lay out **25 word cards** in a 5×5 grid.
2. Split into two teams (red and blue). Each picks a **spymaster**; spymasters sit together on one side.
3. Spymasters draw a **key card** and put it in the stand where only they can see it: it shows which squares are red, blue, beige **bystanders** and the black **assassin**.
4. The coloured lights on the key card's edge show the **starting team** — it has **9 agents** to find; the other team has **8**.

# A turn
1. **The spymaster gives a clue:** exactly **one word + one number**, e.g. "Ocean: 3". The word must relate to the *meaning* of their team's words; the number says how many words it covers.
2. **The team discusses and touches one card at a time.** The spymaster covers it with the matching colour:
   - **Your agent** → you may keep guessing, up to **number + 1** guesses total, or stop.
   - **Bystander** → your turn ends.
   - **Other team's agent** → your turn ends (and you helped them).
   - **Assassin** → you lose immediately.
3. You must make **at least one** guess each turn.

# Clue rules
- One word only (agree beforehand on proper names like "New York").
- Not a word on the table, nor part of one, until it's covered.
- About meaning — no rhymes, letter counts or positions.
- **0** means "none of ours relate to this" and gives unlimited guesses. **∞** (unlimited) also allowed.
- Illegal clue → the turn ends, and the other spymaster may cover one of their own agents.

# Spymaster etiquette
Poker face. No gestures, no sighs, no smiles — even when your team is about to touch the assassin.

# Winning
A team wins when all its agents are covered — even if the other team uncovered the last one for them.
`},
es: {
subtitle: "Juego de asociación de palabras por equipos",
blurb: "Los jefes de espías dan pistas de una palabra para guiar a su equipo hacia sus agentes — y lejos del asesino.",
guide: `
# Objetivo
Dos equipos compiten por contactar a **todos sus agentes** en una cuadrícula de 5×5 palabras. Si tocan al **asesino**, su equipo pierde en ese momento.

# Preparación
1. Pongan **25 cartas de palabras** en una cuadrícula de 5×5.
2. Formen dos equipos (rojo y azul). Cada uno elige un **jefe de espías**; los jefes se sientan juntos de un lado.
3. Los jefes sacan una **carta clave** y la ponen en el soporte, donde solo ellos la vean: muestra qué casillas son rojas, azules, **transeúntes** (beige) y el **asesino** (negro).
4. Las luces de color en el borde de la carta clave indican el **equipo que empieza** — ese equipo tiene **9 agentes**; el otro, **8**.

# Un turno
1. **El jefe da una pista:** exactamente **una palabra + un número**, p. ej. "Océano: 3". La palabra debe relacionarse con el *significado* de las palabras de su equipo; el número dice a cuántas se refiere.
2. **El equipo platica y toca una carta a la vez.** El jefe la cubre con el color que corresponde:
   - **Agente propio** → pueden seguir adivinando, hasta **número + 1** intentos en total, o detenerse.
   - **Transeúnte** → se acaba su turno.
   - **Agente rival** → se acaba su turno (y le ayudaron al otro equipo).
   - **Asesino** → pierden de inmediato.
3. Deben hacer **al menos un** intento por turno.

# Reglas de las pistas
- Una sola palabra (acuerden antes si se valen nombres propios como "Nueva York").
- No puede ser una palabra de la mesa ni parte de una, hasta que esté cubierta.
- Por significado — nada de rimas, número de letras ni posiciones.
- **0** significa "ninguna de las nuestras tiene que ver con esto" y da intentos ilimitados. También se vale **∞** (ilimitado).
- Pista inválida → se acaba el turno, y el otro jefe puede cubrir uno de sus propios agentes.

# Etiqueta del jefe de espías
Cara de póker. Sin gestos, sin suspiros, sin sonrisas — aunque tu equipo esté a punto de tocar al asesino.

# Ganar
Un equipo gana cuando todos sus agentes están cubiertos — aunque el otro equipo haya descubierto el último por error.
`,
rules: `
# Preparación
1. Barajen las cartas de palabras; pongan 25 en una cuadrícula de 5×5.
2. Formen dos equipos de tamaño parecido; cada uno elige un jefe de espías. Los jefes se sientan de un lado y los agentes de campo del otro.
3. Los jefes eligen al azar una carta clave y la ponen en el soporte para que ambos la vean, pero nadie más.
4. Las luces en los bordes de la carta clave indican qué equipo empieza. Ese equipo recibe 9 cartas de agente; el otro, 8. Las cartas de transeúnte y la del asesino quedan a un lado.

# Dar pistas
- Una pista es **exactamente una palabra** y **un número**.
- La palabra debe tratar del **significado** de las palabras, no de sus letras ni de su posición.
- No puedes decir ninguna palabra visible en la mesa (ni parte de una palabra compuesta — p. ej., no "sol" si está GIRASOL sin cubrir); se vuelven válidas cuando quedan cubiertas.
- El número puede ser **0** ("ninguna de nuestras palabras tiene que ver con esto, evítenla") — entonces se puede adivinar sin límite. También se vale **ilimitado** (∞).

# Adivinar
- El equipo debe hacer al menos un intento, tocando una carta.
- El jefe la cubre con la carta correspondiente: agente propio → pueden seguir; transeúnte → termina el turno; agente rival → termina el turno; asesino → fin del juego, ese equipo pierde.
- Máximo de intentos = número de la pista + 1 (ese +1 sirve para recuperar pistas anteriores).
- El equipo puede platicar libremente; el jefe debe quedarse callado y sin expresión.

# Fin del juego
- Un equipo gana cuando todos sus agentes están cubiertos — aunque el rival haya cubierto el último.
- Un equipo pierde de inmediato si toca al asesino.

# Variantes
- **Dos jugadores / cooperativo:** jueguen contra un equipo "fantasma" o usen las reglas de Codenames Duet.
- **Reloj de arena:** úsenlo para apurar a los jefes lentos.
`,
faq: `
# ¿Se valen homófonos o pistas de ortografía?
Las pistas deben ser por significado. Rimas, número de letras y posiciones no se valen. Palabras en otro idioma, inventadas o nombres propios suelen aceptarse si el grupo está de acuerdo.

# ¿Puedo dar una pista de dos palabras como "Nueva York"?
Los nombres propios cuentan como una palabra si son un solo nombre. Pónganse de acuerdo en la mesa.

# Alguien tocó una carta sin querer
Tocar es elegir — en cuanto una carta se señala o toca claramente, cuenta.

# ¿Qué pasa si el jefe da una pista inválida?
El turno termina en ese momento y el otro jefe puede cubrir uno de sus propios agentes.

# ¿El jefe puede sonreír cuando aciertan?
Ninguna reacción — ni siquiera cuando están por tocar al asesino.

# ¿Sirve de algo el "0"?
Sí: avisa al equipo que evite un tema y da intentos ilimitados.
`,
},
});
