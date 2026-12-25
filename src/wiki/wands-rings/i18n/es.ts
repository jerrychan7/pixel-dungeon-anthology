import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Todos los anillos',
  looks: 'Aspecto sin identificar (se baraja en cada partida)',
  charges: 'Cargas',
  recharge: 'Turnos por carga',
  mageRecharge: 'Turnos por carga (mago)',
  uses: 'Usos antes de romperse',
  wornTurns: 'Turnos puesto antes de romperse',
  never: 'Nunca',
  melee: 'Daño cuerpo a cuerpo',
  notSold: 'Las tiendas no venden varitas ni anillos.',
  share: 'Proporción de varitas al azar',
  onTarget: 'Daño',
  jump: 'Daño tras un salto',
  water: 'Daño en el agua',
  range: 'Alcance (casillas)',
  oneTarget: 'Un objetivo',
  twoTargets: 'Dos objetivos',
  threeTargets: 'Tres objetivos',
  burning: 'Ardiendo (turnos)',
  radius: 'Radio (casillas)',
  centerDamage: 'Daño en el centro',
  edgeDamage: 'Daño en el borde',
  paralysisChance: 'Parálisis en el centro',
  poisonTotal: 'Daño total',
  effectTurns: 'Turnos',
  actionTime: 'Acción de un turno, al inicio',
  sheep: 'Ovejas',
  sheepTurns: 'Duración de las ovejas (turnos)',
  blinkDistance: 'Distancia (casillas)',
  reachDistance: 'Alcance (casillas)',
  accuracy: 'Precisión',
  evasion: 'Evasión',
  actionCost: 'Tiempo de cada acción',
  regenTurns: 'Turnos por punto de vida',
  hungerRate: 'Velocidad del hambre',
  wake: 'Enemigo dormido despierta (por turno)',
  spot: 'Enemigo errante te detecta (por turno)',
  noRingOf: '{label}, sin el anillo: {value}',
  noRing: 'Sin el anillo: {value}',
  powerBonus: 'Cambio de nivel de la varita',
  resist: 'Probabilidad de resistir',
  debuffTime: 'Duración de efectos negativos',
  seed: 'Semilla',
  dew: 'Gota de rocío',
  recharging:
    'Las varitas de la mochila también se recargan. El mago las recarga más rápido cuanto mayor es el nivel de la varita.',
  generatedWand: 'Una varita generada al azar es +{a} ({zero}), +{b} ({one}) o +{c} ({two}).',
  meleeRule: 'Solo el mago puede equipar una varita como arma cuerpo a cuerpo.',
  mergeExample: 'Por ejemplo, +{a} y +{b} dan +{result}.',
  slowness:
    'Cuantos más turnos queden, más lento es el objetivo. Recupera velocidad a medida que el efecto se agota, así que la “mitad de velocidad” de la descripción del juego no es exacta. Disparar otra vez suma tiempo al que queda.',
  amok: 'Disparar otra vez suma tiempo al que queda.',
  flock:
    'Las ovejas no se pueden matar, tapan la vista y activan las trampas que tengan debajo. En espacios estrechos puede haber menos.',
  ringBreak:
    'Los anillos +{from} o superiores se desgastan mientras los llevas puestos. Un anillo roto funciona como +{broken}.',
  stackAdd: 'Dos anillos de este tipo suman sus niveles. Dos de +{one} dan {value}.',
  stackSatiety: 'Dos anillos de este tipo suman sus niveles. Dos de +{one} dan {value}.',
  stackMending: 'Dos anillos de este tipo suman sus niveles. Dos de +{one} dan {value}.',
  haste: 'No hace que las varitas se recarguen ni que el hambre crezca más rápido por turno.',
  shadows:
    'La tabla es para un enemigo a {distance} casillas que puede verte y no vuela. Los enemigos más cercanos te detectan con más facilidad.',
  elementsSources: 'Fuentes que se pueden resistir:',
  fromAvalanche: 'en el centro; menor cuanto más lejos',
  missileCharges: 'Cargas ({wand})',
  missileAt: 'Daño de la {wand} +{base}',
  battlemage: 'Daño adicional: {name}',
  disenchant:
    'Desencantar (solo si está mejorada): la {wand} se destruye y otra varita gana un nivel. Tarda {turns}.',
  lightning:
    'El relámpago salta a una criatura al azar contigua a la que golpeó, y sigue saltando mientras quede alguna nueva y quede daño, causando menos cada vez. Eso puede incluirte. Las criaturas que están en el agua reciben el doble de daño, salvo si vuelan. Un {ring} puede resistirlo.',
  disintegration:
    'El haz atraviesa a todas las criaturas que estén en su camino dentro del alcance, y cada criatura adicional lo hace más fuerte contra todas. Destruye puertas y señales y aplasta la hierba alta. Un {ring} no cambia su alcance.',
  firebolt:
    'También prende fuego a la casilla donde cae y a las casillas inflamables del camino. El efecto {burning} dura hasta {turns}; puede apagarse antes, y el agua lo apaga.',
  power:
    'Cambia el daño, la duración y el alcance de las varitas (no las cargas ni la recarga, ni el daño cuerpo a cuerpo, ni el alcance de la {wand}). El efecto de una varita nunca baja de +{base}.',
  detection:
    'Al ponértelo, busca una vez. Con dos anillos solo cuenta el nivel positivo más alto, y los niveles negativos se suman.',
  haggler:
    'Los precios de las tiendas se multiplican por {factor}; lo que recibes al vender no cambia. No se puede mejorar y nunca se rompe.',
  elements:
    'Resistir no es inmunidad: cuando ocurre, un golpe de {amount} causa {damage}. La columna de duración solo afecta a las fuentes que tienen en cuenta este anillo, entre ellas: {list}. Las duraciones fijas, como la de la parálisis de la {avalanche}, no cambian.',
  allWands: 'Todas las varitas',
  selfCondition: 'si el efecto te alcanza a ti',
  searchRadius: 'Radio de búsqueda en casillas (al buscar y al caminar)',
  noticeChance: 'Detección por casilla oculta al caminar (frente a sin anillo)',
  herbalism:
    'Probabilidades cada vez que se pisa hierba alta. Un anillo de nivel negativo impide que salgan las dos cosas, esté maldito o no; un anillo maldito de nivel positivo las sigue aumentando. Algunos desafíos impiden que salgan.',
  grassWall: 'Casillas de hierba alta: contra una pared larga',
  grassTarget: 'Casillas de hierba alta: contra una criatura en campo abierto',
  selfZap:
    'Si apuntas a una pared u otra cosa contigua en la que no puedes entrar (no una puerta cerrada), el proyectil se detiene en ti. Cada varita indica qué ocurre entonces.',
  selfHit: 'Al apuntar a una pared contigua: te golpea a ti.',
  selfLightning:
    'Al apuntar a una pared contigua: el relámpago te alcanza y puede saltar desde ti.',
  selfAvalanche: 'Al apuntar a una pared contigua: las rocas caen a tu alrededor y te golpean.',
  selfRegrowth:
    'Al apuntar a una pared contigua: si estás sobre suelo o hierba, crece hierba alta bajo tus pies y te enraíza.',
  selfTeleport: 'Al apuntar a una pared contigua: te teletransportas a un lugar al azar.',
  selfAmok:
    'Al apuntar a una pared contigua: recibes el efecto {vertigo} (no locura) durante {turns}.',
  selfFlock: 'Al apuntar a una pared contigua: las ovejas aparecen a tu alrededor.',
  selfBlink: 'Al apuntar a una pared contigua: te quedas donde estás.',
  selfNothing: 'Al apuntar a una pared contigua: no pasa nada, pero se gasta una carga.',
  teleport: 'Las mejoras no cambian lo que hace el teletransporte.',
  wandBreak:
    'Solo las varitas mejoradas se desgastan. Una varita rota conserva su límite de cargas, pero sus efectos, el daño cuerpo a cuerpo y la velocidad de recarga del mago bajan a +{base}; el alcance de la {wand} se mantiene.',
  zapTime:
    'Disparar tarda {turns}, también cuando no quedan cargas (entonces no pasa nada). El proyectil pasa de largo por una casilla vacía hasta chocar con una pared o con algo que tape la vista, como una puerta cerrada o hierba alta. Las criaturas en el camino lo detienen, salvo en el caso de: {through}.',
  merge:
    'Combinar: con dos varitas del mismo tipo, la varita en la que eliges «Combinar» se gasta y la que escoges después queda con el nivel más alto de las dos más uno. Las cargas que quedaban en la gastada se pierden. Tarda {turns}.',
  battlemageRule:
    'Cuando un {name} golpea con una varita, primero gana una carga (si el golpe causa daño y la varita no está llena) y después añade un daño igual a las cargas actuales, así que no añade nada si la armadura absorbe todo el golpe y no hay cargas. Con la varita llena, el daño adicional se aplica igualmente y la varita se desgasta un poco. El daño adicional máximo es igual al límite de cargas, así que es mayor con la {wand}.',
  regrowth:
    'El suelo liso del camino se convierte en hierba. Si la casilla donde termina el proyectil es suelo o hierba, desde ella se extiende hierba alta, y quien esté en ella recibe el efecto {roots}. Cuánto crece depende de las paredes de alrededor.',
  avalanche:
    'Las rocas caen donde termina el proyectil y hieren a las criaturas de la zona, y a ti también si estás en ella. Quienes sobrevivan pueden quedar con parálisis durante {turns}; recibir más daño puede terminarla antes. El daño y la probabilidad de parálisis bajan con la distancia al centro. Se activan todas las trampas de la zona y la hierba alta queda pisoteada.',
  blink:
    'Avanzas hasta donde llega el proyectil, como máximo la distancia indicada abajo. Si hay una criatura en el camino, te paras a su lado. Al aterrizar puedes activar una trampa o caer a un abismo.',
  reach:
    'En las casillas del camino se activan las trampas, se pisa la hierba alta y las puertas abiertas se cierran. La primera criatura que encuentra intercambia su sitio contigo. El primer montón de objetos lo detiene: los objetos sueltos van a ti; los cofres, las tumbas y los restos se abren a distancia; la mercancía en venta, los cofres cerrados con llave y los cofres de cristal no se tocan.',
  satiety:
    'Con +{stop} el hambre deja de crecer; si los niveles sumados superan eso, el hambre baja. Cuando ya te mueres de hambre, el anillo no hace nada.',
  gasElectric: 'gas tóxico, trampas eléctricas',
  ringShare: {
    one: 'El {haggler} y el {thorns} nunca aparecen al azar. El otro anillo supone un {share} de los anillos al azar.',
    other:
      'El {haggler} y el {thorns} nunca aparecen al azar. Cada uno de los otros {count} anillos supone un {share} de los anillos al azar.',
  },
  ringLevels:
    'Un anillo encontrado al azar es {goodLevels} ({good}), o está maldito con {badLevels} ({bad}). El {haggler} y el {thorns} son siempre +{fixed}. La recompensa de la misión del {imp} es de más nivel, pero está maldita. Un anillo maldito no se puede quitar hasta eliminar la maldición, por ejemplo con un {scroll}. Ponerse un anillo tarda {turns}.',
  wandmakerWand: 'Las varitas que da el {wandmaker} tienen un nivel más que las que salen al azar.',
  cursedPrice:
    'Los precios de los niveles negativos son los de un anillo maldito; una vez eliminada la maldición, se venden por {list}.',
  accuracyNote:
    'La cifra multiplica tu valor de precisión, no la probabilidad de acertar: ver {page}.',
  evasionNote:
    'La cifra multiplica tu valor de evasión, no la probabilidad de esquivar: ver {page}.',
  thorns:
    'Solo se reflejan los ataques normales: una parte al azar del daño que queda después de tu armadura, {damage} para un golpe de {amount}. No se reflejan el relámpago a distancia del {shaman}, el proyectil del {warlock}, la mirada del {eye} ni el ataque a distancia del {fist}. No se puede mejorar y nunca se rompe.',
  shopkeeper:
    'El {shopkeeper} se va en cuanto recibe daño o un efecto, así que cuidado con las varitas que alcanzan a varias criaturas.',
  effectNote:
    'Un {ring} cambia la potencia de los efectos de las varitas, salvo el teletransporte.',
  poison: 'El veneno causa daño cada turno, menos a medida que se acerca a su fin.',
  higher: 'Con +{level}:',
  tableTop: 'Las tablas llegan hasta +{shown}; los niveles más altos siguen la misma regla.',
  onlyFirst:
    'Los efectos de dos anillos iguales no se suman en el caso de {power}, {elements} y {herbalism}: solo funciona uno, normalmente el que te pusiste primero. Si ese se mejora o se rompe, el otro pasa a funcionar.',
  teleportFails: 'No se teletransporta nada en {floors} ni en el último piso.',
  startsWith: 'El {hero} empieza con uno.',
  startsOnly: 'El {hero} empieza con una; nunca aparece al azar.',
  foundRange: 'alrededor del {min}–{max}%; cerca del {vault}% de las veces, en una {room}',
  foundSame: 'alrededor del {max}%; cerca del {vault}% de las veces, en una {room}',
  meatOnly: 'solo con {meat}',
} satisfies WikiTranslation<typeof en>;
