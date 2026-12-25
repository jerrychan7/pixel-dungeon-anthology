import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Las cuatro clases',
  classColumn: 'Clase',
  health: 'Vida',
  strength: 'Fuerza',
  weapon: 'Arma',
  carried: 'Otros objetos',
  quickslot: 'Acceso rápido',
  known: 'Identificado desde el inicio',
  unlock: 'Desbloqueo',
  none: 'nada',
  always: 'disponible',
  unlockShort: 'tras derrotar al {boss}',
  quantity: '{item} × {n}',
  common:
    'Todas las clases empiezan además con una {armor} (puesta), una {food} y un {keyring}. Todo el equipo inicial está identificado.',
  unlockHuntress:
    'La clase {huntress} está bloqueada hasta que se derrota al {boss} (piso {depth}) una vez, en cualquier partida y con cualquier clase.',
  traits: 'Rasgos de clase',
  quoted: '“{text}”',
  warrior1: 'La fuerza inicial es {str}; las demás clases empiezan con {base}.',
  warrior2: 'La {sword} se puede reforjar: ver {upgrading}.',
  warrior3:
    'Al lanzar, la precisión se calcula como si el arma exigiera {points} de fuerza más. No afecta al daño ni al tiempo de lanzamiento.',
  warrior4: 'Comer cualquier alimento recupera además hasta {heal} de vida.',
  warrior5: 'La {potion} está identificada desde el principio.',
  mage1: 'La {wand} se puede desencantar: ver {upgrading}.',
  mage2:
    'Con la clase mago, solo las varitas mejoradas se recargan más rápido: el tiempo de una carga es de {base} turnos dividido entre la raíz cuadrada del nivel de la varita más uno. Una varita sin mejorar se recarga exactamente igual de rápido que con cualquier otra clase, incluida la varita inicial, aunque el texto del juego no lo dice. Una varita rota cuenta como sin mejorar.',
  chargeLevel: 'Nivel de la varita',
  chargeMage: 'Mago: turnos por carga',
  chargeOther: 'Otras clases',
  mage3:
    'Comer cualquier alimento restaura {charge} de carga a cada varita que llevas, tanto equipada como en la mochila.',
  mage4:
    'Solo un mago puede equipar una varita como arma. No tiene requisito de fuerza; para su daño cuerpo a cuerpo, ver {wands}.',
  mage5: 'El {scroll} está identificado desde el principio.',
  rogue1: 'El anillo inicial es el {ring} +{level}, que ya está puesto.',
  rogue2: 'Al ponerte un anillo de un tipo desconocido se revela su tipo, no su nivel.',
  rogue3:
    'Cada punto de fuerza por encima de lo que exige la armadura puesta suma {bonus} de evasión. Funciona con cualquier armadura; una más ligera simplemente deja más puntos de fuerza en exceso. El texto del juego solo habla de armaduras ligeras.',
  rogue4:
    'La probabilidad de detectar una casilla oculta al caminar es mayor: {low} en el nivel {first} y {high} desde el nivel {last}, frente a {otherLow} y {otherHigh} de las demás clases. Tras cargar una partida guardada se calcula como si estuvieras en el nivel {first}; ver {noticing}.',
  rogue5: 'El hambre aumenta una vez cada {rogue} turnos en lugar de cada {other}. Ver {hunger}.',
  rogue6: 'El {scroll} está identificado desde el principio.',
  huntress1: 'La vida inicial es de {health} en lugar de {base}.',
  huntress2:
    'El {boomerang} regresa después de lanzarlo y, a diferencia de las demás armas arrojadizas, se puede mejorar.',
  huntress3:
    'La fuerza en exceso aumenta el daño de las armas arrojadizas y no el de las armas cuerpo a cuerpo, al revés que en las demás clases. Al lanzar, la precisión y la velocidad se calculan además como si el arma exigiera {points} de fuerza menos.',
  huntress4:
    'Una gota de rocío cura {extra} de vida más: {near} en los pisos {first} a {every} y {far} desde el piso {from}, donde las demás clases recuperan {otherNear} y {otherFar}.',
  huntress5:
    'Los monstruos que están exactamente a {distance} casillas se ven incluso a través de las paredes.',
  throwEquip:
    'Las clases {rogue} y {huntress} también pueden equipar armas arrojadizas en la ranura de arma; las demás clases no.',
  armorTitle: 'Habilidad de armadura',
  armorFrom: 'La habilidad pertenece a la {armor}.',
  subclassTitle: 'Subclases y Tomo de Maestría',
  tomeWhere:
    'La subclase se obtiene al leer el {tome}; cada clase tiene dos para elegir. Lo suelta el {tengu}, jefe del piso {depth}, con la excepción que se indica abajo.',
  tomeBadge: 'Al recoger un tomo por primera vez se consigue la medalla de maestría de la clase.',
  choices: 'Subclases: {first}, {second}.',
  gladiator:
    'Solo cuentan los golpes con un arma cuerpo a cuerpo (no con las manos vacías, varitas ni armas arrojadizas). A partir del golpe número {from} de un combo, cada golpe añade una parte de su daño tras la armadura: {bonus} al principio y {step} más por cada golpe siguiente. El combo se rompe si el siguiente golpe llega demasiado tarde. Ver {combo}.',
  berserkerFury:
    'Si al perder vida te queda un {share} de tu vida máxima o menos, recibes el efecto {fury}: daño × {factor}, tanto con armas cuerpo a cuerpo como con las manos vacías y armas arrojadizas, hasta que la vida vuelva a superar el {share}. También lo recibes si eliges esta subclase con un {share} o menos, o si la vida que cuesta el salto heroico te deja en ese punto.',
  berserkerSpeed:
    'Con al menos {from} criaturas en las casillas contiguas, aliados incluidos (el texto del juego dice enemigos), los ataques cuerpo a cuerpo son más rápidos: tardan un {two} menos con {from}, un {each} menos por cada una más y un {eight} menos con las ocho casillas ocupadas. Los lanzamientos no cambian. Ver {speed}.',
  warlock:
    'Se activa cada vez que ganas experiencia, también la de la {experience}; el texto del juego dice que tras matar a un enemigo, pero una muerte que no da experiencia no hace nada. Restaura {min} de vida en los pisos {first} a {every}, {step} más cada {every} pisos a partir de ahí, {max} desde el piso {from}, y hace retroceder el hambre {hunger} turnos.',
  battlemage:
    'Necesita una varita en la ranura de arma. Un golpe que causa daño primero le restaura {charge} de carga y después suma sus cargas actuales al daño: desde {empty} con la varita vacía hasta el máximo de cargas de la varita ({cap} en la varita inicial, como máximo {most} tras mejorarla). Una varita con la carga completa no gana carga y, si está mejorada, pierde un punto de durabilidad.',
  battlemageMark:
    'Un lanzamiento que acierta también marca al objetivo, igual que con la subclase {sniper}.',
  assassin:
    'Los ataques cuerpo a cuerpo (también con las manos vacías) y las armas arrojadizas causan daño extra a un monstruo que no te ha detectado, y un golpe más fuerte puede añadir más: por ejemplo, un golpe que iba a causar {damage} de daño recibe entre {min} y {max} más. Los disparos de varita no reciben este extra. Tampoco se aplica a: {exempt}. Ver {surprise}.',
  freerunnerSpeed:
    'Si no te mueres de hambre y tu fuerza alcanza para tu armadura, te mueves a {speed} veces la velocidad normal.',
  freerunnerEvasion:
    'Con las mismas condiciones, la evasión es × {evasion} mientras vas de camino a algún sitio, incluido al acercarte para atacar o recoger algo. Si recibes un golpe, dejas de caminar y pierdes la bonificación hasta que vuelvas a caminar. Sin moverte, o al atacar desde donde estás, no la recibes.',
  sniper:
    'Las armas arrojadizas ignoran la armadura del objetivo. Un lanzamiento que acierta marca al objetivo durante {mark} veces el tiempo de ataque habitual del arma; si tu siguiente lanzamiento es contra el objetivo marcado, tarda el {half} del tiempo habitual. Tu siguiente lanzamiento contra cualquier criatura consume la marca anterior. Los ataques cuerpo a cuerpo, incluidas las cuchillas espectrales, no ganan nada.',
  wardenBark:
    'Al pisar hierba alta o una planta recibes el efecto {barkskin} con un valor de un tercio de tu vida máxima (redondeado hacia abajo); se suma a la armadura y baja en uno cada turno.',
  wardenLoot:
    'Cada vez que se activa una planta, sea quien sea o lo que sea que la active, puede dejar una semilla ({seed}) y una gota de rocío ({dew}). La hierba alta no da nada extra.',
  allTitle: 'Común a todos los héroes',
  growth:
    'Cada nivel aumenta la vida máxima, la precisión y la evasión, pero no la fuerza. Para las cantidades y la experiencia que pide cada nivel, ver {levels}.',
  cap: 'No hay nivel máximo. Cuando superas el nivel {limit}, ningún monstruo da ya experiencia; la {experience} todavía te sube un nivel.',
  searching:
    'Buscar revisa las casillas que están a una distancia de hasta {distance} y siempre encuentra lo que haya oculto en ellas. Tarda {turns} turnos si no se encuentra nada; cuando hay algo, puede tardar {long}: la probabilidad es del {low} en el nivel {first} y del {high} desde el nivel {last} ({rogueLow} y {rogueHigh} para la clase {rogue}). El {ring} cambia la distancia. Para detectar cosas al caminar, ver {noticing}.',
  regeneration:
    'Recuperas {health} de vida cada {turns} turnos, salvo si te mueres de hambre. Ver {regen}.',
  strengthLinks: 'Fuerza: la {potion} la aumenta; ver {short} y {damage}.',
  lowStrength: 'la fuerza insuficiente',
  spareStrength: 'tu daño',
  comboLink: 'la tabla de combos',
  armorShared: 'Común a todas las habilidades de armadura',
  armorKit: 'La armadura de clase se hace con el {kit} que suelta el {king} en el piso {depth}.',
  upgradingSection: '“Mejorar objetos”',
  noticingSection: '“Detectar cosas ocultas”',
  levelsSection: '“Experiencia y niveles del héroe”',
  wandsLink: 'la página de varitas',
} satisfies WikiTranslation<typeof en>;
