import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'Los monstruos que matas se reponen poco a poco, más rápido de noche. Ver {page}.',
  introHit:
    'Las probabilidades de acertar se calculan contra un guerrero sin equipo cuyo nivel es igual al número del piso indicado. Un monstruo que no te ha detectado no puede esquivar.',
  introResist:
    'Una fuente resistida causa una cantidad de daño al azar, desde nada hasta todo su daño. Un monstruo inmune no recibe daño de esa fuente ni sufre su efecto.',
  introLevel: {
    one: 'El nivel que sigue a la experiencia es el nivel del héroe más alto con el que todavía se recibe. Cuando el héroe supera ese nivel en más de {n} nivel, también deja de caer el botín habitual.',
    other:
      'El nivel que sigue a la experiencia es el nivel del héroe más alto con el que todavía se recibe. Cuando el héroe supera ese nivel en más de {n} niveles, también deja de caer el botín habitual.',
  },
  monster: 'Monstruo',
  variantTag: 'Variante rara',
  rangedTag: 'A distancia',
  byWeapon: 'Según el arma',
  notSpawned:
    'No forman parte de los monstruos normales de un piso. Cada entrada dice cómo encontrarlos.',
  hitAgainst:
    'Las probabilidades de acertar se calculan contra un guerrero sin equipo, con el nivel igual al piso donde el monstruo empieza a ser común. Cada entrada indica el piso.',
  meleeDamage: 'Daño cuerpo a cuerpo',
  attackTime: 'Turnos por ataque',
  speed: 'Velocidad de movimiento',
  speedValue: '{n}× la del héroe',
  flying: 'Vuelo',
  yes: 'Sí',
  resists: 'Resistencias',
  immune: 'Inmunidades',
  experienceValue: '{n}, hasta el nivel {level} del héroe',
  none: 'Ninguna',
  byDepth: 'Por piso',
  weapon: 'Arma',
  accuracy: 'Precisión',
  anyScroll: 'Un pergamino al azar',
  anyPotion: 'Una poción al azar',
  anyWeapon: 'Un arma al azar',
  gold: '{n} de oro',
  variant:
    'Variante rara de este monstruo: {base}. Solo aparece entre los monstruos que llegan después de que entres en un piso: cada vez que fuera a llegar el monstruo común, hay una probabilidad del {chance} de que llegue esta variante en su lugar.',
  hasVariant: 'Variante rara: {variant}.',
  bleed:
    'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect}, con una intensidad igual al daño de ese golpe.',
  steal:
    'Mientras no lleva nada, al golpear roba un objeto que no lleves puesto y huye. Se lleva el montón entero, o una bolsa completa con todo lo que contiene. Al morir suelta lo robado.',
  fleeGold: 'Mientras huye, suelta {n} de oro con cada golpe de arma que recibe.',
  blind: 'Si el robo tiene éxito, también te aplica el efecto {effect} durante {turns} turnos.',
  batHeal: 'Se cura tanta vida como daño causa, hasta su vida máxima.',
  enraged:
    'Cuando le queda menos de {health} de vida, se enfurece y causa {damage} de daño. Enfurecerse le cuesta un turno.',
  poison:
    'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect} durante {turns} turnos. Después se retira y deja telarañas tras de sí, hasta que el efecto termina o no tiene escapatoria.',
  burn: 'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect} durante un máximo de {burn} turnos. Puede apagarse antes, con más probabilidad cuanta menos vida tengas, y el agua lo apaga.',
  frost: 'Congelarlo le causa {damage} de daño.',
  disarm:
    'Cada golpe tiene una probabilidad del {chance} de tirar tu arma al suelo, a tus pies. La {knuckles} y las armas malditas se quedan en tus manos.',
  paralyse:
    'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect} durante {turns} turnos.',
  charm:
    'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect} durante {turns} turnos. Hasta que termine, no puedes golpear a este monstruo cuerpo a cuerpo; las armas arrojadizas y las varitas funcionan como siempre.',
  blink: {
    one: 'Si ve el lugar al que se dirige y está a más de {n} casilla, se teletransporta allí en vez de caminar. No gasta tiempo, así que puede atacar enseguida. Después debe caminar {steps} pasos antes de volver a teletransportarse.',
    other:
      'Si ve el lugar al que se dirige y está a más de {n} casillas, se teletransporta allí en vez de caminar. No gasta tiempo, así que puede atacar enseguida. Después debe caminar {steps} pasos antes de volver a teletransportarse.',
  },
  keepAway: 'No puede atacar una casilla contigua: dispara desde lejos y se aleja de ti.',
  cripple:
    'Cada golpe tiene una probabilidad del {chance} de aplicar el efecto {effect} durante {turns} turnos.',
  splash:
    'Al golpearlo con un arma, te salpica ácido, que causa desde nada hasta todo el daño de tu golpe.',
  gas: 'Cada golpe de arma que recibe le hace soltar gas paralizante.',
  explosion:
    'Al morir estalla y causa {damage} de daño a todas las criaturas contiguas, tú incluido. La armadura absorbe parte de ese daño.',
  split:
    'Un golpe de arma que no lo mata ni lo deja casi muerto lo divide en dos, que se reparten la vida restante, si hay una casilla libre a su lado. Los efectos {burning} y {poison} se conservan.',
  shamanZap:
    'De lejos lanza un rayo que causa {damage} de daño ({wet} si estás en el agua) e ignora la armadura; cada disparo tarda {time} turnos y acierta el {hit} de las veces. Si está a tu lado, no lanza el rayo y solo ataca cuerpo a cuerpo.',
  warlockZap:
    'De lejos dispara un rayo de sombras que causa {damage} de daño e ignora la armadura; cada disparo tarda {time} turno y acierta el {hit} de las veces. Si está a tu lado, solo ataca cuerpo a cuerpo.',
  weaken:
    'Un proyectil que acierta tiene una probabilidad del {chance} de aplicar el efecto {effect} durante {turns} turnos.',
  gaze: 'Su único ataque es la mirada de la muerte: causa {damage} de daño, ignora la armadura, tarda {time} turnos cada vez y acierta el {hit} de las veces. El haz puede alcanzar a todos los que estén en la línea, también a otros monstruos y personajes.',
  curse:
    'Recupera {n} de vida cada vez que actúa: en cada turno mientras ataca o no se mueve, pero solo cada {turns} turnos mientras camina. Sus golpes te empujan una casilla hacia atrás si esa casilla está libre. Al morir, el {ghost} vuelve en su lugar.',
  mimicGold:
    'Cada golpe tiene una probabilidad del {chance} de tirar al suelo el {share} de tu oro.',
  statueHit:
    'No se mueve hasta que recibe daño, sufre el efecto {terror} o {amok}, o se duerme por el {lullaby}. Su daño, velocidad y precisión dependen del arma que empuña, que está encantada.',
  whereStatue: 'Está en esta sala: {room}.',
  wherePiranha: 'Vive en el agua de esta sala: {room}. Fuera del agua muere.',
  whereWraith:
    'Al abrir una tumba, surge uno en cada casilla libre encima, debajo y a los lados de ti. Los restos de huesos con un objeto maldito sueltan uno donde están.',
  whereMimic:
    'Algunos cofres son mímicos: cofres normales desde el piso {from} hacia abajo, algunos en la {treasury} (incluso en el piso {first}) y uno en la {ratKing}, en el piso {king}. Suelta lo que contenía el cofre.',
  whereFetid:
    'Después de que aceptes el encargo del {ghost} de traer el {skull}, aparece la próxima vez que mates en ese piso a uno de estos: {rat}, {gnoll} o {crab}.',
  whereCurse: 'Ocupa el lugar del {ghost} cuando aceptas ayudarlo con su maldición.',
  ifLevel: 'hasta el nivel {level} del héroe',
  ifSkeletonWeapon: 'hasta el nivel {level} del héroe',
  ifStatueWeapon: 'el arma que empuñaba',
  ifRose:
    'solo durante la misión del {ghost} de traer la {rose}; es la probabilidad con el primer monstruo que matas, y sube hasta ser segura',
  ifImp: 'solo mientras haces la misión del {imp} para este tipo de monstruo',
  onHit: 'al acertar',
  source: {
    Electricity:
      'electricidad (de la {wand}, el encantamiento {shock}, el glifo {potential} y la {trap})',
    ToxicGas: 'gas tóxico',
    Sleep: 'sueño mágico',
  },
  aboutFigures: 'Sobre estas cifras',
  introDuration: 'Las duraciones se indican sin el {ring}, que acorta algunas.',
  statueDrop: 'Suelta el arma que empuñaba (las probabilidades están en la tabla de arriba).',
  ifSkull: 'solo durante la misión del {ghost} de traer el {skull}, la única vez que aparece',
  statueTable: {
    one: 'La tabla muestra armas sin mejoras; una estatua empuña una mejorada con una probabilidad del {chance} y entonces causa más daño. Las cifras suponen que hasta ahora ha aparecido {count} unidad de {potion}.',
    other:
      'La tabla muestra armas sin mejoras; una estatua empuña una mejorada con una probabilidad del {chance} y entonces causa más daño. Las cifras suponen que hasta ahora han aparecido {count} unidades de {potion}.',
  },
  betweenRows: 'Solo aparecen algunos pisos; los demás se parecen a las filas vecinas. ',
  healthStep: 'La vida aumenta {n} en cada piso.',
  pieces: { one: '{n} unidad', other: '{n} unidades' },
  enchantEffect: 'el encantamiento {name}',
  hitRow: 'Probabilidad de acertar',
  hitValue: 'piso {depth}: te acierta el {hitsYou} de las veces; tú aciertas el {youHit}',
  floors: 'Pisos',
  sameAsBase: 'Lo que no aparece aquí es igual que en este monstruo: {base}.',
  sameDrops: 'Suelta lo mismo que este monstruo: {base}.',
  skeletonWeapon: {
    one: 'El arma es la menos mejorada de varias tiradas, y son más frecuentes las que piden una fuerza cercana a la tuya. Las cifras suponen que hasta ahora ha aparecido {count} unidad de {potion}.',
    other:
      'El arma es la menos mejorada de varias tiradas, y son más frecuentes las que piden una fuerza cercana a la tuya. Las cifras suponen que hasta ahora han aparecido {count} unidades de {potion}.',
  },
  splitChance:
    'Probabilidad de la {potion} en un enjambre que se ha dividido {times} veces: {list}.',
} satisfies WikiTranslation<typeof en>;
