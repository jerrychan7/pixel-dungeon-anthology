import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    "La fame viene controllata all'inizio della partita e poi ogni {interval} turni ({rogue}: ogni {rogueInterval}); ogni controllo aggiunge {step}. Hai fame a {hungry} e stai morendo di fame a {starving}. Mentre stai morendo di fame, a ogni controllo puoi perdere salute: {damage} (probabilità: {chance}).",
  eating: 'Mangiare un cibo qualsiasi richiede {eat} turni.',
  seeds: {
    title: 'Semi e piante',
    use: 'Lancia un seme, oppure piantalo ai tuoi piedi ({turns} turno), per far crescere la sua pianta. La pianta appena nata non si attiva subito, nemmeno sotto una creatura o sotto di te: dopo, qualcosa deve salire o cadere su quella casella. Funziona una sola volta, quando la tocca un oggetto o una creatura che cammina a terra, poi appassisce. Le creature che levitano o volano ci passano sopra.',
    alchemy:
      'Metti almeno tre semi in un {pot} per ottenere una pozione. La probabilità di una pozione a caso è di uno diviso il numero dei semi (con tre: {random}); altrimenti il tipo è scelto in proporzione a quanti semi di ogni tipo hai messo.',
    grass:
      "Senza l'{ring}, calpestare l'{grass} fa cadere un seme a caso con probabilità {chance}. Un anello migliorato la aumenta; con un anello deteriorato non cadono né semi né rugiada. Nella sfida “{noHerbalism}” non cade niente.",
    warden:
      "Per il {warden}, calpestare una pianta dà lo stato {barkskin} con forza pari a un terzo della salute massima (arrotondata per difetto), e una pianta che appassisce può lasciare un seme (probabilità: {seed}) o una goccia di rugiada (probabilità: {dew}). Anche calpestare l'{grass} dà lo stato {barkskin} con la stessa forza.",
    common:
      "Un seme si vende a {price} monete d'oro. Un seme a caso è di un certo tipo con probabilità {chance} (non è mai questo: {rotberry}), e su un piano normale trovi un dato tipo con una probabilità di circa {found}.",
    shop: 'Un {shopkeeper} raggiunto dal fuoco, dal freddo o dal gas di una pianta se ne va, e la merce sparisce.',
  },
  restores: 'Fame tolta',
  points: '{points}',
  warriorMage:
    'Quando mangi uno dei cibi di questa pagina, il {warrior} recupera anche {heal} punti di salute e ogni bacchetta del {mage} recupera una carica.',
  perFloor:
    'Ogni piano normale contiene un cibo piazzato, e la probabilità che sia di questo tipo è {chance}. La probabilità di trovarlo indicata sopra è calcolata su molte partite generate, quindi può differire leggermente. Nella sfida “{noFood}” il cibo diventa oro.',
  alchemy:
    'Tre semi di questo tipo in un {pot} danno, con probabilità {chance}, questa pozione: {potion}.',
  alchemyRotberry:
    'Uno di questi semi insieme ad altri due semi in un {pot} dà, con probabilità {chance}, questa pozione: {potion}. È un oggetto di missione: se lo usi per la pozione, non puoi più completare la missione.',
  startsWith: "Ogni eroe ne ha uno all'inizio della partita.",
  unsellable: 'Non si possono vendere: {list}.',
  kept: 'Conservati quando un {ankh} ti riporta in vita: {list}.',
  poisonByDepth: 'Danni del veleno, in base al piano:',
  poisonByHealth: 'Danni del veleno, in base alla tua salute massima:',
  head: {
    effect: 'Cosa succede',
    maxHealth: 'Salute massima',
    pile: 'Oro in un mucchio',
    healed: 'Salute recuperata',
    drops: 'Gocce nella fiala',
    healedShare: 'Cura (quota della salute massima)',
    class: 'Classe',
    ways: 'Una a scelta tra',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: "Nient'altro",
    upTo: '{buff} fino a {turns}',
    heal: 'Cura: {percent} della salute massima',
    cure: 'Rimuove questi stati: {list}',
    barkskin: '{buff} (forza: {percent} della salute massima, cala a ogni turno)',
  },
  rules: 'Regole generali',
  found: {
    normal: 'piani normali',
    depth: 'piano {list}',
    depths: 'piani {list}',
    others: 'altri piani',
    about: '{where}, circa {chance}',
    sure: '{where}, sempre',
  },
  bagSlot: 'La borsa stessa occupa uno spazio del tuo zaino.',
  slots: 'Spazi',
  holds: 'Contiene: {list}.',
  byHealthPoison: 'dura di più con più salute massima',
  byHealthBarkskin: 'la forza dipende dalla salute massima',
  byDepth: 'dura di più nei piani più profondi',
  bombSurvivor: "se sopravvive all'esplosione",
  tomeFury: 'scelta del berserker con ferite gravi',
  untilMoved: 'finché non si muove',
  wardenAnyPlant: 'un guardiano che calpesta una pianta qualsiasi',
  ChargrilledMeat: {
    '1': 'Si ottiene dalla {meat} bruciata: a terra nel fuoco si cuoce sempre. Mentre hai lo stato {burning}, a ogni turno viene scelto a caso un oggetto del tuo zaino (non dentro una borsa), e la carne si cuoce solo se la scelta cade su di lei.',
  },
  OverpricedRation: {
    '1': 'Nella sfida “{noFood}” il negozio offre oro al suo posto.',
  },
  FrozenCarpaccio: {
    '1': 'Si ottiene dalla {meat} congelata: a terra nel freddo gelido si congela sempre. Quando ricevi lo stato {frost}, viene scelto a caso un oggetto del tuo zaino (non dentro una borsa), e la carne si congela solo se la scelta cade su di lei.',
  },
  MysteryMeat: {
    '1': 'Mangiarla cruda può farti male. Se la bruci ottieni la {grilled}, se la congeli ottieni il {carpaccio}; nessuno di questi due cibi è dannoso.',
  },
  Firebloom: {
    Seed: {
      '1': 'Dà fuoco alla sua casella: una creatura che si trova lì riceve lo stato {burning} per un massimo di {burnTurns} turni. Il fuoco si propaga alle cose che possono bruciare.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Congela la sua casella e le caselle libere attorno (al massimo {cells}): le creature lì ricevono lo stato {frost} per {frostTurns} turni, o finché non subiscono danni. Spegne anche il fuoco e trasforma la {meat} a terra in {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'La creatura che calpesta la pianta riceve lo stato {poisoned}. Un oggetto la fa solo appassire.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Quando una creatura fa scattare la pianta calpestandola, si libera una nube che si espande; chi è dentro riceve lo stato {vertigo} per {vertigoTurns} turni. Un oggetto non fa uscire la nube.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'La creatura che calpesta la pianta riceve lo stato {herbal}: recupera salute pari a {healPercent} della salute massima ogni {every} turni, finché non si muove o non ha la salute al massimo.',
    },
  },
  Earthroot: {
    Seed: {
      '1': "La creatura che calpesta la pianta riceve lo stato {herbalArmor}, che dura finché non si muove. Per l'eroe assorbe i danni degli attacchi, fino a {blockPercent} della salute massima; non ferma né il veleno né il fuoco, e non ha effetto sui mostri.",
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teletrasporta la creatura che calpesta la pianta in un punto a caso dello stesso piano. Funziona anche sui mostri.',
      '2': "Il teletrasporto non avviene in questi piani: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} e l'ultimo.",
    },
  },
  Rotberry: {
    Seed: {
      '1': 'Oggetto di missione per il {wandmaker}: riporta il seme in cambio di una bacchetta. Quando lo raccogli, tutti i mostri del piano vengono verso di te.',
      '2': "La pianta cresciuta libera gas tossico e lascia di nuovo il suo seme, e la creatura che l'ha toccata riceve lo stato {roots} per {rootsTurns} turni.",
    },
  },
  IronKey: {
    '1': "Apre una porta chiusa a chiave sul piano in cui l'hai trovata. Si trova sullo stesso piano della porta di queste stanze: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, {armory}. Quella di una {pit} è nei resti e ti permette di uscire.",
    '2': "Anche la porta dell'arena del boss al {floor10} è chiusa a chiave; la sua chiave è in un forziere nella stanza prima dell'arena.",
  },
  GoldenKey: {
    '1': "Apre un forziere chiuso a chiave o un forziere di cristallo sullo stesso piano. C'è solo quando una {vault} contiene un forziere chiuso a chiave o dei forzieri di cristallo; alcune camere blindate lasciano il premio su un piedistallo. Con due forzieri di cristallo la chiave è comunque una sola, quindi ottieni il contenuto di uno solo dei due.",
  },
  SkeletonKey: {
    '1': 'La lascia un boss; apre la discesa bloccata sul piano del boss.',
  },
  Keyring: {
    '1': 'Le chiavi ci finiscono da sole.',
    '2': 'Quando un {ankh} ti riporta in vita, il portachiavi e tutte le chiavi al suo interno vanno persi.',
  },
  ScrollHolder: {
    '1': 'Le pergamene al suo interno non possono bruciare quando prendi fuoco.',
    '2': 'Nella sfida “{noScrolls}” il negozio offre oro al suo posto.',
  },
  SeedPouch: {
    '1': 'Quando lo compri, i semi che hai già vengono spostati al suo interno, e quelli nuovi ci finiscono da soli.',
    '2': 'Nella sfida “{noHerbalism}” il negozio offre oro al suo posto.',
  },
  WandHolster: {
    '1': 'Le bacchette al suo interno continuano a ricaricarsi.',
  },
  CorpseDust: {
    '1': 'La vuole il {wandmaker}, che in cambio dà una di due bacchette. Si trova nei resti scheletrici sul piano.',
    '2': "È maledetta: aprire i resti che la contengono libera uno {wraith}. Se non c'è posto per farlo apparire, perdi una parte della salute attuale pari a {curseDamage}.",
  },
  PhantomFish: {
    '1': "Lo vuole il {wandmaker}, che in cambio dà una di due bacchette. È nascosto nell'acqua del piano.",
    '2': 'Puoi invece mangiarlo per ricevere lo stato {invisibility} per {invisibilityTurns} turni, ma così non lo hai più.',
  },
  DriedRose: {
    '1': "La vuole il {ghost}, che in cambio dà un'arma o un'armatura. Una volta accettata la missione, la lascia uno dei mostri che uccidi su quel piano tra questi: {rat}, {gnoll}, {crab}. Succede al più tardi all'uccisione numero {maxKills}.",
  },
  RatSkull: {
    '1': "Lo vuole il {ghost}, che in cambio dà un'arma o un'armatura. Una volta accettata la missione, se uccidi su quel piano uno di questi mostri: {rat}, {gnoll}, {crab}, compare il {fetidRat}, che lo lascia.",
  },
  Pickaxe: {
    '1': "Il {blacksmith} te lo presta per la sua missione e poi lo riprende. Serve a estrarre l'oro oscuro dalle vene nei muri delle caverne; l'estrazione richiede {mineTurns} turni (compreso raccogliere l'oro) e aumenta la fame di {mineHunger}.",
    '2': "Impugnato come arma fa {damage} danni e richiede {strength} punti di forza. L'altra versione della missione ti chiede di macchiarlo di sangue uccidendo con il piccone un {bat}.",
  },
  DarkGold: {
    '1': "Quando il {blacksmith} chiede l'oro oscuro, porta il {pickaxe} e il minerale (quantità: {wanted}). Il fabbro lo prende tutto, anche quello in più. In cambio riforgia una volta: scegli due oggetti dello stesso tipo, quello con il livello più alto viene migliorato e l'altro sparisce. Entrambi devono essere identificati, non maledetti e non deteriorati.",
  },
  DwarfToken: {
    '1': 'Dopo che accetti la missione del {imp}, i gettoni li lasciano i mostri indicati nella missione: {golem} o {monk}. Gettoni da portare: {golems} per la missione contro il {golem}, {monks} per quella contro il {monk}.',
    '2': 'La ricompensa è un anello a +{rewardLow} o +{rewardHigh}, maledetto. Ti viene preso un solo gettone; gli altri restano a te.',
  },
  Amulet: {
    '1': "Si trova al {lastFloor}. Dopo averlo raccolto puoi concludere la partita dall'oggetto, oppure risalire e uscire dalle scale del primo piano.",
  },
  Ankh: {
    '1': "Quando stai per morire, prima viene bevuta la {vial}, se è piena; altrimenti ti viene chiesto se usare l'{ankh}. Torni con la salute al massimo e la fame azzerata, e conservi ciò che hai equipaggiato, gli oggetti di missione e gli altri oggetti speciali (ma non questo: {rotberry}). Tutto il resto va perso: tutto l'oro, i progressi verso il livello successivo e le borse con tutto il loro contenuto, quindi anche le chiavi nel {keyring}. Le maledizioni sugli oggetti equipaggiati vengono rimosse.",
    '2': "Su un piano normale torni all'ingresso e i mostri del piano vengono ripristinati. Le chiavi perse con il {keyring} non ricompaiono, quindi le porte e i forzieri di questo piano che le richiedevano restano chiusi. Su un piano del boss l'intero piano viene creato di nuovo e riparti dal suo ingresso.",
  },
  ArmorKit: {
    '1': "Lo lascia il {king}. Applicarlo richiede {useTurns} turni. La nuova armatura di classe conserva il requisito di forza, l'assorbimento e il glifo della vecchia armatura, e permette di usare l'abilità di classe.",
    '2': "L'assorbimento viene copiato com'è in quel momento: se usi il kit su un'armatura rotta, l'armatura di classe conserva per sempre l'assorbimento ridotto. Ripara prima l'armatura.",
  },
  Bomb: {
    '1': "Esplode dove cade, ferisce chi si trova su quella casella e su quelle attorno, anche te, e distrugge le cose che bruciano. Chi resta ferito ma non muore riceve lo stato {paralysis} per {paralysisTurns} turni. L'armatura riduce i danni, e se li assorbe tutti evita anche lo stato {paralysis}. Un {shopkeeper} coinvolto se ne va e la merce sparisce.",
    '2': 'Si trova in gruppi di {quantity}.',
    '3': 'Si trova in una {armory}, e compare anche tra gli oggetti casuali dei piani normali (a terra o nei forzieri). I danni qui sotto sono contro una creatura senza armatura.',
  },
  Dewdrop: {
    '1': 'Si raccoglie camminandoci sopra e si usa subito: ti cura. Se hai la salute al massimo e una {vial} con ancora posto, finisce invece nella fiala.',
  },
  DewVial: {
    '1': 'In ogni partita ne compare esattamente una, a terra in uno dei piani dal {firstFloor} al {vialFloor}. Contiene {size} gocce; bere richiede {useTurns} turno e la svuota, e più gocce ci sono, più la cura cresce in modo più che proporzionale. Se è piena, viene bevuta da sola quando stai per morire.',
    '2': 'La salute recuperata è arrotondata per eccesso.',
  },
  Gold: {
    '1': 'Quando lo raccogli si aggiunge subito al tuo oro. Si spende nei negozi.',
  },
  Honeypot: {
    '1': "Lancialo o rompilo per liberare un'{bee} che combatte i mostri per te. Perde un punto di salute a ogni sua azione, quindi non dura a lungo.",
    '2': 'Un {garden} ne contiene uno con probabilità {inGarden}. Compare anche tra gli oggetti casuali dei piani normali (a terra o nei forzieri).',
  },
  LloydsBeacon: {
    '1': 'Per prima cosa impostalo per segnare il punto in cui sei ({useTurns} turno); poi ci puoi tornare, anche da un altro piano. Il ritorno cancella il segno, e il faro si può impostare di nuovo.',
    '2': 'Non funziona sui piani del boss, né con una creatura accanto a te.',
  },
  TomeOfMastery: {
    '1': "Leggerlo dà al tuo eroe una sottoclasse e richiede {turns} turni; non puoi leggerlo mentre hai gli occhi accecati. Un secondo tomo permette di passare all'altra.",
    '2': 'Un eroe che ha già la medaglia della maestria della sua classe inizia con un tomo. Ne lascia uno anche il {tengu}, tranne quando hai la medaglia e non hai ancora scelto una sottoclasse.',
    '3': 'Se scegli il {berserker} quando la tua salute non supera {furyBelow} di quella massima, la furia si scatena subito.',
  },
  Torch: {
    '1': "Accenderla richiede {useTurns} turno e dà lo stato {light} per {lightTurns} turni: vedi almeno a {viewDistance} caselle di distanza. Serve nelle Sale Demoniache, dove più scendi, meno vedi. Ce n'è una a terra su ognuno dei loro piani, tranne il piano del negozio e il piano del boss.",
  },
  Weightstone: {
    '1': "Applicala a un'arma da mischia o a un boomerang (turni: {useTurns}) e scegli: precisione aumentata di {accuracy}, oppure attacchi che richiedono {delay} di tempo in meno. Ripristina anche la durabilità dell'arma, e una nuova scelta sostituisce la precedente.",
  },
  grassDew:
    "Senza l'{ring}, calpestare l'{grass} fa cadere una goccia di rugiada con probabilità {chance}. Un anello migliorato la aumenta; con un anello deteriorato non cade niente. Anche nella sfida “{noHerbalism}” non cade niente.",
} satisfies WikiTranslation<typeof en>;
