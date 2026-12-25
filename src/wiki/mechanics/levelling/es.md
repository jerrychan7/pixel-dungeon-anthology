<!-- en: 845a82434625 -->

## Experiencia y nivel del héroe {#hero-levels}

Pasar del nivel L al siguiente cuesta {xp.base} + {xp.step} × L de experiencia: {xp.first} al principio. La experiencia sobrante se conserva. Una {experiencePotion} da exactamente la que falta para el siguiente nivel. Al revivir con un {ankh} se pierde la experiencia acumulada para el siguiente nivel. La tabla solo muestra algunos niveles; la fórmula cubre el resto.

{table.xp}

Cada nivel da +{gain.health} de vida máxima (y cura esa cantidad), +{gain.attack} de precisión y +{gain.defense} de evasión. Un héroe empieza con una precisión de {start.attack} y una evasión de {start.defense}. Los niveles no dan fuerza.

La vida inicial depende de la clase: ver [héroes](page:heroes#compare).

## Detectar cosas ocultas {#noticing}

Al andar, el héroe puede detectar una puerta secreta o una trampa cercana. La probabilidad para cada casilla oculta sube hasta el nivel {awareness.last} y después se mantiene. Buscar a propósito siempre encuentra lo que está oculto a tu lado.

Al cargar una partida guardada, esta probabilidad se calcula como si el héroe fuera de nivel {awareness.first}. Solo se corrige con una subida de nivel posterior hasta el nivel {awareness.last} o uno inferior, así que a partir del nivel {awareness.last} se queda en el valor inicial.

{table.awareness}

## Experiencia de los monstruos {#monster-experience}

Un monstruo solo da experiencia mientras el nivel del héroe no supera el límite del monstruo. La recibes tanto si al monstruo lo matas tú como si lo mata otra cosa. El botín al azar sigue apareciendo mientras el héroe no supere ese límite en más de {loot.margin} niveles, y deja de aparecer si lo supera en más; el nivel que se compara es el que queda después de recibir la experiencia de este monstruo.

{table.mobs}

El {mimic} se hace más fuerte con la profundidad y da más experiencia:

{table.mimic}

No dan experiencia: {none}.

## Subclases {#subclasses}

Leer el {tomeItem} da una subclase; lo suelta el {tengu} en el piso {tome.depth}. Cómo conseguir el libro y qué hace cada una de las ocho subclases: ver [héroes](page:heroes#subclasses).

## Mejorar objetos {#upgrading}

El {upgradeScroll} sirve para armas, armaduras, varitas y anillos. No se pueden mejorar estos: {notUpgradable}, ni las armas arrojadizas distintas del búmeran. Una mejora además elimina la maldición, restaura la durabilidad y muestra que el objeto no está maldito. No revela el nivel de un objeto sin identificar. En un objeto roto, el pergamino solo lo repara y elimina la maldición, sin añadir un nivel.

{table.upgrade}

Otras formas de añadir un nivel:

- Tras la misión, el {blacksmith} reforja una sola vez: dale dos objetos del mismo tipo, ambos identificados, ninguno maldito ni por debajo del nivel cero. El de nivel más alto recibe una mejora y el otro se destruye.
- Una {shortSword} mejorada se puede gastar en reforjar: desaparece y otra arma cuerpo a cuerpo (no el {boomerang}) recibe una mejora. Esto lleva {reforge.turns} turnos.
- Una varita se puede combinar cuando llevas más de una de su tipo. No hace falta misión ni identificación. La varita desde la que combinas desaparece; la que eliges se queda, un nivel por encima de la más alta de las dos. Esto lleva {merge.turns} turnos. El nivel del resultado solo se muestra si se conocían los dos niveles.
- Una {magicMissile} mejorada se puede desencantar: desaparece y otra varita que elijas recibe una mejora. Esto lleva {disenchant.turns} turnos.

## Perder un encantamiento {#enchantment-loss}

Mejorar un arma encantada o una armadura con glifo puede eliminar el encantamiento o el glifo. Si el nivel antes de la mejora es L, la probabilidad es (L − {loss.one}) / L. Nunca ocurre en el nivel {loss.one} o inferior. Los niveles por encima de la tabla siguen la misma regla. Reforjar con una {shortSword} siempre conserva el encantamiento; la reforja del {blacksmith} puede perderlo como cualquier otra mejora. El {enchantScroll} solo sirve para armas cuerpo a cuerpo, el {boomerang} y armaduras: da un encantamiento o glifo nuevo sin cambiar el nivel.

{table.loss}

## Durabilidad {#durability}

Solo se desgastan los objetos mejorados. Un arma gasta un uso por golpe acertado, una armadura por golpe recibido, una varita por disparo y un anillo por turno puesto. Si conoces el nivel de un objeto, recibes un aviso cuando está a punto de romperse y cuando se rompe; un objeto de nivel desconocido no da ningún aviso. Hasta que se repare, un arma, armadura o varita rota tiene el efecto de una sin mejoras, aunque la fuerza que exige y las cargas máximas de una varita siguen siendo las del objeto mejorado; un anillo roto funciona como uno de nivel uno. El {upgradeScroll} repara cualquiera de ellos. El {enchantScroll} repara armas cuerpo a cuerpo, el {boomerang} y armaduras. La {weightstone} repara un arma cuerpo a cuerpo o el {boomerang}, y debes elegir un equilibrio distinto del actual. Cada nivel adicional se rompe antes por el mismo número de usos, hasta un mínimo que se alcanza en el nivel +{durability.floor}. Usos hasta que se rompe:

{table.durability}

## Maldiciones: cómo quitarte el equipo {#curses}

Un arma, armadura o anillo maldito no se puede quitar una vez equipado. Formas de eliminar la maldición:

- Lee un {removeCurse}. Actúa sobre todo lo que llevas puesto y sobre los objetos de tu mochila, pero no sobre los que están dentro de otras bolsas.
- Mejora el objeto. Cualquier mejora permite eliminar la maldición del objeto mejorado: el {upgradeScroll}, reforjar con una {shortSword}, combinar varitas o desencantar una {magicMissile}.
- Usa un {enchantScroll} sobre un arma cuerpo a cuerpo, el {boomerang} o una armadura.
- Bebe del {wellOfHealth} o revive con un {ankh}: ambas cosas liberan todo lo que llevas puesto.
