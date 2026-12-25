<!-- en: fc420acaa43c -->

## Lo que no se sabe al principio {#unknown}

En esta página, identificar una poción o un pergamino significa saber de qué tipo es. Una varita, un anillo, un arma o una armadura solo cuentan como identificados cuando también se conocen su nivel y su maldición.

En cada partida nueva se barajan los aspectos: colores de las pociones, runas de los pergaminos, maderas de las varitas y gemas de los anillos. Hasta que identificas un tipo, solo ves su aspecto. Cuando descubres el tipo de un objeto, reconoces ese tipo en todas partes.

- Pociones y pergaminos: de qué tipo son.
- Varitas y anillos: de qué tipo son, además del nivel, la maldición y (en las varitas) las cargas de ese objeto concreto.
- Armas y armaduras: el nivel y la maldición de ese objeto concreto. El encantamiento o el glifo se ve en el nombre desde el principio.
- Siempre se conocen: las armas arrojadizas, incluido el {boomerang}, la comida, las semillas y las llaves. La {magicMissile} siempre se reconoce como ese tipo de varita.

{table.start}

El último tipo desconocido se identifica solo: después de {potions.after} de los {potions.kinds} tipos de pociones, {scrolls.after} de los {scrolls.kinds} de pergaminos, {wands.after} de los {wands.kinds} de varitas o {rings.after} de los {rings.kinds} de anillos.

## Pociones {#potions}

Beber cualquier poción la identifica. Lanzarla solo identifica algunas:

{table.throwing}

## Pergaminos {#scrolls}

Leer un pergamino lo identifica, excepto el {mirrorImage} cuando no hay sitio para ningún reflejo. Un pergamino que te pide elegir un objeto se identifica en cuanto lo lees. Si es esa lectura la que lo ha identificado y no eliges nada, se te pide confirmación: o el pergamino se gasta, o vuelves a elegir. Si ya conocías el tipo, al cancelar el pergamino vuelve a tu mochila.

## Varitas {#wands}

- El primer disparo muestra de qué tipo es.
- Disparar una varita sin cargas muestra además su nivel.
- Tras {wand.uses} disparos que gasten una carga, se sabe todo sobre esa varita.

## Anillos {#rings}

- Ponerte un anillo muestra si está maldito.
- Un pícaro reconoce su tipo al instante.
- Tras llevarlo puesto {ring.turns} turnos, se sabe todo sobre ese anillo.

## Armas y armaduras {#weapons-armor}

- Equiparla muestra si está maldita.
- Un arma muestra su nivel tras {weapon.hits} golpes acertados.
- Una armadura muestra su nivel tras {armor.hits} golpes físicos recibidos.

La cuenta es del objeto y se conserva cuando te lo quitas.

## Otras formas {#other-ways}

- El {identifyScroll} revela todo sobre un objeto.
- El {wellOfAwareness} funciona una sola vez. Beber de él identifica todo lo que llevas puesto, y de lo que llevas encima solo muestra las maldiciones. Si arrojas un objeto dentro, lo que se identifica es ese objeto.
- El {upgradeScroll} muestra que el objeto no está maldito, pero no su nivel. En un objeto roto solo lo repara y elimina la maldición.
- Ya vienen identificados: las armas y armaduras que se venden en las tiendas, las recompensas de las misiones del {ghost}, del {wandmaker} y del {imp}, y el arma que suelta una {statue}.

## Niveles de los objetos encontrados {#found-levels}

Un objeto generado al azar puede estar por encima o por debajo del nivel normal. En armas, armaduras y anillos, un nivel inferior a cero obtenido en este sorteo viene con maldición. Las varitas nunca bajan de cero. Las armas y armaduras que están en la sala del {ratKing} pueden estar por debajo de cero sin maldición. Las armas y armaduras que aparecen al azar se crean de dos en dos y se conserva la de requisito de fuerza más adecuado; la tabla da las probabilidades de un solo objeto. El {haggler} y el {thorns} nunca se generan al azar: los sueltan el {thief}, el {bandit} y el {dm300}, y los restos de huesos de un héroe anterior también pueden contener uno que ese héroe llevaba puesto, que está maldito. Siempre son +{ring.fixed} y quedan totalmente identificados al recogerlos.

{table.found}

## Objetos malditos: cómo quitártelos {#cursed}

Un arma, armadura o anillo maldito no se puede quitar. Para librarte de él:

- Lee un {removeCurse}. Actúa sobre todo lo que llevas puesto y sobre los objetos de tu mochila, pero no sobre los que están dentro de otras bolsas.
- Mejora el objeto: con el {upgradeScroll}, como el arma elegida al reforjar una {shortSword}, como la varita que queda tras combinar dos, o como la varita elegida al desencantar una {magicMissile}.
- Usa un {enchantScroll} sobre un arma cuerpo a cuerpo, el {boomerang} o una armadura.
- Bebe del {wellOfHealth} o revive con un {ankh}: ambas cosas liberan lo que llevas puesto.

Sobre los objetos malditos:

- Descubres la maldición al ponerte el objeto, o antes mediante la identificación.
- Una vez que sabes que está maldito, se vende por la mitad. No se puede vender mientras está equipado. El {blacksmith} lo rechaza.
- El equipo que queda en los restos de huesos de un héroe anterior está maldito, excepto las armas arrojadizas que tenía en la mano; el {boomerang} también está maldito. Su nivel es desconocido y como máximo es (piso − {bones.plus}) × {bones.times} ÷ {bones.per}, redondeado hacia abajo, más {bones.plus}. Abrir unos restos que contienen un objeto maldito hace aparecer un {wraith} en esa casilla; si la casilla está ocupada (por ejemplo, porque estás encima), en su lugar pierdes la mitad de tu vida actual, redondeada hacia abajo.
- El {imp} da un anillo que está mejorado y maldito a la vez.

## Nivel negativo {#negative-level}

La maldición y el nivel negativo son cosas distintas: un objeto puede tener cualquiera de las dos sin la otra. Cada nivel por debajo de cero deshace una mejora.

- Arma de categoría {weapon.tier}: daño mínimo −{weapon.min}, máximo −{weapon.max}, fuerza necesaria +{weapon.str}.
- Armadura de categoría {armor.tier}: daño máximo absorbido −{armor.block}, sin bajar nunca de nada, fuerza necesaria +{armor.str}.
- Anillo: el efecto se invierte. Un {accuracyRing} dos niveles por debajo de cero deja tu precisión en {ring.accuracy}.
- Solo se desgastan los objetos mejorados, así que estos nunca se rompen.
