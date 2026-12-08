/* "At a glance" strips (turn order, in sequence) and diagrams shown on each Player guide.
   Each step: [icon, title, text]. Icons live in assets/figures.js; diagrams in window.FIGS. */
BGWiki.registerVisuals({
  "arcs": {
    en: [["cards", "Lead", "Play a card: its pips = actions of its suit. Maybe declare an ambition."], ["swap", "Follow", "Surpass (all pips), Copy face-down (1 action) or Pivot (1 action)."], ["crown", "Initiative", "Highest surpasser takes it — or seize it once per round."], ["trophy", "Chapter end", "Score declared ambitions. 27/30/33 Power wins."]],
    es: [["cards", "Liderar", "Juega una carta: sus pips = acciones de su palo. Puedes declarar una ambición."], ["swap", "Seguir", "Superar (todos los pips), Copiar boca abajo (1 acción) o Pivotar (1 acción)."], ["crown", "Iniciativa", "La toma quien superó más alto — o róbala una vez por ronda."], ["trophy", "Fin de capítulo", "Se puntúan ambiciones declaradas. Ganas con 27/30/33 de Poder."]],
  },
  "bomb-busters": {
    en: [["eye", "Sort & mark", "Sort your wires low → high. Place one info token."], ["target", "Dual cut", "Point at a teammate's wire and name a value you hold."], ["check", "Solo cut", "All remaining copies of a value are yours? Cut them alone."], ["bomb", "Don't boom", "Red wire or dial at the skull = mission failed."]],
    es: [["eye", "Ordenar y marcar", "Ordena tus cables de menor a mayor. Pon una ficha de info."], ["target", "Corte doble", "Apunta a un cable de un compañero y nombra un valor que tengas."], ["check", "Corte solo", "¿Todas las copias restantes de un valor son tuyas? Córtalas solo."], ["bomb", "Sin explosión", "Cable rojo o dial en la calavera = misión fallida."]],
    figs: ["bomb-busters-cut"],
  },
  "bookshelf": {
    en: [["cards", "Draw 2, keep 1", "The other goes to the bottom of the deck."], ["book", "Stack", "Put the card on top; take the books it shows."], ["hand", "Place together", "Two players place books at once — every X covered."], ["cat", "Move the cat", "Up one shelf. Reach 8 cards tall to win."]],
    es: [["cards", "Roba 2, quédate 1", "La otra va al fondo del mazo."], ["book", "Apilar", "Pon la carta arriba; toma los libros que indica."], ["hand", "Colocar en pareja", "Dos jugadores ponen libros a la vez — todas las X cubiertas."], ["cat", "Sube el gato", "Un estante más. Llega a 8 cartas de alto para ganar."]],
  },
  "codenames": {
    en: [["eye", "Spymaster looks", "Only spymasters see the key card."], ["chat", "One word + number", "“Ocean: 3” — about meaning, not spelling."], ["hand", "Touch to guess", "Up to number + 1. Wrong colour ends the turn."], ["skull", "Avoid the assassin", "Touch it and your team loses instantly."]],
    es: [["eye", "El jefe mira", "Solo los jefes de espías ven la carta clave."], ["chat", "Palabra + número", "“Océano: 3” — por significado, no por letras."], ["hand", "Toca para adivinar", "Hasta número + 1. Color equivocado termina el turno."], ["skull", "Evita al asesino", "Si lo tocan, su equipo pierde al instante."]],
    figs: ["codenames-grid"],
  },
  "death-may-die": {
    en: [["arrow", "3 actions", "Run, attack, rest, trade or episode actions."], ["cards", "Mythos card", "Resolve it top to bottom."], ["sword", "Investigate / fight", "Safe space: Discovery. Otherwise enemies here attack."], ["flame", "End of turn", "Fire, summon check, Elder One effects."]],
    es: [["arrow", "3 acciones", "Correr, atacar, descansar, intercambiar o acciones del episodio."], ["cards", "Carta de Mitos", "Resuélvela de arriba hacia abajo."], ["sword", "Investigar / pelear", "Espacio seguro: Descubrimiento. Si no, te atacan los enemigos."], ["flame", "Fin de turno", "Fuego, chequeo de invocación, efectos del Primigenio."]],
    figs: ["dmd-dice"],
  },
  "deep-rock-galactic": {
    en: [["arrow", "3 actions", "Move, shoot, pickaxe, throw, resupply, revive…"], ["pick", "Mine", "Pickaxe chops dig walls and minerals into the shared supply."], ["cards", "Event card", "Draw 1 — swarms may trigger."], ["rocket", "Get out", "Objectives done → everyone back to the drop pod."]],
    es: [["arrow", "3 acciones", "Mover, disparar, picar, lanzar, suministros, revivir…"], ["pick", "Minar", "Los golpes de pico cavan muros y minerales al fondo común."], ["cards", "Carta de evento", "Roba 1 — puede venir un enjambre."], ["rocket", "Escapar", "Objetivos listos → todos de vuelta a la cápsula."]],
  },
  "dinosaur-island": {
    en: [["dice", "Research", "Draft DNA dice with your 3 scientists."], ["shop", "Market", "2 actions: specialists, attractions, upgrades, DNA."], ["egg", "Workers", "Create dinosaurs, raise security, upgrade paddocks."], ["people", "Park", "Visitors arrive, pay and score — unless they get eaten."]],
    es: [["dice", "Investigación", "Elige dados de ADN con tus 3 científicos."], ["shop", "Mercado", "2 acciones: especialistas, atracciones, mejoras, ADN."], ["egg", "Trabajadores", "Crea dinosaurios, sube seguridad, amplía recintos."], ["people", "Parque", "Llegan visitantes, pagan y puntúan — si no se los comen."]],
  },
  "dodos-riding-dinos": {
    en: [["cards", "Scheme", "Everyone picks a card face-down; reveal together."], ["paw", "Run", "In order: move your Speed, then resolve the effect."], ["bomb", "Throw stuff", "Bananas, eggs, meteorites — hits cost cards."], ["flag", "Round end", "Leader +1, others draw 1. Cross the line to win."]],
    es: [["cards", "Maquinar", "Todos eligen carta boca abajo; se revelan a la vez."], ["paw", "Correr", "En orden: avanza tu Velocidad y resuelve el efecto."], ["bomb", "Lanzar cosas", "Plátanos, huevos, meteoritos — cada golpe cuesta cartas."], ["flag", "Fin de ronda", "Líder +1, los demás roban 1. Cruza la meta para ganar."]],
  },
  "elder-scrolls-betrayal": {
    en: [["map", "Overland", "Move up to 3 hexes; trigger one encounter."], ["sword", "Encounter", "Peaceful choice or a dice battle."], ["star", "Reward", "XP for everyone; buy advancements."], ["hourglass", "End of day", "Province effect and rest. 12 days per quest."]],
    es: [["map", "Viaje", "Mueve hasta 3 hexágonos; activa un encuentro."], ["sword", "Encuentro", "Elección pacífica o batalla a dados."], ["star", "Recompensa", "PX para todos; compra mejoras."], ["hourglass", "Fin del día", "Efecto de provincia y descanso. 12 días por misión."]],
  },
  "eternal-decks": {
    en: [["cards", "Play to a row", "No neighbour may share colour or number."], ["refresh", "Or the River", "Anything goes; 5 cards there = a River Rare."], ["gem", "Make a Jewel", "Lift an Eternal's curse with a card recipe."], ["star", "Win", "4 Stars (stage A) or 4 Keys (B–F)."]],
    es: [["cards", "Jugar a una fila", "Ninguna vecina puede compartir color ni número."], ["refresh", "O al Río", "Vale todo; 5 cartas ahí = una Rara del Río."], ["gem", "Crear una Joya", "Quita la maldición de un Eterno con una receta de cartas."], ["star", "Ganar", "4 Estrellas (etapa A) o 4 Llaves (B–F)."]],
  },
  "exploding-kittens": {
    en: [["cards", "Play cards", "As many as you like, or none."], ["draw", "Draw 1", "Drawing ends your turn."], ["bomb", "Kitten?", "Defuse it and hide it back in the deck."], ["crown", "Last one standing", "Everyone else exploded? You win."]],
    es: [["cards", "Juega cartas", "Todas las que quieras, o ninguna."], ["draw", "Roba 1", "Robar termina tu turno."], ["bomb", "¿Gatito?", "Desactívalo y escóndelo de nuevo en el mazo."], ["crown", "El último en pie", "¿Todos los demás explotaron? Ganas."]],
    figs: ["exploding-turn"],
  },
  "fate-of-the-fellowship": {
    en: [["arrow", "4 + 1 actions", "Four with one character, one with the other."], ["draw", "Draw 2", "Skies Darken cards make things worse."], ["eye", "Shadow cards", "Flip as many as the threat rate."], ["ring", "Mount Doom", "All objectives done → Frodo destroys the Ring."]],
    es: [["arrow", "4 + 1 acciones", "Cuatro con un personaje y una con el otro."], ["draw", "Roba 2", "Las cartas de Cielos Oscuros empeoran todo."], ["eye", "Cartas de Sombra", "Voltea tantas como el nivel de amenaza."], ["ring", "Monte del Destino", "Objetivos listos → Frodo destruye el Anillo."]],
  },
  "flamecraft": {
    en: [["map", "Move", "To a different shop; pay 1 to each player there."], ["shop", "Gather", "Take goods, place a dragon, fire up ONE dragon."], ["star", "…or Enchant", "Pay goods for reputation, fire up ALL dragons."], ["hourglass", "Last card", "Deck runs out → one final turn each."]],
    es: [["map", "Moverte", "A otra tienda; paga 1 a cada jugador allí."], ["shop", "Recolectar", "Toma bienes, coloca un dragón, activa UN dragón."], ["star", "…o Encantar", "Paga bienes por reputación y activa TODOS los dragones."], ["hourglass", "Última carta", "Se acaba un mazo → un último turno cada uno."]],
  },
  "hell-of-a-deal": {
    en: [["skull", "Reveal Boss", "Read its rule and minimum hand."], ["cards", "Deal", "3 hole cards for you, 2 for the Boss."], ["coin", "Bet or fold", "One chip per step: pre-flop, flop, turn, river."], ["trophy", "Showdown", "Beat the Boss's hand. Beat the Devil to win."]],
    es: [["skull", "Revela al Jefe", "Lee su regla y su mano mínima."], ["cards", "Reparte", "3 cartas ocultas para ti, 2 para el Jefe."], ["coin", "Apuesta o retírate", "Una ficha por paso: pre-flop, flop, turn, river."], ["trophy", "Enfrentamiento", "Supera la mano del Jefe. Vence al Diablo para ganar."]],
    figs: ["hod-showdown"],
  },
  "leviathan-wilds": {
    en: [["eye", "Reveal threat", "Flip the next threat card."], ["mountain", "Climb", "Play a card for AP: climb, jump, glide, strike."], ["flame", "Resolve threat", "The leviathan strikes back."], ["draw", "Draw to 3", "Your deck is your grip — empty deck, you fall."]],
    es: [["eye", "Revela amenaza", "Voltea la siguiente carta de amenaza."], ["mountain", "Escalar", "Juega una carta por PA: trepar, saltar, planear, golpear."], ["flame", "Resolver amenaza", "El leviatán contraataca."], ["draw", "Roba hasta 3", "Tu mazo es tu agarre — mazo vacío, te caes."]],
    figs: ["leviathan-terrain"],
  },
  "magical-athlete": {
    en: [["people", "Draft", "Snake-draft 4 racers each."], ["eye", "Pick secretly", "Everyone reveals one racer per race."], ["dice", "Roll & move", "Powers trigger constantly — chaos ensues."], ["trophy", "Score", "1st gets gold, 2nd silver. Four races."]],
    es: [["people", "Draft", "Draft en serpiente: 4 corredores cada uno."], ["eye", "Elige en secreto", "Cada carrera todos revelan un corredor."], ["dice", "Tira y avanza", "Los poderes se activan sin parar — puro caos."], ["trophy", "Puntúa", "1.º oro, 2.º plata. Cuatro carreras."]],
  },
  "nippon-zaibatsu": {
    en: [["people", "Take a worker", "Do its action 1–3 times."], ["hammer", "Build & produce", "Factories turn coal into goods."], ["map", "Spread influence", "Goods to markets, trains and ships to regions."], ["refresh", "Consolidate", "Income, Emperor's reward, pay per worker colour."]],
    es: [["people", "Toma un trabajador", "Haz su acción 1–3 veces."], ["hammer", "Construir y producir", "Las fábricas convierten carbón en bienes."], ["map", "Expandir influencia", "Bienes a mercados, trenes y barcos a regiones."], ["refresh", "Consolidar", "Ingresos, recompensa del Emperador, pagar por color."]],
  },
  "old-kings-crown": {
    en: [["coin", "Spring: bid", "Win Kingdom Cards; place Herald and 3 cards."], ["sword", "Summer: clash", "Reveal, day actions, night effects, most Strength wins."], ["book", "Autumn", "Govern, Journey, spend Lore."], ["hourglass", "Winter", "Clean up. Most Influence after 5 years wins."]],
    es: [["coin", "Primavera: pujar", "Gana Cartas del Reino; pon Heraldo y 3 cartas."], ["sword", "Verano: enfrentar", "Revelar, acciones de día, efectos de noche; gana más Fuerza."], ["book", "Otoño", "Gobernar, Viajar, gastar Saber."], ["hourglass", "Invierno", "Limpieza. Gana más Influencia tras 5 años."]],
  },
  "pandemic": {
    en: [["arrow", "4 actions", "Move, treat, build, share, cure."], ["draw", "Draw 2", "Epidemic? Increase, infect, intensify."], ["flame", "Infect", "Flip cities equal to the infection rate."], ["check", "Cure all 4", "Lose at 8 outbreaks or an empty deck."]],
    es: [["arrow", "4 acciones", "Mover, tratar, construir, compartir, curar."], ["draw", "Roba 2", "¿Epidemia? Aumentar, infectar, intensificar."], ["flame", "Infectar", "Voltea tantas ciudades como la tasa de infección."], ["check", "Cura las 4", "Pierden con 8 brotes o sin mazo."]],
    figs: ["pandemic-outbreak"],
  },
  "party-panda-pirates": {
    en: [["target", "Navigate", "Launch a panda at an island."], ["eye", "Predict", "Guess who'll come first or last."], ["star", "Party!", "Play the minigame chosen by the Captain."], ["map", "Treasure hunt", "Move on the map, grab chests. 7 coins = a chest."]],
    es: [["target", "Navegar", "Lanza un panda a una isla."], ["eye", "Predecir", "Adivina quién sale primero o último."], ["star", "¡Fiesta!", "Jueguen el minijuego que eligió el Capitán."], ["map", "Tesoro", "Avanza en el mapa y toma cofres. 7 monedas = un cofre."]],
  },
  "ra": {
    en: [["cube", "Draw a tile", "Or invoke Ra, or use a God."], ["coin", "Auction", "Each player bids one sun disk, once."], ["refresh", "Swap disks", "Winner takes the centre disk for next epoch."], ["star", "Score the epoch", "Three epochs; most points wins."]],
    es: [["cube", "Saca una loseta", "O invoca a Ra, o usa un Dios."], ["coin", "Subasta", "Cada jugador puja un disco de sol, una vez."], ["refresh", "Cambia discos", "El ganador toma el disco del centro para la próxima época."], ["star", "Puntúa la época", "Tres épocas; gana quien tenga más puntos."]],
  },
  "ra-dice": {
    en: [["dice", "Roll up to 3 times", "Ra symbols are locked on the Ra track; reroll the rest."], ["cube", "Apply the dice", "Pharaohs, Nile & Floods, Civilizations, Monuments. Ankhs are wild."], ["refresh", "Watch Ra", "1–2 Ra move the figure · 3 = 3 points · 4–5 = Disaster."], ["star", "Score the epoch", "Three epochs; Monuments score at the end."]],
    es: [["dice", "Tira hasta 3 veces", "Los símbolos de Ra se quedan en su track; vuelve a tirar el resto."], ["cube", "Aplica los dados", "Faraones, Nilo y Crecidas, Civilizaciones, Monumentos. El Anj es comodín."], ["refresh", "Cuida a Ra", "1–2 Ra mueven la figura · 3 = 3 puntos · 4–5 = Desastre."], ["star", "Puntúa la época", "Tres épocas; los Monumentos puntúan al final."]],
  },
  "slay-the-spire": {
    en: [["map", "Pick a room", "Fight, rest, shop or gamble on an event."], ["dice", "Roll once", "One die sets every enemy's intent this round."], ["cards", "Play cards", "3 energy, 5 cards — all players at once."], ["skull", "Enemies act", "Each hits its own lane; boss acts last."]],
    es: [["map", "Elige una sala", "Pelea, descansa, compra o arriesga en un evento."], ["dice", "Tira una vez", "Un dado fija la intención de todos los enemigos."], ["cards", "Juega cartas", "3 de energía, 5 cartas — todos a la vez."], ["skull", "Actúan enemigos", "Cada uno golpea su fila; el jefe al final."]],
    figs: ["sts-rows"],
  },
  "zombicide-green-horde": {
    en: [["sword", "Survivors act", "3 actions each: move, search, fight, open doors."], ["skull", "Zombies attack", "Every zombie with a Survivor attacks."], ["arrow", "Zombies move", "Toward visible Survivors, else the noise."], ["flag", "Spawn", "Draw per spawn zone at the highest danger level."]],
    es: [["sword", "Actúan Supervivientes", "3 acciones: mover, buscar, pelear, abrir puertas."], ["skull", "Atacan zombis", "Todo zombi con un Superviviente ataca."], ["arrow", "Se mueven zombis", "Hacia Supervivientes visibles, si no, al ruido."], ["flag", "Aparición", "Roba por zona de aparición al mayor nivel de peligro."]],
  },
  "formula-31": {
    en: [["dice", "Roll 1 die", "Then decide: stop, or roll another (max 3)."], ["bomb", "Stay ≤ 7", "Over 7 with the 2nd or 3rd die? Off the board."], ["car", "Move", "1 die = value · 2 dice = 2× sum · 3 dice = 3× sum."], ["star", "Cross 21", "Top car takes the gift. Most gifts wins."]],
    es: [["dice", "Tira 1 dado", "Luego decide: paras o tiras otro (máx. 3)."], ["bomb", "No pases de 7", "¿Más de 7 con el 2.º o 3.er dado? Fuera del tablero."], ["car", "Avanza", "1 dado = valor · 2 dados = 2× suma · 3 dados = 3× suma."], ["star", "Cruza el 21", "El auto de arriba se lleva el regalo. Gana quien junte más."]],
    figs: ["formula31-dice"],
  },
  "ranking-top": {
    en: [["draw", "Refill", "Draw up to your starting hand size."], ["music", "Play one card", "Next number in your chart — or discard for its effect."], ["hand", "¡Top!", "Rivals cancel it with the same number or a Top card."], ["trophy", "Complete 5 → 1", "Land your 1 un-Topped to win."]],
    es: [["draw", "Reponer", "Roba hasta tu mano inicial."], ["music", "Juega una carta", "El siguiente número de tu ranking — o al descarte por su efecto."], ["hand", "¡Top!", "Los rivales la anulan con el mismo número o una carta Top."], ["trophy", "Completa 5 → 1", "Juega tu 1 sin que te topeen y ganas."]],
    figs: ["ranking-top"],
  },
  "no-puedo-parar": {
    en: [["dice", "Roll 4 dice", "Split them into two pairs."], ["arrow", "Advance horses", "Each pair's sum is a track. Max 3 horses."], ["refresh", "Again or stop?", "Stop to lock progress with your discs."], ["trophy", "Win 3 tracks", "Bust and you lose this turn's progress."]],
    es: [["dice", "Tira 4 dados", "Júntalos en dos parejas."], ["arrow", "Avanza caballos", "La suma de cada pareja es una pista. Máx. 3 caballos."], ["refresh", "¿Otra vez o paras?", "Para y asegura el avance con tus discos."], ["trophy", "Gana 3 pistas", "Si te pasas, pierdes el avance del turno."]],
    figs: ["cantstop-pairs"],
  },
  "arte-moderno": {
    en: [["hammer", "Auction a painting", "Its icon sets the auction type."], ["coin", "Winner pays you", "Or the bank, if you win your own."], ["flag", "5th of an artist", "Round ends; that card isn't sold."], ["star", "Sell to the bank", "Top 3 artists pay their accumulated value."]],
    es: [["hammer", "Subasta una obra", "Su icono define el tipo de subasta."], ["coin", "El ganador te paga", "O al banco, si ganas tu propia subasta."], ["flag", "5.ª de un artista", "Termina la ronda; esa carta no se vende."], ["star", "Vende al banco", "Los 3 artistas top pagan su valor acumulado."]],
    figs: ["arte-moderno-values"],
  },
  "salsacia-vs-conservia": {
    en: [["dice", "Roll & assign", "One die per can on the field = its actions."], ["hand", "Flick to move", "Slide your cans across the table."], ["target", "Shoot", "A bullet that touches any can defeats it."], ["crown", "Hold the tower", "…with every enemy can in the infirmary."]],
    es: [["dice", "Tira y asigna", "Un dado por tarro en el campo = sus acciones."], ["hand", "Golpecito para mover", "Desliza tus tarros por la mesa con el dedo."], ["target", "Dispara", "Una bala que toque cualquier tarro lo derrota."], ["crown", "Controla la torre", "…con todos los tarros rivales en la enfermería."]],
  },
  "feria-de-las-pulgas": {
    en: [["cards", "Get 9 cards", "One set of 9 per player, all dealt."], ["chat", "Shout a number", "“Two! Two!” — hold 1–4 cards of one kind."], ["swap", "Swap blind", "Trade face-down with someone shouting the same number."], ["bell", "Ring the bell", "First to hold all 9 of a kind wins the round."]],
    es: [["cards", "Recibe 9 cartas", "Un juego de 9 por jugador, todo repartido."], ["chat", "Grita un número", "“¡Dos! ¡Dos!” — 1 a 4 cartas de un mismo tipo."], ["swap", "Cambia a ciegas", "Intercambia boca abajo con quien grite el mismo número."], ["bell", "Toca la campana", "El primero con las 9 de un tipo gana la ronda."]],
  },
});
