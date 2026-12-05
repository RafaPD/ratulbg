BGWiki.registerContent({
id: "dinosaur-island",
en: { guide: `
# Goal
Most **VP** at the end. The game ends after the round in which **only one objective card** is still unclaimed.

# Setup in brief
- Dice pool: **2 DNA dice per player + 1**. Market rows ($5/$4/$3/$2) get an attraction, a lab upgrade and a specialist each. Three recipe stacks (herbivore, small carnivore, large carnivore). Reveal **players + 1** objectives from the short, medium or long stack (that sets game length). Reveal 2 plot twists.
- You get a lab board, park board, 9 workers (4 in your pool), 3 scientists, a starting dinosaur, excitement 1, VP 10, threat 1, security 1. First player starts with $15; each next player +$1.

# A round = 5 phases
**1. Research** — roll the dice pool onto the research center. In turn order place your **3 scientists** one at a time:
- **Research DNA:** DNA symbols on a die × scientist level (up to your storage).
- **Cold storage:** raise your DNA limits by the scientist's level.
- **Recipe:** take a dino recipe (needs a minimum scientist level) — it fills two park zones.
- **Pass:** the scientist becomes an extra worker this round.
The leftover die with the most threat pips goes to the holding area (adds threat in Park).

**2. Market** — 2 actions each, in turn order: hire a **specialist** (max 3), build an **attraction**, buy a **lab upgrade**, **buy DNA**, or pass (+$2, you still get your 2nd action).

**3. Workers** (everyone at once) — put workers on lab slots: refine DNA (2 basic → 1 advanced), **create dinosaurs** (spend the recipe's DNA; excitement and threat go up), buy **security**, upgrade paddocks (up to 4 dinos), venture capital ($).

**4. Park**
1. Draw visitors = **excitement**. Earn **$1 per patron** (hooligans pay nothing).
2. Place them: hooligans first; attractions hold their listed number; exhibits hold **one visitor per dinosaur**. The rest wait at the entrance.
3. **Threat − security** = visitors eaten (patrons first). Each eaten visitor = **−1 VP**.
4. Each patron at an attraction/exhibit scores **1 VP** (food attractions: $2 instead if you like).

**5. Cleanup** — lowest VP goes first next round; market slides down and refills; new recipes; workers, scientists and visitors go back.

# Objectives
Meet a requirement → claim it with a corporation token. Others who also meet it during the same phase can claim it too.

# Final scoring
Attraction VP + exhibits (**VP × dinosaurs**; an **empty exhibit is −10**) + objectives + **$5 = 1 VP**. Tie → most money.
`},
es: {
subtitle: "Arma un parque de dinosaurios — y trata de que no se coman a los visitantes",
blurb: "Elige dados de ADN, crea dinosaurios, construye atracciones y mantén la seguridad por encima de la amenaza en un parque estilo noventero.",
guide: `
# Objetivo
Tener más **PV** al final. La partida termina después de la ronda en la que **solo queda un objetivo** sin reclamar.

# Preparación rápida
- Reserva de dados: **2 dados de ADN por jugador + 1**. Cada fila del mercado ($5/$4/$3/$2) recibe una atracción, una mejora de laboratorio y un especialista. Tres pilas de recetas (herbívoro, carnívoro chico, carnívoro grande). Revelen **jugadores + 1** objetivos de la pila corta, mediana o larga (eso define la duración). Revelen 2 giros de trama.
- Cada quien recibe tablero de laboratorio, tablero de parque, 9 trabajadores (4 en su reserva), 3 científicos, un dinosaurio inicial, emoción 1, PV 10, amenaza 1 y seguridad 1. El primer jugador empieza con $15; cada siguiente, $1 más.

# Una ronda = 5 fases
**1. Investigación** — tiren los dados al centro de investigación. En orden de turno coloca a tus **3 científicos**, uno a la vez:
- **Investigar ADN:** símbolos de ADN del dado × nivel del científico (hasta tu almacenamiento).
- **Almacenamiento en frío:** sube tus límites de ADN según el nivel del científico.
- **Receta:** toma una receta de dinosaurio (pide un nivel mínimo de científico) — ocupa dos zonas del parque.
- **Pasar:** ese científico se vuelve un trabajador extra esta ronda.
El dado sobrante con más puntos de amenaza va al área de espera (suma amenaza en el Parque).

**2. Mercado** — 2 acciones cada quien, en orden: contratar un **especialista** (máx. 3), construir una **atracción**, comprar una **mejora de laboratorio**, **comprar ADN**, o pasar (+$2; igual tienes tu 2.ª acción).

**3. Trabajadores** (todos a la vez) — pon trabajadores en el laboratorio: refinar ADN (2 básicos → 1 avanzado), **crear dinosaurios** (gasta el ADN de la receta; suben la emoción y la amenaza), comprar **seguridad**, ampliar recintos (hasta 4 dinos), capital de riesgo ($).

**4. Parque**
1. Saca visitantes = **emoción**. Ganas **$1 por visitante normal** (los revoltosos no pagan).
2. Acomódalos: primero los revoltosos; las atracciones tienen su capacidad indicada; las exhibiciones admiten **un visitante por dinosaurio**. Los demás esperan en la entrada.
3. **Amenaza − seguridad** = visitantes devorados (primero los normales). Cada devorado = **−1 PV**.
4. Cada visitante normal en una atracción/exhibición da **1 PV** (en las de comida puedes tomar $2 en su lugar).

**5. Limpieza** — quien tenga menos PV juega primero la siguiente ronda; el mercado se recorre y se rellena; nuevas recetas; regresan trabajadores, científicos y visitantes.

# Objetivos
Si cumples un requisito → reclámalo con una ficha de corporación. Quien también lo cumpla durante la misma fase puede reclamarlo.

# Puntuación final
PV de atracciones + exhibiciones (**PV × dinosaurios**; una **exhibición vacía resta 10**) + objetivos + **$5 = 1 PV**. Empate → más dinero.
`,
rules: `
# Preparación
1. Pongan el mercado, el centro de investigación y el tablero de tracks; el banco, dinosaurios, recintos y modificadores como reserva; los 80 visitantes (70 normales, 10 revoltosos) en la bolsa.
2. **Reserva de dados:** 2 dados de ADN por jugador + 1.
3. **Mercado:** barajen los especialistas boca abajo; barajen atracciones y mejoras de laboratorio (quiten las fichas "4+" con 3 jugadores, "3+" y "4+" con 2). Pilas de Dino Research II y DNA Refinement II boca arriba. Pongan en cada fila de $5/$4/$3/$2 una atracción, una mejora y un especialista.
4. **Recetas:** 3 pilas boca abajo (carnívoro grande, carnívoro chico, herbívoro), volteando la de arriba de cada una.
5. **Objetivos:** elijan la pila corta, mediana o larga; revelen jugadores + 1 cartas.
6. **Giros de trama:** revelen 2 (si se contradicen, saquen otro). Aplican toda la partida.
7. Cada jugador: tablero de laboratorio, de parque, 9 trabajadores, 3 científicos, 5 fichas de corporación, cubos marcadores y de límite. 4 trabajadores en tu reserva, 4 en el suministro, 1 en el orden de turno. Límites de ADN: 4 para los básicos (azul, rosa, morado), 2 para los avanzados (verde, rojo, naranja); empiezas con 1 de cada básico. Un dinosaurio inicial en tu recinto inicial; emoción 1, PV 10, amenaza 1, seguridad 1.
8. El primer jugador recibe $15 y cada siguiente $1 más.

# Fase 1 — Investigación
- El primer jugador tira la reserva de dados y pone un dado en cada espacio del centro de investigación.
- En orden de turno, cada quien coloca un científico a la vez (uno por espacio) hasta que todos pusieron 3:
  - **Investigar ADN:** símbolos de ADN del dado × nivel del científico, de ese tipo, hasta tu almacenamiento. Las caras raras (trabajador extra, mejora de recinto) requieren tu científico de nivel 3 y no se multiplican.
  - **Aumentar almacenamiento en frío:** sube tus límites de ADN según el nivel del científico, repartido como quieras.
  - **Conseguir una receta:** cada espacio pide un nivel mínimo de científico. La receta va a tu parque (2 zonas).
  - **Pasar:** mueve un científico a tu reserva de trabajadores para esta ronda (igual juegas tus 3 turnos).
- El dado sin usar con más puntos de amenaza va al área de espera; sus puntos se suman a la amenaza en la fase de Parque.

# Fase 2 — Mercado
Dos acciones cada quien, en orden de turno (pasar da $2 y conservas tu segunda acción):
- **Contratar especialista:** paga el costo de la fila; máximo 3 (contratar un 4.º despide a uno).
- **Construir atracción:** su propio costo + el de la fila; ponla en una zona vacía del parque.
- **Mejora de laboratorio:** paga el costo de la fila; ponla en un espacio del laboratorio (las nuevas llenan primero los espacios vacíos; luego pueden tapar las viejas).
- **Comprar ADN:** paga $2–$5 según el mercado y descarta un elemento no especial de esa fila.

# Fase 3 — Trabajadores (simultánea)
Asigna trabajadores de tu reserva a los espacios del laboratorio (normalmente un trabajador por espacio por ronda, salvo que diga ilimitado).
- **Refinar ADN:** 2 de ADN básico → 1 avanzado del tipo indicado.
- **Investigar dinosaurios:** gasta el ADN de una receta de tu parque para agregar un dinosaurio a su recinto (debe haber lugar). La **emoción** sube según el valor de la receta (máx. 20); la **amenaza** sube según la amenaza de la receta.
- **Seguridad:** paga para subir la seguridad (arriba de 10 cuesta $5 por nivel; usa el modificador +10).
- **Ampliar recinto:** paga para subir la capacidad (máx. 4 dinosaurios).
- **Capital de riesgo:** gana dinero.

# Fase 4 — Parque
1. **Atraer visitantes:** saca de la bolsa tantos como tu emoción. Ganas $1 por cada visitante normal, aunque no tenga lugar.
2. **Acomodar filas:** los revoltosos se colocan primero. Las atracciones admiten su número indicado; las exhibiciones, un visitante por dinosaurio. Los demás esperan en la entrada.
3. **Dinos sueltos:** amenaza (del parque + puntos del dado en espera) − seguridad = visitantes devorados (si es positivo). Primero los normales y luego los revoltosos; primero los del parque y luego los de la entrada. Cada devorado regresa a la bolsa y cuesta **1 PV** (los PV pueden ser negativos).
4. **Puntuar:** cada visitante normal en una atracción o exhibición da 1 PV ($2 en las atracciones de comida, si prefieres). Los revoltosos y los de la entrada no dan nada.

# Fase 5 — Limpieza
1. Nuevo orden de turno: menos PV primero (los empates conservan el orden anterior).
2. Descarten la fila de $2 del mercado, bajen los elementos una fila y rellenen.
3. Volteen recetas nuevas donde haga falta.
4. Regresen trabajadores y científicos; todos los visitantes a la bolsa.
5. Resuelvan los giros de trama de fin de ronda.

# Objetivos
Cumple el requisito de un objetivo → reclámalo con una ficha de corporación. Quien también lo cumpla antes de que termine esa fase puede reclamarlo. Los objetivos dan 6–8 PV al final.

# Fin de la partida y puntuación final
Cuando solo queda un objetivo sin reclamar, terminen la ronda y luego:
- Atracciones: PV impresos.
- Exhibiciones: PV × dinosaurios del recinto; **una exhibición vacía resta 10 PV**.
- Objetivos según su valor.
- $5 = 1 PV. Empates → más dinero.

# En solitario
5 dados de ADN; 22 visitantes normales + 3 revoltosos en la bolsa. Saca 10 objetivos solitarios y quédate 7 boca arriba; el resto forma el mazo de la IA, que quita elementos del mercado/investigación cada ronda. Los visitantes devorados salen del juego. Puntúa objetivos por ronda (10/10/7/5/3/2/1); si en una ronda no puntuaste ninguno, descarta un objetivo. 7 rondas; +10 PV si nunca descartaste un objetivo.

# Variantes
*Sistemas predecibles* — sin giros de trama. *Teoría del caos* — vuelve a tirar el dado del área de espera en la fase de Parque.
`,
faq: `
# ¿Pasar en Investigación desperdicia un científico?
No — se vuelve un trabajador extra esta ronda, y aun así juegas tus tres turnos de investigación.

# ¿Me dan $1 por un visitante que no cabe?
Sí. Todo visitante normal que sacas paga $1. Los revoltosos no pagan.

# ¿Cuántos visitantes caben en una exhibición?
Uno por dinosaurio en ese recinto.

# ¿A quién se comen primero?
A los visitantes normales antes que a los revoltosos; a los del parque antes que a los que esperan en la entrada.

# ¿De verdad una exhibición vacía resta 10?
Sí, al final. No compres recetas que no vayas a llenar.

# ¿Cuándo cambian la emoción y la amenaza?
En cuanto creas un dinosaurio.

# Pasar en el Mercado
Da $2 y conservas tu segunda acción.
`,
},
});
