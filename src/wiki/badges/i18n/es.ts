import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Esta página muestra cómo se consigue cada medalla.',
  spoilerChallenges: 'Esta página muestra qué cambia cada desafío y cómo se calcula la puntuación.',
  intro:
    'Cada medalla que consigues se conserva para todas las partidas posteriores. Los contadores de la mayoría de las medallas vuelven a cero en cada partida nueva.',
  listTitle: 'Cómo oculta medallas la lista',
  listRule:
    'La lista del juego muestra solo la mejor de cada grupo: el grado más alto de una medalla con varios grados; la más reciente de las medallas de jefes; la medalla de las cuatro causas de muerte en lugar de las individuales; la medalla de todos los objetos en lugar de las cuatro de identificación; cualquier otra medalla del apartado Victoria en lugar de la primera del Amuleto de Yendor; la medalla de todas las subclases en lugar de la de todas las clases. Las medallas ocultas siguen contando como conseguidas.',
  unlocks: 'Qué desbloquean las medallas',
  unlockNeeds: '{what}: requiere {badge}',
  colon: ': ',
  unlockHuntress: 'la clase {name}',
  unlockTome:
    'Cuando una clase ha recogido un {tome} del suelo (también cuenta con la mochila llena), sus partidas posteriores empiezan con uno. Si después llegas al {boss} sin haber elegido subclase, no suelta un segundo tomo.',
  run: 'en una sola partida',
  across: 'entre varias partidas',
  groupGrowth: 'Nivel, fuerza, objetos',
  groupKills: 'Combate',
  groupBosses: 'Jefes',
  groupCollect: 'Recolección e identificación',
  groupDeaths: 'Muertes',
  groupVictory: 'Victoria',
  groupGames: 'Número de partidas',
  level: 'El héroe alcanza el nivel indicado abajo.',
  strength:
    'La fuerza base alcanza el valor indicado abajo al beber {a} o {b}. El efecto debilitado no la reduce para estas medallas.',
  itemLevel:
    'Ten un objeto cuyo nivel conozcas y que alcance el nivel indicado abajo. Se comprueba al recogerlo, identificarlo o mejorarlo.',
  monsters:
    'En una partida muere esta cantidad de monstruos hostiles. Las muertes por trampas u otras causas cuentan mientras sigas con vida.',
  piranhas: 'Monstruos muertos en una partida: {n} × {piranha}.',
  night: {
    one: 'Mata {n} monstruo seguido de noche. Un piso cuenta como de noche si entraste en él antes de las {hour} (hora local); al volver a abrir una partida guardada se evalúa de nuevo con la hora de ese momento. Matar en un piso que no cuenta como de noche pone el contador a cero.',
    other:
      'Mata {n} monstruos seguidos de noche. Un piso cuenta como de noche si entraste en él antes de las {hour} (hora local); al volver a abrir una partida guardada se evalúa de nuevo con la hora de ese momento. Matar en un piso que no cuenta como de noche pone el contador a cero.',
  },
  noKill:
    'Desde que llegas por primera vez a un piso hasta que llegas por primera vez al siguiente más profundo, no muere ningún monstruo hostil en toda la mazmorra; la recibes al bajar por unas escaleras. Llegar al caer, o pasar del piso {shop} al siguiente, no la da en el momento, pero mientras no llegues a un piso nuevo más profundo, subir y volver a bajar por las escaleras todavía la da. Los pisos de jefe no cuentan. Cerrar y volver a abrir el juego anula tanto una oportunidad ya ganada como el tramo en curso.',
  combo: {
    one: 'Logra un combo de {n} golpe con un arma cuerpo a cuerpo como {gladiator}. Las manos vacías y las armas arrojadizas no cuentan.',
    other:
      'Logra un combo de {n} golpes con un arma cuerpo a cuerpo como {gladiator}. Las manos vacías y las armas arrojadizas no cuentan.',
  },
  grim: 'Golpea con un arma que tenga el encantamiento {death} y mata al objetivo con su muerte instantánea.',
  rare: 'Mata al menos una vez a cada uno de estos monstruos raros, en cualquier partida. Uno que cae a un abismo cuenta para el total de monstruos, pero no aquí. Son estos:',
  boss: 'Derrota al jefe {boss} ({floor}).',
  bossClasses: 'Derrota a {boss} una vez con cada una de las cuatro clases.',
  bossSubclasses:
    'Derrota al {boss} una vez con cada una de las ocho subclases. Un héroe sin subclase no cuenta.',
  gold: 'Recoge en total esta cantidad de oro en una partida. El dinero de las ventas también cuenta, y gastarlo no reduce el total.',
  food: 'Come esta cantidad de veces en una partida. Cualquier tipo de comida cuenta.',
  cooked:
    'Convierte semillas en una poción en una olla de alquimia esta cantidad de veces en una partida.',
  identified:
    'Conoce {n} de los {total} tipos en una partida; el último se identifica entonces automáticamente. Los tipos que conoces desde el principio cuentan.',
  identifiedRings:
    'Conoce {n} cualesquiera de los {total} tipos en una partida, aunque la descripción diga todos. Los tipos que conoces desde el principio cuentan.',
  allItems:
    'Consigue las cuatro medallas de identificación anteriores, en cualquier partida. Se otorga en la partida en la que consigues una de ellas cuando ya tienes las otras tres.',
  bags: 'Consigue todas estas bolsas en la misma partida:',
  soldOn: 'tienda del piso {floors}',
  haggler:
    'Recoge un {ring}. No forma parte del botín aleatorio de anillos. Los restos de huesos de un héroe anterior también pueden contener uno.',
  thorns:
    'Recoge un {ring}. No forma parte del botín aleatorio de anillos. Los restos de huesos de un héroe anterior también pueden contener uno.',
  droppedBy: 'Lo sueltan',
  deathNote:
    'Una muerte solo cuenta cuando la partida termina de verdad: revivir gracias a un {ankh} no cuenta, salvo en las muertes por un glifo.',
  fire: 'Muere por el daño del efecto {what}.',
  poison: 'Muere por el daño del efecto {what}.',
  gas: 'Muere por gas tóxico. Otros gases no cuentan.',
  hunger: 'Muere de hambre.',
  glyph: 'Muere por el daño que causa el glifo de tu propia armadura: {list}.',
  fall: 'Muere por el daño de caer a un abismo.',
  yasd: 'Muere por fuego, veneno, gas tóxico y hambre, en cualquier partida.',
  victory: 'Recoge el {amulet}. No hace falta salir con vida.',
  victoryClasses: 'Recoge el {amulet} con cada una de las cuatro clases.',
  happyEnd: 'Sube con el {amulet} y sal del primer piso.',
  champion:
    'Gana con al menos un desafío activado, ya sea saliendo de la mazmorra o terminando la partida al conseguir el Amuleto de Yendor.',
  games:
    'Termina en total esta cantidad de partidas: cada muerte o victoria que entra en la clasificación. Las partidas que abandonas no cuentan.',
  hidden: 'Registros ocultos',
  hiddenText:
    'Algunas condiciones se registran sin tener medalla propia: qué clases han derrotado al primer jefe, qué subclases al tercero, qué clases han recogido el Tomo de Maestría (la “medalla de maestría” que mencionan otras páginas) o el Amuleto de Yendor, qué monstruos raros se han matado y qué bolsas has conseguido en esta partida.',
  threshold: 'Necesario',
  comboTable: 'tabla de combos',
  unobtainable: 'Medallas imposibles de conseguir',
  unobtainableText:
    'Esta medalla existe en los datos del juego, pero nada la otorga (la función de donaciones a la que pertenecía no está en este juego):',
  challengesIntro:
    'Los desafíos se desbloquean cuando tienes la medalla {badge}. Elígelos antes de empezar una partida nueva, en cualquier combinación. No se pueden cambiar durante esa partida.',
  effectsOnRecords:
    'La fórmula de puntuación y el orden de la clasificación ignoran los desafíos, pero el oro que sustituye a los objetos prohibidos sigue contando para la puntuación y las medallas de oro. Las medallas se consiguen como siempre, salvo las que se indican en cada desafío; además, ganar da la medalla {badge}.',
  goldTitle: 'Qué significa “sustituido por oro”',
  goldRule:
    'Siempre que un objeto prohibido fuera a quedar en el suelo (botín del piso, mercancía de la tienda, botín de monstruos, resultados de alquimia, o algo que sueltas o un lanzamiento que aterriza), se convierte en oro por el valor de su precio de venta (un objeto sin identificar cuenta con su precio sin identificar). En una tienda, ese oro se puede tomar gratis. Los objetos que van directamente a tu mochila no cambian.',
  replaced: 'Sustituido por oro',
  blocks: 'Hace imposibles estas medallas',
  noFood: 'La comida con la que empiezas se mantiene.',
  noArmor:
    'Conservas la {cloth} inicial. La recompensa de armadura del {ghost} es siempre una {cloth} de nivel {level}; con la mochila llena cae al suelo y se convierte en oro. La armadura de clase se puede hacer igualmente, pero su precio de venta es cero: en cuanto queda en el suelo (al soltarla, lanzarla o quitártela con la mochila llena) se pierde.',
  noHealing:
    'El {well} todavía puede convertir otra poción en una de curación. Las demás formas de curarse no cambian. La medalla {badge} se puede conseguir igualmente: una vez conocidos los demás tipos, este tipo se identifica automáticamente.',
  noHerbalism:
    'Pisotear hierba alta no da semillas ni gotas de rocío. Las semillas de otras fuentes se mantienen. La subclase {warden} sigue recibiendo piel de roble de la hierba.',
  swarm:
    'Cuando un monstruo dormido detecta a su objetivo (normalmente tú, quizá un reflejo), todos los demás monstruos del piso acuden al lugar donde está ese objetivo en ese momento. La {statue}, {yog}, los tenderos y otras criaturas no hostiles ignoran la llamada.',
  darkness: {
    one: 'La visión es más corta en los pisos de abajo; los demás pisos no cambian, ni tampoco hasta dónde ven los monstruos. Aun así, con la luz de una {torch} ves {n} casilla.',
    other:
      'La visión es más corta en los pisos de abajo; los demás pisos no cambian, ni tampoco hasta dónde ven los monstruos. Aun así, con la luz de una {torch} ves {n} casillas.',
  },
  floorsHead: 'Pisos',
  normalHead: 'Normal',
  darkHead: 'Con oscuridad',
  noScrolls:
    'El {upgrade} todavía se puede encontrar, y el {wipe} no cambia. El {well} convierte el {upgrade} en {enchant}. Los pergaminos que ya conoces al empezar siguen conocidos.',
  rankings: 'Clasificación y puntuación',
  scoreRule:
    'Puntuación = (oro recogido en la partida + nivel del héroe × piso más profundo alcanzado × {k}), multiplicado por {win} si ganas. El dinero de las ventas cuenta como recogido, y gastarlo no la reduce.',
  rankingKept: {
    one: 'La clasificación guarda {n} partida, ordenada por puntuación. La más reciente se guarda siempre, aunque tenga poca puntuación.',
    other:
      'La clasificación guarda {n} partidas, ordenadas por puntuación. La más reciente se guarda siempre, aunque tenga poca puntuación.',
  },
  identifiedWands:
    'Conoce {n} de los {total} tipos en una partida; el último se identifica entonces automáticamente. Los tipos que conoces desde el principio cuentan. La {wand} siempre se conoce y no es uno de los {total}.',
} satisfies WikiTranslation<typeof en>;
