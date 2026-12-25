import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Esta página muestra cómo lucha cada jefe, sus cifras y lo que suelta.',
  generalRules: 'Reglas generales',
  resistNote:
    'Resistencia: el daño de esa fuente es una cantidad al azar entre nada y el valor completo. Inmunidad: no tiene ningún efecto.',
  bossHitNote:
    'Las probabilidades de acertar de esta página son para un guerrero con el nivel igual al número del piso y sin nada equipado.',
  wipeNote: 'El pergamino de aniquilación no mata a los cinco jefes ni a los dos puños.',
  resists: 'Resistencias',
  immune: 'Inmunidades',
  toxicGas: 'gas tóxico',
  sleep: 'sueño mágico',
  special: 'Comportamiento',
  quest: 'Misión',
  reward: 'Recompensa',
  oneOf: 'Uno de estos',
  army: 'Enanos no-muertos',
  fistsAlive: 'Puños vivos',
  damageTaken: 'Daño que recibe',
  lifeDamage: 'Piso donde se rompió el tarro',
  onHit: 'cuando su ataque acierta',
  rockCondition: 'cada vez que se mueve, si estás a su lado',
  tomeCondition:
    'No cae si esta clase ya tiene la medalla de maestría y todavía no has elegido subclase: en ese caso empiezas la partida con el libro.',
  thornsCondition: 'siempre +{level}',
  ghostWeaponCondition: 'si eliges el arma',
  ghostArmorCondition: 'si eliges la armadura',
  wandCondition: 'una de las dos varitas que se ofrecen; te llevas una',
  pickaxeCondition: 'prestado para la misión y devuelto después',
  gooArena: 'En cuanto se mueve, las escaleras de subida quedan inundadas hasta que muere.',
  gooWater: 'Mientras está en el agua, recupera {healing} de vida en cada turno.',
  gooOoze: 'Sus golpes tienen una probabilidad del {chance} de aplicarte el efecto {effect}.',
  gooPump:
    'Cuando podría atacar, hay una probabilidad del {chance} de que cargue el ataque durante {turns} turnos.',
  gooBlow:
    'El ataque cargado causa {damage} de daño. Si está a tu lado, tiene una probabilidad de acertar del {adjacent}; desde una casilla más lejos salta sobre ti, con una probabilidad del {leap}.',
  gooCancel: 'Si sales de su alcance, la carga se pierde.',
  tenguArena:
    'Aparece cuando entras en su sala; la puerta sigue cerrada con llave hasta que muere.',
  tenguRange: 'Lanza desde cualquier distancia si no hay obstáculos en línea recta.',
  tenguJump:
    'Cuando ve a su objetivo pero no puede atacarlo, se teletransporta en vez de caminar. A partir de su ataque número {n}, si estás a su lado, se teletransporta lejos en vez de atacar y empieza a contar de nuevo.',
  tenguTraps:
    'Cada teletransporte puede convertir unas pocas trampas inactivas en trampas de dardo envenenado visibles. El anillo junto a las paredes nunca cambia.',
  dmArena:
    'Aparece cuando sales de la sala inicial, y el camino de vuelta queda cerrado hasta que muere.',
  dmGas: 'Suelta gas tóxico donde está, y es inmune a él.',
  dmRocks:
    'Con cada paso hace caer rocas sobre una de las casillas que lo rodean. Una casilla concreta recibe el golpe con una probabilidad del {chance}; quien esté allí sufre parálisis durante {turns} turnos.',
  dmStay: 'Mientras está a tu lado, no camina.',
  dmRepair:
    'Al pisar una trampa inactiva, repara una cantidad de vida al azar, menor que la que le falta.',
  kingArena:
    'Aparece cuando sales de la cámara inicial; la puerta sigue cerrada con llave hasta que muere.',
  kingSummon:
    'Mientras tiene menos enanos no-muertos de los permitidos, camina hasta un pedestal e invoca en vez de atacar. Alterna entre los dos pedestales.',
  kingBlock:
    'No puede invocar mientras otra criatura ocupa el pedestal que quiere. Pero si ataca a un oponente que está sobre él, cambia al otro pedestal, y puede invocar allí si está libre.',
  kingArmy: 'Cuanta menos vida tiene, más enanos no-muertos mantiene:',
  kingAfter: 'Sus enanos no-muertos siguen ahí después de que muera.',
  undeadStun:
    'Sus golpes tienen una probabilidad del {chance} de paralizarte durante {turns} turno.',
  yogArena:
    'Aparece con sus dos puños en cuanto sales de las escaleras; las escaleras de subida desaparecen hasta que muere.',
  yogStill:
    'No se mueve ni ataca. Cuando recibe daño, los puños acuden a él. Al matarlo mueren los puños.',
  yogShare: 'Los puños lo protegen:',
  yogReload:
    'Un error del original que se conserva: la cuenta de puños no se borra al cargar una partida. Si vuelves al menú principal en pleno combate y cargas de nuevo sin reiniciar el juego, Yog-Dzewa recibe el {reloaded} del daño; cuando mueren los dos puños sigue recibiendo el {after}, hasta que se reinicia el juego.',
  yogAssassin:
    'El daño adicional del {assassin} en un ataque por sorpresa funciona contra él (ver {page}).',
  yogLarva:
    'Cada golpe cuerpo a cuerpo o con arma arrojadiza que recibe genera una {larva} a su lado, si hay sitio.',
  fistWater:
    'Mientras está en el agua, recupera {healing} de vida en cada turno, incluso por encima de su máximo.',
  fistFire: 'Mantiene en llamas las casillas que lo rodean.',
  fistRanged:
    'También ataca a distancia si no hay obstáculos en línea recta, con una probabilidad de acertar del {chance}. Ese ataque tarda el doble.',
  larvaBorn: 'Nace de {yog} cuando recibe un ataque cuerpo a cuerpo o con arma arrojadiza.',
  noArmorReduce: 'La armadura no reduce el daño del golpe a distancia.',
  floorsOnce: 'Como máximo una vez por partida, en uno de estos pisos ({chance} cada uno): ',
  ghostKinds:
    'Una de tres peticiones, {chance} cada una. Solo cuentan los monstruos que matas en el piso del fantasma.',
  ghostRose:
    '{item}: mata ratas, gnolls o cangrejos hasta que uno suelte el objeto. El primero que mates lo suelta con una probabilidad del {chance}, y como máximo hace falta matar {max}.',
  ghostRat:
    '{item}: después de que aceptes, la siguiente vez que mates a uno de esos monstruos aparece una {rat} que lleva el objeto.',
  ghostCurse:
    'O el fantasma pide que lo liberes: si aceptas, se convierte en una {curse}. Derrótala y habla con el fantasma.',
  ghostReward:
    'Elige un arma o una armadura. Las dos quedan decididas cuando aparece el fantasma y se entregan identificadas.',
  ghostEnchant:
    'La probabilidad de que el arma esté encantada es de un {weapon} aproximadamente; la de que la armadura tenga glifo, del {armor}.',
  ghostNoArmor:
    'Con el desafío “{challenge}”, la armadura que se ofrece es una armadura de tela degradada.',
  ghostLevels: 'Nivel de mejora, con las mismas probabilidades para el arma y la armadura:',
  ghostOdds:
    'Qué pieza sea depende de cuántas unidades de {potion} haya generado la partida para entonces: cuantas más haya, más probable es un equipo que exija más fuerza. Proporciones en {runs} partidas generadas:',
  wmKinds: 'Una de tres peticiones. Cada una se sortea primero con un {chance}:',
  wmBerry: '{item}: la planta crece en algún lugar de ese piso.',
  wmDust: '{item}: en un montón de huesos de ese piso.',
  wmFish:
    '{item}: se esconde en el agua. Si el piso tiene más de {limit} casillas de agua, esta petición se sustituye por una de las otras dos.',
  wmShares: 'En partidas completas, las peticiones salieron así:',
  wmReward:
    'Entrega el objeto y elige una de dos varitas: una ofensiva o una de utilidad. No ves cuál es hasta que eliges. La varita viene identificada.',
  wandLevels: 'Nivel de mejora de la varita:',
  wmBattle: 'Varita ofensiva, una de estas',
  wmOther: 'Varita de utilidad, una de estas',
  bsKinds: 'Uno de dos encargos, {chance} cada uno. Te presta un {pickaxe} y lo recupera después.',
  bsGold: {
    one: 'Trae {n} unidad de {item}, extraída con el pico de las vetas de los pisos de las cuevas. Se queda con todo el que lleves.',
    other:
      'Trae {n} unidades de {item}, extraídas con el pico de las vetas de los pisos de las cuevas. Se queda con todo el que lleves.',
  },
  bsMine:
    'Picar una veta tarda {turns} turnos (incluido recoger el mineral) y suma {hunger} al hambre, salvo que ya te estés muriendo de hambre (ver {page}).',
  bsBlood: 'O mancha de sangre el pico: equípalo y da el golpe final a un {bat}.',
  bsReward:
    'Después del encargo, una sola vez: reforja dos objetos del mismo tipo, lo que tarda {turns} turnos. El de mayor nivel de mejora (el primero, si son iguales) gana un nivel y el otro se destruye. Los dos tienen que estar identificados, no estar malditos ni degradados y poder mejorarse.',
  impKinds: 'Uno de dos encargos, {chance} cada uno. Los tokens solo caen después de que aceptes.',
  impGolems: {
    one: 'Contra golems: trae {n} unidad de {item}. Cada golem suelta una.',
    other: 'Contra golems: trae {n} unidades de {item}. Cada golem suelta una.',
  },
  impMonks: {
    one: 'Contra monjes: trae {n} unidad de {item}. Cada monje suelta una.',
    other: 'Contra monjes: trae {n} unidades de {item}. Cada monje suelta una.',
  },
  impTake: {
    one: 'Solo se queda con {n} token. Los demás siguen en tu mochila y cada uno se vende por {price} de oro.',
    other:
      'Solo se queda con {n} tokens. Los demás siguen en tu mochila y cada uno se vende por {price} de oro.',
  },
  impReward: 'Un anillo maldito, identificado. Uno de estos, {chance} cada uno:',
  ringLevels: 'Nivel de mejora del anillo:',
  impShop: 'Su mercancía aparece en la {shop}.',
  shopLink: 'página del piso',
  shopFloors:
    'Lo que se vende y cuánto cuesta aparece en la página de cada piso. Hay tiendas en los pisos: ',
  shopBuy:
    'Algunos precios dependen de si ya conoces esa poción o ese pergamino. Llevar puesto el {ring} reduce a la mitad los precios de las tiendas.',
  shopChallenge:
    'Con algunos desafíos activados, estas mercancías se convierten en un montón de oro en el estante. Su precio es de {price} de oro, así que puedes tomarlo sin más:',
  shopSell:
    'Puedes vender a cualquier tendero. El precio que paga no cambia con la profundidad. Lo que no tiene valor no se puede vender.',
  shopFlee:
    'Si lo atacas o le aplicas cualquier efecto, se marcha y desaparece todo lo que está en venta.',
  shopWipe: 'Un {scroll} lo elimina y la mercancía queda libre para recogerla.',
  ratWhere:
    'Duerme en una sala oculta del piso {floor}, al lado de la sala de la salida. Está ahí en el {chance} de {runs} partidas generadas.',
  ratTalk: 'Si le hablas, se despierta. No se le puede hacer daño.',
  ratChests:
    'En la sala hay cofres: cada uno tiene oro (de {min} a {max}) con una probabilidad del {gold}, un arma con una del {weapon} o una armadura con una del {armor}. Uno de los cofres es un {mimic}.',
  beeFrom: 'Sale de un {pot} roto.',
  beeAct:
    'Ataca a los monstruos que puede ver por sí misma (ve a {view} casillas, veas lo que veas tú), y aquellos a los que acierta se vuelven contra ella. Pierde {n} de vida cada vez que actúa.',
  swap: 'Si caminas hacia su casilla, cambias de sitio con este aliado.',
  beeStats:
    'Su potencia depende del piso donde se rompió el tarro: cada piso más abajo suma {step} de vida, y el daño crece con la vida.',
  mirrorFrom: 'Lo crean el {scroll} (hasta {n}, si hay sitio) o el glifo {glyph}.',
  mirrorCopy:
    'Su precisión y su daño se copian de ti cuando aparece; todos sus ataques causan ese mismo daño.',
  mirrorFrail:
    'Tiene {health} de vida, todos los ataques contra él aciertan y desaparece después de acertar un golpe.',
  bsRoom:
    'Necesita una sala normal lo bastante grande; si un piso no la tiene, todavía puede aparecer en un piso posterior de esta lista.',
  beeImmune: 'Inmune al efecto {poison}.',
  mirrorImmune: 'Inmune al gas tóxico y al efecto {burning}.',
  charactersWipe: 'Un {scroll} elimina a todos estos personajes que estén en tu piso.',
} satisfies WikiTranslation<typeof en>;
