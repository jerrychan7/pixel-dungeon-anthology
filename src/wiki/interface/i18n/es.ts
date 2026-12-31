import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: 'Qué es cada cosa de la pantalla y qué pasa al tocarla.',
    alt: 'La pantalla de la mazmorra con sus partes numeradas. La lista de abajo explica cada número.',
  },
  head: {
    parts: 'Las partes de la pantalla',
    more: 'Lo que solo aparece a veces',
    icons: 'Buscar por icono',
    marks: 'Marcas en el mapa',
    numbers: 'Colores del texto flotante',
    messageColors: 'Colores de los mensajes',
    tap: 'Tocar el mapa',
    gestures: 'Control táctil',
    mouse: 'Ratón',
    keyboard: 'Teclado',
    aiming: 'Lanzar y disparar: acceso rápido',
    stopping: 'Parar, descansar y continuar',
    camera: 'Mover y ampliar la vista',
    notAvailable: 'Lo que no hay en este juego',
    bag: 'Mochila',
    itemSlot: 'Números y colores de un objeto',
    item: 'Ventana de objeto',
    wikiLink: 'Botón Wiki en las ventanas',
    gameMenu: 'Menú del juego',
    settings: 'Opciones',
    title: 'Menú principal',
    chooseHero: 'Elegir héroe',
    rankings: 'Clasificación',
    badges: 'Medallas',
  },
  next: {
    controls: 'Siguiente: {page}',
  },
  name: {
    hero: 'Retrato',
    compass: 'Brújula',
    level: 'Nivel',
    experience: 'Barra de experiencia',
    statusIcons: 'Iconos de efectos',
    depth: 'Número de piso',
    keys: 'Llaves',
    menu: 'Menú',
    enemies: 'Enemigos a la vista',
    pickup: 'Recoger',
    resume: 'Continuar',
    attack: 'Atacar',
    messages: 'Mensajes',
    wait: 'Esperar',
    search: 'Buscar',
    examine: 'Examinar',
    backpack: 'Mochila',
    secondQuickslot: 'Segundo acceso rápido',
    quickslot: 'Acceso rápido',
    busy: 'Héroe ocupado',
    prompt: 'Barra de instrucciones',
    cancel: 'Cancelar',
    gold: 'Oro',
    banners: 'Rótulos y avisos',
    crosshair: 'Mira',
    asleep: 'Sueño',
    alert: 'Te ha detectado',
    targetHealth: 'Barra de vida sobre una cabeza',
    searched: 'Casilla registrada',
    fog: 'Casillas negras y atenuadas',
    'tab-backpack': 'Pestaña de la mochila',
    'tab-seeds': 'Pestaña de la bolsa de semillas',
    'tab-scrolls': 'Pestaña del contenedor de pergaminos',
    'tab-wands': 'Pestaña de la funda para varita',
    'tab-keys': 'Pestaña del llavero',
    'journal-depth': 'Piso en el diario',
    'title-settings': 'Opciones del menú principal',
    exit: 'Volver o salir',
    'challenges-off': 'Desafíos: ninguno activado',
    'challenges-on': 'Desafíos: alguno activado',
    starving: 'Famélico',
  },
  part: {
    hero: 'Tu héroe tal como se ve ahora; cambia con la armadura. Se pone rojo y gotea cuando la vida está muy baja. Tócalo para abrir la ventana del héroe.',
    compass:
      'Señala desde el centro de la vista hacia las escaleras de bajada. Aparece cuando ya las has visto o un pergamino de mapeo mágico las ha revelado.',
    level: 'El nivel de tu héroe.',
    experience: 'La línea fina de arriba. Cuando se llena, subes de nivel.',
    health: 'Tu vida. Aquí no lleva ningún número; la ventana del héroe sí lo muestra.',
    statusIcons:
      'Lo que está afectando ahora a tu héroe. No muestra cuánto tiempo queda. Los nombres están en la pestaña {tab} de la ventana del héroe.',
    depth: 'El piso en el que estás.',
    keys: 'Cuántas llaves de acero de este piso llevas. Las demás llaves no se cuentan aquí; búscalas en la mochila.',
    menu: 'Abre el menú del juego.',
    enemies:
      'Cuántos enemigos ves, incluidos los que duermen. Cada toque lleva la vista al siguiente y le pone una barra de vida encima; si tocas cuando ya tiene la barra, la barra se quita.',
    pickup: 'Hay algo bajo tus pies. Toca para recogerlo o abrirlo.',
    resume:
      'Aparece cuando el juego ha detenido a tu héroe, por ejemplo porque ha aparecido a la vista un enemigo nuevo. Toca para continuar. Si lo detienes con un toque, no se muestra.',
    attack:
      'Ataca al monstruo que se muestra, que está contiguo a tu héroe. Si hay varios a tu lado, se elige uno al azar; se mantiene hasta que deja de estar a tu lado o golpeas a otro.',
    messages:
      'Lo que acaba de pasar. Las líneas nuevas desplazan a las viejas y no se puede volver atrás. En la imagen no hay ningún mensaje.',
    wait: 'Toca para dejar pasar un turno. Mantén pulsado para descansar hasta que tengas la vida completa, te mueras de hambre, recibas daño o aparezca un enemigo nuevo.',
    search: {
      one: 'Busca puertas secretas, trampas y objetos ocultos alrededor de tu héroe. Lo que está al alcance y a la vista siempre se encuentra. Tarda al menos {n} turno.',
      other:
        'Busca puertas secretas, trampas y objetos ocultos alrededor de tu héroe. Lo que está al alcance y a la vista siempre se encuentra. Tarda al menos {n} turnos.',
    },
    examine: 'Tócalo y después una casilla para leer qué hay allí. No gasta ningún turno.',
    backpack:
      'Toca para abrir la mochila. Mantén pulsado para abrir el catálogo de pociones y pergaminos.',
    secondQuickslot:
      'Actívalo en las opciones dentro del juego. Si se queda vacío, vuelve a estar desactivado cuando sales de la partida y la continúas.',
    quickslot:
      'Usa el objeto que contiene. Si está vacío o el objeto se ha agotado, al tocarlo puedes elegir uno. Mantén pulsado para cambiarlo.',
    busy: 'Los puntos que giran bajo el retrato indican que tu héroe está ocupado; la barra de herramientas se atenúa y no responde.',
    prompt: 'Aparece cuando tienes que elegir una casilla y dice para qué. La cruz cancela.',
    gold: 'Cuando cambia tu oro, la cantidad se muestra un momento sobre el botón de la mochila. Lo que recoges vuela hacia ese botón.',
    banners:
      'Unos rótulos grandes señalan la derrota de un jefe y el final de la partida, y un botón bajo este último empieza otra. También aparece un rótulo al conseguir una medalla. Si no se puede guardar la partida, se avisa bajo la barra de estado.',
  },
  mark: {
    asleep: 'Sobre un monstruo: está dormido. Sobre tu héroe: está descansando.',
    alert:
      'El monstruo acaba de notar algo: ha visto a tu héroe o lo ha atraído un ruido. Desaparece cuando al monstruo le toca su turno.',
    targetHealth:
      'Lo verde es la vida que queda. Aparece en el monstruo al que golpeas cuerpo a cuerpo, contra el que lanzas o disparas, o que eliges con el botón de enemigos. Solo un monstruo la tiene cada vez.',
    crosshair: 'El acceso rápido está apuntando a este monstruo.',
    searched: 'Las casillas en las que acabas de buscar destellan en azul.',
    fog: 'Negro: sin visitar y desconocido. Atenuado: visitado pero fuera de la vista, y los monstruos de allí no se muestran. Atenuado y azulado: sin visitar, pero revelado por un pergamino de mapeo mágico.',
    noLost:
      'No hay ninguna marca para un monstruo que ha perdido el rastro de tu héroe. Usa {button} para ver qué está haciendo.',
  },
  numbers: {
    intro: 'Texto que sube sobre una cabeza:',
  },
  floating: {
    default: 'Blanco: esperar y buscar.',
    positive: 'Verde: curación, experiencia, un nivel nuevo y efectos buenos.',
    neutral: 'Amarillo: un ataque esquivado o absorbido, y oro recogido.',
    warning:
      'Naranja: daño que deja más de la mitad de la vida. El color indica lo que queda, no la fuerza del golpe.',
    negative: 'Rojo: daño que deja la mitad de la vida o menos, y efectos malos.',
  },
  log: {
    info: 'Blanco: un suceso normal.',
    positive: 'Verde: algo bueno.',
    warning: 'Naranja: una advertencia.',
    negative: 'Rojo: algo malo.',
    highlight: 'Amarillo: algo que conviene tener en cuenta.',
  },
  controls: {
    intro: 'Cómo se hace cada cosa en pantalla táctil, con ratón y con teclado.',
  },
  tap: {
    intro:
      'Toca una casilla o haz clic en ella. La primera línea que se cumpla decide lo que hace tu héroe:',
    pot: 'Una olla de alquimia: en cuanto la ves, eliges una semilla para cocinar; si no la ves, primero camina hacia ella.',
    char: 'Una criatura a la vista: si es un monstruo, lo ataca; si es un personaje con misión o un tendero, se acerca y habla.',
    heap: 'Un objeto a la vista: va hasta allí y lo recoge, lo compra o lo abre, incluso si está bajo sus pies.',
    door: 'Una puerta cerrada con llave: va hasta allí y la abre.',
    stairs:
      'Escaleras: va hasta ellas y sube o baja, sin más preguntas. Las de subida del primer piso solo dejan salir si llevas el Amuleto.',
    else: 'Cualquier otra cosa: va hasta allí. No se puede llegar a las casillas negras y desconocidas. Si es un abismo contiguo, primero se te pregunta si quieres saltar.',
    busy: 'Si tu héroe ya está haciendo algo, un toque en cualquier sitio solo lo detiene.',
  },
  col: {
    want: 'Para',
    how: 'Haz esto',
  },
  want: {
    walk: 'Caminar, atacar, recoger, abrir',
    pan: 'Mover la vista',
    zoom: 'Ampliar o reducir el mapa',
    hold: 'Pulsación larga de un botón',
    stop: 'Detener lo que hace tu héroe',
    close: 'Cerrar una ventana',
    menu: 'Abrir el menú',
    bag: 'Abrir la mochila',
    focus: 'Pasar de un botón a otro',
  },
  how: {
    tapCell: 'Toca la casilla',
    clickCell: 'Haz clic en la casilla',
    noKeys: 'No se puede; solo funcionan la barra de herramientas y los botones laterales',
    dragFinger: 'Arrastra con un dedo',
    dragMouse: 'Arrastra con el botón pulsado',
    pinch: 'Pellizca con dos dedos',
    zoomButtons: 'Usa los botones de zoom de las opciones',
    holdFinger: { one: 'Mantén pulsado {n} segundo', other: 'Mantén pulsado {n} segundos' },
    holdMouse: {
      one: 'Mantén pulsado {n} segundo o haz clic derecho',
      other: 'Mantén pulsado {n} segundos o haz clic derecho',
    },
    shiftEnter: 'Con el foco en el botón, pulsa Mayús (Shift) e Intro (Enter)',
    tapAnywhere: 'Toca cualquier punto del mapa',
    clickAnywhere: 'Haz clic en cualquier punto del mapa',
    esc: 'Pulsa Esc',
    tapOutside: 'Toca fuera de ella',
    clickOutside: 'Haz clic fuera de ella',
    menuButton: 'Toca el botón del menú',
    clickMenuButton: 'Haz clic en el botón del menú',
    escMenu: 'Pulsa Esc cuando no haya nada que cancelar',
    bagButton: 'Toca el botón de la mochila',
    clickBagButton: 'Haz clic en el botón de la mochila',
    menuKey:
      'Pulsa la tecla de menú contextual; abre la bolsa que miraste por última vez, y si la pulsas otra vez se cierra',
    tab: 'Tab y Mayús (Shift) con Tab; Intro (Enter) o Espacio pulsan. En las pestañas, usa las teclas de flecha, Inicio y Fin',
  },
  android:
    'El gesto o el botón Atrás de Android funciona como Esc si el navegador lo permite. En un iPhone, deslizar hacia atrás sale de la página.',
  closableWhere:
    'Algunas preguntas exigen una respuesta: tocar fuera o pulsar Esc no cierra la ventana.',
  longPressWhere:
    'Solo tienen pulsación larga los botones de esperar, de la mochila y de acceso rápido, y los objetos de la mochila.',
  aiming: {
    first:
      'Con un arma arrojadiza o una varita en el acceso rápido, tócalo una vez para apuntar. Si se puede alcanzar a un enemigo a la vista, aparece una mira sobre el acceso rápido y sobre ese enemigo.',
    second:
      'Toca otra vez el acceso rápido para lanzar o disparar contra ese enemigo, o toca tú una casilla. Sin mira, tienes que elegir una casilla.',
    which:
      'Se mantiene el último objetivo mientras se le pueda alcanzar; si no, es el primer enemigo al que se puede alcanzar, que no siempre es el más cercano.',
    cancel: 'La cruz de la barra de instrucciones, o Esc, cancela.',
  },
  stopping: {
    text: 'Tu héroe se para solo cuando aparece a la vista un enemigo nuevo; con el botón {button} sigue adelante. Un toque o Esc también lo detienen.',
    rest: 'Mantén pulsado {button} para descansar. Mientras tanto se ve “Zz” sobre tu héroe.',
    windows:
      'El juego no se pausa mientras hay una ventana abierta. Si tu héroe está recorriendo un camino largo, sigue andando, incluso escaleras abajo, y la ventana muestra las cosas como estaban al abrirse.',
  },
  camera: {
    text: 'Si arrastras, o haces zoom con dos dedos, la vista deja de seguir a tu héroe; con un paso vuelve a seguirlo. El zoom del mapa se hace con dos dedos o con los botones de las opciones.',
  },
  no: {
    bossBar:
      'Los jefes no tienen una barra de vida aparte; la suya va sobre la cabeza, como la de cualquier monstruo.',
    turns: 'Los efectos no muestran cuántos turnos quedan.',
    minimap: 'No hay minimapa; arrastra la vista para mirar alrededor.',
    keys: 'Con el teclado no se puede mover al héroe, y no hay letras asignadas a buscar ni a esperar. La rueda del ratón no hace zoom. No se admiten mandos.',
    tooltips: 'Al pasar el ratón sobre un botón no aparece ninguna explicación.',
    scrollback: 'No se puede volver a los mensajes antiguos.',
  },
  windows: {
    intro: 'Qué significan los números de la mochila y qué contiene cada ventana y cada menú.',
  },
  bag: {
    text: 'Los cuatro primeros huecos son arma, armadura y dos anillos; los vacíos muestran su silueta. El último es tu oro. Las bolsas, contenedores y llaveros que tengas añaden pestañas.',
    hold: 'Mantén pulsado un objeto que pueda ir en el acceso rápido para ponerlo en el primero; la mochila se cierra.',
  },
  slot: {
    alt: 'Un objeto con un número en cada uno de cuatro puntos.',
    quantity:
      'Cantidad; cargas que quedan y cargas máximas de una varita (un signo de interrogación si no se conocen); lo lleno que está el frasco de rocío; el piso al que corresponde una llave.',
    strength:
      'Fuerza necesaria para un arma o armadura. Tras dos puntos es exacta, y roja si te falta fuerza; en naranja y con un signo de interrogación, solo es la habitual en ese tipo.',
    level:
      'Nivel de mejora: verde por encima de cero, rojo por debajo, naranja si está roto. En cero no se escribe nada, salvo que se sepa que está maldito.',
    durability:
      'Tres cuadraditos muestran la durabilidad: cuantos menos verdes, más desgaste. No se dibujan mientras no se conoce el nivel.',
    equipped: 'Fondo más claro: lo llevas puesto.',
    unidentified: 'Morado: sin identificar.',
    cursed: 'Rojo: se sabe que está maldito.',
    faded: 'Icono y números apagados: ahora no se puede elegir.',
  },
  item: {
    text: 'El nombre tiene el color del nivel de mejora y la barra de debajo es la durabilidad. Los botones son lo que puedes hacer; el amarillo es lo que hace el acceso rápido con el objeto.',
  },
  hero: {
    text: 'Fuerza, vida, experiencia, oro recogido y piso más profundo alcanzado; una segunda página enumera tus efectos. Desde aquí se abren {catalogue} y {journal}.',
  },
  catalogue: {
    text: 'Todas las pociones y pergaminos. Lo conocido muestra su aspecto y se abre al tocarlo; lo que llevas muestra la cantidad y se puede usar desde aquí. Lo desconocido muestra un signo de interrogación junto a su nombre y no se puede abrir.',
    busy: 'Mientras tu héroe está ocupado, los botones de acción abiertos desde aquí no hacen nada.',
  },
  journal: {
    text: 'En qué piso están los pozos, ollas de alquimia, jardines, estatuas, fuegos sacrificiales y personajes con misión que has encontrado; el piso actual está resaltado. Una entrada desaparece cuando se ha agotado o completado. Las tiendas no aparecen.',
  },
  examine: {
    text: 'De un monstruo se muestran la descripción, la vida, los efectos y lo que está haciendo ahora. Al examinar a tu propio héroe se abre la ventana del héroe. En los demás casos lees sobre el objeto, la planta o el suelo. Fuera de la vista solo se informa del suelo, y de los sitios sin visitar no se sabe nada.',
  },
  wikiLink: {
    text: 'Las ventanas sobre un objeto, un monstruo, una planta o algunos tipos de suelo, incluidas las que abres desde el catálogo, tienen un pequeño botón gris Wiki en el extremo derecho de la línea del título cuando la wiki trata esa cosa. Abre esa entrada en una pestaña nueva; tu partida se queda donde está.',
    unknown:
      'Para una poción, un pergamino, una varita o un anillo que no has identificado, solo abre la página de ese tipo de objeto. Los cofres, las tumbas, los restos y las trampas o puertas que no has encontrado no tienen botón. Las ventanas de compra y venta de la tienda tampoco; al examinar la mercancía en venta sí aparece.',
  },
  menu: {
    settings: 'Abre las opciones.',
    challenges: 'Muestra los desafíos de esta partida; solo está si hay alguno activado.',
    wiki: 'Abre esta wiki en una pestaña nueva.',
    start: 'Empieza una partida nueva; solo después de que tu héroe haya muerto.',
    rankings: 'Abre la clasificación; solo después de que tu héroe haya muerto.',
    mainMenu: 'Sale al menú principal. La partida se guarda.',
    return: 'Cierra el menú.',
  },
  settings: {
    inGame: 'Dentro del juego:',
    title: 'En el menú principal:',
  },
  set: {
    zoomOut: 'Hace el mapa más pequeño.',
    defaultZoom: 'Vuelve al tamaño habitual.',
    zoomIn: 'Hace el mapa más grande.',
    scaleUp: 'Dibuja la interfaz un tamaño más grande.',
    immersive: 'Pantalla completa. No aparece si el navegador no lo permite.',
    music: 'Activa o desactiva la música.',
    sound: 'Activa o desactiva los efectos de sonido.',
    brightness: 'Da más luz a la mazmorra.',
    quickslot: 'Muestra el segundo acceso rápido.',
    language: 'Cambia el idioma del juego.',
    agent: 'Si una IA de tu navegador puede ver el juego y jugar. Activado mientras no lo apagues.',
  },
  title: {
    text: 'Cuatro entradas: {play}, {rankings}, {badges} y {about}. El botón {settings}, el del idioma y un botón {wiki} que abre esta wiki en una pestaña nueva comparten una esquina superior, y la flecha de la otra vuelve a la página de inicio del sitio.',
  },
  choose: {
    text: 'Toca una clase para seleccionarla y vuelve a tocarla para leer sobre ella. Cada clase tiene su propia partida guardada, y empezar una nueva la borra. El botón de desafíos funciona cuando ya has ganado una partida. Algunas clases hay que desbloquearlas antes. La primera vez que empiezas una partida nueva, aparece una historia sobre fondo negro; ciérrala para entrar en la mazmorra.',
  },
  rankings: {
    text: 'Las mejores partidas por puntuación, una por línea, con un resplandor detrás de la más reciente. Toca una línea para ver sus cifras, su equipo y las medallas conseguidas en ella.',
  },
  badges: {
    text: 'Las medallas que tienes van primero; toca una para leer cómo la conseguiste. Las demás están en gris y no se pueden abrir.',
  },
  pages: {
    back: 'En estas páginas, la flecha de la esquina vuelve atrás, y Esc también. En el menú principal, Esc solo cierra ventanas.',
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Más en {page}',
} satisfies WikiTranslation<typeof en>;
