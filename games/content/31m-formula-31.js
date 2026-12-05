BGWiki.registerContent({
id: "formula-31",
es: {
subtitle: "31 Minutos · carrera de riesgo (Mahé de Alex Randolph)",
blurb: "Tira hasta tres dados sin pasarte de 7, súbete encima de tus rivales y llévate regalos de Navidad en la meta.",
guide: `
# Objetivo
Juntar la mayor cantidad de **regalos** (cartas de regalo). Cruzar la meta (casilla 21) te da la carta de regalo visible — llegar primero no importa, *cruzar seguido* sí.

# Tu turno
1. Tira **un dado**.
2. Decide: te detienes o tiras otro dado. Puedes tirar hasta **3 dados** en total.
3. Si en algún momento la suma de tus dados es **mayor que 7 → te pasaste**: saca tu auto del tablero (vuelve a empezar antes de la casilla 1).
4. Si te detienes sin pasarte, avanzas en sentido contrario a las manecillas:

| Dados tirados | Avance |
|---|---|
| 1 dado | lo que muestra |
| 2 dados | **2 ×** la suma |
| 3 dados | **3 ×** la suma |

# Pilas
- Si terminas justo en la casilla de otro auto → **te subes encima**.
- Un auto con autos encima los **carga a todos** al moverse; los de abajo se quedan.
- Quien está **hasta arriba** de la pila decide si el auto de abajo tira un 2.º o 3.er dado. Si se pasa, salen del tablero el que se movía **y todos los de encima**.

# Regalos
- Cada vez que un auto o pila llega o pasa la **casilla 21**, quien está **más arriba** se lleva la carta de regalo visible (boca abajo) y se revela la siguiente.
- Al acabarse las cartas, queda a la vista el **espacio de 7 regalos**: el siguiente auto en cruzar se lo lleva y termina la partida.

# Ganar
Más regalos. Empate → más cartas. Si sigue el empate → victoria compartida.

# Con 2 o 3 jugadores
Cada quien controla **dos autos**: tira primero por uno y luego por el otro (di en voz alta cuál va primero).
`,
rules: `
# Componentes
Tablero de Titirilquén (pista circular del 1 al 21), 7 fichas de auto, 7 cartas de personaje, 24 cartas de regalo (valores del 1 al 6), 3 dados.

# Preparación
1. Tablero al centro.
2. Cada jugador toma un auto y su carta de personaje.
3. Barajen las cartas de regalo en una pila sobre el espacio de 7 regalos del tablero; revelen la de arriba.
4. Empieza quien haya visto más recientemente un capítulo de 31 Minutos; se juega en sentido horario.

# Tirar dados
- Siempre tiras el primer dado. Luego puedes decidir tirar un segundo; si la suma sigue siendo 7 o menos, puedes tirar un tercero.
- Si el segundo o tercer dado hace que la suma sea **mayor que 7**, tu auto sale del tablero y termina tu turno.
- Con un solo dado nunca te puedes pasar.

# Movimiento
- Los autos avanzan **en sentido contrario a las manecillas del reloj** en un circuito: después del 21 sigue el 1.
- Un auto que está fuera del tablero entra contando la casilla **1** como su primer paso.
- Avance = suma (1 dado), 2 × suma (2 dados), 3 × suma (3 dados). Ejemplo: 2 + 4 y te detienes → 12 casillas. 2 + 1 + 4 → 21 casillas = una vuelta completa a la misma casilla (o a la 21 si empezaste fuera).
- Puedes rebasar a otros autos libremente.

# Pilas (acarrear autos)
- Si **terminas** tu movimiento justo en una casilla ocupada, **debes** poner tu auto encima, formando una pila. Las pilas pueden ser de cualquier altura.
- En el turno de un auto que tiene autos encima: él tira el primer dado, pero el jugador cuyo auto está **hasta arriba** de la pila decide si el que se mueve tira un segundo o tercer dado.
- Si la tirada es válida: el auto que se mueve carga a todos los autos que tiene **encima**. Los de **abajo** se quedan en la casilla.
- Si se pasa: el auto que se mueve y todos los de **encima** salen del tablero; los de abajo se quedan.

# Cartas de regalo
- Cuando un auto o pila llega o cruza la casilla 21, el jugador cuyo auto está **arriba** de esa pila toma la carta de regalo visible boca abajo; los demás de la pila no reciben nada. Revelen la siguiente.
- Al tomar la última carta queda a la vista el espacio de 7 regalos. La partida sigue hasta que otro auto o pila cruce la meta; ese auto se coloca sobre los 7 regalos, su dueño (el de arriba) suma 7 y la partida termina.

# Puntuación y desempate
Sumen todos sus regalos (más los 7 finales si los tomaron). Gana quien tenga más; empate → más cartas; si sigue el empate, comparten la victoria.

# Con 2–3 jugadores
Cada jugador controla **dos autos**. Al inicio de tu turno anuncia cuál intentas mover primero, tira por él y luego por el otro. Las cartas de regalo de ambos autos van a una sola pila.

# Variante: Motor alternativo
En vez de tirar el 2.º o 3.er dado puedes jugar una de tus cartas de regalo como el valor de ese dado (nunca en lugar del primero; máximo una carta por turno; la suma tampoco puede pasar de 7). Esa carta sale del juego y ya no da puntos. Si estás arriba de una pila puedes usar *tu* carta para reemplazar el dado del auto de abajo — así que a un auto en medio de una pila nunca lo pueden obligar a gastar sus propias cartas.
`,
faq: `
# ¿Me puedo pasar con un solo dado?
No. Solo te pasas cuando el 2.º o 3.er dado hace que la suma pase de 7.

# ¿Quién decide cuántos dados tira un auto en una pila?
El dueño del auto que está **hasta arriba** de la pila, después de que el que se mueve tira el primer dado. El que se mueve no opina — ahí está el chiste.

# Estoy en medio de una pila y es mi turno, ¿quién se viene conmigo?
Solo los autos de encima. Los de abajo se quedan.

# Una pila se pasa — ¿quién sale del tablero?
El auto que se movía y todo lo de encima. Lo de abajo se queda.

# ¿Quién se lleva el regalo cuando una pila cruza la 21?
Solo el jugador de hasta arriba.

# Saqué 7 × 3 = 21 desde la casilla 5 — ¿a dónde llego?
Una vuelta completa te regresa a la 5, y cruzaste la 21 en el camino, así que tomas el regalo (si eres el auto de arriba).

# Saliendo de fuera del tablero, ¿a dónde me deja un 21?
A la casilla 21 — el primer paso es la casilla 1.

# ¿Caer justo en la 21 cuenta?
Sí — "llega o pasa" la 21.
`,
},
});
