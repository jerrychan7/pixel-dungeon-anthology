import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Los encantamientos van en las armas y pueden activarse al acertar un golpe. Los glifos van en las armaduras y pueden activarse al recibir un golpe. Un objeto solo admite uno a la vez.',
  sources:
    'Cómo se consiguen: leer el {scroll} pone uno en un arma cuerpo a cuerpo, en el {boomerang} o en una armadura, y sustituye el actual por otro distinto; además elimina la maldición y repara el objeto por completo. Un arma cuerpo a cuerpo o una armadura que encuentres puede traer ya uno (arma: {weapon}, armadura: {armor}). El arma que lleva la {statue} siempre está encantada.',
  price:
    'Un arma cuerpo a cuerpo encantada, o una armadura con glifo que no sea armadura de clase, vale un {percent} más.',
  broken:
    'Para las probabilidades y los efectos, un nivel inferior a cero cuenta como cero, y un objeto roto también.',
  blockTitle: 'La armadura con glifo absorbe más',
  block:
    'Sea cual sea el glifo, una armadura con glifo puede absorber más daño. La armadura de clase conserva la protección que tenía al crearla: un glifo añadido después no la aumenta.',
  classGold: 'La armadura de clase cuesta {gold} de oro por golpe.',
  extraBlock: 'Daño absorbido extra (máximo)',
  weaponList: 'Encantamientos de armas',
  glyphList: 'Glifos de armadura',
  glow: 'Brillo',
  share: 'Proporción al elegir al azar',
  harmsYou: 'Coste o riesgo al llevarla',
  yes: 'Sí',
  fast: ' (parpadea más rápido)',
  statuses: 'Efectos:',
  immune: 'Sin efecto en:',
  partly: 'Solo funciona en parte en:',
  extraDamage: 'Daño extra',
  setOnFire: 'Probabilidad de prender fuego',
  poisonTotal: 'Daño total del veneno',
  healUpTo: 'Cura hasta (del daño causado)',
  hitDamage: 'Daño del golpe',
  picked: 'Actúa como',
  averageExtra: 'Daño extra medio',
  rooted: 'Efecto {roots} (turnos)',
  shield: 'Daño que absorbe',
  attackerCharmed: 'Atacante: {charm}, duración',
  youCharmed: 'Tú: {charm}, duración',
  attackerFrozen: 'Atacante: {freeze}, duración',
  youBurn: 'Tú: {burn}, duración',
  upTo: 'hasta {turns}',
  armorColumn: 'Armaduras',
  goldPerHit: 'Oro gastado por golpe recibido',
  onAttacker: 'En el atacante',
  onWearer: 'En quien la lleva',
  whenHeroHit: 'Cuando la {statue} lo usa contra ti',
  fire: 'Causa daño extra de fuego y puede aplicar el efecto {burn} al objetivo.',
  poison:
    'Aplica el efecto {poison} al objetivo. Recibe daño cada turno. Si se aplica de nuevo, la duración vuelve a empezar; no se acumula.',
  death:
    'Intenta matar al objetivo en el acto. Los enemigos que resisten reciben en cambio una cantidad de daño al azar, desde nada hasta su vida actual; los inmunes no reciben ninguno. Cuando la {statue} lo usa contra ti, también puede matarte en el acto.',
  paralysis: 'Aplica el efecto {paralysis} al objetivo. Si recibe daño, puede terminar antes.',
  slowness:
    'Aplica el efecto {slow} al objetivo. Cuanto más tiempo de efecto le queda, más lento va.',
  leech:
    'Cada golpe te devuelve una cantidad de vida al azar, desde nada hasta la parte del daño causado que se indica abajo. No puede superar tu vida máxima.',
  shock:
    'Un rayo golpea al objetivo y causa daño extra, menos de la mitad del golpe (al menos uno). Después salta a las criaturas contiguas, amigas o enemigas. Cada descarga es al menos la mitad de la anterior pero menor que ella, así que la cadena se agota. Nunca vuelve al atacante. En el agua el daño se duplica.',
  instability:
    'Cada golpe actúa como uno de los demás encantamientos, elegido al azar. La probabilidad de abajo es la de que el elegido surta efecto.',
  horror:
    'Aplica el efecto {fear} para que el objetivo huya; cada vez añade {terror} turnos. Si recibe daño cuando le quedan menos de {terror} turnos, el efecto siempre termina; si le quedan {terror} o más, se mantiene. Cuando la {statue} lo usa contra ti, aplica en su lugar el efecto {dizzy}, {vertigo} turnos cada vez.',
  luck: 'Vuelve a tirar tu daño tantas veces como el nivel de mejora más una. A cada nueva tirada se le resta su número de orden (uno a la primera, dos a la segunda, etc.) y cuenta el mejor resultado. La armadura del objetivo no reduce las nuevas tiradas, así que se gana más contra objetivos con armadura, y también con un arma mejor.',
  tempering:
    'Cada golpe restaura durabilidad ({restored} punto), así que un arma que aún funciona no se desgasta hasta romperse. No arregla un arma rota.',
  affection:
    'Un atacante contiguo puede recibir el efecto {charm}, y tú también lo recibes de él. Mientras dura, no puedes atacar a ese enemigo cuerpo a cuerpo; las armas arrojadizas y las varitas funcionan como siempre. Si se aplica de nuevo, se suma al tiempo restante. La probabilidad deja de aumentar a partir del nivel {level}.',
  antiEntropy:
    'Puede aplicar el efecto {freeze} a un atacante contiguo y el efecto {burn} a ti. Si el atacante congelado recibe daño, se descongela.',
  autoRepair:
    'Cada golpe que recibes gasta oro y restaura un punto de durabilidad; ese mismo golpe desgasta después la armadura como siempre, así que en la práctica la armadura deja de desgastarse. Una armadura rota no se arregla. Pagas aunque la armadura no tenga ningún desgaste, y también con una armadura nunca mejorada o degradada, que no se desgasta. Sin oro suficiente no pasa nada.',
  bounce:
    'Puede empujar una casilla a un atacante contiguo, si la casilla que tiene detrás está libre. Las trampas y los abismos cuentan como libres, así que el atacante puede activar una trampa o caer (los que vuelan no caen).',
  displacement:
    'Puede teletransportarte a una casilla libre al azar a la vista. Cuanto más suelo libre ves, más probable es que funcione. No hace nada en los pisos de jefe.',
  entanglement:
    'Puede aplicarte el efecto {roots} y darte la {shield}, que absorbe el daño de los ataques normales hasta que te muevas. No detiene el gas, el fuego ni la magia, ni el golpe que la activó. Cuanto mayor es el nivel, menos tiempo dura el enraizamiento. Si estás volando, no recibes ese efecto.',
  metabolism:
    'Puede convertir comida en vida: cura menos del {share} de tu vida máxima y cuesta tanta hambre como {turns} turnos. No hace nada mientras te mueres de hambre o tienes la vida completa.',
  multiplicity:
    'Si hay sitio, puede crear un {image} a tu lado, a costa de hasta el {share} de tu vida máxima. Esto puede matarte.',
  potential:
    'Cuando un enemigo contiguo te golpea, un rayo puede alcanzar a ambos. El enemigo recibe como máximo el daño del golpe, y tú como máximo lo que haya recibido el enemigo.',
  stench:
    'Puede soltar gas tóxico bajo un atacante contiguo. El gas se extiende y también puede dañarte.',
  viscosity: {
    one: 'Puede retener el daño de un golpe y causártelo más tarde, {n} punto por turno. Se acumula.',
    other:
      'Puede retener el daño de un golpe y causártelo más tarde, {n} puntos por turno. Se acumula.',
  },
  orange: 'naranja',
  indigo: 'violeta oscuro',
  black: 'negro',
  gold: 'amarillo',
  darkRed: 'rojo oscuro',
  blue: 'azul',
  darkGrey: 'gris oscuro',
  brightGreen: 'verde vivo',
  dustyPink: 'rosa palo',
  white: 'blanco',
  pink: 'rosa',
  deepBlue: 'azul intenso',
  beige: 'beige',
  skyBlue: 'azul celeste',
  red: 'rojo',
  green: 'verde',
  purple: 'morado',
  lightBlue: 'azul claro',
  darkGreen: 'verde oscuro',
  rulesTitle: 'Reglas generales',
  higher: 'En {level}:',
  glyphTrigger:
    'Los glifos solo reaccionan cuando un ataque normal de un enemigo acierta. Las trampas, el gas, el fuego y la magia, como proyectiles y rayos, no los activan.',
  weaponSelf:
    'El encantamiento de tu propia arma no te daña directamente. Aun así, un objetivo en llamas sobre algo inflamable puede iniciar un incendio que te queme.',
  instabilityScene:
    'Calculado para la {sword} con la fuerza justa, un objetivo sin armadura y tu vida sin estar completa: el daño de los golpes de la {sword} decide con qué frecuencia funcionan algunos de los encantamientos elegidos, y con la vida completa el de chupar sangre nunca funciona.',
  luckStrength: 'Las tablas suponen la fuerza justa para el arma.',
  luckBare: '{sword} contra un objetivo sin armadura:',
  luckArmored:
    '{sword} contra un objetivo con una armadura como la de este monstruo: {foe} (absorbe hasta {n}):',
  frozenElemental: 'Congelar al {elemental} además le causa {damage} de daño.',
  openCells: 'Casillas libres: {cells}',
  transmutation:
    'El Pozo de la Transmutación convierte un arma cuerpo a cuerpo encantada (salvo la {sword}) en otra con un nuevo encantamiento al azar.',
  classLevel:
    'La armadura de clase no conserva el nivel de la armadura original ni se puede mejorar, así que su glifo siempre funciona como en la columna {level}.',
  glyphShare: 'Al elegir al azar, todos los glifos tienen la misma proporción: {share}.',
  immuneAttacker: 'Sin efecto en estos atacantes (aun así puede afectarte):',
  durationTurns: 'Duración (turnos)',
  loss: 'Mejorar un objeto puede quitarle el encantamiento o el glifo. Probabilidades: {page}.',
  ignoresCharm: 'Estos enemigos siguen atacándote pese al efecto de encanto:',
  always: 'La probabilidad es del {chance} en todos los niveles.',
  sameExtra: 'Daño extra medio: {n} en todos los niveles.',
  pumped: '{goo} tampoco hace caso del encanto mientras carga el ataque.',
} satisfies WikiTranslation<typeof en>;
