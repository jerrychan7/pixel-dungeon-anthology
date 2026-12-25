import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Questa pagina mostra come combatte ogni boss, i suoi valori e che cosa lascia.',
  generalRules: 'Regole generali',
  resistNote:
    'Resiste: i danni di quella fonte sono un valore casuale tra zero e il valore pieno. Immune: nessun effetto.',
  bossHitNote:
    'Le probabilità di colpire in questa pagina sono per un guerriero di livello pari al numero del piano, senza nulla equipaggiato.',
  wipeNote: 'La pergamena dello sterminio non uccide i cinque boss né i due pugni.',
  resists: 'Resiste a',
  immune: 'Immune a',
  toxicGas: 'gas tossico',
  sleep: 'sonno magico',
  special: 'Comportamento',
  quest: 'Missione',
  reward: 'Ricompensa',
  oneOf: 'Uno tra',
  army: 'Nani non-morti',
  fistsAlive: 'Pugni in vita',
  damageTaken: 'Danni che subisce',
  lifeDamage: 'Piano dove si è rotto il vaso',
  onHit: 'quando il suo attacco va a segno',
  rockCondition: 'ogni volta che si muove, se sei accanto a lui',
  tomeCondition:
    'Non lo lascia se questa classe ha già la medaglia della maestria e non hai ancora scelto una sottoclasse: in quel caso inizi la partita con il libro.',
  thornsCondition: 'sempre +{level}',
  ghostWeaponCondition: "se scegli l'arma",
  ghostArmorCondition: "se scegli l'armatura",
  wandCondition: 'una delle due bacchette offerte; ne prendi una',
  pickaxeCondition: 'prestato per la missione e poi ripreso',
  gooArena: 'Quando si muove, le scale per salire vengono allagate finché non muore.',
  gooWater: 'Stando in acqua, recupera {healing} di salute a ogni turno.',
  gooOoze: 'I suoi colpi a segno possono infliggerti lo stato {effect} (probabilità: {chance}).',
  gooPump:
    'Quando potrebbe attaccare, può invece caricarsi per {turns} turni (probabilità: {chance}).',
  gooBlow:
    "L'attacco caricato infligge {damage} danni. Se sei accanto va a segno con probabilità {adjacent}; se sei una casella più in là, ti salta addosso, con probabilità di colpire {leap}.",
  gooCancel: 'Se esci dalla sua portata, la carica va persa.',
  tenguArena:
    'Compare quando entri nella sua camera; la porta resta chiusa a chiave finché non muore.',
  tenguRange: 'Lancia da qualsiasi distanza, se la linea è libera.',
  tenguJump:
    'Quando vede il bersaglio ma non può attaccarlo, si teletrasporta invece di camminare. Dal suo attacco numero {n} in poi, se sei accanto a lui, si teletrasporta via invece di attaccare e ricomincia a contare.',
  tenguTraps:
    "Ogni teletrasporto può trasformare alcune trappole inattive in trappole a dardi avvelenati visibili. L'anello lungo le pareti non cambia mai.",
  dmArena:
    'Compare quando lasci la stanza iniziale, e la via del ritorno resta chiusa finché non muore.',
  dmGas: 'Rilascia gas tossico dove si trova, ed è immune a questo gas.',
  dmRocks:
    'A ogni passo fa cadere rocce su una delle caselle intorno a sé. Una data casella viene colpita con probabilità {chance}; chi si trova lì resta paralizzato per {turns} turni.',
  dmStay: 'Finché è accanto a te non cammina.',
  dmRepair:
    'Calpestando una trappola inattiva si ripara di una quantità casuale, inferiore alla salute che le manca.',
  kingArena:
    'Compare quando lasci la camera iniziale; la porta resta chiusa a chiave finché non muore.',
  kingSummon:
    'Finché ha meno nani non-morti del consentito, va a un piedistallo ed evoca invece di attaccare. Alterna i due piedistalli.',
  kingBlock:
    "Non può evocare mentre qualcun altro occupa il piedistallo che vuole. Ma se attacca un avversario che lo occupa, passa all'altro piedistallo, e può evocare lì se è libero.",
  kingArmy: 'Meno salute ha, più nani non-morti tiene:',
  kingAfter: 'I suoi servitori restano dopo la sua morte.',
  undeadStun:
    'I suoi colpi a segno possono paralizzarti per {turns} turno (probabilità: {chance}).',
  yogArena:
    'Compare con i suoi due pugni quando lasci le scale; le scale per salire spariscono finché non muore.',
  yogStill:
    'Non si muove e non attacca. Quando subisce danni, i pugni accorrono. Uccidendolo muoiono anche i pugni.',
  yogShare: 'I pugni lo proteggono:',
  yogReload:
    "Un bug conservato dall'originale: il numero dei pugni non viene azzerato quando si carica una partita. Se torni al menu principale a metà scontro e carichi di nuovo senza riavviare il gioco, Yog subisce danni pari a {reloaded}; dopo la morte di entrambi i pugni ne subisce ancora solo {after}, finché non riavvii il gioco.",
  yogAssassin:
    "I danni extra dell'{assassin} negli attacchi a sorpresa hanno effetto su di lui (vedi {page}).",
  yogLarva:
    "Ogni colpo in mischia o da lancio a segno su di lui genera accanto una {larva}, se c'è posto.",
  fistWater: 'Stando in acqua, recupera {healing} di salute a ogni turno, anche oltre il massimo.',
  fistFire: 'Tiene in fiamme le caselle intorno a sé.',
  fistRanged:
    'Attacca anche da lontano, se la linea è libera, con probabilità di colpire {chance}. Questo attacco richiede il doppio del tempo.',
  larvaBorn: 'Nasce da {yog} quando un attacco in mischia o da lancio lo colpisce.',
  noArmorReduce: "L'armatura non riduce il colpo a distanza.",
  floorsOnce:
    'Al massimo una volta per partita, a uno di questi piani (probabilità per ciascuno: {chance}): ',
  ghostKinds:
    'Una di tre richieste, ciascuna con probabilità {chance}. Contano solo le uccisioni sul piano del fantasma.',
  ghostRose:
    "{item}: uccidi ratti, gnoll o granchi finché uno non lascia l'oggetto. Alla prima uccisione la probabilità è {chance}, e servono al massimo {max} uccisioni.",
  ghostRat:
    "{item}: dopo che hai accettato, la tua prossima uccisione di questo tipo fa comparire un {rat} che porta l'oggetto.",
  ghostCurse:
    'Oppure il fantasma chiede di essere liberato: se accetti si trasforma in una {curse}. Sconfiggila, poi parla con il fantasma.',
  ghostReward:
    "Scegli un'arma o un'armatura. Entrambe sono stabilite quando compare il fantasma e sono già identificate.",
  ghostEnchant:
    "L'arma è incantata con una probabilità di circa {weapon}, l'armatura ha un glifo con probabilità {armor}.",
  ghostNoArmor:
    "Con la sfida “{challenge}”, l'armatura offerta è un'armatura di stoffa deteriorata.",
  ghostLevels: "Livello dell'oggetto, con le stesse probabilità per l'arma e per l'armatura:",
  ghostOdds:
    'Quale pezzo sia dipende da quante volte il gioco ha generato fino a quel momento {potion}: più sono, più è probabile un equipaggiamento che richiede più forza. Quote su {runs} partite generate:',
  wmKinds: 'Una di tre richieste. Ciascuna viene prima estratta con probabilità {chance}:',
  wmBerry: '{item}: la pianta cresce da qualche parte su quel piano.',
  wmDust: '{item}: in un mucchio di ossa su quel piano.',
  wmFish:
    "{item}: nascosto nell'acqua. Se il piano ha più di {limit} caselle d'acqua, questa richiesta viene sostituita da una delle altre due.",
  wmShares: 'Su partite intere le richieste sono risultate così:',
  wmReward:
    "Riporta l'oggetto e scegli una di due bacchette: una offensiva o una di utilità. Non vedi quale finché non scegli. La bacchetta è identificata.",
  wandLevels: 'Livello della bacchetta:',
  wmBattle: 'Bacchetta offensiva, una tra',
  wmOther: 'Bacchetta di utilità, una tra',
  bsKinds:
    'Uno di due lavori, ciascuno con probabilità {chance}. Ti presta un {pickaxe} e poi se lo riprende.',
  bsGold:
    'Porta questo: {item} (quantità: {n}), estratto con il piccone dai filoni ai piani delle caverne. Prende tutto il minerale che hai.',
  bsMine:
    'Estrarre da un filone richiede {turns} turni (compreso raccogliere) e aggiunge {hunger} alla fame, tranne se stai già morendo di fame (vedi {page}).',
  bsBlood: 'Oppure macchia il piccone: equipaggialo e dai il colpo di grazia a un {bat}.',
  bsReward:
    "Dopo il lavoro, una sola volta: riforgia due oggetti dello stesso tipo (turni richiesti: {turns}). Quello con il livello dell'oggetto più alto (il primo, se sono pari) guadagna un livello e l'altro viene distrutto. Entrambi devono essere identificati, non maledetti, non deteriorati e migliorabili.",
  impKinds:
    'Uno di due lavori, ciascuno con probabilità {chance}. I gettoni cadono solo dopo che hai accettato.',
  impGolems: 'Contro i golem: porta questo: {item} (quantità: {n}). Ogni golem ne lascia uno.',
  impMonks: 'Contro i monaci: porta questo: {item} (quantità: {n}). Ogni monaco ne lascia uno.',
  impTake:
    "Prende solo i gettoni richiesti (quantità: {n}). Gli altri restano nella tua borsa e si vendono a {price} monete d'oro l'uno.",
  impReward: 'Un anello maledetto, identificato. Uno di questi, ciascuno con probabilità {chance}:',
  ringLevels: "Livello dell'anello:",
  impShop: 'La sua merce è elencata nella {shop}.',
  shopLink: 'pagina del piano',
  shopFloors:
    'La merce in vendita e i prezzi sono elencati nella pagina di ogni piano. I negozi sono ai piani: ',
  shopBuy:
    "Alcuni prezzi dipendono dal fatto che tu conosca già quella pozione o pergamena. Indossare l'{ring} dimezza i prezzi nei negozi.",
  shopChallenge:
    "Con alcune sfide attive, queste merci diventano un mucchio d'oro sullo scaffale. Il suo prezzo è {price}, quindi puoi semplicemente prenderlo:",
  shopSell:
    'Puoi vendere a qualsiasi negoziante. Il prezzo pagato non cambia con la profondità. Le cose senza valore non si possono vendere.',
  shopFlee:
    'Se lo attacchi o gli fai ricevere un effetto qualsiasi, se ne va e tutta la merce in vendita sparisce.',
  shopWipe: 'Una {scroll} lo elimina e lascia la merce libera da prendere.',
  ratWhere:
    "Dorme in una stanza nascosta al piano {floor}, accanto alla stanza con l'uscita. C'è in {chance} di {runs} partite generate.",
  ratTalk: 'Parlargli lo sveglia. Non si può ferire.',
  ratChests:
    "La stanza contiene forzieri: ciascuno ha oro (da {min} a {max}) con probabilità {gold}, un'arma con probabilità {weapon}, un'armatura con probabilità {armor}. Uno dei forzieri è un {mimic}.",
  beeFrom: 'Esce da un {pot} rotto.',
  beeAct:
    'Attacca i mostri che vede con i propri occhi (vede a {view} caselle, qualunque cosa veda tu), e quelli che colpisce le si rivoltano contro. Perde {n} di salute ogni volta che agisce.',
  swap: 'Andandole addosso vi scambiate di posto.',
  beeStats:
    'La sua potenza dipende dal piano dove si è rotto il vaso: ogni piano più in basso aggiunge {step} di salute, e i danni crescono con la salute.',
  mirrorFrom: "Creata dalla {scroll} (fino a {n}, se c'è posto) o dal glifo {glyph}.",
  mirrorCopy:
    'La precisione e i danni vengono copiati da te quando compare; ogni attacco fa gli stessi danni.',
  mirrorFrail:
    'Ha {health} di salute, ogni attacco contro di lei va a segno e sparisce dopo aver messo a segno un colpo.',
  bsRoom:
    'Gli serve una stanza normale abbastanza grande; se un piano non ne ha, può ancora comparire a un piano successivo di questo elenco.',
  beeImmune: 'Immune allo stato {poison}.',
  mirrorImmune: 'Immune al gas tossico e allo stato {burning}.',
  charactersWipe: 'Una {scroll} elimina tutti questi personaggi che si trovano sul tuo piano.',
} satisfies WikiTranslation<typeof en>;
