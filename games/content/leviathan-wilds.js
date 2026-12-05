BGWiki.registerContent({
id: "leviathan-wilds",
en: { guide: `
# Goal
Climb a colossal leviathan and break **every binding crystal** (the dice on its map), plus any scenario goals. When any climber is **defeated**, the rest finish the turn and get **one more turn each (Last Chance)** — if the crystals aren't all broken by then, everyone loses.

# Setup in brief
1. Pick a leviathan (#1, the Sage, is the tutorial); open its book. Crystal dice on their spaces showing the printed numbers; 6 random mushrooms face down on mushroom spaces.
2. Threat board below the map; shuffle 5 threat cards face down in a row (normal side up). Choose difficulty: Casual, **Normal**, Hard (flip 1 card to the enraged side), Expert (flip 2).
3. Each climber: one **character** set + one **class** set shuffled together as your deck; health & blight markers, focus token; draw **3**. Start anywhere on the bottom row.

# Your turn (4 steps)
1. **Reveal** the leftmost face-down threat card (don't resolve it yet).
2. **Activate:** play one card into your AP slot — its number = your **Action Points** (its skill is ignored). Empty hand = 2 AP.
3. **Resolve** the revealed threat card (top to bottom, left to right).
4. **Discard any, then draw back to 3.** Decks never reshuffle while drawing.

# Spending AP
| Action | Cost |
|---|---|
| Climb 1 space (orthogonal) | 1 |
| Jump 2 spaces (only the landing space counts) | 3 |
| Glide X down / diagonally down | X |
| Strike X — lower the crystal die on your space by X; 0 = broken | X |
| Rest on a ledge — discard pile goes under your deck | 2 |
| Mend 1 health | 1 |
**Free any time:** play a card for its **skill**, let go, forage mushrooms.

# Grip = your deck
Losing grip discards cards from the top of your deck. **Empty deck = you fall.** Rest to get cards back.

# Terrain
| Terrain | Effect when entered |
|---|---|
| Harmful | −1 health |
| Difficult | −1 grip |
| Open | you start falling |
| Ledge | stops a fall (if you want); needed to Rest |
Protection icons on your AP card ignore harmful/difficult terrain for that activation. Falling moves you straight down to the next ledge (terrain still applies).

# Health & blight
One shared track: damage moves the red marker right, blight (from striking **teal** crystals) moves the teal marker left. **If they meet, you're defeated.**

# End of round
After the last threat card: reshuffle the threat row, threat marker +1, then **enrage** cards (teal side up — much nastier).
`},
es: {
subtitle: "Aventura cooperativa de escalada · con Deepvale",
blurb: "Escala leviatanes colosales, cuida tu agarre y tu vida, y rompe sus cristales de atadura antes de que la amenaza los rebase.",
guide: `
# Objetivo
Escalen un leviatán colosal y rompan **todos los cristales de atadura** (los dados de su mapa), además de los objetivos del escenario. Cuando cualquier escalador es **derrotado**, los demás terminan el turno y tienen **un turno más cada uno (Última Oportunidad)** — si para entonces no rompieron todos los cristales, todos pierden.

# Preparación rápida
1. Elijan un leviatán (el #1, el Sabio, es el tutorial); abran su libro. Dados de cristal en sus espacios mostrando el número impreso; 6 hongos al azar boca abajo en los espacios de hongo.
2. Tablero de amenaza debajo del mapa; barajen 5 cartas de amenaza boca abajo en fila (lado normal arriba). Elijan dificultad: Casual, **Normal**, Difícil (volteen 1 carta al lado enfurecido), Experto (volteen 2).
3. Cada escalador: un set de **personaje** + un set de **clase** barajados juntos como tu mazo; marcadores de vida y plaga, ficha de concentración; roba **3**. Empiezas en cualquier espacio de la fila de abajo.

# Tu turno (4 pasos)
1. **Revela** la carta de amenaza boca abajo de más a la izquierda (todavía no la resuelvas).
2. **Actívate:** juega una carta en tu espacio de PA — su número = tus **Puntos de Acción** (su habilidad se ignora). Mano vacía = 2 PA.
3. **Resuelve** la carta de amenaza revelada (de arriba hacia abajo, de izquierda a derecha).
4. **Descarta las que quieras y roba hasta tener 3.** El mazo nunca se rebaraja al robar.

# Gastar PA
| Acción | Costo |
|---|---|
| Trepar 1 espacio (ortogonal) | 1 |
| Saltar 2 espacios (solo cuenta el de llegada) | 3 |
| Planear X hacia abajo / en diagonal hacia abajo | X |
| Golpear X — baja X el dado de cristal de tu espacio; en 0 se rompe | X |
| Descansar en una cornisa — tu descarte va debajo de tu mazo | 2 |
| Recuperar 1 de vida | 1 |
**Gratis cuando quieras:** jugar una carta por su **habilidad**, soltarte, recolectar hongos.

# Agarre = tu mazo
Perder agarre descarta cartas de arriba de tu mazo. **Mazo vacío = te caes.** Descansa para recuperar cartas.

# Terreno
| Terreno | Efecto al entrar |
|---|---|
| Dañino | −1 de vida |
| Difícil | −1 de agarre |
| Abierto | empiezas a caer |
| Cornisa | detiene una caída (si quieres); necesaria para Descansar |
Los iconos de protección de tu carta de PA ignoran el terreno dañino/difícil durante esa activación. Al caer bajas en línea recta hasta la siguiente cornisa (el terreno sí aplica).

# Vida y plaga
Un solo track compartido: el daño mueve el marcador rojo a la derecha; la plaga (por golpear cristales **verde azulado**) mueve el marcador verde azulado a la izquierda. **Si se juntan, quedas derrotado.**

# Fin de ronda
Después de la última carta de amenaza: barajen la fila de amenaza, marcador de amenaza +1 y luego **enfurezcan** cartas (lado verde azulado arriba — mucho más peligrosas).
`,
rules: `
> [!NOTE]
> Resumen basado en una transcripción del reglamento oficial. Las reglas de cada leviatán vienen en el Libro del Leviatán; los detalles de escaladores y clases, en sus cartas.

# Resumen
Los escaladores son sanadores de leviatanes enloquecidos. El mapa del leviatán es el Libro del Leviatán abierto; los cristales de atadura son dados. El mazo de cada escalador = 1 set de personaje + 1 set de clase.

# Preparación
1. **Leviatán:** elijan uno (el #1, el Sabio, es el tutorial). Abran su libro. Coloquen los dados de cristal del color correspondiente en sus espacios, mostrando el número impreso. Barajen 6 fichas de hongo al azar boca abajo en los espacios de hongo. Marcadores de ataque y el mazo de heridas a la mano.
2. **Amenaza:** tablero de amenaza debajo del mapa, carta de historia cerca, cartas de escenario según sus instrucciones. Barajen las 5 cartas de amenaza y pónganlas boca abajo en fila, mitad morada (normal) arriba.
3. **Dificultad:** Casual, Normal (recomendada para empezar), Difícil, Experto — marcador de amenaza en el espacio correspondiente. Difícil: giren la carta de amenaza de la izquierda (verde azulado arriba). Experto: giren las dos de la izquierda.
4. **Escaladores:** cada jugador toma un tablero y elige cualquier set de personaje y de clase. Baraja sus cartas de acción juntas como mazo; aplica el texto de preparación de las portadas. Marcador de vida (rojo) y de plaga (verde azulado) en el track, ficha de concentración, etc. Roba 3.
5. **Colocación:** primer jugador al azar; en sentido horario, cada escalador empieza en cualquier espacio de la fila inicial (la de abajo, salvo que se indique). Lean la introducción de la historia.

# Turno
1. **Revelar amenaza** — voltea la carta de amenaza boca abajo de más a la izquierda; solo cuenta la mitad que queda arriba. Se resuelve en el paso 3.
2. **Activar escalador** — juega una carta en tu espacio de PA: su número de arriba a la izquierda son tus PA para esta activación. Combina acciones como quieras. Los PA que no uses se pierden. Mano vacía → 2 PA sin protección.
3. **Resolver amenaza** — de arriba hacia abajo, de izquierda a derecha.
4. **Robar hasta 3** — primero descarta las que quieras, luego roba hasta 3. Los mazos no se rebarajan. Si te quedas sin cartas al robar, te caes — salvo que elijas dejar de robar antes (**Colgando de un hilo**).

## Fin de ronda
Tras resolver la última carta de amenaza: barajen todas en una nueva fila boca abajo (lado normal arriba), avancen el marcador de amenaza 1 paso y luego enfurezcan cartas de izquierda a derecha según el nuevo valor del track (gírenlas al lado verde azulado).

# Acciones
- **Trepar 1** (1 PA): a un espacio ortogonalmente adyacente.
- **Saltar 2** (3 PA): a un espacio a 2 o menos (contando ortogonal); solo entras al de llegada — puedes saltarte huecos y terreno dañino.
- **Planear X** (X PA): en línea recta hacia abajo o en diagonal hacia abajo hasta X; solo cuenta el de llegada.
- **Golpear X** (X PA): baja X el dado de cristal de tu espacio; en 0 se rompe (quítalo). Golpear un dado verde azulado (con plaga) da **1 de plaga** sin importar X.
- **Descansar** (2 PA, en una cornisa): baraja tu descarte y ponlo debajo de tu mazo (la carta de PA no se incluye).
- **Recuperar 1** (1 PA): +1 de vida, en cualquier lugar.

## En cualquier momento (sin PA)
- **Habilidad:** juega una carta de tu mano (o tu carta de personaje, o un hongo) por su habilidad y descártala. Las habilidades solo te afectan a ti salvo que digan "cualquier escalador".
- **Soltarte:** empiezas a caer.
- **Recolectar:** toma un hongo de tu espacio; usa uno (descártalo para resolverlo); o lánzale uno a un escalador a 3 o menos.
Estas acciones se pueden usar en el turno de cualquiera, antes de que se resuelva un efecto del leviatán y mientras caes.

# Vida, plaga y agarre
- Un solo track: el daño mueve el marcador rojo a la derecha; la plaga mueve el verde azulado a la izquierda. Si se juntan o cruzan → **derrotado**: tu activación termina, descartas todas tus cartas y quedas fuera.
- **Última Oportunidad:** cuando un escalador es derrotado, terminen los pasos del turno actual; cada escalador sobreviviente juega un turno completo más; luego la partida termina — pierden salvo que ya hayan ganado.
- **Agarre = tu mazo.** Perder agarre descarta boca arriba las cartas de arriba de tu mazo. Ganar agarre baraja cartas al azar de tu descarte y las pone debajo de tu mazo. Mazo vacío = te caes (de inmediato y todo el tiempo).

# Terreno
- **Normal:** nada. **Dañino:** entrar cuesta 1 de vida. **Difícil:** entrar cuesta 1 de agarre. **Cornisa:** detiene una caída (opcional); necesaria para Descansar. **Abierto:** entrar hace que empieces a caer.
- **Iconos de protección** (plaga/dañino/difícil) debajo del número de tu carta de PA te protegen durante toda la activación (no contra cartas de amenaza).

# Concentración
Concentrado (ficha boca arriba): al usar cualquier habilidad, suma +1 a un número de ella y voltea la ficha. No cambia costos de agarre ni de plaga.

# Heridas
"+1 Herida" saca una carta del mazo de heridas con un efecto permanente y una condición para quitarla. Las heridas quitadas regresan al mazo.

# Caer
Caes un espacio a la vez en línea recta hasta una cornisa (tú decides parar) — el terreno por el que pasas aplica; la caída por sí sola no hace daño. Mientras caes puedes usar acciones de cualquier momento pero no gastar PA. **Ancla** detiene una caída sin cornisa (requiere mazo con cartas y un espacio que no sea abierto).

# Cartas de amenaza
- Los **eventos** indican un objetivo (Activo, Más alto, etc.) que se decide al resolver.
- Los **ataques** muestran un área: al revelarse se pone un marcador de ataque; quien esté en el área cuando se resuelva lo sufre (puedes salir en tu activación). Las áreas que se traslapan golpean una sola vez.
- **Veloz:** se resuelve al revelarse. **Retrasado:** el marcador se pone en el paso 3 y se resuelve. **Enfurecer:** gira la carta normal boca abajo de más a la izquierda. **Fallo:** efecto extra si el ataque no le da a nadie (un ataque bloqueado por completo cuenta como impacto).

# Palabras clave
Bloquear X (reduce pérdida de vida/agarre/empuje; no plaga ni heridas) · Empujar X · Asegurar (si se descarta por agarre, va a tu mano) · Agotar/Preparar · Golpe +X (no se divide) · Alcance (distancia ortogonal) · Más alto/bajo/izquierda/derecha (los jugadores deciden empates) · Siguiente (el siguiente escalador en sentido horario).

# Pozas de cristal
Un cristal grande hecho de varios dados; hay que quitarlos todos. Los dados de poza con plaga siguen dando 1 de plaga por golpe.

# En solitario
Dos figuras de escalador comparten **un solo mazo** hecho con 2 personajes + 1 clase, y una sola mano. Alternan turnos entre ellas; cada una lleva su propia vida/plaga/concentración/heridas/hongos. Descansar te da **7 de agarre** en vez de barajar. Si el mazo se vacía, ambas caen (en el orden que elijas).

# Prioridad
Reglas del leviatán y del escenario > cartas de jugador > reglamento. Las manos y descartes son información pública. Los escaladores pueden compartir espacios y no pueden salir del borde del mapa.
`,
faq: `
# ¿Los iconos de protección me protegen de las cartas de amenaza?
No — solo de los efectos de terreno/cristal que tú provoques durante tu propia activación.

# ¿Caer hace daño?
Por sí solo no, pero cada espacio por el que caes aplica su terreno (dañino/difícil).

# ¿Puedo rebarajar cuando se me acaba el mazo?
No. Solo Descansar (o algunos efectos) regresan cartas. Mazo vacío = te caes.

# ¿Hornet/Magus golpeando un cristal con plaga con una habilidad?
Igual +1 de plaga. Cualquier golpe a un dado verde azulado da plaga.

# ¿El "Scope It Out" de Savvy contra cristales con plaga?
No evita la plaga.

# El "Onward!" del Heraldo
Solo funciona durante tu propia activación.

# ¿Breaker y las pozas de cristal?
Quitar un dado de poza cuenta como romper un cristal.

# ¿El ojo del Watcher cuando la poza está vacía?
Igual se puede golpear para cerrarlo.

# ¿Caídas con Vortex?
Las caídas siguen la dirección de gravedad actual; no hay movimiento que dé la vuelta.

# ¿Dos escaladores pueden estar en el mismo espacio?
Sí.
`,
expansions: `
# Deepvale
Expansión (necesita el juego base). Agrega **7 leviatanes, 1 escalador (Edge), 1 clase (Harvester)**, 49 cartas de amenaza y 7 cartas de historia. Las condiciones de victoria/derrota no cambian; la carta de Reglas Especiales de cada leviatán las modifica.

## Leviatanes nuevos
- **Keeper:** los escaladores empiezan **arriba** y descienden a la guarida.
- **Ravager:** una ficha de prioridad marca qué escalador recibe lo peor.
- **Flux:** terreno especial cuyos efectos cambian cada ronda (carta de Reglas Especiales). Si vas cayendo, el Empuje 1 (arriba) de "Instability" se resuelve una sola vez. Las fichas de Backlash se revelan una vez y aplican a todos los afectados.
- **Dwelling:** capas del mapa que se voltean y cambian su forma.
- **Infestation:** aparecen alimañas por todo el mapa (incluso sobre escaladores) ligadas a una gran poza de cristal. "Smash!" no quita varias alimañas de un golpe. Los efectos de las alimañas siguen aunque la poza esté vacía.
- **Architect:** terreno especial (dañino cuesta 1 de vida, difícil 1 de agarre, abierto = caer). Su lengua jala escaladores; si te deja atrás al huir, entras al espacio de abajo y aplicas su terreno.
- **Anomaly:** gravedad cero — los escaladores tienen **orientación**; los saltos usan la orientación; los empujes usan las direcciones normales del mapa y luego giran la figura.

## Edge (escalador)
Centrado en la concentración: "Embrace the Void" hace fácil mantenerla. Con "Beyond Limits", la concentración puede aumentar las cartas que robas o conservas (tú eliges).

## Harvester (clase)
**Cosechar** sube el valor del dado cosechador. En 6, elige un lado de la carta Unleash / Reality Rift y ponla en tu mano: úsala por 6 PA o como habilidad poderosa. En tu mano cuenta para el límite y no se puede voltear; si el dado vuelve a llegar a 6 mientras la tienes, el dado regresa a 1.

## Notas
Los escaladores y clases nuevos se combinan con cualquier set base o de expansión. Las charolas de Deepvale ("wells", "bays") son solo para guardar.
`,
},
});
