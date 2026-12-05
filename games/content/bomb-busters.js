BGWiki.registerContent({
id: "bomb-busters",
en: { guide: `
# Goal
Together, cut **every wire** on every stand. You lose if anyone cuts a **red wire** or the **detonator dial** reaches the skull. Play the missions **in order** — each Mission card's back can add rules.

# Setup
1. Pick the mission and a **Captain** (rotate left each mission). Captain takes the Captain character; everyone else picks a character.
2. **Stands:** 2 players → 2 each · 3 players → Captain 2, others 1 · 4–5 players → 1 each.
3. Wires: the **blue** wires (1–12, four of each) plus the red/yellow wires the mission lists. Shuffle face down and deal them evenly to all stands.
4. Everyone **sorts their stand low → high**, facing themselves (reds/yellows sort by their decimals, e.g. 5.5 sits between 5 and 6).
5. Lay out one Equipment card per player (locked). Set the dial for the player count.
6. Starting with the Captain, each player places **one info token** showing the value of one of their own blue wires.

# Your turn — do exactly one
| Action | How |
|---|---|
| **Dual Cut** | Point at one wire on a teammate's stand and say a value **you also hold**. |
| **Solo Cut** | If **all remaining** wires of a value are in your hand, cut them (2 or 4). |
| **Reveal reds** | Only if every uncut wire you have is red. |

**Dual Cut results**
- ✅ **Right** → the teammate turns that wire face up; you reveal one of yours of that value.
- ❌ **Wrong, blue/yellow** → dial **+1** and the teammate puts an info token showing the wire's real value.
- 💥 **Wrong, red** → the bomb explodes.

# Yellow wires
Their number only matters for sorting. To cut one, hold a yellow, point and say **"yellow"**. A wrong guess reveals the value with a yellow info token and moves the dial.

# Equipment & characters
- An Equipment card unlocks once **two wires of its value** are cut. One use each; anyone may use it at any time, even off-turn.
- Each character has a personal one-use power per mission (the Captain's is the Double Detector: point at two wires with one value).

# Talking — the hard part
- ❌ Never mention your wires, hint at values, recall what happened earlier, or guess out loud.
- ✅ General tactics, equipment, mission rules and "don't forget your equipment" are fine.

# Winning & losing
Win when every stand is empty. Lose on a red wire or the dial hitting the skull — then pass the Captain left and retry. Beating mission 8 opens the first Surprise box (missions 9+).
`},
es: {
subtitle: "Deducción cooperativa · desactiven la bomba cable por cable",
blurb: "Cada jugador tiene una fila ordenada de cables numerados; corten parejas entre jugadores sin decir qué tienen.",
guide: `
# Objetivo
Entre todos, corten **todos los cables** de todos los atriles. Pierden si alguien corta un **cable rojo** o si el **dial del detonador** llega a la calavera. Jueguen las misiones **en orden** — el reverso de cada carta de Misión puede agregar reglas.

# Preparación
1. Elijan la misión y un **Capitán** (rota a la izquierda en cada misión). El Capitán toma el personaje Capitán; los demás eligen personaje.
2. **Atriles:** 2 jugadores → 2 cada quien · 3 jugadores → el Capitán 2, los demás 1 · 4–5 jugadores → 1 cada quien.
3. Cables: los **azules** (del 1 al 12, cuatro de cada uno) más los rojos/amarillos que pida la misión. Barájenlos boca abajo y repártanlos parejo entre todos los atriles.
4. Cada quien **ordena su atril de menor a mayor**, viendo hacia sí (los rojos y amarillos se acomodan por su decimal; p. ej. 5.5 va entre el 5 y el 6).
5. Pongan una carta de Equipo por jugador (bloqueada). Ajusten el dial al número de jugadores.
6. Empezando por el Capitán, cada quien pone **una ficha de info** que muestra el valor de uno de sus propios cables azules.

# Tu turno — haz exactamente una
| Acción | Cómo |
|---|---|
| **Corte doble** | Señala un cable del atril de un compañero y di un valor **que tú también tengas**. |
| **Corte solo** | Si **todos los que quedan** de un valor están en tu mano, córtalos (2 o 4). |
| **Revelar rojos** | Solo si todos tus cables sin cortar son rojos. |

**Resultados del Corte doble**
- ✅ **Acierto** → tu compañero voltea ese cable; tú revelas uno tuyo de ese valor.
- ❌ **Fallo, azul/amarillo** → el dial avanza **+1** y tu compañero pone una ficha de info con el valor real del cable.
- 💥 **Fallo, rojo** → la bomba explota.

# Cables amarillos
Su número solo sirve para ordenarlos. Para cortar uno, debes tener un amarillo; señala y di **"amarillo"**. Si fallas, una ficha de info amarilla revela el valor y el dial avanza.

# Equipo y personajes
- Una carta de Equipo se desbloquea cuando ya se cortaron **dos cables de su valor**. Un uso cada una; cualquiera puede usarla en cualquier momento, incluso fuera de su turno.
- Cada personaje tiene un poder personal de un uso por misión (el del Capitán es el Detector doble: señala dos cables con un solo valor).

# Hablar — la parte difícil
- ❌ Nunca menciones tus cables, des pistas de valores, recuerdes lo que pasó antes ni adivines en voz alta.
- ✅ Sí se vale hablar de tácticas generales, del equipo, de las reglas de la misión y decir "no se te olvide tu equipo".

# Ganar y perder
Ganan cuando todos los atriles quedan vacíos. Pierden con un cable rojo o si el dial llega a la calavera — en ese caso el Capitán pasa a la izquierda y lo vuelven a intentar. Al superar la misión 8 se abre la primera caja Sorpresa (misiones 9 en adelante).
`,
rules: `
> [!NOTE]
> Resumen basado en una transcripción del reglamento oficial. Las misiones se juegan en orden: el reverso de cada carta de Misión puede agregar o cambiar reglas.

# Componentes
70 cables (48 azules del 1 al 12, cuatro de cada uno; 11 rojos de 1.5 a 11.5; 11 amarillos de 1.1 a 11.1 — los decimales solo sirven para ordenar), tablero con dial detonador, 12 cartas de Equipo, 5 cartas de Personaje, 26 fichas de Info (2 amarillas), 12 fichas de Validación, fichas especiales, 8 cartas de Misión, 5 atriles, 7 marcadores (4 amarillos, 3 rojos) y cajas Sorpresa para misiones posteriores.

# Misiones
- **Novato 1–3:** aprenden lo básico. **Intermedio 4–7:** conceptos avanzados. **Experto 8:** el "examen final". Superar la 8 abre la primera caja Sorpresa (misiones 9+).
- Lean en voz alta el frente de la carta de Misión; el reverso trae reglas especiales.

# Preparación
1. Elijan la misión. Escojan un **Capitán** (al azar la primera vez, luego rota a la izquierda en cada misión). El Capitán toma el personaje Capitán; los demás eligen personaje.
2. **Atriles:** 2 jugadores → 2 cada quien. 3 jugadores → el Capitán 2, los demás 1. 4–5 jugadores → 1 cada quien.
3. **Cables:** tomen los azules (las misiones de entrenamiento indican cuáles) más los rojos y amarillos que pida la misión. Pongan los marcadores correspondientes en el tablero por el lado en blanco. Las misiones que dicen "1 de 2", "2 de 3", etc. sacan esos candidatos y solo revuelven algunos sin verlos, así que no sabrán exactamente qué valores de color están en juego.
4. Barajen todos los cables boca abajo y repártanlos lo más parejo posible entre los atriles.
5. Cada quien ordena su atril **de menor a mayor, de izquierda a derecha**, con la información hacia sí. Quien tenga dos atriles ordena cada uno por separado, pero cuentan como una sola mano.
6. Pongan tantas cartas de Equipo como jugadores sobre la zona de palomita (bloqueadas). Ajusten el dial al número de jugadores. Fichas de Info y de Validación al tablero.
7. Empezando por el Capitán, cada quien pone una ficha de info **azul** frente a un cable azul de su propio atril mostrando su valor (las fichas amarillas no se usan aquí; quien tiene dos atriles pone solo una).

# El turno
Empezando por el Capitán, en sentido horario. Debes hacer una de estas acciones:

## Corte doble
Señala un cable específico del atril de un compañero y anuncia un valor que tú también tienes en tu mano.
- **Acierto:** tu compañero pone ese cable boca arriba frente a su atril (sin reordenar) y tú revelas uno de tus cables de ese valor. Nunca tienes que decir antes cuál de tus cables usarás.
- **Fallo, el cable es azul o amarillo:** el dial avanza un espacio (si llega a la calavera, explota). Tu compañero pone una ficha de Info frente a ese cable con su valor real.
- **Fallo, el cable es rojo:** la bomba explota. Misión fallida.

## Corte solo
Si **todos los cables sin cortar de un valor** están en tu mano, córtalos sin compañero: los cuatro si no se ha cortado ninguno de ese valor, o los dos que quedan si ya se cortó una pareja.

## Revelar tus cables rojos
Solo si todos tus cables sin cortar son rojos. Revélalos todos.

# Cables amarillos
El número de los amarillos solo importa para ordenarlos. Para hacer un Corte doble a un amarillo debes tener un amarillo; señala y di "amarillo". Si fallas, una ficha de Info amarilla revela su valor y el dial avanza. Un Corte solo de amarillos requiere tener todos los amarillos restantes en tu mano.

# Validación
Cuando se cortan las cuatro copias de un valor azul, pongan una ficha de Validación sobre ese número en el tablero como recordatorio.

# Equipo
- Cada carta tiene un valor. Cuando ya se cortaron **dos cables de ese valor**, deslícenla hacia arriba: ya se puede usar.
- Un uso por carta (se voltea). Casi todas las puede usar cualquiera en cualquier momento, incluso fuera de su turno, y se pueden encadenar. Rayos X / Rayos Y se combinan con el Detector doble, triple y súper.

# Personajes
Cada uno tiene un equipo personal de un uso por misión. Ejemplo — **Detector doble:** en un Corte doble, di un valor y señala dos cables del atril de un compañero. Si alguno coincide, es un acierto (si coinciden los dos, tu compañero elige cuál). Si ninguno: el dial avanza y tu compañero marca uno de los dos con una ficha de Info. Si exactamente uno de los dos es rojo, la bomba **no** explota: tu compañero marca el que no es rojo.

# Atril vacío
Si ya no tienes cables, te saltas tus turnos.

# Comunicación
Prohibido: hablar de los cables de tu mano, dar pistas de valores, recordar información de turnos anteriores o decir suposiciones. Permitido: tácticas generales, el equipo, las reglas de la misión y recordarle a alguien que use su equipo.

# Ganar y perder
**Ganan:** todos los atriles quedan vacíos. **Pierden:** se corta un cable rojo o el dial llega a la calavera. Si pierden, el Capitán pasa a la izquierda y repiten la misión.
`,
faq: `
# ¿Tengo que decir con cuál de mis cables voy a coincidir?
No. Solo dices el valor; revelas un cable que coincida únicamente si el corte sale bien.

# ¿Puedo hacer un Corte doble con un valor que no tengo?
No — el valor que anuncies debe estar en tu mano.

# ¿Al recibir una ficha de info se sabe dónde están mis cables?
Sí. Las fichas van frente al cable específico, así que su posición queda a la vista desde entonces.

# Mi compañero tiene dos cables del valor que dije, uno junto al otro. ¿Cuál se revela?
Señalas un cable específico; ese es el que se revisa.

# ¿El equipo se puede usar en el turno de otro?
Casi todo, sí, y se pueden usar varios seguidos — revisa cada carta.

# ¿Podemos comentar qué significa probablemente una ficha de info?
No — recordar información pasada o razonar en voz alta sobre cables ocultos no se vale. Lean la mesa en silencio.

# Con el Detector doble fallido, ¿qué pasa si solo uno de los dos señalados es rojo?
No explota; tu compañero marca el que no es rojo.
`,
},
});
