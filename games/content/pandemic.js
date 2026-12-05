BGWiki.registerContent({
id: "pandemic",
en: { guide: `
# Goal
Discover **cures for all 4 diseases** (blue, yellow, black, red). You all lose on the **8th outbreak**, when a disease **runs out of cubes**, or when you must draw and the **player deck is empty**.

# Setup
1. Research station and all pawns in **Atlanta**. Outbreaks at 0, infection rate at 2.
2. Infect 9 cities: 3 cities get 3 cubes, 3 get 2, 3 get 1.
3. Deal each player a random **role**.
4. Deal player cards: **4 players → 2 each · 3 → 3 · 2 → 4**.
5. Split the rest into **4 / 5 / 6 piles** (intro / standard / heroic), shuffle an **Epidemic** into each and stack them.
6. Highest-population city card starts.

# Your turn
**1. Four actions** (repeats allowed)
| Action | How |
|---|---|
| Drive / Ferry | Move along a line to a connected city |
| Direct Flight | Discard a city card → fly to **that** city |
| Charter Flight | Discard the card of the city **you're in** → fly anywhere |
| Shuttle Flight | Research station → any other research station |
| Build a station | Discard the card of the city you're in |
| Treat Disease | Remove 1 cube (all cubes of that colour if it's cured) |
| Share Knowledge | With someone in your city: give or take **the card of that city** |
| Discover a Cure | At a station, discard **5 cards of one colour** |

**2. Draw 2 player cards** (hand limit 7). **Epidemic:** ① infection rate +1 → ② the **bottom** infection card gets **3 cubes** → ③ shuffle the infection discard and put it **on top** of the infection deck.

**3. Infect cities:** flip as many infection cards as the infection rate; 1 cube each.

# Outbreaks
A city that would get a **4th cube** of a colour **outbreaks** instead: outbreak marker +1 and **1 cube in every connected city**. Chains happen, but each city outbreaks only once per chain.

# Cured & eradicated
- **Cured:** Treat removes all cubes of that colour.
- **Eradicated:** cured and no cubes of it on the board → that colour is never placed again.

# Events
Event cards can be played at any time — even on someone else's turn — and don't cost an action.

# Roles (quick)
Medic (treat all; clears cured cubes for free) · Scientist (cure with 4) · Researcher (give any card) · Dispatcher (move others' pawns) · Operations Expert (build free; special flight) · Quarantine Specialist (blocks cubes nearby) · Contingency Planner (reuse an event).
`},
es: {
subtitle: "El clásico cooperativo de Matt Leacock",
blurb: "Vuelen por el mundo tratando enfermedades y descubriendo curas antes de que los brotes y las epidemias acaben con la humanidad.",
guide: `
# Objetivo
Descubrir **curas para las 4 enfermedades** (azul, amarilla, negra, roja). Todos pierden con el **8.º brote**, cuando una enfermedad **se queda sin cubos** o cuando hay que robar y el **mazo de jugadores está vacío**.

# Preparación
1. Centro de investigación y todos los peones en **Atlanta**. Brotes en 0, tasa de infección en 2.
2. Infecten 9 ciudades: 3 ciudades reciben 3 cubos, 3 reciben 2 y 3 reciben 1.
3. Repartan a cada jugador un **rol** al azar.
4. Repartan cartas de jugador: **4 jugadores → 2 cada quien · 3 → 3 · 2 → 4**.
5. Dividan el resto en **4 / 5 / 6 pilas** (introductorio / estándar / heroico), metan una **Epidemia** en cada una y apílenlas.
6. Empieza quien tenga la carta de la ciudad con más población.

# Tu turno
**1. Cuatro acciones** (se pueden repetir)
| Acción | Cómo |
|---|---|
| Manejar / Ferry | Muévete por una línea a una ciudad conectada |
| Vuelo directo | Descarta una carta de ciudad → vuela a **esa** ciudad |
| Vuelo chárter | Descarta la carta de la ciudad **donde estás** → vuela a donde sea |
| Puente aéreo | De un centro de investigación a cualquier otro |
| Construir un centro | Descarta la carta de la ciudad donde estás |
| Tratar enfermedad | Quita 1 cubo (todos los de ese color si ya está curada) |
| Compartir conocimiento | Con alguien en tu ciudad: da o toma **la carta de esa ciudad** |
| Descubrir una cura | En un centro, descarta **5 cartas de un mismo color** |

**2. Roba 2 cartas de jugador** (límite de mano 7). **Epidemia:** ① tasa de infección +1 → ② la carta de infección **de hasta abajo** recibe **3 cubos** → ③ barajen el descarte de infección y pónganlo **encima** del mazo de infección.

**3. Infecta ciudades:** volteen tantas cartas de infección como la tasa; 1 cubo en cada una.

# Brotes
Una ciudad que recibiría un **4.º cubo** de un color tiene un **brote**: marcador de brotes +1 y **1 cubo en cada ciudad conectada**. Puede haber reacciones en cadena, pero cada ciudad brota una sola vez por cadena.

# Curada y erradicada
- **Curada:** Tratar quita todos los cubos de ese color.
- **Erradicada:** curada y sin cubos de ese color en el tablero → ese color ya no se vuelve a colocar.

# Eventos
Las cartas de evento se juegan en cualquier momento — incluso en el turno de otro — y no cuestan acción.

# Roles (rápido)
Médico (trata todo; quita gratis los cubos curados) · Científica (cura con 4) · Investigadora (da cualquier carta) · Despachadora (mueve los peones de otros) · Experto en Operaciones (construye gratis; vuelo especial) · Especialista en Cuarentena (bloquea cubos cerca) · Planificador de Contingencias (reutiliza un evento).
`,
rules: `
# Preparación
1. Tablero; centro de investigación en **Atlanta**; todos los peones en Atlanta.
2. Marcador de brotes en 0; marcador de tasa de infección en la primera casilla (2).
3. Infecten 9 ciudades: volteen 3 cartas → 3 cubos en cada una; 3 cartas → 2 cubos; 3 cartas → 1 cubo. Pónganlas en el descarte de infección.
4. Repartan a cada jugador una carta de rol y su peón al azar.
5. Repartan cartas de jugador (ciudades + eventos, sin epidemias): **4 jugadores 2 cada quien, 3 jugadores 3, 2 jugadores 4.**
6. Dividan el resto en pilas según la dificultad — **4 Epidemias (introductorio), 5 (estándar), 6 (heroico)** — metan una Epidemia en cada pila, barajen cada una y apílenlas.
7. Empieza el jugador con la carta de la ciudad de mayor población.

# Acciones (4 por turno, se pueden repetir)
- **Manejar/Ferry:** a una ciudad conectada por una línea.
- **Vuelo directo:** descarta una carta de ciudad para moverte a esa ciudad.
- **Vuelo chárter:** descarta la carta de la ciudad donde estás para moverte a cualquier lugar.
- **Puente aéreo:** de un centro de investigación a cualquier otro.
- **Construir un centro de investigación:** descarta la carta de tu ciudad actual (máx. 6 centros; si se acaban, mueve uno).
- **Tratar enfermedad:** quita 1 cubo de un color de tu ciudad; si esa enfermedad está curada, quita todos los de ese color.
- **Compartir conocimiento:** tú y otro jugador en la misma ciudad; da o toma la carta **de esa ciudad**. El límite de mano aplica de inmediato.
- **Descubrir una cura:** en un centro de investigación, descarta 5 cartas del mismo color.

# Robar
Roba 2 cartas de jugador. Si no puedes, pierden. Límite de mano 7 — descarta o juega eventos de inmediato.

## Epidemia
1. **Aumentar:** avanza el marcador de tasa de infección.
2. **Infectar:** roba la carta de **hasta abajo** del mazo de infección, pon 3 cubos ahí (brote si se pasaría de 3) y descártala.
3. **Intensificar:** baraja el descarte de infección y ponlo encima del mazo de infección.
Si salen dos epidemias juntas, resuélvanlas en orden.

# Infectar
Volteen tantas cartas de infección como la tasa de infección; agreguen 1 cubo del color de la carta a cada ciudad. Los colores erradicados no agregan nada.

# Brotes
Una ciudad que recibiría un 4.º cubo de un color tiene un brote: el marcador de brotes avanza 1 y se agrega 1 cubo de ese color a cada ciudad conectada. Puede haber reacciones en cadena, pero cada ciudad brota solo una vez por cadena.

# Curas y erradicación
- Curada: la enfermedad sigue propagándose, pero Tratar quita todos sus cubos.
- Erradicada: curada y sin cubos en el tablero — las infecciones nuevas de ese color no hacen nada.

# Ganar / perder
- **Ganan:** al descubrir las 4 curas (de inmediato — no hace falta quitar los cubos).
- **Pierden:** 8.º brote; hay que poner cubos y no quedan de ese color; un jugador debe robar y el mazo de jugadores está vacío.

# Roles (juego base)
| Rol | Habilidad |
|---|---|
| Planificador de Contingencias | Como acción, toma un evento del descarte; guarda 1 |
| Despachadora | Mueve los peones de otros como si fueran suyos; mueve un peón hasta otro peón |
| Médico | Tratar quita todos los cubos; quita solo los cubos curados donde esté |
| Experto en Operaciones | Construye un centro sin carta; una vez por turno vuela de un centro a cualquier lugar descartando cualquier carta de ciudad |
| Especialista en Cuarentena | Impide cubos y brotes en su ciudad y las conectadas |
| Investigadora | Puede dar cualquier carta de ciudad al Compartir conocimiento |
| Científica | Cura con 4 cartas |

# Eventos (ejemplos)
Puente aéreo, Pronóstico, Subsidio del gobierno, Una noche tranquila, Población resistente — se juegan en cualquier momento y no cuentan como acción.
`,
faq: `
# ¿Puedo jugar un evento durante el paso de infección?
Sí. Los eventos se juegan en cualquier momento (incluso en turno ajeno), solo no a la mitad de resolver otra carta. Truco clásico: juega **Población resistente** entre los pasos Infectar e Intensificar de una Epidemia para quitar la carta que acaba de salir.

# ¿El Médico gasta acción para quitar cubos curados?
No, es pasivo: al entrar a una ciudad (o estar ahí) quita los cubos de enfermedades curadas.

# Compartir conocimiento con la Investigadora — ¿en turno de quién?
De cualquiera de los dos; la Investigadora puede dar cualquier carta de ciudad, pero para recibir sí debe coincidir con tu ciudad.

# ¿Podemos ver el descarte de infección?
Sí, los descartes son públicos.

# ¿Perdemos si el mazo tiene 1 carta y debo robar 2?
Sí — pierden en cuanto no puedes robar las 2 cartas.

# ¿Puedo curar en cualquier centro de investigación?
Sí, en cualquiera; el color de las cartas debe coincidir con la enfermedad, no con la ubicación del centro.
`,
},
});
