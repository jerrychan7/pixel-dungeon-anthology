import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  weapon: 'Arma',
  meleeTitle: 'Armi da mischia',
  strengthTitle: 'Requisito di forza',
  upgradeTitle: 'Miglioramenti',
  wearTitle: 'Durabilità',
  foundTitle: 'Ritrovamenti casuali',
  changeTitle: "Modificare un'arma",
  thrownTitle: 'Armi da lancio',
  classTitle: 'Armatura di classe',
  missing: 'Forza mancante',
  accuracy: 'Precisione',
  attackTime: 'Turni per attacco',
  timeFactor: 'Tempo di attacco',
  dodge: 'Schivata',
  moveSpeed: 'Velocità di movimento',
  spare: 'Forza in eccesso',
  extraDamage: 'Danni extra per colpo',
  upTo: 'fino a {n}',
  strengthNeed: 'Requisito di forza',
  hits: 'Colpi prima di rompersi',
  blocks: 'Danni assorbiti per colpo',
  blocksGlyph: 'Con un glifo',
  quantity: 'Quantità per mazzo',
  each: 'Vendita, al pezzo',
  throwTime: 'Turni per lancio',
  onHit: 'A segno',
  getTitle: 'Dove si trova',
  sold: "Negozio al piano {depth}: {price} monete d'oro",
  randomFind: 'Può comparire come arma casuale nel dungeon.',
  randomArmor: 'Può comparire come armatura casuale nel dungeon.',
  rooms: 'Stanze',
  source: 'Si ricava da',
  madeCell: 'forza {str}, assorbe {blocks}',
  weaponShort:
    "Se un'arma richiede più forza di quella che hai, colpisce meno spesso e attacca più lentamente.",
  weaponSpare:
    'La forza in eccesso aggiunge danni casuali ai colpi in mischia. La cacciatrice invece li ottiene con i lanci, non in mischia.',
  thrownNeed:
    'Nei lanci, per la piena precisione al guerriero serve più forza di quella indicata (in più: {warrior}). Alla cacciatrice ne serve meno per la precisione (in meno: {huntress}) e per la velocità (in meno: {speed}).',
  adjacent:
    "Lanciare un'arma contro un nemico adiacente dà una precisione pari a {factor} di quella abituale.",
  thrownLoss:
    "Un'arma da lancio che va a segno si consuma. Se manca il bersaglio cade a terra e si può raccogliere. Il boomerang torna indietro in entrambi i casi.",
  upgradeWeapon:
    "Ogni miglioramento di un'arma da mischia riduce di uno il requisito di forza e ne aumenta i danni. Un'arma deteriorata richiede più forza e fa meno danni.",
  upgradeArmorText:
    "Ogni miglioramento di un'armatura riduce di uno il requisito di forza e le fa assorbire più danni.",
  wear: "Si usura solo l'equipaggiamento migliorato. Gli oggetti di livello zero o inferiore non si rompono mai. Ogni colpo a segno con un'arma migliorata e ogni colpo che ricevi con addosso un'armatura migliorata la usura di un uso. Quando conosci il livello di un oggetto, ricevi un avviso quando sta per rompersi e quando si rompe; un oggetto di livello sconosciuto non dà alcun avviso.",
  brokenEffect:
    'Un oggetto rotto combatte come uno di livello zero. Il requisito di forza resta quello di prima e si vende a metà prezzo.',
  identifyWeapon:
    "Il livello di un'arma non identificata si scopre con l'uso (colpi a segno necessari: {hits}).",
  identifyArmor:
    "Il livello di un'armatura non identificata si scopre dopo aver ricevuto colpi mentre la indossi (colpi necessari: {hits}).",
  cursed:
    'Un oggetto maledetto non si può togliere e, quando sai che è maledetto, si vende a metà prezzo.',
  enchantedPrice:
    "Un'arma incantata o un'armatura con glifo si vende al prezzo di listino moltiplicato per {factor}.",
  shopRule:
    'I prezzi di vendita nei negozi valgono per un oggetto non maledetto. I negozi più profondi chiedono di più.',
  stone:
    "La {stone} bilancia un'arma in un senso o nell'altro: per la velocità, gli attacchi richiedono {time} del tempo abituale; per la precisione, la precisione è {accuracy}.",
  rogueSpare:
    'Per il ladro, ogni punto di forza in eccesso aiuta a schivare quanto un aumento di livello moltiplicato per {levels}.',
  armorShort:
    "Se un'armatura richiede più forza di quella che hai, schivi peggio e ti muovi più lentamente.",
  classMade:
    "L'armatura di classe si crea usando il {kit}, lasciato dal {king}, su un'armatura qualsiasi. Conserva il requisito di forza, l'assorbimento e il glifo di quell'armatura come sono in quel momento.",
  classFixed:
    'Dopo non si può più migliorare, non si usura mai e non ha un prezzo di vendita. Può indossarla solo la classe corrispondente.',
  incendiaryFire: 'Appicca un incendio se la casella può bruciare.',
  bleedingFromDamage: "L'intensità è pari ai danni del colpo.",
  thrownHeld:
    'Solo la cacciatrice e il ladro possono impugnare le armi da lancio. Usate in mischia, ogni colpo a segno ne consuma una, tranne il boomerang.',
  foundWeapon:
    "Un'arma da mischia generata a caso può essere già migliorata o deteriorata; quella deteriorata è maledetta. Armi incantate: circa {special}. Di due candidati casuali il gioco tiene quello con il requisito di forza più vicino a quella che dovresti avere a quel punto.",
  foundArmor:
    "Un'armatura generata a caso può essere già migliorata o deteriorata; quella deteriorata è maledetta. Armature con un glifo: {special}. Di due candidati casuali il gioco tiene quello con il requisito di forza più vicino a quella che dovresti avere a quel punto.",
  ratKing:
    'Eccezione: i forzieri del {king} deteriorano ulteriormente armi e armature senza aggiungere una maledizione. Possono arrivare al livello {lowest} e non è detto che siano maledette. Lì le armi da lancio si trovano una alla volta.',
  statueWeapon:
    "L'arma lasciata dalla {statue} è sempre incantata, mai maledetta e mai deteriorata.",
  equipSpeed:
    "Cambiare armatura richiede più tempo quando i tuoi movimenti sono rallentati, per esempio da un'armatura troppo pesante.",
  equipTime: 'Turni necessari per indossarne una: {one}. Per scambiarla con quella in uso: {swap}.',
  beforePick:
    "Probabilità di ogni livello per un singolo candidato casuale. Il fatto di tenerne uno su due sposta un po' le probabilità reali.",
  repair:
    'Qualsiasi miglioramento ripristina tutta la durabilità. Su un oggetto rotto la {upgrade} lo ripara soltanto e non aggiunge livelli.',
  repairEnchant:
    "Anche la {enchant} ripara, ma sostituisce l'incantamento o il glifo con uno diverso.",
  repairStone:
    "Anche la {stone} ripara un'arma, ma devi scegliere un bilanciamento che non ha già.",
  repairTempering: "L'incantamento {tempering} ripristina un uso a ogni colpo a segno.",
  repairAuto:
    "Il glifo {autoRepair} ripristina un uso ogni volta che ricevi un colpo, al costo di {gold} monete d'oro, di più quanto più è pesante l'armatura. Se l'oro non basta, non viene riparato nulla.",
  beyondHits:
    'Sopra {top}, ogni livello toglie {step} in più, fino a scendere a {floor} dal livello {level} in poi.',
  reforge:
    "La {sword} di livello uno o superiore si può riforgiare: si consuma e un'altra arma da mischia guadagna un livello, conservando il suo incantamento.",
  smith:
    "Dopo che hai completato la sua missione, il {smith} fonde due oggetti dello stesso tipo, una sola volta. Entrambi devono essere identificati, non maledetti e non deteriorati. Quello di livello più alto guadagna un livello e l'altro sparisce. Come per ogni miglioramento, il suo incantamento o glifo può andare perso.",
  classWorn:
    "L'abilità funziona solo mentre indossi l'armatura. I danni che assorbe sono stati fissati quando è stata creata.",
  classNpc:
    'Le abilità colpiscono anche le creature che non sono nemiche. Se colpisci così il {shopkeeper}, fugge e tutta la merce in vendita sparisce.',
  healthCost:
    "Usare l'abilità costa un terzo della salute attuale e richiede almeno {minimum} di salute.",
  warriorArmor:
    'Balzo eroico: salti su una casella scelta. Tutte le creature accanto al punto di atterraggio ricevono lo stato {paralysis} per {turns} turni. Un {berserker} che resta con il {share}% di salute o meno riceve lo stato {fury}.',
  mageArmor:
    'Terra fusa: tutte le creature in vista ricevono lo stato {burning} e lo stato {roots} per {turns} turni.',
  rogueArmor:
    'Bomba fumogena: salti su una casella libera in vista. Tutte le creature che potevi vedere ricevono lo stato {blindness} per {turns} turni e i nemici ti perdono di vista.',
  huntressArmor:
    "Lame spettrali: attacchi tutte le creature in vista con l'arma che hai in mano, nel tempo di un solo attacco.",
  onEmptyCell: 'Lanciato su una casella vuota',
  lasts: '{status}: {turns} turni',
  bleeds: '{status}, con intensità iniziale pari ai danni inflitti',
  furyCondition: 'Solo il berserker, quando dopo il balzo la salute è abbastanza bassa.',
  starts: 'Oggetto iniziale di',
  labelled: '{label}: {value}',
  rulesTitle: 'Regole generali',
  seeNotes: '{line} (vedi Regole generali)',
  soldSometimes:
    "Negozio al piano {depth}: {price} monete d'oro, in vendita con probabilità {chance}",
  beyondTable:
    'Le tabelle si fermano a {top}. Ogni livello oltre cambia delle stesse quantità delle ultime due righe.',
  losesEnchantment:
    "Migliorare un'arma incantata può rimuovere l'incantamento; più alto è il livello, più è probabile. Probabilità: {page}.",
  losesGlyph:
    "Migliorare un'armatura con glifo può rimuovere il glifo; più alto è il livello, più è probabile. Probabilità: {page}.",
} satisfies WikiTranslation<typeof en>;
