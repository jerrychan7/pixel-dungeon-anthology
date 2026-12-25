import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  statsNote:
    "I dati sulle stanze e sull'intera partita provengono da {runs} partite generate; una probabilità riferita a un piano indica che ce n'è almeno uno. Contano gli oggetti nelle stanze, a terra e nei negozi, non il bottino dei mostri, ciò che si trova nell'erba alta né l'arma impugnata da una statua animata.",
  region: {
    '5': 'Fogne',
    '10': 'Prigione',
    '15': 'Caverne',
    '20': 'Metropoli dei Nani',
    '26': 'Sale Demoniache',
  },
  bossFloor: 'Piano del boss: {boss}',
  shopFloor: "Su questo piano c'è un negozio.",
  lastFloor: "L'ultimo piano. Nessun mostro.",
  monsters: 'Mostri',
  startCount: 'Numero di mostri',
  variant: 'Un mostro sostitutivo diventa la sua variante rara con probabilità {chance}.',
  always: 'Sempre su questo piano:',
  maybe: 'Assegnati dalle regole di generazione. Il bottino casuale e i negozi non sono contati.',
  food: 'Ogni piano normale riceve una razione o un pasty (oro invece nella sfida “A dieta”); i piani dei boss no.',
  people: 'Personaggi:',
  feeling: {
    CHASM: 'Piano con baratri',
    WATER: 'Piano allagato',
    GRASS: "Piano invaso dall'erba",
  },
  feelings:
    'Tranne il primo piano e i piani dei boss, un piano può avere ciascuna di queste disposizioni speciali con probabilità {chance} (mai quella con i baratri subito prima di un boss; al piano {depth} solo quella con i baratri ha un effetto):',
  view: 'Distanza visiva',
  viewCells: { one: '{n} casella', other: '{n} caselle' },
  sale: 'In vendita',
  item: 'Oggetto',
  saleRandom:
    'Ci sono anche pozioni casuali ×{potions} e pergamene casuali ×{scrolls}. Non identificate: pozione {potion}, pergamena {scroll}. Una volta identificate il prezzo dipende dal tipo: pozioni {potionKnown}, pergamene {scrollKnown}.',
  traps: 'Trappole e terreno',
  trapsIntro:
    "La maggior parte delle trappole all'inizio è nascosta. Una trappola funziona una sola volta. Le creature che volano non fanno scattare le trappole, e i mostri non fanno scattare quelle nascoste. Un oggetto lanciato su una trappola la fa scattare.",
  trap: {
    ToxicTrap:
      'Libera gas tossico che si espande e, a ogni turno, danneggia chiunque vi si trovi dentro e non sia immune. Il danno cresce con la salute massima e con la profondità del piano. Una porta chiusa trattiene il gas.',
    FireTrap:
      'Appicca un incendio. Chiunque vi si trovi dentro brucia per un massimo di {turns} turni.',
    ParalyticTrap:
      'Libera gas paralizzante. Chiunque vi si trovi dentro e non sia immune viene paralizzato; ogni turno nel gas rinnova {turns} turni.',
    PoisonTrap: 'Avvelena chi la calpesta.',
    AlarmTrap:
      'Sveglia i mostri del piano e li attira verso la trappola. Le statue animate restano dove sono.',
    LightningTrap:
      'Ti toglie una parte della salute attuale pari a {share}. Ogni tua bacchetta non piena guadagna una carica.',
    GrippingTrap: "Fa sanguinare e azzoppa per {turns} turni. L'armatura riduce il sanguinamento.",
    SummoningTrap:
      'Evoca mostri attorno alla trappola: {counts}. Non fa niente sui piani dei boss.',
  },
  gasNote:
    "Per piano: danni del gas tossico a turno (per un guerriero con il livello dell'eroe uguale alla profondità), turni di veleno e sanguinamento senza armatura.",
  chasm:
    'Un eroe che cade arriva al piano successivo, perde una parte della salute massima pari a {share} e viene azzoppato. I mostri che cadono spariscono e basta.',
  highGrass:
    "Diventa erba quando qualcuno ci cammina sopra o un oggetto vi cade. Probabilità di un seme: {seed}; di una goccia di rugiada: {dew}. L'{ring} aumenta entrambe; uno deteriorato le annulla, e lo fa anche la sfida “Terre aride”. Qui il guardiano riceve anche la pelle coriacea.",
  roomsNote:
    'Queste sono le stanze speciali. Un piano può averne diverse; ogni tipo compare al massimo una volta per piano.',
  room: {
    SHOP: 'Il negoziante vende le merci disposte sul pavimento e compra i tuoi oggetti.',
    BLACKSMITH:
      'La fucina del fabbro, circondata da trappole di fuoco, con armi o armature sparse in giro.',
    TREASURY:
      "Oro attorno a una statua. Nelle camere del tesoro, con probabilità {chest}, l'oro è nei forzieri, e in quel caso uno di questi è sempre un mimic.",
    ARMORY: 'Armi, armature o bombe.',
    LIBRARY: 'Librerie, statue e pergamene.',
    LABORATORY: 'Un calderone alchemico e delle pozioni.',
    VAULT:
      'Una bacchetta o un anello. Su un piedistallo, in un forziere chiuso a chiave, oppure a scelta tra due forzieri di cristallo: probabilità di ciascun caso {each}.',
    TRAPS:
      'Tra te e il premio: trappole a gas tossico ({toxic}), trappole a gas paralizzante ({paralytic}) o un baratro ({chasm}); al piano prima di un boss il baratro è sostituito da trappole evocatrici. Il premio è in un forziere con probabilità {chest}.',
    STORAGE: 'Provviste assortite.',
    MAGIC_WELL: 'Un pozzo con una di tre acque magiche. Funziona una sola volta.',
    GARDEN:
      'Erba alta. I giardini che contengono un {honeypot} sono una quota pari a {jar}; negli altri è piantata questa pianta: {sungrass}.',
    CRYPT: "Una tomba che contiene un'armatura. Aprendola si libera uno {wraith} o più di uno.",
    STATUE:
      "Una fila di statue e una statua animata che fa la guardia alla sua arma. Uccidila per ottenere l'arma.",
    POOL: 'Una stanza allagata con dei piranha e, in fondo, un premio su un piedistallo, in un forziere con probabilità {chest}.',
    RAT_KING: 'Il tesoro di forzieri del re dei topi. Uno di questi è un mimic.',
    WEAK_FLOOR:
      'Circa metà è un baratro. Saltando o cadendo qui di solito finisci in una fossa al piano successivo.',
    PIT: "Dove arrivi dopo essere caduto attraverso un pavimento fragile. I resti contengono la chiave e un po' di bottino; se tra questo c'è qualcosa di maledetto, esce uno spettro.",
    ALTAR:
      'Un fuoco sacrificale su una piattaforma circondata dal baratro (erba alta al piano prima di un boss). Una creatura che entra nel fuoco riceve il segno; morire con il segno è un sacrificio. Con abbastanza sacrifici si ottiene una ricompensa.',
  },
  door: {
    LOCKED: 'Porta chiusa a chiave.',
    BARRICADE: 'Il passaggio è bloccato da una barricata o da una libreria.',
    HIDDEN: 'Porta nascosta; cercala per trovarla.',
    PLAIN: 'Porta normale, forse nascosta.',
    OPEN: 'Porta normale, mai nascosta.',
    ALTAR:
      "C'è una porta solo quando accanto c'è una stanza normale ({chance}); può essere nascosta.",
    PIT: "Chiusa a chiave da fuori. La {key} è nei resti all'interno, per permettere di uscire a chi ci è caduto.",
  },
  provided: "Su questo piano c'è anche una {item}.",
  vaultKey: 'Per i forzieri ti serve anche la {key}, che si trova su questo piano.',
  floorsSeen:
    'Piani {floors}, probabilità per ciascuno: {chance}; almeno una volta in una partita: {game}.',
  contents: 'Contenuto',
  kindColumn: 'Tipo',
  inRoom: 'Nella stanza',
  kind: {
    weapons: 'Armi',
    armor: 'Armature',
    potions: 'Pozioni',
    scrolls: 'Pergamene',
    wands: 'Bacchette',
    rings: 'Anelli',
    food: 'Cibo',
  },
  piles: 'Mucchi di oggetti: {count}.',
  creatures: "All'interno:",
  count: 'Numero: {count}.',
  containers: 'Contenitori:',
  heap: {
    CHEST: 'Forziere',
    MIMIC: 'Mimic',
    TOMB: 'Lapide',
    SKELETON: 'Resti scheletrici',
    LOCKED_CHEST: 'Forziere chiuso a chiave',
    CRYSTAL_CHEST: 'Forzieri di cristallo',
  },
  water: {
    health:
      'Bevendo: salute al massimo; finiscono veleno, azzoppamento, debolezza e sanguinamento, le maledizioni sugli oggetti indossati vengono rimosse e la fame sparisce. Una {vial} lasciata dentro si riempie.',
    awareness:
      "Bevendo: l'arma, l'armatura e gli anelli che indossi vengono identificati, scopri quali oggetti che porti sono maledetti, i segreti del piano vengono rivelati e percepisci gli oggetti per {turns} turni. Un oggetto lasciato dentro viene identificato.",
    transmutation:
      'Bevendo: il tuo eroe è travestito per {turns} turni. Un oggetto lasciato dentro si trasforma in un altro dello stesso tipo: arma, pergamena, pozione, anello, bacchetta o seme. I miglioramenti restano (una bacchetta non conserva penalità).',
  },
  swapColumn: 'Metti dentro',
  resultColumn: 'Ricevi',
  swapNote:
    "La {sword} e le armi da lancio non cambiano. La {upgrade} e la {enchant} si trasformano l'una nell'altra; la {strength} diventa {might}.",
  altarNeed: 'Esperienza da offrire',
  altarWorth:
    'Ogni mostro sacrificato vale {times} volte la sua esperienza. Quando il livello del tuo eroe è troppo alto perché il mostro gli dia esperienza, non vale niente. Il segno dura {turns} turni e si rinnova finché resti nel fuoco, e finché qualcosa sta nel fuoco gli altri mostri si avvicinano. Conta anche la morte del tuo eroe con il segno.',
  altarReward: 'Ricompensa: {item}.',
  altarMark:
    "Ricevi il segno stando nel fuoco, e un eroe segnato lo passa a ciò che colpisce con un attacco in mischia (anche a mani nude) o con un'arma da lancio, ma non usando una bacchetta. Vedi {mark}.",
  altarAfter:
    'Dopo la ricompensa il fuoco si spegne e non segna più niente di nuovo. I segni ancora attivi continuano a funzionare: ogni mostro segnato che muore e ti dà ancora esperienza fa guadagnare un altro oggetto: {item}. Se carichi un salvataggio o lasci il piano dopo la ricompensa, una pergamena successiva non cade più qui, e di solito non si può raggiungere.',
  respawnTitle: 'Nuovi mostri e notte',
  respawn:
    'Ogni {day} turni il dungeon controlla il piano: se ha meno mostri del limite, ne compare un altro in una stanza normale, fuori dalla tua vista, e va in giro. Il limite viene scelto di nuovo a ogni controllo nello stesso intervallo del numero di mostri del piano. I mostri delle stanze speciali e i personaggi contano per il limite.',
  respawnNone: 'Ai piani {floors} non compaiono nuovi mostri.',
  night:
    "Se è notte viene deciso ogni volta che entri in un piano, anche quando continui una partita salvata: è notte quando l'orologio del tuo dispositivo segna un'ora prima delle {hour} del mattino, e resta così finché sei su quel piano. Di notte il controllo arriva ogni {night} turni, ricevi un avviso quando entri in un piano senza boss, le uccisioni contano anche per una delle medaglie e la superficie in cui torni è mostrata di notte.",
  respawnAmulet:
    "Quando hai l'{amulet}, l'intervallo notturno vale a qualsiasi ora, e i nuovi mostri si dirigono dove sei.",
  torch: 'Una torcia accesa porta la tua distanza visiva ad almeno {cells} caselle.',
  usualView:
    'Senza la sfida “{challenge}”, la distanza visiva è di {cells} caselle nella maggior parte dei piani; i piani in cui è più corta lo indicano.',
  questSure: '{npc} compare a uno dei piani {floors}, una volta per partita.',
  questMostly:
    '{npc} compare al massimo a uno dei piani {floors}; partite in cui compare: {chance}.',
  noSpawn:
    'Questo piano non piazza il cibo e gli altri oggetti che un piano normale riceve. Quelli previsti qui vanno persi.',
  floorsMostly: 'Molto più comune ai piani {floors}: {chance}.',
  goods: 'Merci e prezzi sono elencati sotto ogni piano con negozio: {floors}.',
  dewVial: '{item}: esattamente una per partita, a uno dei piani {floors}.',
  bossExit: "L'uscita è bloccata; il boss lascia la {key}, che la apre.",
  priceHead: 'Prezzo (non identificato / identificato)',
  mustHave:
    'I magazzini, le fosse, le stanze delle trappole e le stanze allagate possono contenere le cose che il piano deve piazzare (chiavi, cibo, pozioni della forza, pergamene del miglioramento e così via); le biblioteche solo le sue pergamene, i laboratori solo le sue pozioni.',
  shopPeople: "All'interno: {keeper}; al piano {depth}, {imp}.",
  gardenShadows: 'Finché non vedi nessun nemico, stare nella luce dà lo stato {shadows}.',
  rulesTitle: 'Regole valide per tutte',
  floorsColumn: 'Piani',
  regionColumn: 'Regione',
  totalsNote:
    "Numero medio di pergamene dell'incantamento generate in ogni regione, nelle partite campione.",
  startNote:
    'Il numero di mostri indica quanti ce ne sono quando arrivi, senza contare le stanze speciali. Quelli uccisi vengono sostituiti lentamente.',
  variantNames: 'Varianti rare: {names}',
  trapFloors: 'Piani: {floors}.',
  summonOne: '{count} ({chance})',
  rule: {
    locked: 'Una porta chiusa a chiave si apre con la {key} che si trova sullo stesso piano.',
    door: 'Probabilità di una porta nascosta: nessuna al piano {first}; ai piani {rising} sale da {early} a {last}; dal piano {fixed} in poi è {later}. Il negozio al piano {depth} non ne ha mai.',
    barricade: 'Le barricate e le librerie bruciano: la {item} viene piazzata sullo stesso piano.',
  },
  usualFloors: 'Se una stanza non dice altro, può comparire ai piani {floors}.',
  floorsUsual: 'Probabilità per piano: {chance}; almeno una volta in una partita: {game}.',
  quantity: 'Quantità',
  from: {
    fireTrap: 'Trappola di fuoco',
    paralyticTrap: 'Trappola a gas paralizzante',
    fire: 'Fuoco',
    paralyticGas: 'Gas paralizzante',
    confusionGas: 'Gas della confusione',
    freezing: 'Gelo',
    web: 'Ragnatela',
    regrowth: 'Vegetazione che ricresce',
    foliage: 'La luce di un giardino',
    sacrificialFire: 'Fuoco sacrificale',
    poisonTrap: 'Trappola a dardi avvelenati',
    grippingTrap: 'Trappola a tagliola',
    chasm: 'Caduta in un baratro',
    highGrass: "Calpestare l'erba alta",
    wardenOnly: 'Solo guardiani',
    transmutationWell: 'Pozzo della trasmutazione',
  },
} satisfies WikiTranslation<typeof en>;
