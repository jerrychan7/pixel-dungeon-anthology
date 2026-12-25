import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  allRings: 'Tutti gli anelli',
  looks: "Aspetto prima dell'identificazione (rimescolato a ogni partita)",
  charges: 'Cariche',
  recharge: 'Turni per carica',
  mageRecharge: 'Turni per carica (mago)',
  uses: 'Usi prima di rompersi',
  wornTurns: 'Turni indossato prima di rompersi',
  never: 'Mai',
  melee: 'Danni in mischia',
  notSold: 'I negozi non vendono bacchette né anelli.',
  share: 'Quota tra le bacchette casuali',
  onTarget: 'Danni',
  jump: 'Danni dopo un salto',
  water: 'Danni in acqua',
  range: 'Portata (caselle)',
  oneTarget: 'Un bersaglio',
  twoTargets: 'Due bersagli',
  threeTargets: 'Tre bersagli',
  burning: 'In fiamme (turni)',
  radius: 'Raggio (caselle)',
  centerDamage: 'Danni al centro',
  edgeDamage: 'Danni al bordo',
  paralysisChance: 'Paralisi al centro',
  poisonTotal: 'Danno totale',
  effectTurns: 'Turni',
  actionTime: "All'inizio, turni per un'azione da un turno",
  sheep: 'Pecore',
  sheepTurns: 'Durata pecore (turni)',
  blinkDistance: 'Distanza (caselle)',
  reachDistance: 'Portata (caselle)',
  accuracy: 'Precisione',
  evasion: 'Evasione',
  actionCost: 'Tempo di ogni azione',
  regenTurns: 'Turni per punto di salute',
  hungerRate: 'Velocità della fame',
  wake: 'Un nemico addormentato si sveglia (per turno)',
  spot: 'Un nemico che vaga ti nota (per turno)',
  noRingOf: "{label}, senza l'anello: {value}",
  noRing: "Senza l'anello: {value}",
  powerBonus: 'Variazione del livello delle bacchette',
  resist: 'Probabilità di resistere',
  debuffTime: 'Durata degli effetti negativi',
  seed: 'Seme',
  dew: 'Goccia di rugiada',
  recharging:
    'Si ricaricano anche le bacchette nello zaino. Un mago le ricarica più in fretta quanto più alto è il livello della bacchetta.',
  generatedWand: 'Una bacchetta generata a caso è +{a} ({zero}), +{b} ({one}) o +{c} ({two}).',
  meleeRule: 'Solo il mago può impugnare una bacchetta come arma da mischia.',
  mergeExample: 'Per esempio, +{a} e +{b} danno +{result}.',
  slowness:
    "Più turni restano, più il bersaglio è lento. Riprende velocità man mano che l'effetto si esaurisce, quindi la “metà velocità” della descrizione del gioco non è precisa. Usando di nuovo la bacchetta si aggiunge al tempo rimasto.",
  amok: 'Usando di nuovo la bacchetta si aggiunge al tempo rimasto.',
  flock:
    'Le pecore non si possono uccidere, bloccano la vista e fanno scattare le trappole sotto di loro. Negli spazi stretti possono essercene di meno.',
  ringBreak:
    'Gli anelli da +{from} in su si usurano mentre li indossi. Un anello rotto funziona come uno a +{broken}.',
  stackAdd: 'Due anelli di questo tipo sommano i loro livelli. Due a +{one} danno {value}.',
  stackSatiety: 'Due anelli di questo tipo sommano i loro livelli. Due a +{one} danno {value}.',
  stackMending: 'Due anelli di questo tipo sommano i loro livelli. Due a +{one} danno {value}.',
  haste: 'Non fa ricaricare le bacchette né crescere la fame più in fretta per turno.',
  shadows:
    'La tabella vale per un nemico a {distance} caselle che può vederti e non vola. I nemici più vicini ti notano più facilmente.',
  elementsSources: 'Fonti a cui si resiste:',
  fromAvalanche: 'al centro; più bassa allontanandosi',
  missileCharges: 'Cariche ({wand})',
  missileAt: 'Danni ({wand} a +{base})',
  battlemage: 'Bonus del {name}',
  disenchant:
    "Disincanta (solo se migliorata): la {wand} viene distrutta e un'altra bacchetta guadagna un livello. Richiede {turns}.",
  lightning:
    "Il fulmine salta su una creatura a caso accanto a quella colpita e continua a saltare finché ce n'è una non ancora colpita e restano danni, facendone ogni volta di meno. Può colpire anche te. Le creature in acqua subiscono danni doppi, tranne se volano. L'{ring} può far resistere al fulmine.",
  disintegration:
    "Il raggio attraversa tutti quelli che incontra entro la sua portata, e ogni creatura in più lo rende più forte contro tutte. Distrugge porte e cartelli e schiaccia l'erba alta. L'{ring} non ne cambia la portata.",
  firebolt:
    "Incendia anche la casella dove arriva e le caselle infiammabili lungo il percorso. Lo stato {burning} dura fino a {turns}; può spegnersi prima, e l'acqua lo spegne.",
  power:
    "Cambia danni, durata e portata delle bacchette (non le cariche né la ricarica, non i danni in mischia e non la portata della {wand}). L'effetto di una bacchetta non scende mai sotto +{base}.",
  detection:
    'Indossandolo si cerca una volta. Con due anelli conta solo il livello positivo più alto, e i livelli negativi si sommano.',
  haggler:
    'I prezzi dei negozi vengono moltiplicati per {factor}; quello che ricavi vendendo non cambia. Non si può migliorare e non si rompe mai.',
  elements:
    'Resistere non è essere immuni: quando succede, un colpo da {amount} fa invece {damage} danni. La colonna della durata vale solo per le fonti che tengono conto di questo anello, tra cui: {list}. Le durate fisse, come la paralisi causata dalla {avalanche}, restano uguali.',
  allWands: 'Tutte le bacchette',
  selfCondition: "quando l'effetto colpisce te",
  searchRadius: 'Raggio di ricerca in caselle (cercando e camminando)',
  noticeChance: 'Probabilità per casella nascosta camminando, rispetto a senza anello',
  herbalism:
    "Probabilità ogni volta che si calpesta l'erba alta. Un anello di livello negativo blocca entrambi i ritrovamenti, maledetto o no; un anello maledetto di livello positivo li aumenta comunque. Alcune sfide li bloccano del tutto.",
  grassWall: "Caselle d'erba alta: colpendo un lungo muro",
  grassTarget: "Caselle d'erba alta: colpendo una creatura allo scoperto",
  selfZap:
    'Mirare a un muro o ad altro in cui non puoi entrare, proprio accanto a te (non una porta chiusa), fa fermare la scarica su di te. Ogni bacchetta indica che cosa succede.',
  selfHit: 'Mirando a un muro adiacente: colpisce te.',
  selfLightning: 'Mirando a un muro adiacente: il fulmine colpisce te e da te può saltare oltre.',
  selfAvalanche: 'Mirando a un muro adiacente: le rocce cadono intorno a te e ti colpiscono.',
  selfRegrowth:
    "Mirando a un muro adiacente: se sei su un pavimento o sull'erba, l'erba alta cresce sotto di te e ti fa mettere radici.",
  selfTeleport: 'Mirando a un muro adiacente: vieni teletrasportato in un punto a caso.',
  selfAmok: 'Mirando a un muro adiacente: ricevi lo stato {vertigo} (non Frenesia) per {turns}.',
  selfFlock: 'Mirando a un muro adiacente: le pecore compaiono intorno a te.',
  selfBlink: 'Mirando a un muro adiacente: resti dove sei.',
  selfNothing: 'Mirando a un muro adiacente: non succede nulla, ma si consuma una carica.',
  teleport: 'I miglioramenti non cambiano quello che fa il teletrasporto.',
  wandBreak:
    'Si usurano solo le bacchette migliorate. Una bacchetta rotta conserva il limite di cariche, ma i suoi effetti, i danni in mischia e la velocità di ricarica del mago tornano a +{base}; la portata della {wand} resta.',
  zapTime:
    "Usare la bacchetta richiede {turns}, anche quando non ha cariche (in quel caso non succede nulla). La scarica prosegue oltre una casella vuota finché non incontra un muro o qualcosa che blocca la vista, come una porta chiusa o l'erba alta. Le creature sul percorso la fermano, tranne nel caso di: {through}.",
  merge:
    'Unione: con due bacchette dello stesso tipo, quella su cui scegli Unisci si consuma, e quella che scegli dopo ottiene il livello più alto dei due più uno. Le cariche rimaste nella bacchetta consumata vanno perse. Richiede {turns}.',
  battlemageRule:
    "Un {name} che colpisce con una bacchetta prima guadagna una carica (se il colpo fa danni e la bacchetta non è piena), poi aggiunge danni pari alle cariche attuali; quindi non si aggiunge nulla se l'armatura para il colpo e non ci sono cariche. Con la bacchetta piena i danni extra valgono comunque e la bacchetta si usura un po'. Il massimo dei danni extra è pari al limite di cariche, quindi è più alto per la {wand}.",
  regrowth:
    "Il pavimento semplice lungo il percorso diventa erba. L'erba alta si diffonde dal punto in cui finisce la scarica, se quella casella è pavimento o erba, e chi vi si trova riceve lo stato {roots}. Quanta ne cresce dipende dai muri intorno.",
  avalanche:
    "Le rocce cadono dove finisce la scarica e feriscono le creature nell'area, anche tu. Chi sopravvive può restare paralizzato per {turns}; altri danni possono interrompere prima la paralisi. Danni e probabilità di paralisi calano con la distanza dal centro. Tutte le trappole nell'area scattano e l'erba alta viene calpestata.",
  blink:
    "Arrivi fin dove arriva la scarica, entro la distanza qui sotto. Se sul percorso c'è una creatura, ti fermi accanto a lei. Atterrando puoi far scattare una trappola o cadere in un baratro.",
  reach:
    "Le caselle lungo il percorso hanno le trappole fatte scattare e l'erba alta calpestata, e le porte aperte si chiudono. La prima creatura incontrata si scambia di posto con te. La prima pila di oggetti ferma la scarica: gli oggetti sciolti vengono da te; forzieri, lapidi e resti si aprono da lontano; la merce in vendita, i forzieri chiusi a chiave e i forzieri di cristallo restano come sono.",
  satiety:
    "A +{stop} la fame smette di crescere; se i livelli sommati vanno oltre, la fame torna indietro. Quando stai già morendo di fame l'anello non fa nulla.",
  gasElectric: 'gas tossico, trappole fulminanti',
  ringShare:
    "L'{haggler} e l'{thorns} non compaiono mai a caso. Ciascuno degli altri {count} anelli costituisce {share} degli anelli casuali.",
  ringLevels:
    "Un anello trovato a caso è {goodLevels} ({good}), oppure maledetto a {badLevels} ({bad}). L'{haggler} e l'{thorns} sono sempre +{fixed}. La ricompensa della missione del {imp} è di livello più alto ma maledetta. Un anello maledetto non si può togliere finché la maledizione non viene rimossa, per esempio con una {scroll}. Mettersi un anello richiede {turns}.",
  wandmakerWand: 'Le bacchette date dal {wandmaker} sono di un livello più alto di quelle casuali.',
  cursedPrice:
    'I prezzi per i livelli negativi valgono per un anello maledetto; rimossa la maledizione, si vendono per {list}.',
  accuracyNote:
    'Il valore moltiplica il tuo valore di precisione, non la probabilità di colpire: vedi {page}.',
  evasionNote:
    'Il valore moltiplica il tuo valore di evasione, non la probabilità di schivare: vedi {page}.',
  thorns:
    "Vengono riflessi solo gli attacchi normali: una parte casuale dei danni rimasti dopo la tua armatura, {damage} danni per un colpo da {amount}. Non vengono riflessi il fulmine a distanza di uno {shaman}, il dardo di un {warlock}, lo sguardo di un {eye} e l'attacco a distanza del {fist}. Non si può migliorare e non si rompe mai.",
  shopkeeper:
    'Il {shopkeeper} se ne va non appena lo raggiungono danni o uno stato, quindi attenzione alle bacchette che colpiscono più creature.',
  effectNote: "L'{ring} cambia la forza degli effetti delle bacchette, tranne il teletrasporto.",
  poison: 'Il veleno fa danni a ogni turno, meno man mano che si avvicina alla fine.',
  higher: 'A +{level}:',
  tableTop: 'Le tabelle arrivano fino a +{shown}; i livelli più alti seguono la stessa regola.',
  onlyFirst:
    "Due anelli uguali non si sommano se sono di questi tipi: {power}, {elements}, {herbalism}. Ne funziona solo uno, di norma quello messo per primo. Se quello viene migliorato o si rompe, subentra l'altro.",
  teleportFails: "Non si teletrasporta nulla ai piani {floors} né all'ultimo piano.",
  startsWith: "Ne ha uno fin dall'inizio questa classe: {hero}.",
  startsOnly: "Ne ha uno fin dall'inizio questa classe: {hero}; non compare mai a caso.",
  foundRange: 'circa {min}–{max}%; tra questi, circa {vault}% in una {room}',
  foundSame: 'circa {max}%; tra questi, circa {vault}% in una {room}',
  meatOnly: 'solo da {meat}',
} satisfies WikiTranslation<typeof en>;
