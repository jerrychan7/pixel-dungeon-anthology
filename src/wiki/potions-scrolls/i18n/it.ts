import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  potionLooks: 'Aspetti possibili',
  scrollLooks: 'Rune possibili',
  drinking: 'Bevuta',
  throwing: 'Lanciata',
  reading: 'Lettura',
  where: 'Dove si trova',
  potionShare: 'Quota tra le pozioni casuali',
  scrollShare: 'Quota tra le pergamene casuali',
  notRandom: 'non compare mai a caso',
  notSold: 'non in vendita',
  startKnown: "Identificata dall'inizio da: {classes}",
  region: 'Piani',
  count: 'Numero',
  average: 'Media',
  quota: 'Riservate a ogni regione, contate su tutta la partita:',
  lost: 'Il piano {depth} non piazza mai ciò che gli è riservato, quindi quella quota va persa.',
  inShop: 'Ogni negozio ne vende almeno {n}.',
  inRoom: 'Ogni piano con questa stanza ha anche una pozione di questo tipo: {room}',
  brew: '{pot}: semi di questo tipo necessari: {n}; così ottieni questa pozione con probabilità {chance}. Seme: {seed}',
  brewOne:
    '{pot}: un seme di questo tipo insieme ad altri {others} semi dà questa pozione con probabilità {chance}. Seme: {seed}',
  fromWell: 'La ottieni lanciando in un {well} questo oggetto: {from}',
  fromAltar: 'Ricompensa per aver sacrificato abbastanza creature in questa stanza: {room}',
  noHealing: 'Nella sfida {challenge} è sostituita da oro.',
  potionRandom:
    'A ogni partita i colori delle pozioni vengono rimescolati. Finché non conosci una pozione, ha il nome del suo colore.',
  potionUnknownPrice: 'Ogni pozione non identificata ha lo stesso valore:',
  potionThrowRule:
    'Una pozione lanciata si rompe dove cade. Non si rompe in un pozzo o in un baratro. Lanciarne una ai tuoi piedi è come berla.',
  potionAsk:
    'Quando la conosci, il gioco chiede conferma prima che tu beva {harmful} o lanci {helpful}.',
  potionWell:
    "Una pozione lanciata in un {well} ne esce come un'altra. Le eccezioni: la {strength} e la {might} escono entrambe come {might}.",
  healDrink: 'Ripristina tutta la salute e rimuove questi stati: {effects}',
  expDrink: "Livelli dell'eroe guadagnati: {n}.",
  strengthDrink: 'Forza +{n}, per sempre.',
  mightDrink: 'Forza +{str} e salute massima +{hp}, per sempre.',
  buffDrink: 'Ricevi lo stato {effect} per {turns} turni.',
  invisibilityEnds:
    "Con un nemico in vista, attaccare in mischia, usare una bacchetta, leggere una pergamena o usare il balzo dell'armatura del guerriero lo fa finire. Le armi da lancio no.",
  noEffectThrown:
    'Se le lanci altrove che ai tuoi piedi, queste si rompono soltanto, senza effetto su nessuno, e restano non identificate: {list}',
  breaksInSight: 'Vedere rompersi una di queste la identifica: {list}',
  asDrunk: 'Bere una di queste significa romperla ai tuoi piedi: {list}',
  gasSpread:
    'Libera una nube che si espande. In campo aperto copre fino a {tiles} caselle e sparisce dopo circa {turns} turni; i muri cambiano entrambi i valori.',
  toxicHurts:
    'Le creature nella nube, anche tu, subiscono danni a ogni turno, tranne quelle immuni. Il danno cresce con la salute massima e con la profondità del piano:',
  maxHealth: 'Salute massima {n}',
  paralyses:
    'Le creature nella nube, anche tu, ricevono lo stato {effect}, tranne quelle immuni; dura {turns} turni dopo che ne escono. Subire danni può farlo finire prima.',
  gasesCancel:
    'Dove si incontrano, il gas della {toxic} elimina il gas meno denso della {paralytic}, senza diventare meno denso.',
  flameBreaks:
    "Dà fuoco alla casella; se non c'è niente da bruciare il fuoco dura {turns} turni. Si propaga alle cose infiammabili accanto, come erba e porte.",
  burningDoes:
    "Una creatura nel fuoco riceve lo stato {effect}, tranne se è immune: {damage} danni a turno per un massimo di {turns} turni. L'acqua lo spegne, tranne se voli. Mentre hai questo stato, le pergamene sfuse nel tuo zaino possono bruciare.",
  frostBreaks:
    'Congela le caselle fino a una distanza di {reach}, non attraverso i muri, e spegne il fuoco lì.',
  frozenDoes:
    'Le creature lì, anche tu, ricevono lo stato {effect} per {turns} turni, tranne quelle immuni, e non possono agire. Qualsiasi danno lo fa finire. Spegne anche le fiamme addosso.',
  purityClears:
    "Elimina il gas della {toxic} e della {paralytic} fino a una distanza di {reach}. Viene identificata solo se c'era gas da eliminare o se sei entro quella distanza.",
  scrollRandom:
    'A ogni partita le rune delle pergamene vengono rimescolate. La {wipe} ha sempre lo stesso aspetto.',
  scrollUnknownPrice: 'Ogni pergamena non identificata ha lo stesso valore:',
  scrollRule:
    "Leggere richiede un turno e identifica la pergamena (la {mirror} solo se compare almeno un'{image}). Non puoi leggere mentre hai gli occhi accecati.",
  scrollBurns:
    'Le pergamene sfuse a terra bruciano nel fuoco, tranne la {wipe}. Le pergamene dentro un {holder} sono al sicuro quando prendi fuoco.',
  scrollChallenge:
    'Nella sfida {challenge}, le pergamene sono sostituite da oro, tranne la {upgrade} e la {wipe}.',
  identifyRead: 'Scegli un oggetto da identificare.',
  mappingRead: 'Rivela tutto il piano, comprese le porte nascoste e le trappole.',
  rechargeRead: 'Riempie le cariche di ogni bacchetta che porti.',
  uncurseRead:
    'Rimuove la maledizione da ciò che indossi e da ciò che sta direttamente nel tuo zaino (non dentro le sue borse), e mette fine allo stato {effect}.',
  teleportRead: 'Ti sposta in un punto a caso di questo piano.',
  teleportFails: 'In questi piani non ti sposti, e la pergamena si consuma comunque: {floors}',
  challengeRead:
    'I mostri del piano scoprono dove sei e si dirigono lì, e ogni {mimic} si rivela. I mostri in vista ricevono anche lo stato {effect} per tanti turni quante sono le caselle di distanza da te.',
  terrorRead:
    'I mostri in vista fuggono da te con lo stato {effect} per {turns} turni. I danni subiti dopo il primo turno lo fanno finire.',
  lullabyRead: 'I mostri in vista si addormentano finché qualcosa non li sveglia.',
  psionicRead:
    'I mostri in vista subiscono danni e ricevono lo stato {effect} per {target} turni. Lo ricevi anche tu, per {hero} turni.',
  psionicDamage: 'Il danno dipende dalla salute massima del mostro:',
  mirrorRead:
    "Crea fino a {images} delle tue copie ({image}) sulle caselle libere accanto a te. Escono da te una dopo l'altra e combattono i mostri che riescono a vedere loro stesse.",
  mirrorImage:
    'Ognuna ha {health} punti di salute e sparisce dopo un suo colpo a segno. Conserva la tua precisione e un solo tiro di danno, fatto quando è comparsa. Il gas della {toxic} e lo stato {burning} non le fanno danni.',
  upgradeRead:
    'Scegli un oggetto: il suo livello aumenta di {n} e le sue maledizioni vengono rimosse. Un oggetto rotto viene riparato invece di salire di livello.',
  enchantRead:
    "Scegli un'arma o un'armatura: riceve un incantamento o un glifo a caso, le sue maledizioni vengono rimosse e viene riparato l'oggetto.",
  wipeRead:
    'Uccide le creature del piano, tranne i boss. Muoiono anche i committenti delle missioni e i negozianti. Esperienza e bottino seguono le regole solite.',
  wipeShop:
    'Le merci in vendita diventano gratuite, e ogni forziere che è un {mimic} diventa un normale mucchio.',
  wipeBurns:
    'Se è sfusa nello zaino mentre hai preso fuoco: se il fuoco sceglie questa pergamena, brucia con probabilità {chance}.',
  wipeBag:
    'Va nel {holder} come le altre pergamene, dove le fiamme che hai addosso non possono raggiungerla.',
  shopkeeper:
    'Se leggi una di queste con un {shopkeeper} in vista, se ne va e la merce sparisce: {list}',
  unaffected: 'Non ha effetto su: {list}',
  resisted: 'Può fare meno danni a: {list}',
  whenDrunk: 'quando la bevi',
  inFrost: "nell'area di congelamento",
  rageCondition: 'mostri in vista; turni pari alla distanza in caselle',
  onEnemies: 'mostri in vista',
  onYou: 'chi legge',
  shopOnFloors: 'Prezzo al negozio dei piani {floors}',
  immunityBlocks:
    "Finché hai l'immunità, il gas della {gas} non ti fa danni, e non ricevi questi stati: {list}",
  images: "Anche le tue copie in vista ({image}) subiscono l'effetto di: {list}",
  deaf: 'Questi non arrivano: {list}',
  wipeSkeleton: 'Uno {skeleton} esplode comunque quando muore e può ferirti.',
  noneChance: 'Nessuna',
  shopRandomPotions: 'Ogni negozio vende anche pozioni casuali: {n}.',
  shopRandomScrolls: 'Ogni negozio vende anche pergamene casuali: {n}',
  laboratory:
    'Pozioni che si trovano in un {room}: {n}. Alcune possono essere quelle riservate a quel piano.',
  library:
    'Pergamene che si trovano in una {room}: {n}. Alcune possono essere quelle riservate a quel piano.',
  brewQuest:
    'Il {seed} è ciò che chiede una delle missioni del {wandmaker}: se lo usi per una pozione, non puoi più completare quella missione.',
  brewMore:
    'Mettere insieme nel {pot} una pila di più di {n} semi li usa tutti per una sola pozione. La probabilità di una pozione a caso è di uno diviso il numero dei semi, quindi con più semi è più probabile la pozione corrispondente.',
  foundNone: "Al piano {depth} non ce n'è.",
  frozenElemental: "Al momento del congelamento l'{elemental} subisce anche {damage} danni.",
  pickRule:
    'Queste ti chiedono di scegliere un oggetto: {list}. Se rinunci a scegliere con una non identificata e confermi, la pergamena si consuma e il turno è speso. Una già conosciuta torna nello zaino e non passa nessun turno.',
  mindVisionRule:
    'Mentre hai lo stato {effect}, ogni mostro del piano, e ogni {shopkeeper}, conta come in vista per queste: {list}',
  rageMeans:
    "Lo stato {effect} non impedisce loro di vedere: l'unico effetto è che muovendosi non evitano più le trappole e le altre caselle pericolose.",
  labFloors: "Ai piani {floors} c'è spesso un {room}.",
  foundSplit:
    'circa {lab} sui piani normali che spesso hanno un laboratorio, circa {other} sugli altri piani normali',
  foundEven: 'piani normali, circa {chance}',
  quotaFloorTitle: 'Probabilità che un piano riceva una delle copie riservate:',
  upgradeMayStrip:
    "Migliorare un oggetto con un incantamento o un glifo può fargli perdere l'effetto. Probabilità: {page}",
  potionRulesTitle: 'Regole per tutte le pozioni',
  scrollRulesTitle: 'Regole per tutte le pergamene',
  potionRiskTitle: 'Bere una pozione non identificata',
  scrollRiskTitle: 'Leggere una pergamena non identificata',
  riskWhat: 'Cosa succede',
  riskShare: 'Quota',
  potionRiskNote:
    'Le quote si riferiscono alle pozioni generate a caso; quelle riservate, come la {strength}, non sono contate. I tipi che conosci già non possono essere quello sconosciuto, quindi le quote cambiano.',
  scrollRiskNote:
    'Le quote si riferiscono alle pergamene generate a caso; quelle riservate, come la {upgrade}, non sono contate. Le righe si sovrappongono. I tipi che conosci già non possono essere quello sconosciuto, quindi le quote cambiano.',
  riskToxic: 'Gas tossico ai tuoi piedi: {potion}',
  riskParalytic: 'Gas paralizzante ai tuoi piedi: {potion}',
  riskFlame: 'Prendi fuoco: {potion}',
  riskFrost: 'Ti congeli: {potion}',
  riskSafe: 'Niente di dannoso',
  riskChallenge: 'I mostri del piano vengono a cercarti: {scroll}',
  riskBlind: 'Perdi la vista (i mostri in vista subiscono danni): {scroll}',
  riskTeleport: 'Ti sposti altrove sul piano: {scroll}',
  riskPick: 'Devi scegliere un oggetto; se rinunci e confermi è sprecata: {scroll}',
  riskShop: 'Un negoziante in vista se ne va e la merce sparisce: {scroll}',
  inGas: 'nel suo gas',
  inFire: 'nel fuoco che appicca',
  ordinaryFloors: 'Un piano normale non è né un piano del boss né un piano con un negozio.',
  potionShopkeeper:
    'Se rompi una di queste contro un {shopkeeper}, se ne va e la merce sparisce: {list}',
} satisfies WikiTranslation<typeof en>;
