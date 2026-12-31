import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  screen: {
    intro: "Che cos'è ogni elemento sullo schermo e che cosa succede quando lo tocchi.",
    alt: "La schermata del dungeon con le parti numerate. L'elenco qui sotto spiega ogni numero.",
  },
  head: {
    parts: 'Le parti dello schermo',
    more: 'Visibili solo a volte',
    icons: "Trova dall'icona",
    marks: 'Segni sulla mappa',
    numbers: 'Colori delle scritte fluttuanti',
    messageColors: 'Colori dei messaggi',
    tap: 'Toccare la mappa',
    gestures: 'Tocco',
    mouse: 'Mouse',
    keyboard: 'Tastiera',
    aiming: 'Lanciare e usare la bacchetta dalla casella rapida',
    stopping: 'Fermarsi, riposare e ripartire',
    camera: 'Spostare e ingrandire la visuale',
    notAvailable: 'Assenti in questo gioco',
    bag: 'Zaino',
    itemSlot: 'Numeri e colori su un oggetto',
    item: "Finestra dell'oggetto",
    wikiLink: 'Pulsante Wiki nelle finestre',
    gameMenu: 'Menu di gioco',
    settings: 'Impostazioni',
    title: 'Menu principale',
    chooseHero: 'Scegliere un eroe',
    rankings: 'Classifica',
    badges: 'Medaglie',
  },
  next: {
    controls: 'Pagina seguente: {page}',
  },
  name: {
    hero: 'Ritratto',
    compass: 'Bussola',
    level: 'Livello',
    experience: "Barra dell'esperienza",
    statusIcons: 'Icone di stato',
    depth: 'Numero del piano',
    keys: 'Chiavi',
    menu: 'Menu',
    enemies: 'Nemici in vista',
    pickup: 'Raccogli',
    resume: 'Riprendi',
    attack: 'Attacca',
    messages: 'Messaggi',
    wait: 'Attendi',
    search: 'Cerca',
    examine: 'Esamina',
    backpack: 'Zaino',
    secondQuickslot: 'Seconda casella rapida',
    quickslot: 'Casella rapida',
    busy: 'In azione',
    prompt: 'Barra delle istruzioni',
    cancel: 'Annulla',
    gold: 'Oro',
    banners: 'Banner e avvisi',
    crosshair: 'Mirino',
    asleep: 'Sonno',
    alert: 'Ti ha notato',
    targetHealth: 'Barra della salute sopra la testa',
    searched: 'Casella perlustrata',
    fog: 'Caselle nere e scurite',
    'tab-backpack': 'Scheda dello zaino',
    'tab-seeds': 'Scheda del sacchetto dei semi',
    'tab-scrolls': 'Scheda del tubo portapergamene',
    'tab-wands': 'Scheda della custodia per bacchette',
    'tab-keys': 'Scheda del portachiavi',
    'journal-depth': 'Piano nel diario',
    'title-settings': 'Impostazioni del menu principale',
    exit: 'Indietro o uscita',
    'challenges-off': 'Sfide, nessuna attiva',
    'challenges-on': 'Sfide, qualcuna attiva',
    starving: 'Morendo di fame',
  },
  part: {
    hero: "L'eroe come appare adesso; l'aspetto cambia con l'armatura. Diventa rosso e gocciola quando la salute è molto bassa. Toccalo per aprire la finestra dell'eroe.",
    compass:
      'Punta dal centro della visuale verso le scale che scendono. Compare dopo che le hai viste o che una pergamena della mappatura magica le ha rivelate.',
    level: "Il livello dell'eroe.",
    experience: 'La linea sottile lungo il bordo in alto. Quando è piena, sali di livello.',
    health: "La tua salute. Qui non ha un numero; il numero è nella finestra dell'eroe.",
    statusIcons:
      "Gli stati che l'eroe ha in questo momento. Non si vede quanto durano ancora. I nomi sono nella pagina “{tab}” della finestra dell'eroe.",
    depth: 'Il piano in cui ti trovi.',
    keys: 'Quante chiavi di ferro di questo piano hai con te. Le altre chiavi non sono contate qui: guarda nello zaino.',
    menu: 'Apre il menu di gioco.',
    enemies:
      "Quanti nemici vedi, compresi quelli che dormono. Ogni tocco sposta la visuale sul successivo e gli mette una barra della salute sopra la testa; se tocchi quando la barra c'è già, la barra sparisce.",
    pickup: "C'è qualcosa sotto i tuoi piedi. Tocca per raccoglierlo o aprirlo.",
    resume:
      "Compare quando il gioco ha fermato l'eroe, per esempio perché è apparso un nuovo nemico. Tocca per proseguire. Non compare se fermi l'eroe con un tuo tocco.",
    attack:
      "Attacca il mostro raffigurato, che è accanto all'eroe. Se i mostri accanto sono più di uno, ne viene scelto uno a caso; resta quello finché non si allontana dall'eroe o non ne colpisci un altro.",
    messages:
      "Che cosa è appena successo. Le righe nuove spingono via quelle vecchie e non si può tornare indietro a leggerle. L'immagine non mostra messaggi.",
    wait: 'Tocca per far passare un turno. Tieni premuto per riposare finché la salute non è al massimo; il riposo finisce anche se stai morendo di fame, se subisci danni o se appare un nuovo nemico.',
    search: {
      one: "Cerca intorno all'eroe porte nascoste, trappole e oggetti. Quello che è a portata e in vista viene sempre trovato. Richiede almeno {n} turno.",
      other:
        "Cerca intorno all'eroe porte nascoste, trappole e oggetti. Quello che è a portata e in vista viene sempre trovato. Richiede almeno {n} turni.",
    },
    examine: "Tocca il pulsante e poi una casella per leggere che cosa c'è. Non richiede turni.",
    backpack:
      'Tocca per aprire lo zaino. Tieni premuto per aprire il catalogo di pozioni e pergamene.',
    secondQuickslot:
      'Si attiva nelle impostazioni dentro il gioco. Se resta vuota, quando esci dal gioco e poi continui è di nuovo disattivata.',
    quickslot:
      "Usa l'oggetto che contiene. Quando è vuota o l'oggetto è finito, con un tocco ne scegli uno. Tieni premuto per cambiarlo.",
    busy: "I puntini che girano sotto il ritratto indicano che l'eroe è impegnato; la barra degli strumenti è scurita e non risponde.",
    prompt: 'Compare quando devi scegliere una casella e dice a che cosa serve. La croce annulla.',
    gold: "Quando l'oro cambia, la quantità compare per un momento sopra il pulsante dello zaino. Gli oggetti che raccogli volano dentro quel pulsante.",
    banners:
      "Grandi banner segnalano un boss sconfitto e la fine della partita; sotto l'ultimo c'è un pulsante per ricominciare. Un banner compare anche quando ottieni una medaglia. Un salvataggio non riuscito viene segnalato sotto la barra di stato.",
  },
  mark: {
    asleep: "Sopra un mostro: sta dormendo. Sopra l'eroe: sta riposando.",
    alert:
      "Il mostro ha appena notato qualcosa: ha visto l'eroe o è stato attirato da un rumore. Il segno sparisce quando il mostro fa il suo turno.",
    targetHealth:
      'Il verde è la salute rimasta. La barra compare sul mostro che colpisci da vicino, contro cui lanci qualcosa o usi la bacchetta, o che scegli con il pulsante dei nemici. La barra è su un solo mostro alla volta.',
    crosshair: 'La casella rapida sta mirando a questo mostro.',
    searched: 'Le caselle appena perlustrate lampeggiano di blu.',
    fog: 'Nera: non visitata e sconosciuta. Scurita: visitata ma fuori vista, e i mostri che ci sono non si vedono. Scurita e bluastra: non visitata, ma rivelata da una pergamena della mappatura magica.',
    noLost:
      "Non c'è un segno per un mostro che ha perso le tue tracce. Usa “{button}” per vedere che cosa sta facendo.",
  },
  numbers: {
    intro: 'Scritte che salgono sopra una testa:',
  },
  floating: {
    default: 'Bianco: attesa e ricerca.',
    positive: 'Verde: guarigione, esperienza, un nuovo livello ed effetti positivi.',
    neutral: 'Giallo: un attacco schivato o parato, e oro raccolto.',
    warning:
      'Arancione: danni dopo i quali resta più di metà della salute. Il colore dice quanta salute resta, non quanto è stato forte il colpo.',
    negative: 'Rosso: danni dopo i quali resta metà della salute o meno, ed effetti negativi.',
  },
  log: {
    info: 'Bianco: un fatto normale.',
    positive: 'Verde: qualcosa di buono.',
    warning: 'Arancione: un avvertimento.',
    negative: 'Rosso: qualcosa di brutto.',
    highlight: 'Giallo: qualcosa da tenere presente.',
  },
  controls: {
    intro: 'Come si fanno le cose con il tocco, con il mouse e con la tastiera.',
  },
  tap: {
    intro:
      "Tocca una casella o fai clic su di essa. La prima riga adatta al caso decide che cosa fa l'eroe:",
    pot: "Un calderone alchemico: se è in vista, scegli subito il seme da distillare; altrimenti l'eroe prima si avvicina.",
    char: "Una creatura in vista: l'eroe attacca il mostro, oppure raggiunge il committente o il negoziante e ci parla.",
    heap: "Un oggetto in vista: l'eroe lo raggiunge e lo raccoglie, lo compra o lo apre, anche se è sotto i suoi piedi.",
    door: "Una porta chiusa a chiave: l'eroe la raggiunge e la sblocca.",
    stairs:
      "Le scale: l'eroe le raggiunge e sale o scende, senza chiedere conferma. La salita del primo piano fa uscire solo se hai con te l'amuleto.",
    else: "Tutto il resto: l'eroe ci va. Le caselle nere, sconosciute, non si possono raggiungere. Per un baratro accanto all'eroe, prima viene chiesto se vuoi saltare.",
    busy: "Mentre l'eroe sta già facendo qualcosa, un tocco in qualsiasi punto serve solo a fermarlo.",
  },
  col: {
    want: 'Per',
    how: 'Fai così',
  },
  want: {
    walk: 'Camminare, attaccare, raccogliere, aprire',
    pan: 'Spostare la visuale',
    zoom: 'Ingrandire o ridurre la mappa',
    hold: 'Tenere premuto un pulsante',
    stop: "Fermare quello che fa l'eroe",
    close: 'Chiudere una finestra',
    menu: 'Aprire il menu',
    bag: 'Aprire lo zaino',
    focus: "Passare da un pulsante all'altro",
  },
  how: {
    tapCell: 'Tocca la casella',
    clickCell: 'Fai clic sulla casella',
    noKeys: 'Non si può; funzionano solo la barra degli strumenti e i pulsanti laterali',
    dragFinger: 'Trascina con un dito',
    dragMouse: 'Trascina tenendo premuto il tasto',
    pinch: 'Pizzica con due dita',
    zoomButtons: 'Usa i pulsanti dello zoom nelle impostazioni',
    holdFinger: { one: 'Tieni premuto per {n} secondo', other: 'Tieni premuto per {n} secondi' },
    holdMouse: {
      one: 'Tieni premuto per {n} secondo o fai clic con il tasto destro',
      other: 'Tieni premuto per {n} secondi o fai clic con il tasto destro',
    },
    shiftEnter: 'Con il focus sul pulsante, premi Maiusc e Invio',
    tapAnywhere: 'Tocca un punto qualsiasi della mappa',
    clickAnywhere: 'Fai clic in un punto qualsiasi della mappa',
    esc: 'Premi Esc',
    tapOutside: 'Tocca fuori dalla finestra',
    clickOutside: 'Fai clic fuori dalla finestra',
    menuButton: 'Tocca il pulsante del menu',
    clickMenuButton: 'Fai clic sul pulsante del menu',
    escMenu: "Premi Esc quando non c'è niente da annullare",
    bagButton: 'Tocca il pulsante dello zaino',
    clickBagButton: 'Fai clic sul pulsante dello zaino',
    menuKey:
      "Premi il tasto del menu contestuale: apre l'ultima borsa che hai guardato; premilo di nuovo per chiuderla",
    tab: 'Tab e Maiusc con Tab; Invio o Spazio per premere. Nelle schede usa le frecce, Inizio e Fine',
  },
  android:
    'Il gesto o il tasto Indietro di Android funziona come Esc, se il browser lo consente. Su iPhone, scorrere per tornare indietro fa lasciare la pagina.',
  closableWhere:
    'Alcune domande richiedono una risposta: toccare fuori o premere Esc non le chiude.',
  longPressWhere:
    'La pressione prolungata esiste solo per i pulsanti di attesa, zaino e casella rapida e per gli oggetti nello zaino.',
  aiming: {
    first:
      "Con un'arma da lancio o una bacchetta nella casella rapida, toccala una volta per mirare. Se un nemico in vista può essere colpito, compare un mirino sulla casella rapida e su quel nemico.",
    second:
      "Tocca di nuovo la casella rapida per lanciare l'arma o usare la bacchetta contro quel nemico, oppure tocca tu una casella della mappa. Senza mirino devi scegliere una casella.",
    which:
      "L'ultimo bersaglio resta finché può essere colpito; altrimenti viene scelto il primo nemico che si può colpire, non sempre il più vicino.",
    cancel: 'La croce sulla barra delle istruzioni, o Esc, annulla.',
  },
  stopping: {
    text: "L'eroe si ferma da solo quando appare un nuovo nemico; il pulsante “{button}” lo fa poi proseguire. Anche un tocco o Esc lo fermano.",
    rest: "Tieni premuto “{button}” per riposare. Intanto sopra l'eroe compare “Zz”.",
    windows:
      "Il gioco non va in pausa mentre una finestra è aperta. Un eroe in cammino verso un punto lontano continua, anche giù per le scale, e la finestra mostra le cose com'erano quando è stata aperta.",
  },
  camera: {
    text: "Dopo un trascinamento o uno zoom con due dita, la visuale smette di seguire l'eroe; con un passo torna a seguirlo. Lo zoom della mappa si fa con due dita o con i pulsanti nelle impostazioni.",
  },
  no: {
    bossBar:
      "I boss non hanno una barra della salute a parte: l'hanno sopra la testa come ogni mostro.",
    turns: 'Gli stati non mostrano quanti turni restano.',
    minimap: "Non c'è una minimappa; trascina la visuale per guardarti intorno.",
    keys: "Con la tastiera non si può far camminare l'eroe e nessuna lettera è assegnata a cercare o attendere. La rotellina del mouse non fa lo zoom. I gamepad non sono supportati.",
    tooltips: 'Passando il mouse su un pulsante non compare nessun suggerimento.',
    scrollback: 'Non si può tornare indietro ai vecchi messaggi.',
  },
  windows: {
    intro: 'Che cosa significano i numeri nello zaino e che cosa contiene ogni finestra e menu.',
  },
  bag: {
    text: "I primi quattro spazi sono per arma, armatura e due anelli; quelli vuoti ne mostrano la sagoma. L'ultimo spazio è l'oro. Sacchetto dei semi, tubo portapergamene, custodia per bacchette e portachiavi, se li hai, aggiungono delle schede.",
    hold: 'Tieni premuto un oggetto che può andare nella casella rapida per metterlo nella prima; lo zaino si chiude.',
  },
  slot: {
    alt: 'Un oggetto con un numero in quattro punti.',
    quantity:
      'Quantità; cariche rimaste e massime di una bacchetta (un punto interrogativo se non sono note); quanto è piena la fiala di rugiada; il piano di una chiave.',
    strength:
      "Requisito di forza di un'arma o un'armatura. Dopo i due punti è il valore esatto, in rosso se la tua forza non basta; in arancione con un punto interrogativo è solo il valore usuale per quel tipo.",
    level:
      "Livello dell'oggetto: verde sopra zero, rosso sotto, arancione se è rotto. A zero non c'è niente, tranne se è noto che c'è una maledizione.",
    durability:
      "Tre quadratini mostrano la durabilità: meno sono i verdi, più l'oggetto è usurato. Non compaiono finché il livello è ignoto.",
    equipped: "Sfondo più chiaro: l'oggetto è equipaggiato.",
    unidentified: 'Viola: non identificato.',
    cursed: 'Rosso: la maledizione è nota.',
    faded: 'Icona e numeri sbiaditi: ora non si può scegliere.',
  },
  item: {
    text: "Il nome ha il colore del livello dell'oggetto e la barra sotto è la durabilità. I pulsanti sono le azioni possibili; quello giallo è ciò che fa la casella rapida con quell'oggetto.",
  },
  hero: {
    text: 'Forza, salute, esperienza, oro raccolto e piano più profondo; una seconda pagina elenca gli stati attivi. Da qui apri queste finestre: {catalogue}, {journal}.',
  },
  catalogue: {
    text: 'Tutte le pozioni e le pergamene. Quelle conosciute mostrano il loro aspetto e si aprono con un tocco; quelle che hai con te mostrano la quantità e si possono usare da qui. Quelle sconosciute mostrano un punto interrogativo e il nome, e non si aprono.',
    busy: "Mentre l'eroe è impegnato, i pulsanti delle azioni aperti da qui non fanno niente.",
  },
  journal: {
    text: 'A quali piani si trovano i pozzi, i calderoni alchemici, i giardini, le statue, i fuochi sacrificali e i committenti che hai trovato; il piano attuale è evidenziato. Una voce sparisce quando è esaurita o completata. I negozi non sono elencati.',
  },
  examine: {
    text: "Di un mostro si vedono descrizione, salute, effetti e che cosa sta facendo. Se esamini il tuo eroe, si apre la finestra dell'eroe. Altrove leggi la descrizione dell'oggetto, della pianta o del terreno. Fuori dalla vista viene detto solo il terreno, e i luoghi non visitati sono sconosciuti.",
  },
  wikiLink: {
    text: "Le finestre che riguardano un oggetto, un mostro, una pianta o alcuni tipi di terreno, anche quelle aperte dal catalogo, hanno un piccolo pulsante Wiki grigio all'estremità destra della riga del titolo, se il wiki ne parla. Apre quella voce in una nuova scheda; la partita resta dov'è.",
    unknown:
      'Per una pozione, una pergamena, una bacchetta o un anello non identificati, apre solo la pagina di quel tipo. Forzieri, tombe, resti e le trappole o le porte che non hai trovato non hanno il pulsante. Neanche le finestre per comprare e vendere del negozio; lo mostra invece quella che si apre esaminando una merce in vendita.',
  },
  menu: {
    settings: 'Apre le impostazioni.',
    challenges: "Mostra le sfide di questa partita; c'è solo se ce n'è qualcuna attiva.",
    wiki: 'Apre questo wiki in una nuova scheda.',
    start: "Inizia una nuova partita; solo dopo la morte dell'eroe.",
    rankings: "Apre la classifica; solo dopo la morte dell'eroe.",
    mainMenu: 'Torna al menu principale. La partita viene salvata.',
    return: 'Chiude il menu.',
  },
  settings: {
    inGame: 'Dentro il gioco:',
    title: 'Nel menu principale:',
  },
  set: {
    zoomOut: 'Rimpicciolisce la mappa.',
    defaultZoom: 'Torna alla dimensione normale.',
    zoomIn: 'Ingrandisce la mappa.',
    scaleUp: "Ingrandisce l'interfaccia di una misura.",
    immersive: 'Schermo intero. Non compare se il browser non lo permette.',
    music: 'Attiva o disattiva la musica.',
    sound: 'Attiva o disattiva gli effetti sonori.',
    brightness: 'Rende il dungeon più luminoso.',
    quickslot: 'Mostra la seconda casella rapida.',
    language: 'Cambia la lingua del gioco.',
    agent:
      'Se un’IA nel tuo browser può vedere il gioco e giocare. Attivo finché non lo disattivi.',
  },
  title: {
    text: "Quattro voci: {play}, {rankings}, {badges} e {about}. In uno degli angoli in alto ci sono il pulsante {settings}, il pulsante della lingua e un pulsante {wiki} che apre questo wiki in una nuova scheda; la freccia nell'altro angolo riporta alla pagina iniziale del sito.",
  },
  choose: {
    text: 'Tocca una classe per selezionarla e toccala di nuovo per leggerne la descrizione. Ogni classe ha la sua partita salvata, e iniziarne una nuova la cancella. Il pulsante delle sfide funziona dopo una vittoria. Alcune classi vanno prima sbloccate. La prima volta che inizi una nuova partita compare una storia su sfondo nero; chiudila per entrare nel dungeon.',
  },
  rankings: {
    text: "Le partite migliori per punteggio, una per riga, con un bagliore dietro la più recente. Tocca una riga per vederne i numeri, l'equipaggiamento e le medaglie ottenute.",
  },
  badges: {
    text: "Le medaglie che hai vengono per prime; toccane una per leggere come l'hai ottenuta. Le altre sono in grigio e non si aprono.",
  },
  pages: {
    back: "In queste pagine la freccia nell'angolo torna indietro, e anche Esc. Nel menu principale Esc chiude solo le finestre.",
  },
  button: {
    symbol: '{symbol} ({name})',
  },
  see: 'Vedi anche: {page}',
} satisfies WikiTranslation<typeof en>;
