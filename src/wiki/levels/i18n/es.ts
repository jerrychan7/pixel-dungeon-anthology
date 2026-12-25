import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    'Las cifras de las salas y de la partida completa salen de {runs} partidas generadas; la probabilidad en un piso es la de que haya al menos uno. Cuentan los objetos de las salas, del suelo y de las tiendas, no el botín de los monstruos, lo que se encuentra en la hierba alta ni el arma que lleva una estatua animada.',
  region: {
    '5': 'Alcantarillas',
    '10': 'Prisión',
    '15': 'Cuevas',
    '20': 'Metrópolis de los enanos',
    '26': 'Pasillos demoníacos',
  },
  bossFloor: 'Piso de jefe: {boss}',
  shopFloor: 'En este piso hay una tienda.',
  lastFloor: 'El último piso. No hay monstruos.',
  monsters: 'Monstruos',
  startCount: 'Número de monstruos',
  variant:
    'Un monstruo que aparece como reemplazo tiene una probabilidad del {chance} de ser su variante rara.',
  always: 'Siempre en este piso:',
  maybe:
    'Repartidos según las reglas de generación. No se cuentan el botín al azar ni las tiendas.',
  food: 'En cada piso normal se genera una ración de comida o una empanada (en el desafío “A dieta”, oro en su lugar).',
  people: 'Personajes:',
  feeling: {
    CHASM: 'Piso de abismos',
    WATER: 'Piso inundado',
    GRASS: 'Piso cubierto de hierba',
  },
  feelings:
    'Salvo en el primer piso y en los pisos de jefe, cada piso tiene una probabilidad del {chance} de cada distribución especial (nunca la de abismos justo antes de un jefe; en el piso {depth} solo la de abismos tiene efecto):',
  view: 'Distancia de visión',
  viewCells: { one: '{n} casilla', other: '{n} casillas' },
  sale: 'En venta',
  item: 'Objeto',
  saleRandom:
    'Además, pociones al azar ×{potions} y pergaminos al azar ×{scrolls}. Sin identificar: poción, {potion}; pergamino, {scroll}. Una vez identificados, el precio depende del tipo: pociones, {potionKnown}; pergaminos, {scrollKnown}.',
  traps: 'Trampas y terreno',
  trapsIntro:
    'La mayoría de las trampas empiezan ocultas. Cada trampa funciona una sola vez. Las criaturas que vuelan no activan las trampas, y los monstruos no activan las ocultas. Un objeto lanzado sobre una trampa la activa.',
  trap: {
    ToxicTrap:
      'Libera gas tóxico, que se extiende y causa daño cada turno a todas las criaturas que estén dentro y no sean inmunes. El daño crece con la vida máxima y con el piso. Una puerta cerrada contiene el gas.',
    FireTrap: 'Provoca un incendio. Quien esté dentro arde durante un máximo de {turns} turnos.',
    ParalyticTrap:
      'Libera gas paralizante. Toda criatura que esté dentro y no sea inmune sufre parálisis; cada turno en el gas la renueva a {turns} turnos.',
    PoisonTrap: 'Envenena a quien la pisa.',
    AlarmTrap:
      'Despierta a los monstruos del piso y los atrae hacia la trampa. Las estatuas animadas no se mueven.',
    LightningTrap:
      'Quita el {share} de tu vida actual. Cada una de tus varitas que no esté llena gana una carga.',
    GrippingTrap:
      'Provoca sangrado y lisia durante {turns} turnos. La armadura reduce el sangrado.',
    SummoningTrap:
      'Invoca monstruos alrededor de la trampa: {counts}. No hace nada en los pisos de jefe.',
  },
  gasNote:
    'Por piso: daño del gas tóxico por turno (para un guerrero con un nivel igual al número del piso), turnos de veneno y sangrado sin armadura.',
  chasm:
    'Si el héroe cae, llega al piso siguiente, pierde el {share} de la vida máxima y la caída lo lisia. Los monstruos que caen simplemente desaparecen.',
  highGrass:
    'Se convierte en hierba cuando alguien la pisa o le cae un objeto encima. Probabilidad de semilla: {seed}; de gota de rocío: {dew}. El {ring} aumenta ambas; un anillo de nivel negativo las anula, igual que el desafío “Tierra estéril”. Además, la guardabosques consigue aquí piel de roble.',
  roomsNote:
    'Estas son las salas especiales. Un piso puede tener varias; cada tipo aparece como máximo una vez por piso.',
  room: {
    SHOP: 'El tendero vende la mercancía expuesta en el suelo y compra tus objetos.',
    BLACKSMITH:
      'La forja del herrero, rodeada de trampas de fuego, con armas o armaduras por el suelo.',
    TREASURY:
      'Oro alrededor de una estatua. En el {chest} de las salas del tesoro está en cofres, y entonces uno de ellos siempre es un mímico.',
    ARMORY: 'Armas, armaduras o bombas.',
    LIBRARY: 'Estanterías, estatuas y pergaminos.',
    LABORATORY: 'Una olla de alquimia y pociones.',
    VAULT:
      'Una varita o un anillo. Puede estar sobre un pedestal, en un cofre cerrado con llave o a elegir entre dos cofres de cristal: {each} cada caso.',
    TRAPS:
      'Entre tú y el premio: trampas de gas tóxico ({toxic}), trampas de gas paralizante ({paralytic}) o un abismo ({chasm}); en el piso anterior a un jefe, las trampas de invocación sustituyen al abismo. El premio está en un cofre con una probabilidad del {chest}.',
    STORAGE: 'Provisiones variadas.',
    MAGIC_WELL: 'Un pozo con una de tres aguas mágicas. Funciona una sola vez.',
    GARDEN:
      'Hierba alta. El {jar} de los jardines tiene un {honeypot}; los demás tienen plantas de esta semilla: {sungrass}.',
    CRYPT: 'Una tumba con una armadura. Al abrirla sale un {wraith} o varios.',
    STATUE:
      'Una fila de estatuas y una estatua animada que guarda su arma. Mátala para conseguir el arma.',
    POOL: 'Una sala inundada con pirañas y, al otro lado, un premio sobre un pedestal, que está en un cofre con una probabilidad del {chest}.',
    RAT_KING: 'El tesoro de cofres del rey rata. Uno de ellos es un mímico.',
    WEAK_FLOOR:
      'Aproximadamente la mitad es abismo. Si saltas o caes aquí, normalmente vas a parar a una sala con foso del piso siguiente.',
    PIT: 'Donde aterrizas al caer por un suelo frágil. Los restos de huesos tienen la llave y algo de botín; si hay algo maldito en él, sale un espectro.',
    ALTAR:
      'Un fuego sacrificial sobre una plataforma rodeada de abismo (de hierba alta en el piso anterior a un jefe). Una criatura que entra en el fuego queda marcada; morir con la marca es un sacrificio. Con suficientes sacrificios se consigue una recompensa.',
  },
  door: {
    LOCKED: 'Puerta cerrada con llave.',
    BARRICADE: 'El paso está bloqueado por una barricada o una estantería.',
    HIDDEN: 'Puerta secreta; hay que buscar para encontrarla.',
    PLAIN: 'Puerta normal, que puede ser secreta.',
    OPEN: 'Puerta normal, nunca secreta.',
    ALTAR: 'Solo hay puerta si al lado hay una sala normal ({chance}); puede ser secreta.',
    PIT: 'Cerrada desde fuera. La {key} está en los restos de huesos de dentro, para que pueda salir quien haya caído.',
  },
  provided: 'En este piso hay además una {item}.',
  vaultKey: 'Para los cofres hace falta además la {key}, que está en este piso.',
  floorsSeen:
    'Pisos: {floors}; probabilidad en cada uno: {chance}; al menos una vez por partida: {game}.',
  contents: 'Contenido',
  kindColumn: 'Tipo',
  inRoom: 'En la sala',
  kind: {
    weapons: 'Armas',
    armor: 'Armaduras',
    potions: 'Pociones',
    scrolls: 'Pergaminos',
    wands: 'Varitas',
    rings: 'Anillos',
    food: 'Comida',
  },
  piles: 'Montones de objetos: {count}.',
  creatures: 'Dentro:',
  count: 'Cantidad: {count}.',
  containers: 'Recipientes:',
  heap: {
    CHEST: 'Cofre',
    MIMIC: 'Mímico',
    TOMB: 'Tumba',
    SKELETON: 'Restos de huesos',
    LOCKED_CHEST: 'Cofre cerrado con llave',
    CRYSTAL_CHEST: 'Cofres de cristal',
  },
  water: {
    health:
      'Al beber: recuperas toda la vida; terminan el veneno, la cojera, la debilidad y el sangrado; se eliminan las maldiciones de los objetos que llevas puestos y desaparece el hambre. Si echas dentro el {vial}, se llena.',
    awareness:
      'Al beber: se identifican el arma, la armadura y los anillos que llevas puestos, sabes qué objetos de los que llevas están malditos, se descubren los secretos del piso y percibes los objetos durante {turns} turnos. Un objeto que eches dentro se identifica.',
    transmutation:
      'Al beber: tu héroe se disfraza durante {turns} turnos. Un objeto que eches dentro se convierte en otro de su tipo: arma, pergamino, poción, anillo, varita o semilla. Las mejoras se conservan (una varita no conserva la penalización).',
  },
  swapColumn: 'Echas',
  resultColumn: 'Recibes',
  swapNote:
    'La {sword} y las armas arrojadizas no cambian. El {upgrade} y el {enchant} se convierten el uno en el otro; la {strength} se convierte en {might}.',
  altarNeed: 'Experiencia por ofrecer',
  altarWorth:
    'Cada monstruo sacrificado cuenta como {times} veces su experiencia. Si tu nivel es tan alto que el monstruo ya no te da experiencia, no cuenta nada. La marca dura {turns} turnos y se renueva mientras sigues en el fuego, y mientras hay algo en el fuego los demás monstruos se acercan. También cuenta si tu propio héroe muere con la marca.',
  altarReward: 'Recompensa: {item}.',
  altarMark:
    'La marca se consigue al ponerse en el fuego, y el héroe marcado la pasa a lo que golpee cuerpo a cuerpo (también con las manos vacías) o con un arma arrojadiza, pero no al disparar una varita. Ver {mark}.',
  altarAfter:
    'Después de la recompensa, el fuego se apaga y ya no marca nada más. Las marcas que siguen activas funcionan igual: cada monstruo marcado que muere y todavía te da experiencia supone un {item} más. Si cargas una partida o sales del piso después de la recompensa, un pergamino posterior ya no cae aquí y normalmente no se puede alcanzar.',
  respawnTitle: 'Monstruos nuevos y la noche',
  respawn:
    'Cada {day} turnos, la mazmorra revisa el piso: si hay menos monstruos que su límite, aparece uno más en una sala normal, fuera de tu vista, y deambula. El límite se elige de nuevo en cada revisión, en el mismo intervalo que el número de monstruos del piso. Los monstruos de las salas especiales y los personajes cuentan para el límite.',
  respawnNone: 'En estos pisos no aparecen monstruos nuevos: {floors}.',
  night:
    'Cada vez que entras en un piso, también al continuar una partida guardada, se decide si es de noche: lo es cuando el reloj de tu dispositivo marca antes de las {hour} de la mañana, y sigue así mientras estás en ese piso. De noche la revisión se hace cada {night} turnos, recibes un aviso al entrar en un piso sin jefe, los monstruos que matas cuentan además para una de las medallas y la superficie a la que regresas se muestra de noche.',
  respawnAmulet:
    'Cuando tienes el {amulet}, el intervalo de la noche se aplica a cualquier hora, y los monstruos nuevos van hacia donde estás.',
  torch: 'Con una antorcha encendida, tu distancia de visión es de al menos {cells} casillas.',
  usualView:
    'Sin el desafío “{challenge}”, la distancia de visión es de {cells} casillas en la mayoría de los pisos; los pisos donde es menor lo indican.',
  questSure: '{npc}: aparece una vez por partida, en uno de los pisos {floors}.',
  questMostly:
    '{npc}: aparece como máximo en uno de los pisos {floors}; está en el {chance} de las partidas.',
  noSpawn:
    'En este piso no se colocan la comida ni los demás objetos que recibe un piso normal. Los que tocaban aquí se pierden.',
  floorsMostly: 'Mucho más frecuente en estos pisos: {floors} ({chance}).',
  goods: 'La mercancía y los precios están en cada piso con tienda: {floors}.',
  dewVial: '{item}: exactamente uno por partida, en uno de los pisos {floors}.',
  bossExit: 'La salida está cerrada con llave; el jefe suelta la {key} que la abre.',
  priceHead: 'Precio (sin identificar / identificado)',
  mustHave:
    'Los almacenes, las salas con foso, las salas de trampas y los estanques pueden contener cosas que el piso tiene que colocar (llaves, comida, pociones de fuerza, pergaminos de mejora, etc.); las bibliotecas, solo sus pergaminos; los laboratorios, solo sus pociones.',
  shopPeople: 'Dentro: {keeper}; en el piso {depth}, {imp}.',
  gardenShadows: 'Si no hay enemigos a la vista, estar en la luz te da el efecto {shadows}.',
  rulesTitle: 'Reglas comunes',
  floorsColumn: 'Pisos',
  regionColumn: 'Región',
  totalsNote:
    'Número medio de pergaminos de encantamiento generados en cada región, según las partidas de la muestra.',
  startNote:
    'El número de monstruos es cuántos hay cuando llegas, sin contar las salas especiales. Los que mueren se reponen poco a poco.',
  variantNames: 'Variantes raras: {names}',
  trapFloors: 'Pisos: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Una puerta cerrada con llave se abre con la {key} que hay en el mismo piso.',
    door: 'Probabilidad de puerta secreta: ninguna en el piso {first}, sube de {early} a {last} en los pisos {rising} y es del {later} a partir del piso {fixed}. La tienda del piso {depth} nunca tiene una.',
    barricade:
      'Las barricadas y las estanterías se pueden quemar: en el mismo piso se coloca una {item}.',
  },
  usualFloors: 'Salvo que una sala diga otra cosa, puede aparecer en los pisos {floors}.',
  floorsUsual: 'Probabilidad por piso: {chance}; al menos una vez por partida: {game}.',
  quantity: 'Cantidad',
  from: {
    fireTrap: 'Trampa de fuego',
    paralyticTrap: 'Trampa de gas paralizante',
    fire: 'Fuego',
    paralyticGas: 'Gas paralizante',
    confusionGas: 'Gas de confusión',
    freezing: 'Congelación',
    web: 'Telaraña',
    regrowth: 'Vegetación que rebrota',
    foliage: 'La luz de un jardín',
    sacrificialFire: 'Fuego sacrificial',
    poisonTrap: 'Trampa de dardo envenenado',
    grippingTrap: 'Trampa atrapadora',
    chasm: 'Caer a un abismo',
    highGrass: 'Pisar hierba alta',
    wardenOnly: 'Solo guardabosques',
    transmutationWell: 'Pozo de la Transmutación',
  },
} satisfies WikiTranslation<typeof en>;
