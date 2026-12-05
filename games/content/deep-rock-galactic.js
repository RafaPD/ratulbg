BGWiki.registerContent({
id: "deep-rock-galactic",
en: { guide: `
# Goal
Complete the mission's objectives (mine Morkite, collect eggs, retrieve drones, kill a target…), then get **every dwarf back into the drop pod**.
**You lose** if all dwarves are unconscious at once, or the **swarm marker** must move past its last space. (Objectives done + at least one dwarf in the pod at that moment = "modest success".)

# Setup in brief
1. Build the mission from the mission book; shuffle event, swarm, Rock 'n' Stone and supply decks.
2. Choose a **hazard level 1–5** (sets the swarm marker; 4–5 add Grunts).
3. Each dwarf: 5 primary ammo, a secondary weapon with 3 ammo, 5 health, 1 Rock 'n' Stone card, 1 throwable, plus class gear (Engineer: sentry & platforms · Gunner: shield & ziplines · Scout: flares · Driller: flame tokens).

# Your turn
**A. Up to 3 actions** (any order, repeats OK)
| Action | Notes |
|---|---|
| **Move** up to 3 | Through dwarves/specials, not onto them; never into walls, stalagmites, creatures or deep pits. |
| **Attack** | 1 ammo even if you miss. Needs range + line of sight. |
| **Pickaxe** | Roll the white die; each pick = 1 chop: mine a wall/mineral, hit an adjacent bug, dig a 1-space cave, smash a stalagmite. |
| **Throw** | One-shot throwable; only walls block it; blasts hurt dwarves too. |
| **Overclock** | Pay 1 gold: flip your secondary for good (max ammo 5). |
| **Call supply pod** | Pay 3 Nitra (or gold). **Collect** from it when adjacent. |
| **Exchange** | Ammo, throwables, upgrades, R&S cards with an adjacent dwarf (not health). |
| **Revive** | Adjacent unconscious dwarf stands with 1 health. |
Rock 'n' Stone cards are **free**, any time except mid creature move/attack.

**B. Event phase:** draw 1 event card (a swarm card if the marker triggers one).

# Combat basics
- Each hit = 1 damage; **resistance** icons cancel hits; "scare" pushes instead of damaging.
- **Reaction attacks:** when bugs spawn or move, allies with range + line of sight may each shoot once (ammo spent).
- Bugs activate low → high number: attack if a dwarf is in range, otherwise move toward the nearest dwarf.

# Status
- **Knocked over:** your first 2 actions stand you up (a friend can help for 1).
- **Unconscious:** no actions, no event, and the swarm marker **+1** at your turn start.
- **Stunned:** only 1 action next turn. **Webbed:** can't move next turn.

# Minerals
Mined minerals go to a **shared supply** and can be spent right away (each use is its own action). Eggs make Grunts burst out of tunnel exits.

# Extraction
Objectives done → the drop pod lands (crushing anything under it). All conscious dwarves aboard = success.
`},
es: {
subtitle: "Exploración cooperativa de cuevas · con Space Rig y Biome",
blurb: "Cuatro enanos minan, disparan y excavan por Hoxxes IV y luego corren de regreso a la cápsula. ¡Rock and Stone!",
guide: `
# Objetivo
Cumplan los objetivos de la misión (minar Morkita, juntar huevos, rescatar drones, eliminar un objetivo…) y luego regresen a **todos los enanos a la cápsula**.
**Pierden** si todos los enanos quedan inconscientes a la vez, o si el **marcador de enjambre** tiene que pasar de su última casilla. (Objetivos listos + al menos un enano en la cápsula en ese momento = "éxito modesto".)

# Preparación rápida
1. Armen la misión con el libro de misiones; barajen los mazos de evento, enjambre, Rock 'n' Stone y suministros.
2. Elijan un **nivel de peligro del 1 al 5** (fija el marcador de enjambre; los niveles 4–5 agregan Grunts).
3. Cada enano: 5 de munición principal, un arma secundaria con 3 de munición, 5 de vida, 1 carta Rock 'n' Stone, 1 arrojadizo y su equipo de clase (Ingeniero: torreta y plataformas · Artillero: escudo y tirolesas · Explorador: bengalas · Perforador: fichas de fuego).

# Tu turno
**A. Hasta 3 acciones** (en cualquier orden, se pueden repetir)
| Acción | Notas |
|---|---|
| **Mover** hasta 3 | Atraviesas enanos/miniaturas especiales, sin terminar encima; nunca a muros, estalagmitas, criaturas ni fosos profundos. |
| **Atacar** | 1 munición aunque falles. Necesitas alcance + línea de visión. |
| **Pico** | Tira el dado blanco; cada pico = 1 golpe: minar muro/mineral, golpear a un bicho adyacente, cavar una cueva de 1 espacio, romper una estalagmita. |
| **Lanzar** | Arrojadizo de un solo uso; solo lo bloquean los muros; las explosiones también dañan enanos. |
| **Sobrecargar** | Paga 1 oro: voltea tu secundaria para siempre (munición máx. 5). |
| **Pedir cápsula de suministros** | Paga 3 de Nitra (u oro). **Recoge** de ella estando adyacente. |
| **Intercambiar** | Munición, arrojadizos, mejoras y cartas R&S con un enano adyacente (no vida). |
| **Revivir** | Un enano inconsciente adyacente se levanta con 1 de vida. |
Las cartas Rock 'n' Stone son **gratis**, en cualquier momento salvo a media acción de una criatura.

**B. Fase de evento:** roba 1 carta de evento (o de enjambre si el marcador lo activa).

# Combate básico
- Cada impacto = 1 de daño; los iconos de **resistencia** cancelan impactos; "susto" empuja en vez de dañar.
- **Ataques de reacción:** cuando aparecen o se mueven bichos, los aliados con alcance y línea de visión pueden disparar una vez cada uno (gastando munición).
- Los bichos se activan del número menor al mayor: atacan si hay un enano a su alcance; si no, avanzan hacia el más cercano.

# Estados
- **Derribado:** tus primeras 2 acciones son para levantarte (un amigo te ayuda con 1).
- **Inconsciente:** sin acciones ni evento, y el marcador de enjambre **+1** al inicio de tu turno.
- **Aturdido:** solo 1 acción el siguiente turno. **Enredado:** no te puedes mover el siguiente turno.

# Minerales
Lo que se mina va a una **reserva común** y se puede gastar de inmediato (cada uso es su propia acción). Los huevos hacen que salgan Grunts por las salidas de túnel.

# Extracción
Objetivos listos → aterriza la cápsula (aplastando lo que tenga debajo). Todos los enanos conscientes a bordo = éxito.
`,
rules: `
> [!NOTE]
> Resumen basado en transcripciones del reglamento (y cinco respuestas de FAQ). Mood Publishing subió reglamentos actualizados a BoardGameGeek para aclarar reglas — usa esos si algo no cuadra.

# Componentes (base)
Tablero y secciones de cueva, 4 enanos (Explorador, Perforador, Artillero, Ingeniero), 38 Glyphids y otras criaturas, torreta, BOSCO, cápsula de suministros, M.U.L.E., cápsula de descenso, salidas de túnel, 50 cartas de evento, 13 de enjambre, 18 Rock 'n' Stone, 16 arrojadizos, 9 de cápsula de suministros, 9 armas secundarias, mejoras de arma, minerales (Morkita, oro, Nitra, Aquarqs), dados especiales, munición, cubos de vida y daño, fichas de estado (aturdido, congelado, enredado).

# Preparación
1. Armen la misión del libro de misiones. Barajen los mazos de evento, enjambre, Rock 'n' Stone y cápsula de suministros; barajen los arrojadizos; armas secundarias boca arriba.
2. **Nivel de peligro 1–5:** pongan el marcador de enjambre según corresponda. Peligro 4–5: +1 Grunt en cada salida de túnel. Peligro 5: los Grunts también hacen 1 de daño con [!].
3. Tipos de misión: **Expedición minera, Cacería de huevos, Rescate de drones, Eliminación**. La misión 1 es la recomendada para empezar.
4. Pongan recolectables boca abajo en los símbolos de bengala; las cuevas ocultas reciben sus recolectables/mejoras al revelarse.
5. **Cada enano:** 5 de munición principal, un arma secundaria (lado estándar) con 3 de munición, 5 de vida, 1 carta Rock 'n' Stone, 1 arrojadizo, más equipo de clase — Ingeniero: torreta y plataformas; Artillero: escudo y 3 tirolesas; Explorador: 2 bengalas; Perforador: 6 fichas de fuego.
6. Empieza quien grite "¡Rock and Stone!" con más ganas.

# Turno
**Fase de acción (3 acciones)** y luego **fase de evento (roba 1 evento)**.
- Aturdido: 1 acción. Derribado: tus primeras 2 acciones se usan para levantarte. Inconsciente: sin acciones ni evento; el marcador de enjambre avanza 1 al inicio de tu turno. Los enanos que ya están en la cápsula con los objetivos cumplidos no roban eventos.

## Acciones
- **Mover:** hasta 3 espacios. Puedes atravesar enanos, miniaturas especiales y salidas de túnel, pero no terminar ahí. Nunca entras a muros, estalagmitas, criaturas ni fosos profundos.
- **Atacar:** gasta 1 munición de esa arma (aunque saques blancos). Alcance y línea de visión desde cualquier parte de tu espacio a cualquier parte del objetivo. Bloquean la visión: criaturas, enanos de pie, muros, llamas y estalagmitas — **no** los Grunts, enanos acostados, BOSCO, la cápsula ni la torreta.
  - El primer dado va al objetivo; los demás pueden ir a él o a otro objetivo adyacente dentro del alcance y con visión. Un símbolo doble va a un solo objetivo.
  - Cada impacto = 1 de daño; **susto** = sin daño (empuja). Aturdir/congelar solo aplican si impactas (aunque la resistencia cancele el daño).
  - Los iconos de **resistencia** cancelan impactos. Matar a un Spitball Infector, Pretoriano u Opresor le da al enano activo una carta Rock 'n' Stone.
- **Pico:** tira el dado blanco; cada símbolo de pico es un golpe, repártelos como quieras: minar un mineral adyacente (va a la reserva **común**), recolectar, golpear a una criatura adyacente (sin munición; aplica resistencia; los dobles sí se reparten), cavar un muro adyacente (pon una cueva de 1 espacio), destruir una estalagmita adyacente (tira el dado de mineral).
- **Lanzar:** los arrojadizos son de un uso; solo los muros bloquean; basta que el espacio objetivo esté a alcance; las explosiones dañan enanos. Si un arrojadizo destruye una estalagmita, no se tira dado de mineral.
- **Sobrecargar secundaria:** 1 acción + 1 oro → voltéala para siempre; munición máx. 5 (no se recarga sola).
- **Pedir cápsula de suministros:** 1 acción + 3 de Nitra (o el equivalente en oro): ponla en suelo de cueva vacío; roba una carta de suministros.
- **Recoger suministros:** adyacente a la cápsula; toma lo que te quepa; la cápsula vacía se retira.
- **Intercambiar:** con un enano adyacente (aunque esté derribado/inconsciente): munición, arrojadizos, mejoras sin colocar, cartas Rock 'n' Stone — nunca vida.
- **Levantarse / ayudar / revivir:** levantarte tú, 2 acciones; ayudar a un enano derribado adyacente, 1 acción; revivir a un inconsciente adyacente, 1 acción (se levanta con 1 de vida).
- **Cartas Rock 'n' Stone:** gratis, en cualquier turno, excepto durante el movimiento o ataque de una criatura.

## Minerales y recolectables
- Morkita, oro, Nitra y Aquarqs van a la reserva común y se pueden gastar al momento (cada uso es su propia acción). Aquarqs: uno por enano, entregados en una boca de mina.
- **Huevos alien:** a la reserva; luego cada salida de túnel revelada tira 2 dados de criatura y aparece un Grunt por cada [!].
- **Loot bug:** +1 oro y tira el dado de mineral. **Azúcar roja:** cura hasta 3 (lo que sobra se queda). **Bulbo de cebada:** roba una carta Rock 'n' Stone. Flores apoca/fósiles: a la reserva.

# Fase de evento y enjambres
- Tipos de evento: de misión, opcionales (se ignoran si estás acostado), amenaza de enjambre (avanza el marcador; al llegar a un símbolo de criatura se activa un **enjambre** — voltea una carta de enjambre, coloca criaturas y actívalas todas), aparición.
- **Aparición:** en la salida indicada, la más cercana al enano activo (él decide empates). Si no existe la salida, no aparece nada. Si se acabó ese tipo de criatura, aparece un Grunt por cada faltante; si se acaban los Grunts, ya nada.
- **Ataques de reacción:** los aliados con alcance y visión pueden disparar una vez cada uno, en orden de turno, con armas a distancia de una acción (gastando munición).
- **Activación:** de número menor a mayor. Una criatura ataca si tiene un objetivo a su alcance; si no, avanza hacia el enano más cercano y se detiene en cuanto quede a su alcance. Empates → el enano que jugó más recientemente. Las criaturas no saltan fosos (sí entran), no entran a la cápsula y pueden pasar sobre otras pero no terminar encima.
- **Brood Nexus:** nunca se mueve; tira 2 dados, un Grunt por cada [!].

# Fichas de estado
- Enano aturdido: 1 acción en su siguiente turno (la ficha se quita al final de ese turno).
- Enano enredado: no se mueve en su siguiente turno.
- Criatura congelada: recibe el doble de daño (la resistencia sigue aplicando) y se salta su siguiente activación; las voladoras congeladas mueren.
- Criatura aturdida: se salta su siguiente activación.

# Derribados e inconscientes
Los enanos derribados pueden jugar Rock 'n' Stone pero no actuar; las criaturas los siguen atacando. Las criaturas ignoran a los enanos inconscientes.

# Extracción
Con los objetivos cumplidos regresa la cápsula: aplasta criaturas y objetos en su sección; los enanos ahí quedan junto a ella y derribados. Dentro no los pueden atacar, pero sí pueden disparar. Todos los enanos conscientes a bordo = éxito.

# Clases
- **Explorador (M-1000):** disparo normal (1 acción, alcance 6) o apuntado (2 acciones, alcance 8, 2 dados a un objetivo). *Pies ligeros:* tras cada movimiento, un ataque a distancia/arrojadizo o Bengala gratis (la munición sí se paga; no con el disparo apuntado). *Gancho:* cruza criaturas, estalagmitas y fosos (sin terminar ahí; no a través de muros/llamas). *Bengala:* en cualquier espacio con visión; los ataques a distancia contra criaturas en o junto a ella pueden repetir un dado; regresa al inicio de tu siguiente turno.
- **Perforador (lanzallamas):** neblina de fuego (3 dados de fuego, alcance 3, los dados pueden salpicar espacios adyacentes). *Suelo en llamas* (máx. dos veces por turno): 2 dados de fuego + hasta 3 fichas de fuego conectadas que bloquean el movimiento y la visión de las criaturas (incluso voladoras) hasta tu siguiente turno. *Movimiento perforador:* perfora un muro vacío (sin minerales) o una estalagmita dejando una cueva de 1 espacio — termina el movimiento. *Ataque con taladro:* cuerpo a cuerpo que ignora la resistencia al pico.
- **Artillero (minigun):** ráfaga de 3 dados de bala, alcance 5; las ráfagas inmediatas siguientes no cuestan acción (sí munición). *Tirolesa* (junto a un foso): en línea recta; cruzarla cuesta 1 de movimiento. *Escudo:* en tu espacio o uno adyacente; protege a los enanos ahí y adyacentes; las criaturas no pueden entrar; regresa al inicio de tu siguiente turno y se recupera en la siguiente cápsula/misión.
- **Ingeniero (lanzagranadas):** explosivo — triángulo de 3 espacios a alcance 4, dado explosivo en cada uno; el susto empuja 2. Perforante — 2 dados explosivos, quédate con uno, un objetivo. *Torreta:* 1 acción + 1 munición para ponerla/moverla; 1 de vida; alcance 3; un disparo gratis por criatura en cada fase de evento/enjambre. *Lanzaplataformas:* hasta 3 plataformas en fosos con visión.

# Mejoras de arma
Se ponen en un espacio vacío: duplicar el daño de un dado, ignorar resistencia, +1 alcance, repetir un dado, aturdir al impactar, dados extra. Reemplazar descarta la anterior. Sobrecargar conserva las mejoras.

# En solitario — BOSCO
Tras tus 3 acciones BOSCO hace 2: moverse (vuela), picar (los minerales los recoge un enano), metralleta (1 dado de bala, alcance 3), lanzacohetes (las dos acciones, dado explosivo, alcance 4). A BOSCO no se le puede atacar, tiene munición infinita y puede revivirte desde cualquier lugar una vez (luego se retira).

# Variantes de dificultad
*Bichos constantes* (quitar 3 eventos indicados) · *Final climático* (enjambre al regresar la cápsula) · *Abrumados* (cartas de enjambre en la última casilla del marcador; mazo de enjambre vacío = fracaso).

# Campaña Deep Dive
Misiones seguidas; se conservan vida, munición, cartas, arrojadizos, sobrecargas y mejoras; solo se reponen las fichas de clase. Descarta mejoras para curarte por completo o recargar un arma. El oro que sobre compra 1 de vida/1 munición/arrojadizo/carta R&S cada uno. Los enanos inconscientes en un éxito empiezan la siguiente misión con 1 de vida. Un fracaso termina la inmersión.

# Referencia de criaturas
| Criatura | Vida / Alcance / Mov. | Notas |
|---|---|---|
| Grunt | 1 / 1 / 3 | Básico |
| Web Spitter | 2 / 5 / 3 | Enreda |
| Exploder | 1 / 1 / 3 | Explota junto a un enano o torreta |
| Mactera Spawn | 2 / 3 / 3 | Vuela; aturde |
| Slasher | 2 / 1 / 3 | Derriba |
| Brood Nexus | 5 / – / 0 | Genera Grunts |
| Spitball Infector | 5 / 7 / 0 | Inmóvil |
| Pretoriano | 6 / 2 / 3 | Sin resistencia por detrás |
| Opresor | 7 / 1 / 3 | 2 casillas, rompe muros, sin resistencia por detrás |
| Warden | 2 / 3 / 3 | Escuda a criaturas a 3 o menos (−2 daño por ataque) |
`,
faq: `
# ¿Minar un huevo hace aparecer Grunts?
Sí — cada salida de túnel revelada tira 2 dados de criatura; un Grunt por cada [!].

# ¿Cuándo se quita el aturdimiento?
Al final del siguiente turno del enano aturdido (después de su fase de evento). Ese turno igual tiene 1 acción.

# ¿Cada cuánto dispara la torreta?
Una vez por criatura en cada fase de evento o de enjambre — una criatura que aparece y luego se mueve no recibe dos disparos.

# Pies ligeros del Explorador: ¿en cada movimiento?
Sí, después de cada acción de Mover — ataque a distancia/arrojadizo o Bengala gratis (la munición sí se paga). No con el disparo apuntado.

# ¿Los minerales necesitan un paso extra antes de gastarse?
No, se usan al momento, pero cada *uso* (como pedir una cápsula) es su propia acción.

# ¿Puedo repartir un impacto doble?
Los dobles de armas van a un solo objetivo. Los dobles del pico sí se reparten.

# ¿Mis arrojadizos dañan a mis compañeros?
Sí, las explosiones también dañan enanos.

# ¿Le puedo dar vida a un compañero?
No, solo munición, arrojadizos, mejoras sin colocar y cartas Rock 'n' Stone.

# ¿El Perforador puede perforar un muro con minerales?
No — solo muros vacíos o estalagmitas.
`,
expansions: `
# Expansión Space Rig
Agrega **Asignaciones** (campañas de 4 misiones), mejoras de equipo, track de recompensas, cartas de reto, cartas de cerveza, modificadores de misión, logros, cuevas ocultas pequeñas con nuevos recolectables y 3 tipos de misión nuevos (calificadas Novato / Experimentado / Veterano).

## Preparación de la asignación
Tablero del Rig; barajen las cartas de misión, saquen 2 y quédense 1; 2 cartas de reto boca arriba; barajen la cerveza; barajen las tres pilas de mejoras de equipo (**pico, armadura, HUD del casco**) en el salón conmemorativo; marcadores en sus primeras casillas; saquen la anomalía inicial; cada enano agrega un tablero de mejoras.

## Entre misiones (en orden)
1. Track de recompensas +1 (+1 más por un éxito total con todos los enanos); reciban las recompensas desbloqueadas.
2. Descarten cartas de reto, cerveza, misión y modificadores. Saquen 2 retos nuevos y 2 misiones (quédense 1).
3. **Descarten todos los minerales** de la reserva común.
4. Avancen el track de asignación; pongan nuevos modificadores (desde el amarillo del track de recompensas, agreguen una anomalía extra).
5. Con Malt Star o cerveza desbloqueada → saquen 2 cervezas y quédense 1 (una activa).
6. Una misión fallida se repite (la asignación no avanza; los demás pasos sí).
7. Preparación del personaje: conserva tu tablero de mejoras y equipo; descarta las mejoras de arma (salvo una permanente); elige una secundaria nueva (lado estándar) y una principal; rellena vida y munición.

## Recompensas
Mejora de equipo (de la parte de arriba de una pila; el mismo tipo reemplaza) · carta Rock 'n' Stone · carta de cerveza · arrojadizo · mejora de arma permanente (una por enano entre misiones). No hay créditos ni tienda — la moneda sigue siendo Nitra y oro.

## Modificadores de misión
- **Anomalías (amarillas):** Estalagmitas duras (2 impactos; no se perforan) · Estalagmitas sin valor · Bichos rápidos (Grunts +2 de movimiento) · Más bichos (+2 Grunts por salida al preparar) · Enjambres duros (+1 Grunt por salida en cada enjambre).
- **Advertencias (rojas):** Grunts hambrientos (2 dados de ataque) · Enemigos letales (+1 de daño) · Criaturas tóxicas (matar adyacentes puede dañar) · Criaturas hiperactivas · **Poco oxígeno** (4 de oxígeno; la 3.ª acción cuesta 1; vacío = 1 de daño; se rellena en las cápsulas).

## Mejoras de equipo
- **Pico:** +1 de daño con el pico; carta R&S al matar con el pico; más oro/Nitra; +1 de movimiento.
- **Armadura:** levantarte cuesta 1 acción; inmune a enredar/aturdir/derribar; las criaturas tiran 1 dado contra ti; curación total en una cápsula una vez.
- **HUD del casco:** arrojadizos extra; segunda principal o secundaria compartiendo munición; +1 carta R&S al inicio; sobrecargar recarga la secundaria.

## Recolectables nuevos
Gold Bug (2 de oro + tirada de mineral) · Equipo abandonado (1 de cada munición + 1 de vida) · Yeast Cone (2 cartas R&S) · Malt Star (cerveza entre misiones o 1 carta R&S).

## Misiones nuevas
- **Refinado en sitio:** construyan tuberías de las bombas a la refinería (1 acción por grupo de segmentos) y activen las bombas; los cristales avanzan 2 segmentos por turno y pueden reventar tuberías o hacer aparecer Grunts; reparar adyacente cuesta 1 acción. Con tres cristales → enjambre y luego a la cápsula.
- **Escolta:** la **Drilldozer** avanza 1 espacio hacia el Heartstone tras el turno de cada enano, abriendo un túnel. Con 5 de daño, fracaso; se repara 1 por acción. Después vienen cartas de evento Ommoran; expongan la gema, recójanla y regresen a la cápsula.
- **Depósitos subterráneos:** el daño explosivo en un depósito libera minerales en los espacios accesibles (los primeros 3 Aquarqs, el resto oro).

# Expansión Biome
Agrega 4 biomas con terreno y peligros, criaturas nuevas, 4 armas principales alternativas, misiones de Rescate y 18 misiones.

## Reglas generales
Los elementos del bioma son inmunes a congelar y aturdir. Solo el Explorador y los voladores los cruzan sin problema. Solo los elementos con miniatura bloquean la visión. **Hipotermia** (ficha de congelado por un evento de misión): cuesta 1 acción cada turno siguiente hasta quitarla en un oasis.

## Biomas
- **Azure Weald:** pilares brillantes que bloquean visión/movimiento e impiden congelar/aturdir/enredar cerca; agujeros mágicos que no cuestan movimiento.
- **Fungus Bogs:** esporas venenosas (se tira al pasar junto; [!] = 1 de daño), lodo pegajoso que termina el movimiento, plantas explosivas (en cadena a 2), capullos Glyphid que eclosionan con eventos de "Eclosión".
- **Magma Core:** ríos ardientes (dado de fuego al entrar, 1 de daño por llama), géiseres de lava que hacen erupción sobre lo adyacente.
- **Glacial Strata:** hielo liso (te deslizas hasta salir), nieve profunda que termina el movimiento, bulbos crio (daño, congelan, hipotermia), oasis que quitan la congelación.

## Armas principales alternativas
Explorador: carabina de plasma DRAK-25 (se sobrecalienta; acción para destrabar) · Artillero: sistema de cohetes Hurricane (cohetes sin visión, área grande) · Ingeniero: Shard Diffractor (láser a cualquier distancia) · Perforador: Corrosive Sludge Pump (lodo con daño persistente).

## Criaturas nuevas
Crías y Criadora Naedocyte · Q'ronar Shellback (embiste, empuja) · Rammer · Glyphid Stingtail (engancha enanos) · **Dreadnought** (15 de vida, 3 espacios, máx. 1 de daño por turno, inmune a susto/congelar/aturdir, con su propio mazo de eventos mientras está en juego).

## Operación de rescate
Encuentren 3 patas por cada Mini M.U.L.E. (con el pico), colóquenlas (1 acción cada una), reparen la cápsula con 6 golpes de pico; después las cartas de enjambre reemplazan a las de evento cada turno. Solo caben 3 enanos en la plataforma — el éxito se da cuando el 4.º intenta subir.
`,
},
});
