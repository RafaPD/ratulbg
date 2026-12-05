BGWiki.registerContent({
id: "eternal-decks",
en: { guide: `
# Goal
A co-op card puzzle played as **six Stages (A–F)**, each its own game. **Stage A:** collect **4 Stars**. **Stages B–F:** collect **4 Keys** (each Stage card explains how).
**You lose** if a player can't take an action on their turn, or the **Game Over** card comes out of the River bonus.

# Setup (Stage A)
- Nine Eternal decks in three rows (top: Phoenix, Mermaid, King · middle: Ghost, Skeleton, Witch · bottom: Medusa, Minotaur, Kraken), each 8-card deck face down with its Eternal on top.
- Field cards: **MOUNTAIN** (top row), **CAVE** (middle), **CAMP** (bottom).
- Stars, Jewels and Hearts on their spaces; Game Over card under the 3 River Rare cards.
- Each player: a 5-card Starting deck, draw **3**, take 2 communication discs.

# Your turn — one action, then refill to 3
1. **Play a card to the Field** — into the leftmost empty space of a row:
   - Neighbours may **not share a colour** and may **not share a number**.
   - **MOUNTAIN:** numbers go **up** · **CAVE:** numbers go **down** · **CAMP:** nothing extra.
   - **Rare** cards ignore every placement rule.
   - Filling the space next to the Eternals **revives one** of that row: it moves to the Revival area and its 8 cards go to the **bottom of your deck**. That row is cleared.
2. **Play a card to the River** — no rules. The 5th card there gives you a **River Rare**; if none remain you draw Game Over.
3. **Use an Ability card**, then discard it.
4. **Make a Jewel** — spend hand cards on an unused recipe (e.g. any 2 cards, three of one colour, a 1 + 5 + 9). Give it to a revived Eternal to **cancel its Curse**. The cards go to the River.
5. **Give a card** to a teammate — costs a **Heart**.
After acting, draw back up to 3.

# Curses
While a revived Eternal's Curse is active, the number/colour/Rare it shows can't be played to the Field (they can still go to the River or into Jewels).

# Rows clear in laps
Each time a row clears, its Field card is replaced. On the **4th** lap the row closes and gives a bonus (top: extra CAMP card · middle: recover Hearts · bottom: a Star).

# Talking
Use your two **discs** to point where a card from your hand *could* go. **Never say the numbers or colours in your hand.** Rares, Abilities, cards already played and plans are fair game.
`},
es: {
subtitle: "Rompecabezas cooperativo de cartas con comunicación limitada, en seis etapas",
blurb: "Juega cartas numeradas en filas con reglas de colocación tramposas para revivir a los Eternos malditos y ganar Estrellas y Llaves.",
time: "30–60 min por etapa",
guide: `
# Objetivo
Un rompecabezas cooperativo de cartas que se juega en **seis Etapas (A–F)**, cada una es un juego aparte. **Etapa A:** junten **4 Estrellas**. **Etapas B–F:** junten **4 Llaves** (cada carta de Etapa explica cómo).
**Pierden** si un jugador no puede hacer ninguna acción en su turno, o si sale la carta **Game Over** del bonus del Río.

# Preparación (Etapa A)
- Nueve mazos de Eternos en tres filas (arriba: Fénix, Sirena, Rey · en medio: Fantasma, Esqueleto, Bruja · abajo: Medusa, Minotauro, Kraken), cada mazo de 8 cartas boca abajo con su Eterno encima.
- Cartas de Campo: **MONTAÑA** (fila de arriba), **CUEVA** (en medio), **CAMPAMENTO** (abajo).
- Estrellas, Joyas y Corazones en sus espacios; la carta Game Over debajo de las 3 Raras del Río.
- Cada jugador: un mazo Inicial de 5 cartas, roba **3** y toma 2 discos de comunicación.

# Tu turno — una acción y luego rellenas a 3
1. **Jugar una carta al Campo** — en el espacio vacío más a la izquierda de una fila:
   - Las cartas vecinas **no pueden compartir color** ni **compartir número**.
   - **MONTAÑA:** los números **suben** · **CUEVA:** los números **bajan** · **CAMPAMENTO:** sin regla extra.
   - Las cartas **Raras** ignoran todas las reglas de colocación.
   - Llenar el espacio junto a los Eternos **revive a uno** de esa fila: pasa al área de Revividos y sus 8 cartas van **al fondo de tu mazo**. Esa fila se limpia.
2. **Jugar una carta al Río** — sin reglas. La 5.ª carta ahí te da una **Rara del Río**; si ya no quedan, sale Game Over.
3. **Usar una carta de Habilidad** y descartarla.
4. **Crear una Joya** — gasta cartas de tu mano en una receta no usada (p. ej. 2 cartas cualesquiera, tres de un color, un 1 + 5 + 9). Dásela a un Eterno revivido para **cancelar su Maldición**. Las cartas van al Río.
5. **Darle una carta** a un compañero — cuesta un **Corazón**.
Después de actuar, roba hasta tener 3.

# Maldiciones
Mientras la Maldición de un Eterno revivido esté activa, el número/color/Rara que muestra no se puede jugar al Campo (sí al Río o en Joyas).

# Las filas se limpian por vueltas
Cada vez que se limpia una fila, se cambia su carta de Campo. En la **4.ª** vuelta la fila se cierra y da un bonus (arriba: carta extra de CAMPAMENTO · en medio: recuperan Corazones · abajo: una Estrella).

# Hablar
Usa tus dos **discos** para señalar dónde *podría* ir una carta de tu mano. **Nunca digas los números ni colores de tu mano.** De las Raras, Habilidades, cartas ya jugadas y planes sí pueden hablar.
`,
rules: `
> [!NOTE]
> Resumen basado en una transcripción del reglamento oficial. Las etapas más avanzadas (sobre todo la F), las Etapas Avanzadas y los modos Solitario y Creativo vienen resumidos de forma más ligera — revisa el libro impreso para esos.

# Componentes
24 Eternos con mazos de 8 cartas (128 cartas), 40 cartas Aleatorias, 4 mazos Iniciales (5 cartas cada uno), 16 cartas de Campo (MONTAÑA, CUEVA, CAMPAMENTO, BOSQUE, LAGO, PRADERA, RIBERA…), 4 cartas Raras del Río, 2 cartas Game Over, 8 discos de comunicación, 12 Joyas, 6 Estrellas, 3 Corazones, d4, 4 Llaves, piezas del Guardián, cartas de Estrella/Rompecabezas/Tarea, cartas de Etapa y tablero.

# Preparación (Etapa A, principiante)
- **Mazos de Eternos:** baraja cada mazo de 8 con su carta de Eterno encima, boca abajo. Fila de arriba: Fénix, Sirena, Rey. En medio: Fantasma, Esqueleto, Bruja. Abajo: Medusa, Minotauro, Kraken.
- **Estrellas:** 3 en el área de Revividos, 1 en el área de Joyas, 1 en el área de la carta de Etapa y 1 en el área de bonus de la 4.ª vuelta.
- **Joyas:** 8 en el área de Joyas. **Corazones:** 3 en la fila de en medio del área de bonus de la 4.ª vuelta.
- **Cartas de Campo:** MONTAÑA en la fila de arriba, CUEVA en medio, CAMPAMENTO abajo; el segundo CAMPAMENTO en la fila de arriba del área de bonus de la 4.ª vuelta.
- **Río:** la carta Game Over boca arriba en el área de bonus del Río con las 3 Raras del Río encima.
- Cada jugador: un color, su mazo Inicial de 5 cartas barajado, roba 3 y toma 2 discos de comunicación. Decidan quién empieza; se juega en sentido horario.

# Acciones (exactamente una por turno)
## Jugar una carta al Campo
- Elige una fila; juega en su espacio vacío **más a la izquierda**. Máximo una jugada al Campo por turno. Las cartas jugadas no se mueven ni se giran hasta que se limpie la fila.
- **Reglas comunes:** cartas adyacentes no pueden compartir color ni compartir número.
- **Reglas de la carta de Campo:** MONTAÑA — los números deben subir de izquierda a derecha. CUEVA — deben bajar. CAMPAMENTO — nada extra.
- Las cartas de **dos colores** (rojo/verde, azul/amarillo) se pueden orientar como quieras; la regla de color aplica a ambos lados.
- Las **Raras** ignoran las reglas comunes y de Campo y toman el color/número que convenga (p. ej. después de un 9 en MONTAÑA).
- **Revivir:** jugar en el espacio justo a la izquierda de los Eternos revive a un Eterno de esa fila (tú eliges). Pásalo boca arriba al espacio libre más a la izquierda del área de Revividos; su mazo de 8 cartas va boca abajo **al fondo de tu mazo**. Las cartas de esa fila se descartan; los Eternos restantes se recorren a la derecha. Revivir al **9.º** Eterno da una Estrella.
- **Limpieza / vueltas:** en las vueltas 1–3, cuando se limpia una fila, se descarta su carta de Campo de arriba y se revela la siguiente. En la **4.ª** limpieza la fila se cierra y da un bonus: fila de arriba — juega la carta de CAMPAMENTO extra en otra fila; en medio — recuperan todos los Corazones gastados; abajo — ganan una Estrella.

## Jugar una carta al Río
Sin restricciones (también cartas malditas). Al agregar la 5.ª carta, toma una Rara del Río a tu mano y descarta las cinco. Si ya no quedan Raras del Río, tomas la carta Game Over — todos pierden.

## Usar una carta de Habilidad
Resuelve su efecto y descártala (o juégala al Río sin el efecto).

## Crear una Joya
Requiere un Eterno revivido sin Joya. Usa cartas de tu mano para cumplir una receta no usada (cada receta una vez por partida):
- 2 cartas cualesquiera · 3 cartas cualesquiera · 3 de un color · 3 de colores distintos · un 1 o un 9 · dos de un número · tres de un número · un 1, un 5 y un 9 (**también da una Estrella**).
Las cartas de dos colores cuentan como el color que digas; las Raras son comodín; las de Habilidad solo cuentan para "2/3 cartas cualesquiera". Dale la Joya a ese Eterno, tapando su Maldición (queda cancelada). Las cartas usadas van al Río (si llega a 5+, se paga el bonus del Río una vez y se descarta todo).

## Darle una carta a un compañero
Gasta un Corazón para pasarle cualquier carta boca abajo a otro jugador.

# Rellenar
Después de tu acción, roba de tu mazo hasta tener 3 cartas (menos si se acabó). Si una Revivida vacía tu mazo, las 8 cartas del Eterno se vuelven tu mazo de inmediato.

# Maldiciones
La Maldición de cada Eterno prohíbe un número, color o las Raras en el Campo mientras esté activa. Las cartas malditas sí pueden ir al Río o a Joyas.

# Comunicación
Los discos se pueden mover en cualquier momento, incluso fuera de tu turno, para indicar dónde se podría jugar una carta de tu mano. No puedes decir números ni colores de las cartas de tu mano. Sí puedes hablar de Raras y Habilidades en tu mano, de cartas ya jugadas, de planes de Joyas y de reglas.

# Ganar y perder
- **Ganan:** con la 4.ª Estrella (Etapa A) o la 4.ª Llave (B–F). Si ganan y pierden en el mismo turno = ganan.
- **Pierden:** un jugador no puede hacer ninguna acción, o sale la carta Game Over.

# Etapas
- **A — Estrella de la Naturaleza:** Estrellas por revivir al 9.º Eterno, la Joya 1-5-9, la 4.ª vuelta de la fila de abajo, jugar las tres habilidades de los Eternos A al área de Etapa y darle Joyas a ciertos espacios de Revividos. El modo estándar cambia el CAMPAMENTO de abajo por cartas de terreno al azar.
- **B — Pueblo Fantasma:** revivan a los cuatro Eternos B; cada uno da una Llave. Sus Maldiciones solo se quitan con Joyas específicas. Las Estrellas dan cartas de Estrella Morada.
- **C — Laberinto:** completen 4 rompecabezas (4 niveles × 2) igualando los patrones exactamente al jugar la última carta.
- **D — Guardián:** dañen al Guardián (20 de vida) jugando números sobre cartas de Calavera del mismo color; cada 20 de daño (y ciertos umbrales) dan Llaves. El Guardián juega un turno después de cada jugador, agregando cartas de Calavera a las filas.
- **E — Silencio:** hablar está restringido; completen cartas de Tarea para avanzar su Llave.
- **F — Dragón:** etapa final con áreas de Revividos personales, recetas del Río y un Dragón.

# En solitario
Un jugador controla tres Gólems (Alfa, Beta, Gama) con usos limitados de discos; un modo Historia se puntúa sobre 100.
`,
faq: `
# ¿Puedo jugar al Río un número maldito?
Sí. Las Maldiciones solo restringen el Campo. Las cartas malditas también sirven para Joyas.

# ¿Una Rara puede ir después de un 9 en MONTAÑA?
Sí — las Raras ignoran por completo las reglas de colocación y toman el valor que convenga.

# ¿La regla de color aplica a ambas mitades de una carta de dos colores?
Sí. Una vez colocada, su orientación (y sus colores) queda fija.

# Una Revivida vacía mi mazo — ¿robo normal?
Sí. Las 8 cartas del Eterno se vuelven tu mazo de inmediato; luego rellena a 3.

# ¿Ganar y perder en el mismo turno?
Gana la victoria.

# ¿Puedo dar la pista "puedo jugar en Montaña"?
Solo con tus discos. De palabra no puedes revelar números ni colores.

# ¿Puedo revisar el descarte?
Se permite pero no se recomienda más allá de tus cartas Iniciales o una carta mencionada; una variante más estricta lo prohíbe.
`,
},
});
