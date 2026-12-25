import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Aspectos posibles',
  scrollLooks: 'Runas posibles',
  drinking: 'Beber',
  throwing: 'Lanzar',
  reading: 'Leer',
  where: 'De dónde sale',
  potionShare: 'Proporción de pociones al azar',
  scrollShare: 'Proporción de pergaminos al azar',
  notRandom: 'nunca aparece al azar',
  notSold: 'no se vende',
  startKnown: 'Clases que empiezan con este objeto identificado: {classes}',
  region: 'Pisos',
  count: 'Cantidad',
  average: 'Promedio',
  quota: 'Cantidad reservada para cada región, contada en toda la partida:',
  lost: 'El piso {depth} nunca coloca lo que tiene reservado, así que esa parte se pierde.',
  inShop: 'Cada tienda vende al menos {n}.',
  inRoom: 'Un piso con esta sala tiene además una poción de este tipo: {room}',
  brew: {
    one: '{pot}: {n} semilla de este tipo da esta poción con una probabilidad del {chance}: {seed}',
    other:
      '{pot}: {n} semillas de este tipo dan esta poción con una probabilidad del {chance}: {seed}',
  },
  brewOne:
    '{pot}: una semilla de este tipo, más otras semillas distintas ({others}), da esta poción con una probabilidad del {chance}: {seed}',
  fromWell: 'Se obtiene al lanzar al {well} este objeto: {from}',
  fromAltar: 'Recompensa por sacrificar suficientes criaturas en esta sala: {room}',
  noHealing: 'Con el desafío {challenge}, se sustituye por oro.',
  potionRandom:
    'En cada partida se baraja qué color corresponde a cada poción. Mientras no conoces una poción, se llama por su color.',
  potionUnknownPrice: 'Todas las pociones sin identificar valen lo mismo:',
  potionThrowRule:
    'Una poción lanzada se rompe donde cae. No se rompe en un pozo ni en un abismo. Lanzarla a tus propios pies es lo mismo que beberla.',
  potionAsk:
    'Cuando ya conoces la poción, el juego pregunta antes de que bebas {harmful}, o de que lances {helpful}.',
  potionWell:
    'Una poción lanzada al {well} sale convertida en otra distinta. Excepciones: la {strength} y la {might} salen ambas como {might}.',
  healDrink: 'Restaura toda la vida y elimina: {effects}',
  expDrink: { one: 'Subes {n} nivel.', other: 'Subes {n} niveles.' },
  strengthDrink: 'Fuerza +{n}, para siempre.',
  mightDrink: 'Fuerza +{str} y vida máxima +{hp}, para siempre.',
  buffDrink: 'Recibes el efecto {effect} durante {turns} turnos.',
  invisibilityEnds:
    'Si hay un enemigo a la vista, el efecto termina al atacar cuerpo a cuerpo, usar una varita, leer un pergamino o saltar con la armadura de guerrero. Las armas arrojadizas no lo interrumpen.',
  noEffectThrown:
    'Estas pociones, lanzadas a cualquier sitio que no sean tus propios pies, solo se rompen, no afectan a nadie y siguen sin identificar: {list}',
  breaksInSight: 'Ver cómo se rompe una de estas pociones la identifica: {list}',
  asDrunk: 'Beber una de estas pociones equivale a romperla a tus propios pies: {list}',
  gasSpread:
    'Libera una nube que se extiende. En terreno abierto cubre hasta {tiles} casillas y desaparece tras unos {turns} turnos; las paredes cambian ambas cifras.',
  toxicHurts:
    'Las criaturas que están en la nube (tú también) reciben daño cada turno, salvo las inmunes. El daño crece con la vida máxima y el piso:',
  maxHealth: 'Vida máxima {n}',
  paralyses:
    'Las criaturas que están en la nube (tú también) reciben el efecto {effect}, salvo las inmunes, y este dura {turns} turnos después de salir de ella. Recibir daño puede terminarlo antes.',
  gasesCancel:
    'Donde se juntan, el gas de la {toxic} disipa el gas menos denso de la {paralytic}, y no pierde densidad.',
  flameBreaks:
    'Prende fuego a la casilla; si no hay nada que quemar, dura {turns} turnos. El fuego se extiende a las cosas inflamables contiguas, como la hierba y las puertas.',
  burningDoes:
    'Una criatura en el fuego recibe el efecto {effect}, salvo que sea inmune: {damage} de daño por turno durante {turns} turnos como máximo. El agua lo apaga, salvo si vuelas. Mientras ardes, los pergaminos sueltos en tu mochila pueden quemarse.',
  frostBreaks:
    'Congela las casillas a {reach} casillas o menos, sin atravesar paredes, y apaga allí el fuego.',
  frozenDoes:
    'Las criaturas que están allí (tú también) reciben el efecto {effect} durante {turns} turnos, salvo las inmunes, y no pueden actuar. Cualquier daño lo termina. Además, apaga a quien esté ardiendo.',
  purityClears:
    'Elimina el gas de la {toxic} y de la {paralytic} a {reach} casillas o menos. Solo se identifica si había gas que eliminar o si estás dentro de ese alcance.',
  scrollRandom:
    'En cada partida se baraja qué runa corresponde a cada pergamino. El {wipe} siempre tiene el mismo aspecto.',
  scrollUnknownPrice: 'Todos los pergaminos sin identificar valen lo mismo:',
  scrollRule:
    'Leer gasta un turno e identifica el pergamino (el {mirror}, solo si aparece al menos un {image}). No puedes leer a ciegas.',
  scrollBurns:
    'Los pergaminos sueltos en el suelo se queman con el fuego, salvo el {wipe}. Los pergaminos guardados en el {holder} están a salvo cuando ardes.',
  scrollChallenge:
    'Con el desafío {challenge}, los pergaminos se sustituyen por oro, salvo el {upgrade} y el {wipe}.',
  identifyRead: 'Elige un objeto para identificarlo.',
  mappingRead: 'Revela todo el piso, incluidas las puertas secretas y las trampas.',
  rechargeRead: 'Llena las cargas de todas las varitas que llevas.',
  uncurseRead:
    'Elimina la maldición de lo que llevas puesto y de lo que está directamente en tu mochila (no dentro de sus bolsas), y termina el efecto {effect}.',
  teleportRead: 'Te traslada a un lugar al azar de este piso.',
  teleportFails: 'En estos pisos no te mueves, y el pergamino se gasta igualmente: {floors}',
  challengeRead:
    'Los monstruos del piso descubren dónde estás y van hacia allí, y cada {mimic} se revela. Además, los monstruos a la vista reciben el efecto {effect} durante tantos turnos como casillas los separan de ti.',
  terrorRead:
    'Los monstruos a la vista reciben el efecto {effect} y huyen de ti durante {turns} turnos. Si reciben daño después del primer turno, el efecto termina.',
  lullabyRead: 'Los monstruos a la vista se duermen hasta que algo los despierta.',
  psionicRead:
    'Los monstruos a la vista reciben daño y el efecto {effect} durante {target} turnos. Tú también recibes el efecto, durante {hero} turnos.',
  psionicDamage: 'El daño depende de la vida máxima del monstruo:',
  mirrorRead:
    'Crea copias de ti ({image}), hasta {images}, en casillas libres a tu lado. Salen de ti una tras otra y luchan contra los monstruos que ellas mismas ven.',
  mirrorImage:
    'Cada copia tiene {health} de vida y desaparece en cuanto acierta un golpe. Conserva tu precisión y un valor de daño que se sortea una sola vez, al aparecer. El gas de la {toxic} y el efecto {burning} no le hacen daño.',
  upgradeRead: {
    one: 'Elige un objeto: gana {n} nivel y pierde cualquier maldición. Un objeto roto se repara en vez de ganar un nivel.',
    other:
      'Elige un objeto: gana {n} niveles y pierde cualquier maldición. Un objeto roto se repara en vez de ganar niveles.',
  },
  enchantRead:
    'Elige un arma o una armadura: recibe un encantamiento o glifo al azar, se repara y se elimina la maldición que tenga.',
  wipeRead:
    'Mata a las criaturas del piso, salvo a los jefes. También mueren los personajes con misión y los tenderos. La experiencia y el botín siguen las reglas habituales.',
  wipeShop:
    'La mercancía en venta pasa a ser gratis, y cada cofre que es un {mimic} se convierte en un montón normal.',
  wipeBurns:
    'Mientras ardes, si lo llevas suelto en la mochila y el fuego elige este pergamino, se quema con una probabilidad del {chance}.',
  wipeBag:
    'Se puede guardar en el {holder} como los demás pergaminos, y allí no lo alcanza el fuego cuando ardes.',
  shopkeeper:
    'Si lees uno de estos pergaminos con un {shopkeeper} a la vista, este se va y la mercancía desaparece: {list}',
  unaffected: 'No afecta a: {list}',
  resisted: 'Puede causar menos daño a: {list}',
  whenDrunk: 'al beberla',
  inFrost: 'dentro de la zona de congelación',
  rageCondition: 'monstruos a la vista; tantos turnos como casillas de distancia',
  onEnemies: 'monstruos a la vista',
  onYou: 'quien lee el pergamino',
  shopOnFloors: 'Precio en tienda (pisos: {floors})',
  immunityBlocks:
    'Mientras eres inmune, el gas de la {gas} no te hace daño y no recibes estos efectos: {list}',
  images: 'Estos pergaminos también afectan a tu {image} si está a la vista: {list}',
  deaf: 'Estos no acuden: {list}',
  wipeSkeleton: 'Un {skeleton} estalla igualmente al morir y puede hacerte daño.',
  noneChance: 'Ninguno',
  shopRandomPotions: {
    one: 'Cada tienda vende además {n} poción al azar.',
    other: 'Cada tienda vende además {n} pociones al azar.',
  },
  shopRandomScrolls: 'Cada tienda vende además pergaminos al azar: {n}',
  laboratory:
    'Pociones que hay en el suelo de un {room}: {n}. Algunas pueden ser de las reservadas para ese piso.',
  library:
    'Pergaminos que hay en el suelo de una {room}: {n}. Algunos pueden ser de los reservados para ese piso.',
  brewQuest:
    'La {seed} es lo que pide una de las misiones del {wandmaker}: si la gastas en una poción, no puedes completar esa misión.',
  brewMore: {
    one: 'Si metes de una vez en la {pot} un montón de más de {n} semilla, se gastan todas en una sola poción. La probabilidad de que salga una poción al azar es de uno entre el número de semillas, así que con más semillas es más probable la poción que corresponde a la semilla.',
    other:
      'Si metes de una vez en la {pot} un montón de más de {n} semillas, se gastan todas en una sola poción. La probabilidad de que salga una poción al azar es de uno entre el número de semillas, así que con más semillas es más probable la poción que corresponde a la semilla.',
  },
  foundNone: 'En el piso {depth} no hay ninguna unidad.',
  frozenElemental: 'El {elemental} además recibe {damage} de daño en el momento de congelarse.',
  pickRule:
    'Estos pergaminos te piden elegir un objeto: {list}. Si el pergamino está sin identificar y renuncias a elegir y lo confirmas, se gasta y pierdes el turno. Uno ya conocido vuelve a tu mochila y no pasa ningún turno.',
  mindVisionRule:
    'Mientras tienes el efecto {effect}, todos los monstruos del piso, y cualquier {shopkeeper}, cuentan como a la vista para estos pergaminos: {list}',
  rageMeans:
    'El efecto {effect} no les impide ver: lo único que hace es que dejen de evitar las trampas y otras casillas peligrosas al moverse.',
  labFloors: 'En los pisos {floors} suele haber un {room}.',
  foundSplit:
    'alrededor del {lab} en pisos normales que suelen tener laboratorio, alrededor del {other} en los demás pisos normales',
  foundEven: 'pisos normales, alrededor del {chance}',
  quotaFloorTitle: 'Probabilidad de que a un piso le toque una de las unidades reservadas:',
  upgradeMayStrip:
    'Mejorar un objeto que tiene un encantamiento o un glifo puede quitárselo. Probabilidades: {page}',
  potionRulesTitle: 'Reglas de todas las pociones',
  scrollRulesTitle: 'Reglas de todos los pergaminos',
  potionRiskTitle: 'Beber una poción sin identificar',
  scrollRiskTitle: 'Leer un pergamino sin identificar',
  riskWhat: 'Qué pasa',
  riskShare: 'Proporción',
  potionRiskNote:
    'Las proporciones son entre las pociones generadas al azar; las reservadas, como la {strength}, no cuentan. Los tipos que ya conoces no pueden ser la poción desconocida, así que las proporciones cambian.',
  scrollRiskNote:
    'Las proporciones son entre los pergaminos generados al azar; los reservados, como el {upgrade}, no cuentan. Las filas se solapan. Los tipos que ya conoces no pueden ser el pergamino desconocido, así que las proporciones cambian.',
  riskToxic: 'Gas tóxico a tus pies: {potion}',
  riskParalytic: 'Gas paralizante a tus pies: {potion}',
  riskFlame: 'Te prendes fuego: {potion}',
  riskFrost: 'Te congelas: {potion}',
  riskSafe: 'Nada perjudicial',
  riskChallenge: 'Los monstruos del piso vienen hacia ti: {scroll}',
  riskBlind: 'Sufres ceguera (los monstruos a la vista reciben daño): {scroll}',
  riskTeleport: 'Apareces en otro lugar del piso: {scroll}',
  riskPick: 'Tienes que elegir un objeto; si renuncias y confirmas, se desperdicia: {scroll}',
  riskShop: 'Un tendero a la vista se va y la mercancía desaparece: {scroll}',
  inGas: 'dentro de su gas',
  inFire: 'en el fuego que provoca',
  ordinaryFloors: 'Un piso normal es el que no es piso de jefe ni tiene tienda.',
  potionShopkeeper:
    'Si rompes una de estas pociones contra un {shopkeeper}, este se va y la mercancía desaparece: {list}',
} satisfies WikiTranslation<typeof en>;
