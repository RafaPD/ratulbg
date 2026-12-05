BGWiki.registerContent({
id: "ra",
en: { guide: `
# Goal
Most points after **3 epochs**. You score from tiles won at auction. Everyone starts with **10 points**.

# Setup
All tiles in the bag. Deal sun disks (disk 1 face up in the centre):
| Players | Disk sets |
|---|---|
| 2 | 9-6-5-2 · 8-7-4-3 |
| 3 | 13-8-5-2 · 12-9-6-3 · 11-10-7-4 |
| 4 | 13-6-2 · 12-7-3 · 11-8-4 · 10-9-5 |
| 5 | 16-7-2 · 15-8-3 · 14-9-4 · 13-10-5 · 12-11-6 |
Highest disk starts.

# Your turn — do ONE
1. **Draw a tile** from the bag. A normal tile goes on the **auction track**. A **Ra tile** goes on the Ra track and starts an auction.
2. **Invoke Ra** — start an auction yourself (if the auction track is full, this or a God is all you can do).
3. **Use God tiles** you own — each God takes one non-God tile from the track.

# Auctions
- Starting left of whoever triggered it, each player **bids once** with one face-up sun disk (higher than the current bid) or passes. The trigger player bids last (if you invoked Ra voluntarily and everyone passed, you must bid).
- The winner takes **every tile** on the track, puts the winning disk **in the centre**, and takes the old centre disk **face down** — usable next epoch.
- **Disasters** in your lot make you discard 2 matching tiles (Funeral → Pharaohs, Drought → Nile/Flood, Civil War → Civilizations, Earthquake → Monuments).

# The epoch ends when
The Ra tile that fills the **last Ra-track space** is drawn (no auction), or **everyone has used all their disks**.

# Epoch scoring
| Tile | Points |
|---|---|
| God | 2 each |
| Gold | 3 each |
| Pharaohs | most +5, fewest −2 (kept all game) |
| Nile + Flood | 1 per tile — only if you have **≥1 Flood** (Niles kept, Floods discarded) |
| Civilization | none −5 · 1–2 types 0 · 3 types +5 · 4 +10 · 5 +15 |
Then flip your disks face up for the next epoch.

# Game end
After epoch 3 also score **Monuments** (by different types and by sets of the same type) and **sun disks** (highest total +5, lowest −5).

# Traders (expansion)
Trader tiles come out of the bag like normal. When someone gains Trader tiles, **every other player** puts on their harbor **1 crate per Trader they already own, for each tile gained**. Each epoch: 1 point per Trader, 1 per small crate, 3 per large crate — then all Traders and crates are cleared.
`},
es: {
subtitle: "El clásico de subastas y riesgo de Reiner Knizia · con Traders",
blurb: "Puja con discos de sol por lotes cada vez más grandes de losetas egipcias durante tres épocas — si esperas demasiado, Ra termina la época.",
guide: `
# Objetivo
Más puntos tras **3 épocas**. Puntúas con las losetas que ganas en subasta. Todos empiezan con **10 puntos**.

# Preparación
Todas las losetas en la bolsa. Repartan discos de sol (el disco 1 boca arriba en el centro):
| Jugadores | Juegos de discos |
|---|---|
| 2 | 9-6-5-2 · 8-7-4-3 |
| 3 | 13-8-5-2 · 12-9-6-3 · 11-10-7-4 |
| 4 | 13-6-2 · 12-7-3 · 11-8-4 · 10-9-5 |
| 5 | 16-7-2 · 15-8-3 · 14-9-4 · 13-10-5 · 12-11-6 |
Empieza quien tenga el disco más alto.

# Tu turno — haz UNA
1. **Saca una loseta** de la bolsa. Una loseta normal va al **track de subasta**. Una **loseta de Ra** va al track de Ra y empieza una subasta.
2. **Invoca a Ra** — empiezas tú una subasta (si el track de subasta está lleno, solo puedes hacer esto o usar un Dios).
3. **Usa losetas de Dios** que tengas — cada Dios toma una loseta (que no sea Dios) del track.

# Subastas
- Empezando a la izquierda de quien la provocó, cada jugador **puja una vez** con un disco de sol boca arriba (mayor que la puja actual) o pasa. Quien la provocó puja al final (si invocaste a Ra por tu cuenta y todos pasaron, debes pujar).
- El ganador se lleva **todas las losetas** del track, pone su disco ganador **en el centro** y toma el disco viejo del centro **boca abajo** — lo podrá usar la siguiente época.
- Los **Desastres** de tu lote te obligan a descartar 2 losetas del tipo correspondiente (Funeral → Faraones, Sequía → Nilo/Inundación, Guerra civil → Civilizaciones, Terremoto → Monumentos).

# La época termina cuando
Sale la loseta de Ra que llena la **última casilla del track de Ra** (sin subasta), o **todos usaron todos sus discos**.

# Puntuación de la época
| Loseta | Puntos |
|---|---|
| Dios | 2 cada una |
| Oro | 3 cada una |
| Faraones | quien tenga más +5, menos −2 (se conservan toda la partida) |
| Nilo + Inundación | 1 por loseta — solo si tienes **≥1 Inundación** (los Nilos se quedan, las Inundaciones se descartan) |
| Civilización | ninguna −5 · 1–2 tipos 0 · 3 tipos +5 · 4 +10 · 5 +15 |
Luego volteen sus discos boca arriba para la siguiente época.

# Fin de la partida
Después de la época 3 también se puntúan los **Monumentos** (por tipos distintos y por juegos del mismo tipo) y los **discos de sol** (total más alto +5, más bajo −5).

# Traders (expansión)
Las losetas de Comerciante salen de la bolsa como las demás. Cuando alguien gana losetas de Comerciante, **cada uno de los demás jugadores** pone en su puerto **1 caja por cada Comerciante que ya tenga, por cada loseta ganada**. Cada época: 1 punto por Comerciante, 1 por caja chica, 3 por caja grande — y luego se retiran todos los Comerciantes y cajas.
`,
rules: `
> [!NOTE]
> El Ra base está resumido de lo que se conoce de las reglas publicadas y de la transcripción de RulesPal; revisa la tarjeta de puntuación de tu caja para los valores exactos de tu edición.

# Componentes
Tablero con track de Ra y track de subasta, ~180 losetas en una bolsa (Dioses, Oro, Faraones, Nilo, Inundaciones, Civilizaciones, Monumentos, Desastres, losetas de Ra), discos de sol del 1 al 16, figura/marcador de época, fichas de puntos.

# Preparación
1. Todas las losetas en la bolsa.
2. Repartan los discos de sol según el número de jugadores (el disco 1 va boca arriba en el centro del tablero):

| Jugadores | Juegos de discos |
|---|---|
| 2 | 9-6-5-2 · 8-7-4-3 |
| 3 | 13-8-5-2 · 12-9-6-3 · 11-10-7-4 |
| 4 | 13-6-2 · 12-7-3 · 11-8-4 · 10-9-5 |
| 5 | 16-7-2 · 15-8-3 · 14-9-4 · 13-10-5 · 12-11-6 |

3. Cada jugador empieza con 10 puntos. Empieza quien tenga el disco más alto.

# Turno
Haz exactamente una:
- **Sacar una loseta:** si es de Ra, ponla en la siguiente casilla del track de Ra y empieza una subasta (los jugadores deben pujar o pasar). Si no, ponla en la siguiente casilla del track de subasta.
- **Invocar a Ra:** empieza una subasta ahora. Obligatorio si el track de subasta está lleno (8 losetas) — entonces solo puedes invocar a Ra o usar un Dios.
- **Usar losetas de Dios** de tu colección: cada Dios que descartes toma una loseta (que no sea Dios) del track de subasta.

# Subastas
- Empezando por el jugador a la izquierda de quien convocó la subasta, cada jugador tiene una oportunidad de pujar un disco de sol boca arriba mayor que la puja más alta, o pasar. Quien convocó va al final.
- Si invocaste a Ra por tu cuenta y todos pasaron, **debes** pujar si puedes (en la mayoría de las ediciones). En una subasta por loseta de Ra todos pueden pasar; si el track estaba lleno, las losetas se descartan.
- El ganador se lleva todas las losetas del track, pone su disco ganador boca arriba en el centro y toma el disco viejo del centro **boca abajo** (lo podrá usar la siguiente época).

# Desastres (al ganarlos)
- **Funeral:** descarta 2 Faraones. **Sequía:** descarta 2 Nilo/Inundación (Inundaciones primero). **Guerra civil:** descarta 2 Civilizaciones. **Terremoto:** descarta 2 Monumentos. Si tienes menos, descarta lo que tengas.

# Fin de una época
La época termina de inmediato cuando se saca la loseta de Ra que llena la última casilla del track de Ra (no hay subasta), o cuando todos los jugadores tienen todos sus discos boca abajo. Las losetas que quedan en el track de subasta se descartan. Un jugador sin discos boca arriba se salta sus turnos el resto de la época; si solo un jugador tiene discos, sigue jugando él solo.

## Puntuación de la época
- **Dioses:** 2 puntos cada uno (luego se descartan).
- **Oro:** 3 puntos cada uno (se descartan).
- **Faraones:** quien tenga más +5, quien tenga menos −2 (se conservan entre épocas).
- **Nilo e Inundación:** si tienes al menos una Inundación, 1 punto por cada Nilo + Inundación; sin Inundación → 0. Las Inundaciones se descartan; los Nilos se quedan.
- **Civilización:** sin losetas de Civilización −5; 3 tipos distintos +5; 4 tipos +10; 5 tipos +15 (se descartan).
- Volteen sus discos boca arriba para la siguiente época.

# Puntuación final (después de la época 3)
- **Monumentos:** por número de tipos distintos y por juegos de monumentos iguales (ver tabla del tablero).
- **Discos de sol:** valor total — el más alto +5, el más bajo −5.
- Gana la puntuación más alta.
`,
faq: `
# ¿Puedo pujar si no tengo discos boca arriba?
No. Los jugadores sin discos boca arriba quedan fuera el resto de la época.

# ¿Los Faraones se reinician cada época?
No — Faraones y Nilos se quedan toda la partida. Inundaciones, Dioses, Oro y Civilizaciones se descartan después de puntuar cada época.

# Un Desastre viene con losetas que necesito — ¿pierdo también las buenas?
Los Desastres se resuelven contra las losetas que ya tienes y las del lote; tú eliges qué losetas del tipo descartar (cuando hay opción).

# ¿Para qué sirve el disco del centro boca abajo?
Esta época para nada. Voltéalo para la siguiente — puede ser una gran mejora o un retroceso.

# El track de subasta está lleno. ¿Qué puedo hacer?
Solo invocar a Ra o jugar una loseta de Dios.
`,
expansions: `
# Ra: Traders
Agrega un tipo nuevo de loseta y tableros de puerto personales. Necesita el juego Ra. (La edición Regular es para el Ra de losetas de cartón; la edición Pharaoh, para la versión de lujo.)

## Componentes
5 tableros de puerto (muelle), 20 losetas de Comerciante, 30 cajas chicas (1), 10 cajas grandes (3), 10 marcadores de diez puntos.

## Cambios en la preparación
1. Cada jugador pone un tablero de puerto arriba de su área de juego.
2. Metan las 20 losetas de Comerciante a la bolsa con las losetas normales.
3. Cajas a la mano. Los marcadores de diez puntos se unen a la reserva de puntos.

## Cómo funcionan los Comerciantes
- Las losetas de Comerciante salen de la bolsa como cualquier loseta de subasta.
- Ganas un Comerciante al **ganar una subasta** que lo incluya o al **gastar un Dios** para tomarlo.
- Cuando recibes loseta(s) de Comerciante: **cada uno de los otros jugadores** pone **1 caja chica en su puerto por cada Comerciante que ya tenga**. Luego tú pones tu(s) loseta(s) nueva(s) en el lado derecho de tu tablero de puerto.
- No recibes cajas por los Comerciantes que acabas de ganar.
- Una caja grande vale 3 chicas (se pueden cambiar libremente). No hay límite de cajas en un puerto.

## Puntuación (cada época)
- 1 punto por cada loseta de Comerciante que tengas, 1 por cada caja chica, 3 por cada caja grande.
- Luego **se retiran del juego todas las losetas de Comerciante** y todas las cajas regresan a la reserva.

## Ejemplo
Ganas una subasta con 2 Comerciantes. Tú no recibes cajas. Un rival que ya tenía 1 Comerciante recibe 2 cajas (1 por su Comerciante, por cada una de las 2 losetas que ganaste); un rival con 3 Comerciantes recibe 6.

> [!TIP]
> Fórmula rápida para cada *otro* jugador: **cajas = Comerciantes que tiene × losetas de Comerciante que acabas de ganar.** Los Comerciantes tardíos valen más para los demás, así que piénsalo dos veces antes de agarrar uno.
`,
},
});
