BGWiki.registerContent({
id: "no-puedo-parar",
es: {
subtitle: "31 Minutos · Can't Stop de Sid Sackson",
blurb: "Tira cuatro dados, júntalos en parejas y sube tus caballos por las pistas — pero si te pasas, pierdes todo el turno.",
guide: `
# Objetivo
Ser el primero en **ganar 3 pistas** (llegar a la última casilla de 3 de las 11 pistas numeradas del 2 al 12).

# Preparación
Tablero al centro; cada quien toma los 11 discos de su color. Quien haya visto un caballo más recientemente toma los 4 dados y los 3 caballos y empieza.

# Tu turno
1. Tira **los 4 dados**.
2. Júntalos en **dos parejas**; la suma de cada pareja indica una pista.
3. Coloca/avanza un **caballo** (corredor temporal) una casilla en cada pista indicada.
   - Solo tienes **3 caballos** por turno. Con los 3 en juego, solo te sirven las sumas de esas pistas.
   - Si puedes usar ambas parejas, debes usar ambas — pero puedes escoger otra forma de juntar los dados que use solo una.
4. Elige:
   - **Tirar otra vez**, o
   - **Detenerte**: cambia cada caballo por uno de tus discos (aseguras tu avance).
5. **Te pasaste**: si ninguna combinación te deja colocar o mover un caballo, tu turno termina y **pierdes todo el avance de este turno**.

# Ganar una pista
Llega a la última casilla y luego **detente** → ganas esa pista. Se quitan los discos de los demás; nadie la vuelve a usar.

# Consejos
- Las pistas del centro (6–8) son largas pero salen seguido; las de las orillas (2, 12) son cortas pero salen poco.
- Detente *antes* de ponerte avaricioso — de ahí el nombre.
`,
rules: `
# Componentes
Tablero con 11 pistas (del 2 al 12; más cortas para las sumas menos probables), 4 dados, 3 caballos (los corredores temporales que se comparten), 44 discos (11 por color).

# Preparación
Tablero al centro. Cada jugador toma los 11 discos de su color. Quien haya visto un caballo más recientemente toma los 4 dados y los 3 caballos y empieza; se juega en sentido horario.

# El turno
- Tira los cuatro dados y forma dos combinaciones de dos dados. Cada suma indica una pista.
- Por cada combinación que uses, pon un caballo en esa pista (en la primera casilla, o en la casilla siguiente a tu disco si ya tienes uno ahí) — o, si ya hay un caballo en esa pista este turno, súbelo una casilla.
- Si la misma suma sale dos veces (p. ej. 7 y 7), el caballo sube dos veces en esa pista.
- Si tus dos combinaciones te permiten colocar/mover **dos** caballos, debes hacer ambas. Pero puedes elegir otra forma de juntar los dados que solo mueva uno.
- Puedes tener como máximo **3 caballos activos** en un turno. Cuando necesitarías una 4.ª pista, esa combinación se ignora.
- Después de resolver, puedes volver a tirar cuantas veces quieras, mientras puedas seguir colocando o moviendo al menos un caballo.

# Detenerte vs. pasarte
- **Detenerte por tu cuenta:** cambia cada caballo por uno de tus discos. Solo puedes tener **un disco por pista** — si ya tenías un disco ahí, súbelo hasta donde está el caballo.
- **Detenerte a la fuerza (te pasaste):** si después de una tirada no puedes colocar ni mover ningún caballo, quita todos los caballos. Nada de lo que hiciste este turno cuenta; no se colocan ni avanzan discos.
- Los discos de los rivales nunca te bloquean. Si caes en una casilla con el disco de otro, simplemente apílalos.

# Ganar una pista
- Si un caballo llega a la **última casilla** de una pista, puedes seguir tirando, pero ese caballo ya no se puede mover (ese número ya no te sirve este turno) — y eso sube tu riesgo de pasarte. Normalmente conviene detenerse.
- Cuando te detienes con un disco en la última casilla, **ganaste esa carrera**. Regresa a sus dueños los discos de los demás en esa pista. Nadie (ni tú) puede volver a poner caballos ahí en el resto de la partida.
- Puedes ganar más de una pista en el mismo turno.

# Fin de la partida
En el momento en que un jugador gana su **tercera** pista, gana la partida.

# Variantes
- **Extendida (2–3 jugadores):** se necesitan 4 pistas (3 jugadores) o 5 pistas (2 jugadores) para ganar.
- **A toda marcha:** debes poner caballos lo antes posible — en tu primera tirada elige combinaciones que pongan dos caballos si puedes, y pon el tercer caballo en cuanto se pueda.
- **¡Ninguna más, jamás!:** no puedes detenerte por tu cuenta mientras alguno de tus caballos esté en una casilla ocupada por el disco de un rival; sigue tirando hasta que todos estén en casillas vacías (o te pases).
- **Caballos al galope:** partida más rápida — un caballo nunca se detiene en una casilla con el disco de otro jugador; salta a la siguiente casilla libre (a veces varias casillas de golpe).
`,
faq: `
# Saqué 1-1-6-6. ¿Qué puedo hacer?
Combinaciones: 2 y 12, o 7 y 7. Con 7 y 7 un solo caballo sube 2 casillas en la pista 7.

# Tengo tres caballos en 4, 6 y 9. Saco sumas de 6 y 10. ¿Qué pasa?
Mueves el caballo del 6; el 10 se ignora (no hay 4.º caballo). No te pasaste porque se movió un caballo.

# ¿Puedo usar solo una pareja si las dos sirven?
Solo eligiendo otra forma de juntar los dados. Si la combinación que escogiste da dos sumas útiles, debes usar ambas.

# ¿Una pista ganada cuenta si después me paso en el mismo turno?
No. Solo ganas una pista cuando te **detienes** con un disco en su última casilla. Pasarte borra todo lo del turno.

# ¿Mi disco puede compartir casilla con el de un rival?
Sí, se apilan. Los discos nunca bloquean (salvo en la variante "al galope").

# ¿Qué pasa con los discos de los demás en una pista que gané?
Regresan a sus dueños, y la pista queda cerrada para todos.
`,
},
});
