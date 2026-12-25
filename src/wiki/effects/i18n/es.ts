import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Un monstruo ataca a otros monstruos que ve; si no ve ninguno, sigue viniendo a atacarte.',
    Barkskin: 'Armadura adicional que se va perdiendo.',
    Bleeding: 'Pierdes vida cada turno, cada vez menos.',
    Blindness: 'Solo ves las casillas contiguas y no puedes leer pergaminos.',
    Burning: 'Recibes daño de fuego.',
    Charm:
      'No puedes atacar cuerpo a cuerpo a quien te aplicó el efecto; las armas arrojadizas y las varitas funcionan como siempre.',
    Combo: 'Los golpes seguidos de un gladiador causan daño adicional.',
    Cripple: 'El movimiento se vuelve más lento.',
    Disguise: 'Pareces de otra clase. Solo cambia el aspecto.',
    Frost: 'El hielo te cubre por completo: no puedes actuar.',
    Hunger: 'Necesitas comer.',
    Invisibility: 'Los monstruos no te ven.',
    Levitation: 'Flotas sobre las trampas, los abismos y el agua.',
    Light: 'Ves más lejos en los lugares oscuros.',
    MindVision: 'Percibes a todos los monstruos del piso.',
    Ooze: 'El cieno cáustico te corroe hasta que te lo laves.',
    Paralysis: 'No puedes actuar.',
    Poison: 'Pierdes vida cada turno; cuanto más tiempo quede, más daño hace.',
    Rage: 'Un monstruo corre hacia el ruido y cruza casillas que normalmente evita, como las trampas.',
    Roots: 'No puedes moverte, pero sí atacar.',
    Shadows: 'Los monstruos no te ven, y tú solo ves las casillas contiguas.',
    Terror: 'Un monstruo huye de quien lo asustó.',
    Vertigo:
      'Cada paso va en una dirección al azar; si por ahí no se puede pasar, te quedas en el sitio.',
    Slow: 'Todo lo que haces tarda más.',
    Health: 'Las hierbas te curan poco a poco mientras no te muevas.',
    HerbalArmor: 'Las raíces que te rodean absorben daño mientras no te muevas.',
    Marked: 'Con la marca del fuego sacrificial.',
    DeferedDamage: 'Daño que un glifo ha aplazado y que se recibe poco a poco.',
  },
  does: {
    barkskin:
      'Pierde un punto de intensidad cada turno. Por ejemplo, con intensidad {level} añade hasta {armor} al daño absorbido y dura {turns} turnos.',
    barkskinFrom:
      'La guardabosques que pisa hierba alta o una planta recibe una intensidad de un tercio de la vida máxima (redondeado hacia abajo); comer un {carpaccio} a veces da un cuarto (redondeado hacia abajo). Recibir el efecto otra vez solo sube la intensidad al valor nuevo si este es mayor; no se suma.',
    bleeding:
      'Cada turno la intensidad baja a un valor al azar entre la mitad de la actual y algo menos que la actual, y pierdes esa cantidad de vida.',
    burning:
      'Puede destruir un pergamino de la mochila o asar la carne misteriosa, y prende fuego al suelo inflamable. Cuanta más vida hayas perdido, más probable es que se apague antes de tiempo; con la vida completa nunca ocurre.',
    charm:
      'Un monstruo con este efecto normalmente no puede atacar a quien se lo aplicó, pero algunos sí. Ver la lista en {glyph}.',
    combo: 'La cadena se corta si el siguiente golpe llega demasiado tarde. Ver la tabla en {page}',
    cripple: 'No afecta a los ataques.',
    disguise:
      'Beber otra vez del {well} añade {again} turnos y cambia a otro disfraz, nunca de tu propia clase.',
    fury: 'Solo el frenético recibe este efecto, con un {health} de la vida o menos.',
    gases:
      'El gas tóxico no causa daño y no recibes ninguno de estos efectos: {list}. Los que ya tengas se mantienen.',
    hunger:
      'El hambre se comprueba al principio y después con el intervalo indicado abajo. Mientras te mueres de hambre, la vida deja de regenerarse y cada comprobación tiene una probabilidad del {chance} de causar {damage} de daño. El intervalo es más largo mientras dura el efecto {shadows}.',
    paralysis:
      'Con parálisis o congelación, tu evasión es el {evasion} de la normal; un monstruo paralizado no puede esquivar en absoluto. Recibir daño puede acabar con la parálisis: cuanto mayor sea el daño en comparación con tu vida, más probable es.',
    shadows:
      'Se recibe al estar en la luz del {garden} sin ningún enemigo a la vista, y desaparece {turns} turnos después de salir. Mientras dura, el hambre avanza {slower} veces más despacio.',
    slowness:
      'Cuantos más turnos queden, más despacio actúas; la velocidad vuelve a la normal a medida que el efecto se agota.',
    sniper:
      'La siguiente arma arrojadiza que lances al enemigo marcado tarda el {time} del tiempo normal.',
    terror: 'Recibir daño lo termina, salvo que aún queden {turns} turnos o más.',
    weakness: 'Cuando empieza el efecto, se vacían todas las varitas.',
    marked:
      'Morir con la marca cuenta como un sacrificio a un fuego sacrificial del piso. Un monstruo solo cuenta si todavía te daría experiencia. Un héroe marcado pasa la marca a lo que golpee con un ataque cuerpo a cuerpo o con un arma arrojadiza, pero no al disparar una varita.',
    herbalArmor:
      'La armadura de la planta puede absorber un daño igual al {share} de tu vida máxima. No tiene ningún efecto en los monstruos.',
    deferred:
      'Continúa hasta que se haya recibido todo el daño aplazado. El daño aplazado nuevo se suma.',
    amok: 'Como un monstruo con el efecto {rage}, pisa casillas que normalmente evita, como las trampas.',
    blindness: 'Un monstruo cegado también ve solo las casillas contiguas.',
    frost: 'La carne misteriosa de la mochila puede convertirse en carpaccio congelado.',
    levitation:
      'Al terminar, aterrizas y activas lo que haya debajo: una trampa se activa y sobre un abismo caes.',
  },
  value: {
    upTo: 'hasta {turns}',
    ofNormal: '{speed} de lo normal',
    atLeast: 'al menos {distance} casillas',
    ofMaximum: '{share} de la vida máxima',
  },
  ends: {
    reload: 'Se pierde al cargar una partida guardada.',
    burningWater: 'Entrar en el agua, salvo que estés flotando.',
    burningFrost: 'La congelación.',
    anyDamage: 'Recibir cualquier daño.',
    fury: 'Que la vida suba por encima del umbral.',
    invisibility:
      'Con un enemigo a la vista: un ataque cuerpo a cuerpo, usar una varita, leer un pergamino o el salto de la armadura de guerrero. Lanzar no lo termina.',
    ooze: 'Entrar en el agua.',
    roots: 'Levitar. Lo que ya flota no puede quedar enraizado.',
    shadows: 'Que un enemigo quede a la vista.',
    sniper: 'Lanzar un arma a cualquier enemigo lo gasta.',
    herbalHealing: 'Moverte, o llegar a la vida completa.',
    herbalArmor: 'Moverte, o agotar lo que puede absorber.',
  },
  ring: 'Acorta algunos efectos negativos (las fuentes marcadas con ◆) y puede reducir el daño del fuego, el veneno, el gas tóxico, el relámpago y la magia de algunos monstruos a una cantidad menor al azar.',
  ringCursed: 'Un anillo de nivel negativo no acorta nada.',
  stack: {
    adds: 'el tiempo se suma',
    replaces: 'sustituye el valor anterior',
    larger: 'se conserva el valor mayor',
  },
  from: {
    always: 'El héroe siempre tiene este efecto',
    berserker: 'Bajar al {percent}% de la vida o menos siendo frenético',
    gladiator: 'Golpes cuerpo a cuerpo del gladiador',
    sniper: 'Acertar con un arma arrojadiza siendo francotiradora o mago de batalla',
    markedHero: 'Recibir un golpe de un héroe marcado',
    warlock: 'Ganar experiencia siendo brujo',
  },
  condition: {
    heroOnly: 'solo el héroe',
    sniperTime: 'dura {factor} veces lo que tarda normalmente un ataque con el arma',
  },
  strength: 'intensidad',
  damageOf: '{damage} de daño con {health} de vida',
  hero: {
    rogue: 'Pícaro',
    others: 'Otras clases',
  },
  head: {
    ringDuration: 'Duración del efecto',
    ringResist: 'Probabilidad de resistir el daño',
    ends: 'Termina antes',
    immune: 'Inmunes',
    level: 'Intensidad inicial',
    total: 'Daño total',
    average: 'Promedio',
    healthLeft: 'Vida restante',
    goesOut: 'Se apaga cada turno',
    hero: 'Héroe',
    hungry: 'Tienes hambre tras',
    starving: 'Mueres de hambre tras',
    damageTaken: 'Daño recibido',
    breaks: 'Probabilidad de terminar',
    left: 'Turnos restantes',
    now: 'Daño este turno',
    actionTime: 'Tiempo por acción',
    every: 'Se comprueba cada',
    food: 'Comida',
    restores: 'Hambre aplazada',
  },
  rules: {
    title: 'Efectos repetidos y el {ring}',
    repeat: 'Salvo que una fuente indique otra cosa, recibir un efecto que ya tienes funciona así:',
  },
  food: {
    all: 'toda',
  },
  hunger: {
    more: 'Más en {page}',
  },
  fact: {
    damagePerTurn: 'Daño por turno',
    damageDealt: 'Daño causado',
    speed: 'Velocidad de movimiento',
    view: 'Distancia de visión',
    strength: 'Fuerza',
    restores: 'Vida recuperada cada vez',
    restoresEvery: 'Recupera cada',
  },
} satisfies WikiTranslation<typeof en>;
