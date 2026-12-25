import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  respawnPointer:
    'I mostri che uccidi vengono rimpiazzati lentamente, più in fretta di notte. Vedi {page}.',
  introHit:
    'Le probabilità di colpire sono calcolate contro un guerriero senza equipaggiamento, di livello pari al piano indicato. Un mostro che non si è accorto di te non può schivare.',
  introResist:
    'Una fonte a cui il mostro resiste fa danni casuali, da zero fino al danno pieno. Un mostro immune non subisce danni da quella fonte e non riceve nemmeno il suo stato.',
  introLevel:
    "Il livello dopo l'esperienza è il livello più alto dell'eroe a cui il mostro ne dà ancora. Quando l'eroe supera quel livello di più di {n} livelli, smette di lasciare anche il bottino consueto.",
  monster: 'Mostro',
  variantTag: 'Variante rara',
  rangedTag: 'A distanza',
  byWeapon: "Secondo l'arma",
  notSpawned: 'Non compare tra i mostri normali di un piano. Ogni voce spiega come incontrarlo.',
  hitAgainst:
    'Le probabilità di colpire sono calcolate contro un guerriero senza equipaggiamento, di livello pari al piano in cui il mostro comincia a essere comune. Ogni voce indica il piano.',
  meleeDamage: 'Danni in mischia',
  attackTime: 'Turni per attacco',
  speed: 'Velocità',
  speedValue: '{n}× quella di un eroe',
  flying: 'Vola',
  yes: 'Sì',
  resists: 'Resiste a',
  immune: 'Immune a',
  experienceValue: "{n}, fino al livello {level} dell'eroe",
  none: 'Nessuno',
  byDepth: 'Secondo il piano',
  weapon: 'Arma',
  accuracy: 'Precisione',
  anyScroll: 'Una pergamena a caso',
  anyPotion: 'Una pozione a caso',
  anyWeapon: "Un'arma a caso",
  gold: "{n} monete d'oro",
  variant:
    'Variante rara di questo mostro: {base}. Compare solo tra i mostri che arrivano dopo che si è entrati in un piano: ogni volta che sta per arrivare il mostro di base ({base}), al suo posto può esserci questa variante (probabilità: {chance}).',
  hasVariant: 'Variante rara: {variant}.',
  bleed:
    'Ogni colpo a segno può infliggere lo stato {effect}, con intensità pari ai danni di quel colpo (probabilità: {chance}).',
  steal:
    "Finché non porta nulla, con un colpo a segno ruba qualcosa che non hai indosso e scappa. Prende l'intera pila, o un'intera borsa con tutto il contenuto. Lascia il bottino quando viene ucciso.",
  fleeGold: "Mentre scappa, lascia cadere {n} monete d'oro a ogni colpo di arma che riceve.",
  blind: 'Un furto riuscito ti infligge anche lo stato {effect} per {turns} turni.',
  batHeal: 'Recupera tanta salute quanti sono i danni che infligge, fino alla sua salute massima.',
  enraged:
    'Quando scende sotto {health} di salute si infuria e fa {damage} danni. Infuriarsi gli costa un turno.',
  poison:
    'Ogni colpo a segno può infliggere lo stato {effect} per {turns} turni (probabilità: {chance}). Poi il mostro si ritira, tessendo ragnatele dietro di sé, finché lo stato non finisce o non ha più vie di fuga.',
  burn: "Ogni colpo a segno può infliggere lo stato {effect} fino a {burn} turni (probabilità: {chance}). Può spegnersi prima, con più probabilità quanta meno salute hai, e l'acqua lo spegne.",
  frost: 'Congelarlo gli infligge {damage} danni.',
  disarm:
    "Ogni colpo a segno può farti cadere l'arma sul pavimento, ai tuoi piedi (probabilità: {chance}). Il {knuckles} e le armi maledette ti restano in mano.",
  paralyse:
    'Ogni colpo a segno può infliggere lo stato {effect} per {turns} turni (probabilità: {chance}).',
  charm:
    'Ogni colpo a segno può infliggere lo stato {effect} per {turns} turni (probabilità: {chance}). Finché non finisce, non puoi colpire questo mostro in mischia; le armi da lancio e le bacchette funzionano come al solito.',
  blink:
    'Quando vede il punto dove è diretto e questo dista più di {n} caselle, si teletrasporta lì invece di camminare. Non richiede tempo, quindi può attaccare subito. Poi deve camminare per {steps} passi prima di teletrasportarsi di nuovo.',
  keepAway: 'Non può attaccare una casella adiacente: tira da lontano e si allontana da te.',
  cripple:
    'Ogni colpo a segno può infliggere lo stato {effect} per {turns} turni (probabilità: {chance}).',
  splash:
    "Colpirlo con un'arma fa schizzare acido su di te, da zero fino al danno pieno del tuo colpo.",
  gas: 'Ogni colpo di arma gli fa emettere gas paralizzante.',
  explosion:
    "Quando muore esplode e infligge {damage} danni a tutte le creature accanto, anche a te. L'armatura ne assorbe una parte.",
  split:
    "Un colpo di arma che non lo uccide né lo lascia in fin di vita lo divide in due, che si spartiscono la salute rimasta, se accanto c'è una casella libera. Gli stati {burning} e {poison} passano a entrambi.",
  shamanZap:
    "Da lontano lancia un fulmine da {damage} danni ({wet} se sei in acqua), che ignora l'armatura; turni per ogni lancio: {time}; va a segno con probabilità {hit}. Se è accanto a te non ne lancia e colpisce solo in mischia.",
  warlockZap:
    "Da lontano tira un dardo d'ombra da {damage} danni, che ignora l'armatura; turni per ogni tiro: {time}; va a segno con probabilità {hit}. Se è accanto a te colpisce solo in mischia.",
  weaken:
    'Un dardo che va a segno può infliggere lo stato {effect} per {turns} turni (probabilità: {chance}).',
  gaze: "Il suo sguardo mortale è il suo unico attacco: {damage} danni, ignora l'armatura; turni per ogni uso: {time}; va a segno con probabilità {hit}. Il raggio può colpire tutti quelli sulla sua linea, anche altri mostri e personaggi.",
  curse:
    'Recupera {n} di salute ogni volta che agisce: a ogni turno mentre attacca o sta ferma, ma solo ogni {turns} turni mentre cammina. I suoi colpi ti spingono indietro di una casella, se quella casella è libera. Quando muore, al suo posto torna il {ghost}.',
  mimicGold:
    'Ogni colpo a segno può farti cadere a terra una parte del tuo oro pari a {share} (probabilità: {chance}).',
  statueHit:
    "Resta immobile finché non subisce danni, riceve lo stato {terror} o {amok}, o viene addormentata dalla {lullaby}. I suoi danni, la velocità e la precisione dipendono dall'arma che impugna, che è incantata.",
  whereStatue: 'Sta nella {room}.',
  wherePiranha: "Vive nell'acqua della {room} e muore fuori dall'acqua.",
  whereWraith:
    'Quando apri una tomba, ne sorge uno su ogni casella libera sopra, sotto e ai lati di te. I resti che contengono un oggetto maledetto ne liberano uno dove si trovano.',
  whereMimic:
    'Alcuni forzieri sono mimic: forzieri normali dal piano {from} in giù, alcuni nella {treasury} (anche al piano {first}) e uno nella {ratKing} al piano {king}. Lascia ciò che il forziere conteneva.',
  whereFetid:
    "Dopo che hai accettato l'incarico del {ghost} di recuperare il {skull}, compare la prossima volta che uccidi un {rat}, uno {gnoll} o un {crab} su quel piano.",
  whereCurse: 'Prende il posto del {ghost} quando accetti di aiutarlo con la sua maledizione.',
  ifLevel: "fino al livello {level} dell'eroe",
  ifSkeletonWeapon: "fino al livello {level} dell'eroe",
  ifStatueWeapon: "l'arma che impugnava",
  ifRose:
    "solo durante l'incarico del {ghost} di recuperare la {rose}; probabilità alla prima uccisione, che cresce fino alla certezza",
  ifImp: "solo mentre svolgi l'incarico del {imp} contro questo tipo di mostro",
  onHit: 'a segno',
  source: {
    Electricity: 'fulmini (fonti: {wand}, {shock}, {potential}, {trap})',
    ToxicGas: 'gas tossico',
    Sleep: 'sonno magico',
  },
  aboutFigures: 'Informazioni su questi dati',
  introDuration: "Le durate sono calcolate senza l'{ring}, che ne accorcia alcune.",
  statueDrop: "Lascia l'arma che impugnava (probabilità nella tabella qui sopra).",
  ifSkull:
    "solo durante l'incarico del {ghost} di recuperare il {skull}, l'unico momento in cui compare",
  statueTable:
    'La tabella mostra armi senza miglioramenti; una statua ne impugna una migliorata con probabilità {chance} e allora fa più danni. I valori presumono che {potion} sia comparsa finora un certo numero di volte: {count}.',
  betweenRows: 'Sono elencati solo alcuni piani; gli altri sono vicini alle righe accanto. ',
  healthStep: 'La salute aumenta di {n} a ogni piano.',
  pieces: '{n} pezzi',
  enchantEffect: "l'incantamento {name}",
  hitRow: 'Probabilità di colpire',
  hitValue: 'piano {depth}: ti colpisce {hitsYou}; lo colpisci {youHit}',
  floors: 'Piani',
  sameAsBase: 'Tutto ciò che qui non è elencato è uguale a quello di questo mostro: {base}.',
  sameDrops: 'Lascia le stesse cose di questo mostro: {base}.',
  skeletonWeapon:
    'Tiene la meno migliorata tra diverse estrazioni, più spesso vicina alla tua forza. I valori presumono che {potion} sia comparsa finora un certo numero di volte: {count}.',
  splitChance:
    'Probabilità di ottenere {potion} da uno sciame diviso (divisioni: {times}): {list}.',
} satisfies WikiTranslation<typeof en>;
