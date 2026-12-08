BGWiki.registerContent({
id: "ra-dice",
es: {
subtitle: "El clásico egipcio de Knizia como un juego rápido de tirar y guardar dados",
blurb: "Tira cinco dados hasta tres veces para avanzar faraones, crecidas del Nilo, civilizaciones y monumentos — pero cada símbolo de Ra que sale acerca a Ra al final de la época.",
guide: `
# Objetivo
Más puntos tras **3 épocas**. Avanza en los tracks de Faraón y Nilo, haz crecer tu Civilización en cada época y construye Monumentos para el final del juego.

# Tu turno
1. **Tira los 5 dados.** Cada símbolo de **Ra** va al track de Ra, a la derecha de la figura de Ra — esos dados se quedan fijos.
2. **Vuelve a tirar** los demás dados, **hasta 2 veces más**. Los nuevos símbolos de Ra también se quedan fijos.
3. **Aplica los dados** a las zonas de puntuación. Cada dado se usa una vez; los que no puedas usar se pierden.

# Qué hace cada símbolo
| Símbolo | Efecto |
|---|---|
| Faraón | +1 en el track de Faraón por dado |
| Nilo | +1 en el track del Nilo por dado — o **3 dados = Crecida del Nilo** (un marcador en la zona de Crecida) |
| Civilización | 3 dados = 1 marcador · 4 = 2 · 5 = 3, en casillas del color de dados de Civilización reales |
| Monumento | 1 dado = 1 marcador en una casilla vacía de ese color; cada Monumento extra en el turno cuesta 2 dados más |
| Anj (Ankh) | comodín: un dado extra de un símbolo que **sí sacaste** este turno (no Ra) — o **2 Anj = 2 puntos** |
| Ra | 1–2: Ra avanza esas casillas · 3: **+3 puntos**, Ra no se mueve · 4–5: Ra no se mueve y puedes provocar un **Desastre** |

# La época termina cuando
Ra llega o pasa el final del track de Ra. Termina tu turno y luego se puntúa.

# Puntuación de cada época
| Zona | Puntos |
|---|---|
| Faraón | el más avanzado **+5** (luego retrocede 2) · el menos avanzado **−2** (luego avanza 1) |
| Nilo | solo con **al menos 1 marcador de Crecida**: puntúas el valor de tu casilla del Nilo y quitas tus marcadores de Crecida |
| Civilización | 0 marcadores **−5** · 1–2 → 0 · 3 → +5 · 4 → +10 · 5 → +15, y luego se quitan |

# Fin del juego
Tras la época 3 también se puntúan los **Monumentos**: columnas donde estás (1–6 → 1 punto cada una, 7 → 10, 8 → 15) más **+5 / +10 / +15** por cada columna con 3 / 4 / 5 marcadores tuyos. Gana quien tenga más puntos.

> [!TIP]
> Ra solo avanza con 1 o 2 símbolos de Ra. Sacar tres de golpe son puntos gratis y le da tiempo a todos — y con cuatro o más puedes pegarles a los demás con un Desastre.
`,
rules: `
> [!NOTE]
> Basado en el reglamento oficial de 25th Century Games (edición 2025), que además agrega un modo solitario.

# Componentes
Tablero, figura de Ra, 5 dados y reglamento. Para cada uno de 4 colores (azul, verde, rojo, amarillo): 22 marcadores, 1 disco de puntos y 1 tarjeta de referencia.

## El tablero
- **Track de Ra** arriba, con casillas iniciales según el número de jugadores.
- **Track de Faraón** y **track del Nilo**, con la **zona de Crecida** a la izquierda del track del Nilo.
- **Zona de Civilización** (casillas de colores) y **zona de Monumentos** (8 columnas de casillas de colores).
- **Track de puntos** alrededor del borde.

## Los dados
Símbolos: **Ra**, **Faraón**, **Nilo**, **Civilización**, **Monumento** y **Anj**. Cada dado tiene su propio color, y ese color decide dónde pueden ir los marcadores de Civilización y Monumento.

# Preparación
1. Tablero al centro; dados a la mano.
2. Pon la figura de Ra en la casilla del track de Ra que corresponde al **número de jugadores**.
3. Cada quien toma 22 marcadores, el disco de puntos y la tarjeta de referencia de un color.
4. Cada quien pone un marcador en la **primera casilla** del track de Faraón y otro en la del track del Nilo.
5. Elijan al azar quién empieza. Los discos van en el track de puntos: quien empieza en **10**, el siguiente en sentido horario en **11**, y así.

# Un turno
1. Tira los cinco dados. Pon de inmediato cada dado con **Ra** en el track de Ra, uno por casilla, a la derecha de la figura de Ra (más allá del final si hace falta).
2. Puedes volver a tirar algunos o todos los dados restantes. Los nuevos Ra se colocan igual.
3. Puedes volver a tirar una vez más, colocando los Ra como siempre.
4. Aplica los dados a las zonas de puntuación. Cada dado sirve para una sola acción. Un dado que no puedas usar se pierde — no se guarda para otro turno.

## Cómo indica los costos la tarjeta de referencia
- **Obligatorio:** símbolo oscuro — el dado debe mostrar exactamente ese símbolo.
- **Se permite Anj:** símbolo partido — ese símbolo o un Anj.
- **Opcional:** símbolo claro — un dado extra opcional que aumenta el efecto.

# Acciones
## Faraón
Cada dado aplicado avanza tu marcador de Faraón una casilla. No puede pasar del final del track.

## Nilo
- **Avanzar:** cada dado aplicado avanza tu marcador del Nilo una casilla (sin pasar del final).
- **Crecida del Nilo:** con 3 dados (Nilo, más Anj si hace falta), pon uno de tus marcadores en la **zona de Crecida**. Puedes hacer crecida de nuevo en turnos posteriores, y puedes hacer las dos acciones del Nilo en el mismo turno si tienes suficientes dados.
- Los marcadores de Crecida no se mueven cuando avanza tu marcador del Nilo.

## Civilización
| Dados | Acción |
|---|---|
| 3 | Crecer 1 nivel: pones 1 marcador |
| 4 | Crecer 2 niveles: pones 2 marcadores, en casillas distintas |
| 5 | Crecer 3 niveles: pones 3 marcadores, en casillas distintas |
- Cada marcador va en una casilla del color de un dado de Civilización **real** (nunca el color de un Anj).
- Solo un marcador tuyo por casilla, y cada casilla admite como máximo **jugadores − 1** marcadores en total.

## Monumento
- **1.er Monumento del turno (1 dado):** pon un marcador en cualquier casilla de Monumento **vacía** del color del dado — en cualquier columna, sin importar tus marcadores anteriores.
- **2.º y 3.er Monumento del turno (2 dados extra cada uno):** igual, pero el marcador debe ir en una columna donde **no tengas ningún marcador** todavía.
- Los Anj ayudan a completar los dados, pero su color no cuenta.

## Anj
- Comodín: cuenta como un dado extra de un símbolo que **sí sacaste** este turno (nunca Ra). No puede ser un símbolo que no sacaste. Cada Anj se usa una vez.
- O aplica **2 Anj juntos** para ganar **2 puntos** al momento.

## Ra
Debes usar la acción de Ra que corresponde a cuántos símbolos de Ra sacaste. Los Anj nunca cuentan como Ra.
| Símbolos de Ra | Acción |
|---|---|
| 1 o 2 | La figura de Ra avanza 1 casilla por dado |
| 3 | Ra no se mueve; ganas **3 puntos** |
| 4 o 5 | Ra no se mueve; puedes declarar un **Desastre** en la zona que elijas (mismo efecto con 4 o 5) |

# Desastres
Afectan **solo a tus rivales**:
- **Faraón:** cada rival retrocede 2 casillas en el track de Faraón (sin pasar de la primera casilla).
- **Nilo:** cada rival **sin** marcadores de Crecida retrocede 2 en el track del Nilo (sin pasar de la primera casilla); cada rival **con** marcadores de Crecida quita uno.
- **Civilización:** cada rival quita 2 de sus marcadores de Civilización, a su elección (1 si solo tiene 1).
- **Monumento:** cada rival quita 2 de sus marcadores de Monumento, a su elección (1 si solo tiene 1).

# Fin de una época
Cuando la figura de Ra llega o pasa el final del track de Ra, la época termina después del turno actual. Todos puntúan:

## Faraón
1. Si todos los marcadores están en la misma casilla, nadie gana ni pierde nada.
2. El más avanzado (incluidos empates): **+5 puntos**.
3. El menos avanzado (incluidos empates): **−2 puntos**.
4. Luego, si ganaste 5, retrocedes 2 casillas; si perdiste 2, avanzas 1. (Primero se puntúa a todos y después se mueve.)

## Nilo
- Sin marcadores de Crecida: no hay puntos.
- Con al menos un marcador de Crecida: puntúas el **valor de la casilla de tu marcador del Nilo** y luego quitas todos tus marcadores de Crecida.
- Tu marcador del Nilo se queda donde está.

## Civilización
| Tus marcadores | 0 | 1–2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Puntos | −5 | 0 | 5 | 10 | 15 |
Luego quitas todos tus marcadores de Civilización.

## Monumento
No se puntúa todavía — los marcadores se quedan entre épocas.

## La siguiente época
Después de las épocas 1 y 2, regresa la figura de Ra a su casilla inicial. El juego sigue con el siguiente jugador en orden de turno.

# Fin del juego
Después de puntuar la tercera época, se puntúan los **Monumentos**:
1. Columnas distintas con al menos un marcador tuyo:
| Columnas | 1–6 | 7 | 8 |
|---|---|---|---|
| Puntos | 1 cada una | 10 | 15 |
2. Marcadores en cada columna:
| Tus marcadores en una columna | 0–2 | 3 | 4 | 5 |
|---|---|---|---|---|
| Puntos | 0 | 5 | 10 | 15 |

Gana quien tenga más puntos.

# Modo solitario
Juegas solo contra un Dios: **Amón** (estándar), **Hapi** (difícil), **Thot** o **Anubis** (muy difícil).
- **Preparación:** pon la figura de Ra, los marcadores y el disco de puntos del color del Dios como se muestra en su página del reglamento. Toma otro color para ti: marcadores al inicio de los tracks de Faraón y Nilo, disco de puntos en 10.
- **Juego:** el Dios no tiene turnos — juegas un turno tras otro e intentas superar su puntuación.
  - Cada casilla de Civilización admite solo **un** marcador.
  - Puedes poner Anj en el track de Ra, pero solo junto con símbolos de Ra reales (así es más fácil provocar Desastres). Tú eliges qué marcadores de Civilización y Monumento del Dios quita un Desastre.
  - Saques lo que saques, Ra avanza exactamente **una casilla** por turno: 5 turnos por época contra Amón o Hapi, 4 contra Thot o Anubis.
- **Puntuación:** el Faraón más avanzado gana 5, el otro nada, y nadie se mueve. En el Nilo, si solo uno de los dos tiene marcadores de Crecida, esa puntuación del Nilo se **duplica**.
- **Siguiente época:** regresa a Ra; mueve el marcador de Faraón del Dios a su siguiente posición (flechas en su diagrama); quita los marcadores de Crecida y Civilización y vuelve a poner los del Dios según su diagrama.
- Supera la puntuación del Dios tras la época 3 y los Monumentos para ganar.
`,
faq: `
# ¿Puedo usar un Anj como un símbolo que no saqué?
No. Un Anj solo se suma a un símbolo que sí sacaste este turno — y nunca a Ra (salvo en modo solitario, junto con símbolos de Ra reales).

# ¿Puedo guardar un dado para el siguiente turno?
No. Los dados que no puedes o no quieres usar simplemente se pierden.

# ¿Ra avanza con 3 símbolos de Ra?
No. Solo 1 o 2 mueven a Ra. Tres dan 3 puntos; cuatro o cinco permiten un Desastre. Debes tomar la acción que corresponde a cuántos sacaste.

# ¿Puedo hacer crecida y avanzar en el Nilo en el mismo turno?
Sí, si tienes suficientes dados — cada dado se usa una vez.

# ¿Los marcadores de Crecida se mueven con mi marcador del Nilo?
No. Se quedan en la zona de Crecida hasta que se puntúan o un Desastre los quita.

# ¿Mi marcador del Nilo no regresa después de puntuar?
Correcto. Solo se quitan los marcadores de Crecida; el marcador del Nilo se queda para la siguiente época.

# ¿Mi primer Monumento del turno puede ir en una columna donde ya estoy?
Sí. Solo el 2.º y 3.er Monumento del mismo turno deben ir en una columna sin marcadores tuyos.

# ¿Puedo usar el color de un Anj para Civilización o Monumento?
No — el color debe venir de un dado de Civilización o Monumento real.

# ¿Cómo se puntúa el Faraón con empates?
Todos los empatados en primer lugar ganan 5 y retroceden 2; todos los empatados en último pierden 2 y avanzan 1. Si todos están en la misma casilla, no pasa nada.

# ¿En qué se diferencia de Ra?
Mismos temas e ideas de puntuación (Faraones, Nilo y Crecidas, Civilizaciones, Monumentos, tres épocas que termina Ra), pero sin subastas ni losetas: tiras y guardas dados. Es más corto, más fácil de explicar y tiene modo solitario.
`,
},
});
