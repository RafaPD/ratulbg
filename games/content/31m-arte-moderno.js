BGWiki.registerContent({
id: "arte-moderno",
es: {
subtitle: "31 Minutos · Modern Art de Reiner Knizia",
blurb: "Maneja una galería, subasta obras de los artistas de moda de Titirilquén y gana con quien esté de moda esta temporada.",
guide: `
# Objetivo
Tener **más dinero** después de 4 rondas. Compras obras en subasta y se las vendes al banco según lo que valga el artista.

# Preparación
Repartan obras (3 jugadores: 10 cada quien · 4: 9 · 5: 8) y **$100** a cada jugador detrás de su pantalla. El más joven toma el martillo y es el primer subastador.

# Tu turno (como subastador)
Pon a subasta una obra de tu mano. Su **icono** define el tipo de subasta:

| Icono | Cómo funciona |
|---|---|
| **Abierta** | Todos gritan ofertas en cualquier orden; termina cuando nadie sube |
| **Una vuelta** | Desde tu izquierda, cada quien ofrece una vez o pasa; tú ofreces al final |
| **Cerrada** | Todos esconden su oferta en el puño; se revelan a la vez |
| **Precio fijo** | Tú dices un precio; hacia la izquierda, el primero que acepta compra. ¿Nadie? **La compras tú** (le pagas al banco) |
| **Doble** | Agrega una 2.ª obra **del mismo artista**; se venden juntas con el tipo de subasta de la 2.ª carta |

- El ganador le paga **al subastador**. Si gana el subastador, le paga **al banco**.
- Si nadie ofrece → el subastador se la queda **gratis** (salvo en precio fijo).

# Fin de ronda
Cuando se ofrece la **5.ª obra de un mismo artista**, la ronda termina de inmediato — esa carta **no** se subasta.

# Puntuación de la ronda
1. Cuenten las obras de cada artista jugadas en la ronda (incluida la 5.ª sin vender).
2. Los 3 artistas más populares ganan fichas de **30 / 20 / 10** (empates → el artista más a la **izquierda** del tablero).
3. Cada obra de un artista del top 3 se vende por la **suma de todas las fichas de ese artista hasta ahora**. Las demás valen **0** esta ronda.
4. Descarten todas las obras de la mesa; su mano se queda.

# Cartas repartidas por ronda
| Jugadores | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| 3 | 10 | 6 | 6 | 0 |
| 4 | 9 | 4 | 4 | 0 |
| 5 | 8 | 3 | 3 | 0 |

**Artistas (orden de desempate, de izquierda a derecha):** Rosario Central (12 cartas), Leonardo DaviCingo (13), Jacobo Fotonolovsky (14), Lucía la Sandía (15), Denis Danis (16).
`,
rules: `
# Componentes
Tablero con cuadrícula de valor de mercado, 70 cartas de obra (5 artistas), 94 monedas, 12 fichas de valor de mercado (cuatro de 30/20/10), 5 pantallas, 5 cartas de ayuda, atril y martillo de subasta.

# Preparación
1. Tablero al centro.
2. Barajen y repartan obras: **3 jugadores 10 cada quien, 4 jugadores 9, 5 jugadores 8**. El resto es la pila boca abajo.
3. Elijan un banquero. Cada jugador recibe **$100** (1×$50, 1×$20, 1×$10, 3×$5, 5×$1). El dinero siempre va escondido detrás de tu pantalla hasta el final.
4. Cada jugador toma una pantalla y una ayuda. Pongan el atril cerca del tablero.
5. El jugador más joven toma el martillo y es el primer subastador.

# Subastas — reglas generales
- En tu turno, ofrece una obra de tu mano: ponla en el atril. El icono de la esquina define el tipo de subasta.
- Las ofertas son números enteros, mínimo $1, cada una mayor que la anterior. No puedes ofrecer más del dinero que tienes. Siempre se vale pasar.
- El que ofrezca más le paga **al subastador** y pone la obra boca arriba frente a él.
- Si el subastador gana su propia subasta, le paga **al banco**.
- Si nadie ofrece, el subastador se queda la obra **gratis** (excepto en precio fijo).
- Luego el martillo pasa a la izquierda.

# Tipos de subasta
## Abierta
Cualquiera, incluido el subastador, grita ofertas más altas en cualquier orden. El subastador la conduce ("¡$12 a la una, a las dos… vendida!").

## Una vuelta
Empezando a la izquierda del subastador y dando una sola vuelta, cada jugador puede ofrecer (más que la oferta actual) o pasar. El subastador tiene la última oportunidad.

## Cerrada
Todos (subastador incluido) ponen su oferta en secreto en el puño cerrado (puño vacío = sin oferta). Se revelan a la vez. Gana la más alta. **Empates:** el empatado más cercano al subastador en sentido horario — y el subastador gana cualquier empate en el que esté.

## Precio fijo
El subastador anuncia un precio (no mayor a su dinero). Hacia la izquierda, cada jugador puede comprar a ese precio o pasar. Si nadie compra, **el subastador debe comprarla**, pagándole al banco.

## Doble
- El subastador puede agregar una **segunda obra del mismo artista** que **no** sea Doble. El icono de esa segunda carta define el tipo de subasta, y el ganador se lleva **ambas**.
- Si el subastador no puede o no quiere, la oportunidad pasa a la izquierda: el primer jugador que agregue una carta válida se vuelve el **nuevo subastador** (toma el martillo y recibe el pago). Los jugadores entre el subastador anterior y el nuevo pierden su turno — el juego sigue a la izquierda del nuevo subastador.
- Si da toda la vuelta sin segunda carta, el subastador original se queda la carta Doble gratis.

# Fin de la ronda
- Cuando se ofrece la **quinta** obra de cualquier artista, la ronda termina de inmediato. Esa quinta carta **no** se subasta (nadie se la queda), pero **sí cuenta** para la popularidad.
- Si la **segunda** carta de una Doble es la quinta de ese artista, ninguna de las dos se vende.
- Si la **primera** carta de una Doble es la quinta, la ronda termina de inmediato; no se juega segunda carta.
- Las cartas no jugadas se quedan en tu mano para las siguientes rondas.

# Valor de mercado
- Cuenten las obras de cada artista sobre la mesa (compradas y la quinta sin vender).
- El 1.º más popular recibe la ficha de **30**, el 2.º la de **20**, el 3.º la de **10**, en la fila de esa ronda del tablero.
- Empates: gana el artista más a la **izquierda** del tablero (a la izquierda = menos cartas en el mazo: Rosario Central 12, Leonardo DaviCingo 13, Jacobo Fotonolovsky 14, Lucía la Sandía 15, Denis Danis 16).
- Las fichas se quedan en el tablero toda la partida, así que los valores se acumulan.

# Vender
- Cada obra de un artista del top 3 de **esta** ronda se vende por la **suma de todas las fichas de ese artista en el tablero** (todas las rondas hasta ahora).
- Las obras de artistas que no están en el top 3 de esta ronda no valen **nada** — aunque hayan puntuado en rondas anteriores.
- El banquero le paga a cada jugador; luego se descartan todas las obras de la mesa.

# Siguiente ronda
Repartan cartas nuevas (3j: 6/6/0 para las rondas 2/3/4; 4j: 4/4/0; 5j: 3/3/0). Empieza el jugador a la izquierda del último subastador. Quien no tenga cartas no puede subastar pero sí ofrecer. Si a todos se les acaban las cartas antes de terminar la ronda 4, la partida termina al subastar la última carta y se hace la puntuación final.

# Fin de la partida
Después de puntuar la ronda 4, las cartas en mano no valen nada. Revelen su dinero — gana el más rico. Los empates comparten la victoria.
`,
faq: `
# ¿A quién se le paga si gano mi propia subasta?
Al banco. Si no, el ganador siempre le paga al subastador.

# Nadie quiso mi obra de precio fijo. ¿Y ahora?
Debes comprarla al precio que anunciaste, pagándole al banco. Por eso no puedes poner un precio mayor a tu dinero.

# ¿La 5.ª obra sin vender cuenta para la popularidad?
Sí. No se vende, pero sí cuenta para el total de ese artista.

# Un artista puntuó 30 en la ronda 1 pero no está en el top 3 de la ronda 2. ¿Cuánto valen sus obras en la ronda 2?
Cero. Las obras solo pagan si el artista está en el top 3 **de esta** ronda; entonces valen el total acumulado del artista.

# ¿Empates de popularidad?
Gana el artista más a la izquierda del tablero.

# ¿Empate en subasta cerrada?
Gana el más cercano al subastador en sentido horario; el subastador gana cualquier empate en el que esté.

# ¿Puedo ofrecer más dinero del que tengo?
No. Y mantén tu dinero escondido — nadie puede saber cuánto tienes hasta el final.

# Subasta doble: ¿quién es el subastador si otro agrega la 2.ª carta?
Quien la agregó. Él recibe el pago y el juego sigue a *su* izquierda.
`,
},
});
