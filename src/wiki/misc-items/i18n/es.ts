import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'El hambre se comprueba al empezar la partida y después cada {interval} turnos ({rogue}: {rogueInterval}), y cada comprobación suma {step}. Tienes hambre al llegar a {hungry} y te mueres de hambre al llegar a {starving}. Mientras te mueres de hambre, cada comprobación tiene una probabilidad del {chance} de quitarte {damage} de vida.',
  eating: 'Comer cualquier alimento lleva {eat} turnos.',
  seeds: {
    title: 'Semillas y sus plantas',
    use: 'Para que crezca su planta, lanza una semilla o plántala a tus pies, lo que lleva {turns} turno. La planta nueva no se activa enseguida, aunque tenga encima una criatura o estés tú: después algo tiene que pisar o caer en esa casilla. Actúa una sola vez, cuando la toca un objeto o una criatura que camina por el suelo, y luego se marchita. Las criaturas que levitan o vuelan pasan por encima.',
    alchemy:
      'Pon al menos tres semillas en una {pot} para obtener una poción. La probabilidad de que salga una poción al azar es de una entre el número de semillas ({random} con tres); si no, el tipo se elige en proporción a cuántas semillas de cada clase hayas puesto.',
    grass:
      'Sin un {ring}, al pisotear la {grass} cae una semilla al azar con una probabilidad del {chance}. Un anillo mejorado la aumenta; con uno degradado no caen ni semillas ni rocío. En el desafío “{noHerbalism}” no cae nada.',
    warden:
      'Para la {warden}, pisar una planta da el efecto {barkskin} con una intensidad de un tercio de la vida máxima (redondeando hacia abajo), y una planta que se marchita puede dejar una semilla ({seed}) o una gota de rocío ({dew}). Pisotear la {grass} también da el efecto {barkskin} con la misma intensidad.',
    common:
      'Una semilla se vende por {price} de oro. Una semilla al azar es de un tipo concreto con una probabilidad del {chance} (nunca es la {rotberry}) y en un piso normal encuentras un tipo concreto aproximadamente el {found} de las veces.',
    shop: 'Si el fuego, el frío o el gas de una planta alcanza a un {shopkeeper}, se marcha y la mercancía desaparece.',
  },
  restores: 'Hambre que quita',
  points: '{points}',
  warriorMage:
    'Comer cualquiera de los alimentos de esta lista además cura {heal} de vida al {warrior} y da una carga a cada una de las varitas del {mage}.',
  perFloor:
    'En cada piso normal hay un alimento y la probabilidad de que ese alimento sea de este tipo es del {chance}. La probabilidad de encontrarlo que figura arriba se calcula a partir de muchas partidas generadas, así que puede diferir un poco. En el desafío “{noFood}” el alimento se convierte en oro.',
  alchemy:
    'Tres semillas de este tipo en una {pot} dan una {potion} con una probabilidad del {chance}.',
  alchemyRotberry:
    'Una semilla de este tipo con otras dos semillas en una {pot} da una {potion} con una probabilidad del {chance}. Es un objeto de misión: si se gasta en una poción, la misión ya no se puede completar.',
  startsWith: 'Todos los héroes empiezan la partida con este objeto.',
  unsellable: 'No se puede vender: {list}.',
  kept: 'Se conserva al revivir con un {ankh}: {list}.',
  poisonByDepth: 'Daño del veneno según el piso:',
  poisonByHealth: 'Daño del veneno según tu vida máxima:',
  head: {
    effect: 'Qué ocurre',
    maxHealth: 'Vida máxima',
    pile: 'Oro de un montón',
    healed: 'Vida curada',
    drops: 'Gotas en el frasco',
    healedShare: 'Cura (parte de la vida máxima)',
    class: 'Clase',
    ways: 'Elige una de',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nada más',
    upTo: '{buff}, hasta {turns}',
    heal: 'Cura un {percent} de la vida máxima',
    cure: 'Elimina: {list}',
    barkskin: '{buff} (intensidad: {percent} de la vida máxima; baja cada turno)',
  },
  rules: 'Reglas generales',
  found: {
    normal: 'pisos normales',
    depth: 'piso {list}',
    depths: 'pisos {list}',
    others: 'otros pisos',
    about: '{where}: alrededor del {chance}',
    sure: '{where}: siempre',
  },
  bagSlot: 'Una bolsa ocupa además un espacio de tu mochila.',
  slots: 'Espacios',
  holds: 'Admite: {list}.',
  byHealthPoison: 'dura más cuanta más vida máxima',
  byHealthBarkskin: 'la intensidad depende de la vida máxima',
  byDepth: 'dura más en pisos profundos',
  bombSurvivor: 'si sobrevive a la explosión',
  tomeFury: 'al elegir frenético con muy poca vida',
  untilMoved: 'mientras no haya movimiento',
  wardenAnyPlant: 'la guardabosques al pisar cualquier planta',
  ChargrilledMeat: {
    '1': 'Se obtiene al quemar la {meat}: si está en el fuego, siempre se asa. Mientras tienes el efecto {burning}, cada turno se elige al azar un objeto de tu mochila (no de dentro de una bolsa) y la carne solo se asa si sale elegida.',
  },
  OverpricedRation: {
    '1': 'En el desafío “{noFood}”, la tienda ofrece oro en su lugar.',
  },
  FrozenCarpaccio: {
    '1': 'Se obtiene al congelar la {meat}: si está en un frío helador, siempre se congela. Cuando recibes el efecto {frost}, se elige al azar un objeto de tu mochila (no de dentro de una bolsa) y la carne solo se congela si sale elegida.',
  },
  MysteryMeat: {
    '1': 'Comerla cruda puede hacerte daño. Si la quemas obtienes {grilled} y si la congelas, {carpaccio}; ninguno de esos dos alimentos es dañino.',
  },
  Firebloom: {
    Seed: {
      '1': 'Prende fuego a su casilla y la criatura que esté allí recibe el efecto {burning} durante un máximo de {burnTurns} turnos. El fuego se extiende a lo que puede arder.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Congela su casilla y las casillas de alrededor que no bloquean la vista ({cells} como máximo): las criaturas que estén allí reciben el efecto {frost} durante {frostTurns} turnos, o hasta que reciban daño. También apaga el fuego y convierte la {meat} del suelo en {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'La criatura que la pisa recibe el efecto {poisoned}. Un objeto solo la marchita.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Cuando una criatura la pisa, suelta una nube que se extiende; quien esté dentro recibe el efecto {vertigo} durante {vertigoTurns} turnos. Un objeto no activa la nube.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'La criatura que la pisa recibe el efecto {herbal}: recupera un {healPercent} de la vida máxima cada {every} turnos, hasta que se mueve o tiene la vida completa.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'La criatura que la pisa recibe el efecto {herbalArmor}, que dura mientras no se mueve. En el héroe absorbe daño de ataques, hasta un total de un {blockPercent} de la vida máxima; no detiene el veneno ni el fuego y a los monstruos no les sirve de nada.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teletransporta a la criatura que la pisa a un lugar al azar del mismo piso. También funciona con monstruos.',
      '2': 'En estos sitios no se teletransporta nada: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} y el último piso.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Objeto de misión para el {wandmaker}: llévale la semilla a cambio de una varita. Al recogerla, todos los monstruos del piso vienen hacia ti.',
      '2': 'La planta ya crecida suelta gas tóxico y vuelve a soltar su semilla, y la criatura que la tocó recibe el efecto {roots} durante {rootsTurns} turnos.',
    },
  },
  IronKey: {
    '1': 'Abre una puerta cerrada con llave del piso donde la encontraste. Está en el mismo piso que la puerta de una de estas salas: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} o {armory}; la del {pit} está entre los restos y te permite salir.',
    '2': 'La puerta de la arena del jefe en el {floor10} también está cerrada con llave; la llave está en un cofre de la sala anterior a la arena.',
  },
  GoldenKey: {
    '1': 'Abre un cofre cerrado con llave o un cofre de cristal del mismo piso. Solo aparece cuando una {vault} contiene un cofre cerrado con llave o cofres de cristal; a veces el premio está sin más en un pedestal. Con dos cofres de cristal sigue habiendo una sola llave, así que consigues uno de los dos.',
  },
  SkeletonKey: {
    '1': 'La suelta un jefe; abre la bajada cerrada en el piso del jefe.',
  },
  Keyring: {
    '1': 'Las llaves se guardan en él solas.',
    '2': 'Al revivir con un {ankh}, pierdes el llavero y todas las llaves que contiene.',
  },
  ScrollHolder: {
    '1': 'Los pergaminos que contiene no se queman cuando te prendes fuego.',
    '2': 'En el desafío “{noScrolls}”, la tienda ofrece oro en su lugar.',
  },
  SeedPouch: {
    '1': 'Al comprarla, las semillas que ya llevas pasan a ella y las nuevas se guardan en ella solas.',
    '2': 'En el desafío “{noHerbalism}”, la tienda ofrece oro en su lugar.',
  },
  WandHolster: {
    '1': 'Las varitas que contiene siguen recargándose.',
  },
  CorpseDust: {
    '1': 'Lo quiere el {wandmaker}, que da a cambio una de dos varitas. Está entre unos restos de huesos del piso.',
    '2': 'Está maldito: al abrir los restos que lo contienen aparece un {wraith}. Si no hay sitio para él, pierdes un {curseDamage} de tu vida actual.',
  },
  PhantomFish: {
    '1': 'Lo quiere el {wandmaker}, que da a cambio una de dos varitas. Está escondido en el agua del piso.',
    '2': 'En vez de entregarlo puedes comértelo para obtener el efecto {invisibility} durante {invisibilityTurns} turnos, pero entonces te quedas sin él.',
  },
  DriedRose: {
    '1': 'La quiere el {ghost}, que da a cambio un arma o una armadura. Una vez aceptada la misión, la suelta una de tus víctimas en ese piso (una {rat}, un {gnoll} o un {crab}), en {maxKills} muertes como máximo.',
  },
  RatSkull: {
    '1': 'Lo quiere el {ghost}, que da a cambio un arma o una armadura. Una vez aceptada la misión, al matar una {rat}, un {gnoll} o un {crab} en ese piso aparece la {fetidRat}, que suelta el cráneo.',
  },
  Pickaxe: {
    '1': 'El {blacksmith} te lo presta para su misión y luego lo recupera. Sirve para extraer oro oscuro de las vetas de las paredes de las cuevas; extraerlo lleva {mineTurns} turnos (incluido recoger el oro) y aumenta el hambre en {mineHunger}.',
    '2': 'Usado como arma causa {damage} de daño y requiere {strength} de fuerza. La otra versión de la misión te pide mancharlo de sangre matando con él un {bat}.',
  },
  DarkGold: {
    '1': 'Cuando el {blacksmith} pida oro oscuro, lleva {wanted} unidades y el {pickaxe}. Se queda con todas, incluso las que sobren. A cambio, el {blacksmith} reforja una vez: eliges dos objetos del mismo tipo, mejora el de mayor nivel y el otro desaparece. Los dos deben estar identificados y no estar malditos ni degradados.',
  },
  DwarfToken: {
    '1': 'Tras aceptar la misión del {imp}, los sueltan los monstruos que indique: {golem} o {monk}. Lleva {golems} para la misión de {golem} o {monks} para la de {monk}.',
    '2': 'La recompensa es un anillo +{rewardLow} o +{rewardHigh} que está maldito. Solo se entrega un token; los demás te los quedas.',
  },
  Amulet: {
    '1': 'Está en el {lastFloor}. Después de recogerlo puedes terminar la partida desde el objeto, o subir de vuelta y salir por las escaleras del primer piso.',
  },
  Ankh: {
    '1': 'Cuando estás a punto de morir, primero se bebe un {vial} lleno; si no, se te pregunta si quieres usar el {ankh}. Vuelves con la vida completa y el hambre a cero, y conservas lo que llevas equipado, los objetos de misión y otros objetos especiales (pero no la {rotberry}). Se pierde todo lo demás: todo el oro, el progreso hacia el siguiente nivel y tus bolsas con todo lo que contienen, así que también se pierden las llaves del {keyring}. Se eliminan las maldiciones de los objetos equipados.',
    '2': 'En un piso normal reapareces en su entrada y sus monstruos se restablecen. Las llaves perdidas con el {keyring} no vuelven a aparecer, así que las puertas y cofres de ese piso que las necesitaban se quedan cerrados. En un piso de jefe, el piso entero se crea de nuevo y empiezas en su entrada.',
  },
  ArmorKit: {
    '1': 'Lo suelta el {king}. Aplicarlo lleva {useTurns} turnos. La nueva armadura de clase conserva el requisito de fuerza, el daño que absorbe y el glifo de la armadura anterior y permite usar tu habilidad de armadura.',
    '2': 'El daño que absorbe se copia tal como está en ese momento: si usas el kit con una armadura rota, la armadura de clase se queda para siempre con ese valor reducido. Repara antes la armadura.',
  },
  Bomb: {
    '1': 'Explota donde cae, daña lo que hay en esa casilla y en las de alrededor, tú incluido, y destruye lo que puede arder. Quienes reciben daño y no mueren reciben el efecto {paralysis} durante {paralysisTurns} turnos. La armadura reduce el daño y, si lo absorbe todo, también se evita el efecto {paralysis}. Si la explosión alcanza a un {shopkeeper}, se marcha y la mercancía desaparece.',
    '2': 'Se encuentran en grupos de {quantity}.',
    '3': 'Se encuentra en una {armory} y también aparece entre los objetos al azar de los pisos normales (en el suelo o en cofres). El daño de abajo es contra una criatura sin armadura.',
  },
  Dewdrop: {
    '1': 'Se recoge al pasar por encima y se usa al momento: te cura. Si tienes la vida completa y llevas un {vial} con hueco, va al frasco.',
  },
  DewVial: {
    '1': 'Aparece exactamente uno por partida, en el suelo de uno de los pisos entre el {firstFloor} y el {vialFloor}. Admite {size} gotas; beberlo lleva {useTurns} turno y lo vacía, y al tener más gotas la curación crece más que en proporción. Cuando está lleno, se bebe solo si estás a punto de morir.',
    '2': 'La cantidad curada se redondea hacia arriba.',
  },
  Gold: {
    '1': 'Al recogerlo se suma a tu dinero. Se gasta en las tiendas.',
  },
  Honeypot: {
    '1': 'Lánzalo o rómpelo para liberar una {bee} que lucha contra los monstruos por ti. Cada vez que actúa pierde un punto de vida, así que no dura.',
    '2': 'Un {garden} tiene uno con una probabilidad del {inGarden}. También aparece entre los objetos al azar de los pisos normales (en el suelo o en cofres).',
  },
  LloydsBeacon: {
    '1': 'Primero fíjala para marcar tu posición, lo que lleva {useTurns} turno; después puedes volver a ese punto, incluso desde otro piso. Al volver se borra la marca y la baliza se puede fijar de nuevo.',
    '2': 'No funciona en los pisos de jefe ni con una criatura a tu lado.',
  },
  TomeOfMastery: {
    '1': 'Al leerlo, tu héroe obtiene una subclase; lleva {turns} turnos y no se puede leer a ciegas. Un segundo tomo permite cambiar a la otra.',
    '2': 'Los héroes que ya han conseguido la medalla de maestría de la clase empiezan con uno. El {tengu} también suelta uno, salvo que tengas la medalla y aún no hayas elegido subclase.',
    '3': 'Si eliges {berserker} con la vida al {furyBelow} o menos, te enfureces al instante.',
  },
  Torch: {
    '1': 'Encenderla lleva {useTurns} turno y da el efecto {light} durante {lightTurns} turnos: ves al menos {viewDistance} casillas. Importa en los pasillos demoníacos, donde cuanto más bajas, menos ves. Hay una en cada piso de esa región, salvo en el piso de la tienda y en el piso del jefe.',
  },
  Weightstone: {
    '1': 'Aplícala a un arma cuerpo a cuerpo o a un búmeran, lo que lleva {useTurns} turnos, y elige: un {accuracy} más de precisión, o ataques que tardan un {delay} menos. También restaura la durabilidad del arma y una nueva elección sustituye a la anterior.',
  },
  grassDew:
    'Sin un {ring}, al pisotear la {grass} cae una gota de rocío con una probabilidad del {chance}. Un anillo mejorado la aumenta; con uno degradado no cae nada. Tampoco cae nada en el desafío “{noHerbalism}”.',
} satisfies WikiTranslation<typeof en>;
