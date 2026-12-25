import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'Gli incantamenti stanno sulle armi e possono attivarsi quando colpisci. I glifi stanno sulle armature e possono attivarsi quando ricevi un colpo. Un oggetto ne ha uno solo alla volta.',
  sources:
    "Come si ottengono: leggere la {scroll} ne mette uno su un'arma da mischia, sul {boomerang} o su un'armatura, sostituendo quello attuale con uno diverso; rimuove anche la maledizione e ripara del tutto l'oggetto. Un'arma da mischia o un'armatura che trovi può già averne uno (probabilità, arma: {weapon}, armatura: {armor}). L'arma impugnata dalla {statue} è sempre incantata.",
  price:
    "Un'arma da mischia incantata, o un'armatura con glifo diversa dall'armatura di classe, vale {percent} in più.",
  broken:
    'Un livello sotto lo zero conta come zero per le probabilità e gli effetti, e così un oggetto rotto.',
  blockTitle: "L'armatura con glifo assorbe di più",
  block:
    "Qualunque sia il glifo, un'armatura con glifo può assorbire più danni. L'armatura di classe conserva l'assorbimento che aveva quando è stata creata: un glifo aggiunto dopo non lo aumenta.",
  classGold: "L'armatura di classe costa {gold} monete d'oro per ogni colpo.",
  extraBlock: 'Danni assorbiti in più (massimo)',
  weaponList: 'Incantamenti delle armi',
  glyphList: "Glifi dell'armatura",
  glow: 'Bagliore',
  share: 'Quota se scelto a caso',
  harmsYou: 'Ha un costo o un rischio per chi lo porta',
  yes: 'Sì',
  fast: ' (lampeggia più in fretta)',
  statuses: 'Stati:',
  immune: 'Nessun effetto su:',
  partly: 'Funziona solo in parte su:',
  extraDamage: 'Danni extra',
  setOnFire: 'Probabilità di dare fuoco',
  poisonTotal: 'Danni totali del veleno',
  healUpTo: 'Cura fino a (dei danni inflitti)',
  hitDamage: 'Danni del colpo',
  picked: 'Agisce come',
  averageExtra: 'Danni extra medi',
  rooted: '{roots} (turni)',
  shield: 'Danni assorbiti',
  attackerCharmed: 'Attaccante: {charm}, durata',
  youCharmed: 'Tu: {charm}, durata',
  attackerFrozen: 'Attaccante: {freeze}, durata',
  youBurn: 'Tu: {burn}, durata',
  upTo: 'fino a {turns}',
  armorColumn: 'Armature',
  goldPerHit: 'Oro speso per ogni colpo ricevuto',
  onAttacker: "Sull'attaccante",
  onWearer: 'Su chi la indossa',
  whenHeroHit: 'Quando la {statue} lo usa contro di te',
  fire: 'Fa danni extra da fuoco e può infliggere lo stato {burn} al bersaglio.',
  poison:
    'Infligge lo stato {poison} al bersaglio. Subisce danni a ogni turno. Applicarlo di nuovo fa ripartire il tempo; non si somma.',
  death:
    "Tenta di uccidere il bersaglio all'istante. I nemici che resistono subiscono invece danni a caso, da zero fino alla loro salute attuale; quelli immuni non ne subiscono. Quando la {statue} lo usa contro di te, può uccidere all'istante anche te.",
  paralysis: 'Infligge lo stato {paralysis} al bersaglio. Subire danni può farlo finire prima.',
  slowness: 'Infligge lo stato {slow} al bersaglio. Più tempo gli resta, più il bersaglio è lento.',
  leech:
    'Ogni colpo a segno ti fa recuperare una quantità di salute a caso, da zero fino alla quota indicata sotto. Non può superare la tua salute massima.',
  shock:
    'Un fulmine colpisce il bersaglio con danni extra, meno della metà del colpo (almeno uno). Poi salta alle creature accanto, amiche o nemiche. Ogni scarica è almeno la metà di quella precedente ma più debole, quindi la catena si esaurisce. Non torna mai su chi ha attaccato. I danni in acqua sono raddoppiati.',
  instability:
    "Ogni colpo a segno agisce come uno degli altri incantamenti, scelto a caso. La probabilità qui sotto è quella che l'incantamento scelto si attivi.",
  horror:
    'Infligge lo stato {fear}, così il bersaglio fugge; ogni volta aggiunge {terror} turni. Danneggiarlo quando restano meno di {terror} turni lo fa sempre finire; se ne restano {terror} o più, continua. Quando la {statue} lo usa contro di te, infligge invece lo stato {dizzy}, per {vertigo} turni ogni volta.',
  luck: "Ritira i tuoi danni, una volta in più del livello dell'oggetto. Ogni nuovo tiro è ridotto del suo numero (il primo di uno, il secondo di due e così via) e conta il risultato migliore. I nuovi tiri non sono ridotti dall'armatura del bersaglio, quindi i bersagli con armatura ne risentono di più, e un'arma migliore ci guadagna di più.",
  tempering:
    "Ogni colpo a segno ripristina la durabilità (punti: {restored}), così un'arma ancora funzionante non si usura fino a rompersi. Non ripara un'arma rotta.",
  affection:
    'Un attaccante adiacente può ricevere lo stato {charm}, e lo ricevi anche tu da lui. Finché dura non puoi attaccare quel nemico in mischia; le armi da lancio e le bacchette funzionano come sempre. Applicarlo di nuovo si aggiunge al tempo rimasto. La probabilità non aumenta più da {level} in su.',
  antiEntropy:
    "Può infliggere lo stato {freeze} a un attaccante adiacente e lo stato {burn} a te. Danneggiare l'attaccante congelato lo scongela.",
  autoRepair:
    "Ogni colpo che ricevi spende oro e ripristina un punto di durabilità; lo stesso colpo poi usura l'armatura come al solito, quindi in pratica l'armatura smette di usurarsi. Un'armatura rotta non viene riparata. Paghi anche quando l'armatura non è danneggiata, e con un'armatura mai migliorata o deteriorata, che non si usura affatto. Senza abbastanza oro non succede niente.",
  bounce:
    "Può spingere di una casella un attaccante adiacente, se la casella dietro di lui è libera. Trappole e baratri contano come libere, quindi l'attaccante può far scattare una trappola o cadere (chi vola non cade).",
  displacement:
    'Può teletrasportarti su una casella libera a caso in vista. Più pavimento libero vedi, più è probabile che funzioni. Non fa niente sui piani dei boss.',
  entanglement:
    'Può infliggerti lo stato {roots} e darti lo stato {shield}, che assorbe i danni degli attacchi normali finché non ti muovi. Non ferma il gas, il fuoco o la magia, né il colpo che lo ha attivato. Ai livelli più alti resti radicato per meno tempo. Mentre voli non resti radicato.',
  metabolism:
    'Può trasformare il cibo in salute: cura meno di {share} della tua salute massima e costa tanta fame quanta ne aumenterebbe in {turns} turni. Non fa niente mentre stai morendo di fame o hai la salute al massimo.',
  multiplicity:
    "Se c'è spazio, può creare un'{image} accanto a te, al costo di una parte della salute massima fino a {share}. Questo può ucciderti.",
  potential:
    'Quando un nemico adiacente ti colpisce, un fulmine può colpire entrambi. Lui subisce fino ai danni del colpo, e tu fino a quanto ha subito lui.',
  stench:
    'Può liberare gas tossico sotto un attaccante adiacente. Il gas si espande e può ferire anche te.',
  viscosity:
    'Può trattenere i danni di un colpo e infliggerteli dopo, {n} punto a turno. Si sommano.',
  orange: 'arancione',
  indigo: 'viola scuro',
  black: 'nero',
  gold: 'giallo',
  darkRed: 'rosso scuro',
  blue: 'blu',
  darkGrey: 'grigio scuro',
  brightGreen: 'verde brillante',
  dustyPink: 'rosa antico',
  white: 'bianco',
  pink: 'rosa',
  deepBlue: 'blu intenso',
  beige: 'beige',
  skyBlue: 'celeste',
  red: 'rosso',
  green: 'verde',
  purple: 'viola',
  lightBlue: 'azzurro',
  darkGreen: 'verde scuro',
  rulesTitle: 'Regole generali',
  higher: 'A {level}:',
  glyphTrigger:
    'I glifi reagiscono solo a un attacco normale di un nemico che va a segno. Trappole, gas, fuoco e magia, come scariche e raggi, non li attivano.',
  weaponSelf:
    "L'incantamento della tua arma non ti ferisce direttamente. Un bersaglio che prende fuoco su qualcosa di infiammabile può comunque appiccare un incendio che brucia anche te.",
  instabilityScene:
    'Calcolato per la {sword} con la forza appena sufficiente, un bersaglio senza armatura e la tua salute non al massimo. I danni della {sword} determinano quanto spesso funzionano alcuni degli incantamenti scelti; con la salute al massimo quello vampirico non funziona mai.',
  luckStrength: "Le tabelle presuppongono una forza appena sufficiente per l'arma.",
  luckBare: '{sword} contro un bersaglio senza armatura:',
  luckArmored:
    "{sword} contro un bersaglio con l'armatura di questo mostro: {foe} (assorbe fino a {n}):",
  frozenElemental: 'Congelare un {elemental} gli infligge anche {damage} danni.',
  openCells: '{cells} caselle libere',
  transmutation:
    "Il Pozzo della trasmutazione trasforma un'arma da mischia incantata (non la {sword}) in un'altra con un nuovo incantamento a caso.",
  classLevel:
    "L'armatura di classe non conserva il livello dell'armatura da cui è stata creata e non si può migliorare, quindi il suo glifo funziona sempre come nella colonna {level}.",
  glyphShare: 'Se scelto a caso, ogni glifo ha la stessa quota: {share}.',
  immuneAttacker: 'Nessun effetto su questi attaccanti (può comunque avere effetto su di te):',
  durationTurns: 'Durata (turni)',
  loss: 'Migliorare può rimuovere un incantamento o un glifo; le probabilità sono nella pagina {page}.',
  ignoresCharm: 'Questi nemici continuano ad attaccarti anche se ammaliati:',
  always: 'La probabilità è {chance} a ogni livello.',
  sameExtra: 'Danni extra medi: {n} a ogni livello.',
  pumped: "Anche un {goo} che si sta caricando ignora l'ammaliamento.",
} satisfies WikiTranslation<typeof en>;
