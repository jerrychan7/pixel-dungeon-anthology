import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Arma',
  meleeTitle: 'Armas cuerpo a cuerpo',
  strengthTitle: 'Fuerza necesaria',
  upgradeTitle: 'Mejoras',
  wearTitle: 'Durabilidad',
  foundTitle: 'Hallazgos al azar',
  changeTitle: 'Modificar un arma',
  thrownTitle: 'Armas arrojadizas',
  classTitle: 'Armadura de clase',
  missing: 'Fuerza que falta',
  accuracy: 'Precisión',
  attackTime: 'Turnos por ataque',
  timeFactor: 'Duración del ataque',
  dodge: 'Evasión',
  moveSpeed: 'Velocidad de movimiento',
  spare: 'Exceso de fuerza',
  extraDamage: 'Daño extra por golpe',
  upTo: 'hasta {n}',
  strengthNeed: 'Fuerza necesaria',
  hits: 'Golpes hasta romperse',
  blocks: 'Daño absorbido por golpe',
  blocksGlyph: 'Con un glifo',
  quantity: 'Unidades por montón',
  each: 'Precio de venta por unidad',
  throwTime: 'Turnos por lanzamiento',
  onHit: 'Al acertar',
  getTitle: 'Cómo se consigue',
  sold: 'Tienda del piso {depth}: {price} de oro',
  randomFind: 'Puede aparecer en la mazmorra como arma al azar.',
  randomArmor: 'Puede aparecer en la mazmorra como armadura al azar.',
  rooms: 'Salas',
  source: 'Armadura original',
  madeCell: 'fuerza {str}, absorbe {blocks}',
  weaponShort: 'Un arma que exige más fuerza de la que tienes acierta menos y ataca más despacio.',
  weaponSpare:
    'El exceso de fuerza añade daño al azar a los golpes cuerpo a cuerpo. La cazadora lo recibe en los golpes con armas arrojadizas, no en los de cuerpo a cuerpo.',
  thrownNeed:
    'Al lanzar, el guerrero necesita {warrior} de fuerza más que la indicada para tener la precisión completa. La cazadora necesita {huntress} menos para la precisión y {speed} menos para la velocidad.',
  adjacent: 'Al lanzar contra un enemigo contiguo, la precisión es del {factor} de la normal.',
  thrownLoss:
    'Un arma arrojadiza que acierta se gasta. Si falla, cae al suelo y se puede recoger. El búmeran vuelve en ambos casos.',
  upgradeWeapon:
    'Cada mejora de un arma cuerpo a cuerpo baja en uno su requisito de fuerza y aumenta su daño. Un arma degradada exige más fuerza y causa menos daño.',
  upgradeArmorText:
    'Cada mejora de una armadura baja en uno su requisito de fuerza y le permite absorber más daño.',
  wear: 'Solo se desgasta el equipo mejorado. Los objetos de nivel cero o inferior nunca se rompen. Cada golpe que aciertas con un arma mejorada, y cada golpe que recibes con una armadura mejorada, gasta un uso. Si conoces el nivel de un objeto, se te avisa cuando está a punto de romperse y cuando se rompe; si no conoces su nivel, no hay ningún aviso.',
  brokenEffect:
    'Un objeto roto funciona en combate como uno de nivel cero. Su requisito de fuerza no cambia y se vende por la mitad.',
  identifyWeapon: 'El nivel de un arma sin identificar se conoce tras acertar {hits} golpes.',
  identifyArmor:
    'El nivel de una armadura sin identificar se conoce tras recibir {hits} golpes con ella puesta.',
  cursed:
    'Un objeto maldito no se puede quitar y, cuando sabes que está maldito, se vende por la mitad.',
  enchantedPrice:
    'Un arma encantada o una armadura con glifo se vende por el {factor} del precio indicado.',
  shopRule:
    'Los precios de venta son para objetos sin maldición. Las tiendas cobran más cuanto más abajo están.',
  stone:
    'La {stone} equilibra un arma de una de dos formas: con “Velocidad”, los ataques tardan el {time} del tiempo normal; con “Puntería”, la precisión es del {accuracy}.',
  rogueSpare:
    'Para un pícaro, cada punto de fuerza en exceso ayuda a esquivar tanto como {levels} subida de nivel.',
  armorShort:
    'Una armadura que exige más fuerza de la que tienes hace que esquives peor y te muevas más despacio.',
  classMade:
    'La armadura de clase se crea al usar el {kit}, que suelta el {king}, en cualquier armadura. Conserva el requisito de fuerza, el daño que absorbe y el glifo que esa armadura tiene en ese momento.',
  classFixed:
    'Después no se puede mejorar, nunca se desgasta y no tiene precio de venta. Solo la clase correspondiente puede llevarla.',
  incendiaryFire: 'Prende fuego si la casilla puede arder.',
  bleedingFromDamage: 'La intensidad es igual al daño del golpe.',
  thrownHeld:
    'Solo la cazadora y el pícaro pueden empuñar armas arrojadizas. Al usarlas cuerpo a cuerpo, cada golpe gasta una, salvo con el búmeran.',
  foundWeapon:
    'Un arma cuerpo a cuerpo generada al azar puede venir ya mejorada o degradada; si está degradada, está maldita. Alrededor del {special} están encantadas. De dos candidatas al azar, el juego se queda con la de requisito de fuerza más cercano a la fuerza que deberías tener en ese momento.',
  foundArmor:
    'Una armadura generada al azar puede venir ya mejorada o degradada; si está degradada, está maldita. El {special} lleva un glifo. De dos candidatas al azar, el juego se queda con la de requisito de fuerza más cercano a la fuerza que deberías tener en ese momento.',
  ratKing:
    'Excepción: los cofres del {king} degradan aún más las armas y armaduras, sin añadir una maldición. Pueden bajar hasta el nivel {lowest} y no tienen por qué estar malditas. Las armas arrojadizas de allí vienen de una en una.',
  statueWeapon:
    'El arma que suelta la {statue} siempre está encantada y nunca está maldita ni degradada.',
  equipSpeed:
    'Cambiar de armadura lleva más tiempo si tu movimiento es más lento, por ejemplo por una armadura demasiado pesada.',
  equipTime: 'Turnos para equipar una: {one}. Para cambiarla por la que llevas: {swap}.',
  beforePick:
    'Probabilidad de cada nivel para una sola candidata al azar. Como el juego se queda con una de dos, las probabilidades reales cambian un poco.',
  repair:
    'Cualquier mejora restaura toda la durabilidad. En un objeto roto, el {upgrade} solo repara y no añade ningún nivel.',
  repairEnchant:
    'El {enchant} también repara, pero sustituye el encantamiento o glifo por otro distinto.',
  repairStone:
    'La {stone} también repara un arma, pero tienes que elegir un equilibrio que el arma no tenga ya.',
  repairTempering: '{tempering}: cada golpe acertado recupera un uso.',
  repairAuto:
    '{autoRepair}: cada vez que recibes un golpe, recupera un uso a cambio de {gold} de oro; cuanto más pesada la armadura, más cuesta. Sin oro suficiente no se repara nada.',
  beyondHits:
    'Por encima de {top}, cada nivel resta otros {step}, hasta quedarse en {floor} a partir del nivel {level}.',
  reforge:
    'La {sword} de nivel uno o superior se puede reforjar: se gasta y otra arma cuerpo a cuerpo gana un nivel y conserva su encantamiento.',
  smith:
    'Cuando completas su misión, el {smith} combina dos objetos del mismo tipo, una sola vez. Los dos deben estar identificados, sin maldición y sin degradar. El de mayor nivel gana un nivel y el otro desaparece. Como con cualquier mejora, se puede perder su encantamiento o glifo.',
  classWorn:
    'La habilidad solo funciona con la armadura puesta. El daño que absorbe quedó fijado al crearla.',
  classNpc:
    'Las habilidades también alcanzan a criaturas que no son enemigas. Si una alcanza a un {shopkeeper}, este huye y toda la mercancía en venta desaparece.',
  healthCost:
    'Usar la habilidad cuesta un tercio de tu vida actual y requiere al menos {minimum} de vida.',
  warriorArmor:
    'Salto heroico: salta a una casilla elegida. Todas las criaturas junto al punto de caída reciben el efecto {paralysis} durante {turns} turnos. El {berserker}, si le queda un {share}% de vida o menos, recibe el efecto {fury}.',
  mageArmor:
    'Tierra fundida: todas las criaturas a la vista reciben el efecto {burning}, y el efecto {roots} durante {turns} turnos.',
  rogueArmor:
    'Bomba de humo: salta a una casilla libre a la vista. Todas las criaturas que veías reciben el efecto {blindness} durante {turns} turnos, y los enemigos te pierden la pista.',
  huntressArmor:
    'Cuchillas espectrales: ataca a todas las criaturas a la vista con el arma que llevas en la mano, en el tiempo de un solo ataque.',
  onEmptyCell: 'Al lanzar a una casilla vacía',
  lasts: '{status}: {turns} turnos',
  bleeds: '{status}, con intensidad igual al daño causado',
  furyCondition: 'Solo el frenético, cuando el salto deja la vida lo bastante baja.',
  starts: 'Objeto inicial de',
  labelled: '{label}: {value}',
  rulesTitle: 'Reglas generales',
  seeNotes: '{line} (ver Reglas generales)',
  soldSometimes:
    'Tienda del piso {depth}: {price} de oro, a la venta con una probabilidad del {chance}',
  beyondTable:
    'Las tablas llegan hasta {top}. Cada nivel superior cambia en las mismas cantidades que hay entre las dos últimas filas.',
  losesEnchantment:
    'Mejorar un arma encantada puede quitarle el encantamiento; cuanto mayor es el nivel, más probable es. Probabilidades: {page}.',
  losesGlyph:
    'Mejorar una armadura con glifo puede quitarle el glifo; cuanto mayor es el nivel, más probable es. Probabilidades: {page}.',
} satisfies WikiTranslation<typeof en>;
