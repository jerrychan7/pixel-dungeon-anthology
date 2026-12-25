<!-- en: 8a37b421b978 -->

## El orden de un ataque {#attack-order}

Los ataques cuerpo a cuerpo y los lanzamientos siguen este orden:

- Se decide si el golpe acierta. Si falla, el ataque termina.
- Se sortea la armadura del objetivo: cuánto absorbe esta vez.
- Se sortea el daño del atacante y se le resta lo absorbido, hasta cero como mínimo.
- Los extras del atacante: encantamiento del arma, daño de combo del {gladiator}, cargas de la varita del {battlemageName}, etc.
- Los efectos del objetivo: el daño adicional del {assassinName} contra un monstruo que no ha detectado al asesino; cuando golpean al héroe, el {ringThorns}, la {earthroot} y el glifo de la armadura.
- La resistencia o inmunidad a esta fuente reduce el daño, y entonces se pierde vida.

Para las varitas no se sortea si aciertan, y la armadura no reduce su daño.

## Acertar o fallar {#hit-chance}

Cada bando toma un número al azar entre cero y su propia precisión (o evasión). El ataque acierta si el número del atacante no es menor que el del defensor.

| Evasión comparada con precisión | Ataque normal | Ataque mágico |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

La fórmula, con precisión A y evasión D:

- Si A es al menos D, la probabilidad de acertar es 1 − D ÷ (2 × A). Por ejemplo, una precisión de {ex.hit.attack} contra una evasión de {ex.hit.defense} acierta con una probabilidad del {ex.hit.chance}.
- Si A es menor que D, la probabilidad de acertar es A ÷ (2 × D). Por ejemplo, una precisión de {ex.hit.attack} contra una evasión de {ex.miss.defense} da una probabilidad del {ex.miss.chance}; como ataque mágico, del {ex.miss.magic}.

En los ataques mágicos de los monstruos, el número del atacante se multiplica así: {magicFactor}. Son la mirada del {eye} (también si está contiguo) y, a distancia, el rayo del {shaman}, el rayo de sombras del {warlock} y el ataque del {burningFist} (estos tres atacan de forma normal si están contiguos). La armadura no reduce los ataques mágicos, y el {ringThorns}, la {earthroot} y los glifos de armadura no actúan contra ellos.

Las probabilidades de acertar a cada monstruo y de que te acierte están en la [página de monstruos](page:monsters).

## Ataques por sorpresa {#surprise}

Si un monstruo no te había detectado en su último turno, su evasión cuenta como cero y siempre aciertas. Esto incluye a los monstruos dormidos, a los que no podían verte tras una puerta o una esquina, y los ataques que haces mientras dura el efecto {invisibility}. Recibir un golpe no hace que te detecte al instante: antes tiene que llegar su turno. Un monstruo bajo el efecto {paralysis} o {frost} también tiene evasión cero. El {mimic} y el {wraith} te detectan en cuanto aparecen.

El {assassinName} causa daño adicional a un monstruo que no ha detectado al asesino. El daño del que se parte es el que queda después de la armadura y de los extras del atacante. El daño adicional es un número entre uno y ese daño menos uno, por ejemplo {assassin.extra} con un daño de {assassin.damage}; si el daño es muy pequeño, es {assassin.small}, también cuando la armadura lo ha absorbido todo. No reciben este daño adicional: {exempt}.

Se considera que {yog} nunca te ha detectado: todos los ataques que recibe aciertan.

## Tu precisión y tu evasión {#accuracy-evasion}

Un héroe de nivel uno tiene {hero.accuracy} de precisión y {hero.evasion} de evasión, y gana {level.accuracy} y {level.evasion} con cada nivel. Por ejemplo, la precisión en el nivel {ex.level} es {ex.levelAccuracy}.

Primero se suma: un {rogue} que lleva una armadura y tiene fuerza en exceso gana {rogueEvasion} de evasión por cada punto de más. Después se multiplica por lo siguiente y se redondea hacia abajo:

- Cada nivel del {ringAccuracy}: precisión {ring.accuracy}. Cada nivel del {ringEvasion}: evasión {ring.evasion}. Los niveles se multiplican entre sí; por ejemplo, un anillo de precisión +{ex.ringLevel} da {ex.ringTwice}.
- La precisión propia de cada arma está en la [página de armas](page:weapons). En un arma equilibrada para la precisión con una {weightstone}, la precisión se multiplica una vez más: {imbue.accuracy}.
- Al lanzar contra un enemigo contiguo: precisión {adjacentThrow}.
- Cuando el {warrior} lanza, el requisito de fuerza cuenta como si fuera {warrior.throw} puntos mayor para la precisión. Cuando la {huntress} lanza, cuenta como si fuera {huntress.throw} puntos menor para la precisión y la velocidad.
- Mientras dura el efecto {paralysis}: evasión {paralysed}.
- Un {freerunnerName} que no se muere de hambre, tiene fuerza suficiente para la armadura que lleva y está en medio de una acción, como moverse: evasión {freerunner.evasion}.

Ejemplos calculados:

- Un héroe de nivel {ex.level} con un anillo de precisión +{ex.ringLevel} tiene una precisión de {ex.ringAccuracy}.
- Un {rogue} de nivel uno con {ex.rogueSpare} puntos de fuerza en exceso para su armadura y un anillo de evasión de nivel uno tiene una evasión de {ex.rogueEvasion}.

## Armadura {#armor}

Cada vez que recibes un golpe, la armadura absorbe un número entero entre cero y su valor de armadura, todos con la misma probabilidad. Valor de armadura = categoría × ({armor.tier} + nivel de mejora, más {armor.glyph} si tiene glifo). Por ejemplo, una {plate} +{ex.plate.level} con glifo, de categoría {ex.plate.tier}, tiene un valor de armadura de {ex.plate.value}. Una armadura rota cuenta como si no estuviera mejorada. La {barkskin} se suma al valor de armadura.

La armadura de los monstruos se sortea del mismo modo. Los ataques lanzados de la {sniper} ignoran la armadura del objetivo.

La armadura no absorbe el daño que no viene de un golpe: gases, fuego, veneno, hambre y cosas así. Hay tres excepciones que también usan el valor de armadura:

- La trampa atrapadora: la intensidad de la hemorragia se reduce en un número entre cero y la mitad del valor de armadura.
- La explosión de una {bomb}: el daño se reduce en un número desde cero hasta el valor de armadura, sin llegar a él.
- La explosión de un {skeleton} al morir: el daño se reduce en un número entre cero y la mitad del valor de armadura.

## Tu daño {#damage}

- Sin arma: siempre {unarmed.weak} mientras la fuerza sea como máximo {unarmed.threshold}; con {unarmed.strength} de fuerza es {unarmed.strong}.
- Con un arma: entre el mínimo y el máximo del arma, y los valores intermedios salen más que los extremos. Ver la [página de armas](page:weapons).
- Si tienes más fuerza de la que exige el arma, se suma un número entre cero y los puntos de fuerza en exceso. La {huntress} solo recibe esta suma al lanzar; las otras clases, solo cuerpo a cuerpo.
- Con el efecto {fury}, el daño sorteado se multiplica: {fury.factor} (redondeado hacia abajo), y después se resta la armadura. Por ejemplo, un resultado de {ex.rolled} contra {ex.blocked} de daño absorbido causa {ex.plain} de daño normalmente y {ex.furious} con ese efecto. Un {berserkerName} entra en ese estado si, tras perder vida por cualquier motivo, le queda un {fury.health} de la vida máxima o menos; el estado termina cuando la vida vuelve a estar por encima de ese límite.
- Un {battlemageName} que golpea con una varita suma las cargas que tiene la varita en ese momento. Si el golpe causa daño y la varita no está llena, primero recupera una carga; una varita llena, en cambio, pierde durabilidad adicional. Por ejemplo, una {missileWand} llena con {mage.charges} cargas suma {mage.extra}.
- Un {gladiator} que golpea repetidamente con un arma cuerpo a cuerpo causa daño adicional: ver la tabla de combos más abajo.

### Tabla de combos {#combo}

Un {gladiator} que golpea repetidamente con un arma cuerpo a cuerpo gana daño adicional a partir del golpe {combo.from}. Si el tiempo hasta el siguiente golpe supera los turnos de la tabla, la cuenta vuelve a empezar.

| Golpe | Extra | Turnos máx. hasta el siguiente |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Cada golpe posterior añade un {combo.step} más y deja {combo.shrink} turnos menos. Por ejemplo, un daño de {ex.combo.damage} en el golpe {combo.last} suma {ex.combo.extra}. Con un golpe por turno, la cadena termina en el golpe {combo.last}; las armas que tardan más de {combo.window1} turnos por golpe no pueden encadenar.

## Fuerza insuficiente {#low-strength}

Cuenta cuántos puntos supera el requisito de fuerza de un objeto a tu fuerza; cada punto se multiplica sobre el anterior. El arma y la armadura se cuentan por separado.

| Puntos que faltan | Arma: precisión restante | Arma: tiempo de ataque |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Puntos que faltan | Armadura: evasión restante | Armadura: tiempo al andar |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Por ejemplo, un héroe de nivel uno al que le faltan dos puntos tiene una precisión de {ex.shortAccuracy}. La fuerza insuficiente no reduce el daño del arma ni el valor de armadura.

## Velocidad de ataque {#attack-speed}

Un ataque tarda el tiempo propio del arma (un turno sin arma; ver la [página de armas](page:weapons)), multiplicado por:

- La penalización por fuerza insuficiente de arriba.
- Un arma equilibrada para la velocidad: {imbue.speed}.
- En el caso de un {berserkerName} con al menos {berserker.from} criaturas en las ocho casillas de alrededor, cada una de ellas resta {berserker.share} al tiempo del ataque cuerpo a cuerpo, sea amiga o enemiga. Con dos, el tiempo es {berserker.two}; con las ocho casillas ocupadas, {berserker.eight}.
- Cada nivel del {ringHaste} multiplica así la velocidad de todo lo que haces: {ring.haste}.
- Mientras dura el efecto {slowName}, el tiempo se multiplica por (1 + turnos restantes ÷ {slow.divisor}): {slow.factor} si quedan {slow.turns} turnos, {slow.halfFactor} si quedan {slow.half}.
- Un lanzamiento que acierta de una {sniper} o de un {battlemageName} marca al objetivo; en el siguiente lanzamiento contra él, el tiempo se multiplica así: {sniperMark}. La marca solo dura el tiempo de ataque habitual del arma multiplicado así: {markLasts}, así que vuelve a lanzar enseguida.

Por ejemplo, una {spear} tarda {ex.spear.fit} turnos por golpe con fuerza suficiente y {ex.spear.short} si falta un punto.

El efecto {crippleName} solo afecta a andar (tiempo {cripple}), no a atacar. Un {freerunnerName} que no se muere de hambre y tiene fuerza suficiente para la armadura que lleva corre con velocidad {freerunner.speed}.
