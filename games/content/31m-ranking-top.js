BGWiki.registerContent({
id: "ranking-top",
es: {
subtitle: "31 Minutos · carrera de cartas para armar tu Top 5 → 1",
blurb: "Juega canciones 5-4-3-2-1 en tu ranking mientras tus rivales gritan “¡TOP!” para anular tus cartas.",
guide: `
# Objetivo
Ser el primero en completar tu **Ranking Top**: cinco cartas de canción en orden **5 → 4 → 3 → 2 → 1** frente a ti.

# Preparación
Barajen **todas** las cartas (canciones, Top y Regla Primordial) y repartan la mano inicial: **3 jugadores → 5 cartas · 4 → 4 · 5 → 3**. El resto es el mazo; dejen espacio para el descarte. Empieza quien haya escuchado más recientemente una canción de 31 Minutos.

# Tu turno
1. **Roba** hasta tener tu mano inicial. ¿Ya tienes eso o más? No robas. No hay límite de mano.
2. **Juega una carta**, ya sea:
   - **en tu Ranking** (debe ser el siguiente número hacia abajo; *no* se aplica su efecto), o
   - **al descarte** para usar su **efecto**.

# “¡Top!” — anular
- Cualquier rival puede anular tu carta descartando una carta **del mismo número** (de cualquier canción) o una carta **Top** y gritando **“¡Top!”**. Ambas cartas van al descarte.
- A un Top también se le puede hacer Top (mismas reglas) — y eso revive la carta original. Las cadenas pueden seguir y seguir.
- Una carta solo cuenta si nadie le hace Top.

# Efectos de las canciones (al jugarlas al descarte)
| Canción | Efecto |
|---|---|
| Mi muñeca me habló | Todos pasan su mano completa a la **derecha** |
| Severlá | Cambia el sentido del juego y robas 1 |
| La señora interesante | Todos descartan su mano y roban 4 |
| Objeción Denegada | Juega otra carta que **no se puede topear** |
| Diente blanco, no te vayas | Roba 2 y juega otra carta (esa sí se puede topear) |
| Mi mamá me lo teje todo | Tú robas 3; los demás roban 2 |
| Arwrarwrirwrarwro | Toma del descarte las 3 cartas jugadas antes que esta |
| El Dinosaurio Anacleto | Descarta tu mano menos 1 carta y roba 4 |

# Cartas especiales
- **Top (Policarpo):** anula cualquier carta (menos una jugada con Objeción Denegada). Nunca va en tu Ranking.
- **Regla Primordial:** comodín para tu Ranking (cualquier número). La puede topear un Top, otra Regla Primordial o el número que está representando. Solo sirve para topear otras Reglas.

# Ganar
Juega con éxito tu **1** (o una Regla como 1) sin que te hagan Top.
`,
rules: `
# Componentes
80 cartas de canción (8 canciones × valores del 1 al 5, dos de cada valor), 9 cartas **Top** (Policarpo Avendaño), 5 cartas **Regla Primordial** (Retrete Navarrete y los bulliciosos).

# Preparación
1. Barajen **todas** las cartas juntas.
2. Repartan la mano inicial: **3 jugadores → 5 cartas, 4 → 4, 5 → 3**.
3. El resto forma el mazo para robar; dejen espacio para el descarte.
4. Empieza quien haya escuchado más recientemente una canción de 31 Minutos. Se juega en sentido horario (hasta que se invierta).

# Estructura del turno
## 1. Robar (si hace falta)
Roba hasta tener tantas cartas como tu mano inicial. Si ya tienes esa cantidad o más, no robas. **No hay máximo** de cartas en mano. Cuando se acabe el mazo, barajen el descarte como mazo nuevo.

## 2. Jugar una carta
Boca arriba, ya sea:
- **En tu Ranking Top** — se arma estrictamente 5, 4, 3, 2, 1. No puedes repetir ni saltarte números. El mismo artista puede salir más de una vez. **No** se activa ningún efecto.
- **En el descarte** — **debes** intentar aplicar su efecto (texto + icono).

En ambos casos, la jugada solo cuenta si **nadie la topea**.

# Topear
- Para anular una carta, otro jugador descarta **una carta con el mismo número** (de cualquier canción) **o una carta Top**, y dice **"top"**.
- Ambas cartas van al descarte; la carta original queda anulada (una carta del Ranking se retira, un efecto no ocurre).
- **Contra-topear:** cualquiera — incluido el jugador original — puede topear el Top, con lo que la carta original vuelve a tener éxito. Se puede repetir cuantas veces sea; resuelvan toda la cadena y luego vean quién "ganó".
- Cuando tu carta se resuelve y nadie más quiere topear, pasa el turno.

# Efectos de las canciones (solo si se juegan con éxito al descarte)
- **Mi muñeca me habló** (Flor Bovina): todos le pasan su mano completa al jugador de su **derecha**. Quien no tiene cartas no da nada pero sí recibe.
- **Severlá** (Otto y los sarcófagos del ritmo): cambia el sentido del juego; robas 1.
- **La señora interesante** (Cucky): todos descartan su mano completa y luego cada quien roba 4.
- **Objeción Denegada** (Juan Pablo Sopa): juega otra carta (al Ranking o al descarte). Esa segunda carta **no se puede topear de ninguna forma**. La carta de Objeción en sí *sí* se puede topear.
- **Diente blanco, no te vayas** (John Quijada): roba 2 y luego juega una carta más (al Ranking o por su efecto). A diferencia de Objeción, esa carta **sí** se puede topear.
- **Mi mamá me lo teje todo** (Lana y Lino): tú robas 3; cada uno de los demás roba 2.
- **Arwrarwrirwrarwro** (Bombi): toma a tu mano las 3 cartas más recientes del descarte — sin contar esta carta ni las que se usaron para topearla. Si hay menos de 3, toma las que haya.
- **El Dinosaurio Anacleto** (Dinosaurio Roberto): descarta tu mano menos 1 carta y luego roba 4.

# Cartas especiales
- **Top** (Policarpo Avendaño): topea cualquier carta **excepto** una jugada con Objeción Denegada. No se puede poner en tu Ranking. Si la juegas al descarte en tu turno, no hace nada.
- **Regla Primordial:** comodín para tu Ranking; toma el valor que necesites. La puede topear otra Regla Primordial, un Top o una carta del número que representa. Solo puede topear otras Reglas Primordiales. Al descarte no hace nada.

# Fin de la partida
La partida termina en cuanto alguien juega con éxito (sin que lo topeen) el **1** de su Ranking — o una Regla Primordial en lugar del 1.
`,
faq: `
# ¿Puedo topear el Top que me hicieron?
Sí. Cualquiera, incluido tú, puede topear la carta que te topeó y revivir tu jugada.

# ¿Un Top tiene que coincidir con algo?
No — una carta Top anula cualquier carta (salvo una protegida por Objeción Denegada). Una canción normal debe coincidir en el **número** con la carta que topea; la canción da igual.

# ¿Puedo topear en el turno de otro?
Sí, es la única forma de topear: reaccionas a la jugada de otro.

# ¿Robo después de topear?
No de inmediato. Solo robas al inicio de *tu* turno, hasta tu mano inicial.

# Si me topean el 5 del Ranking, ¿se reinicia mi Ranking?
Solo se anula la carta que acabas de jugar; las cartas anteriores de tu Ranking se quedan.

# ¿A una Regla Primordial la puede topear una carta normal?
Sí, una carta del número que está representando (p. ej., una Regla usada como tu 3 se topea con cualquier 3).

# Arwrarwrirwrarwro — ¿qué cartas tomo?
Las tres cartas jugadas al descarte justo antes de ella, sin contar la carta de Bombi ni las que se usaron en una cadena de Top contra ella.

# ¿Puedo jugar una canción al descarte solo para deshacerme de ella, sin su efecto?
No — si la descartas, debes intentar aplicar su efecto.
`,
},
});
