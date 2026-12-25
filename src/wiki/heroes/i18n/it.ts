import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  compare: 'Le quattro classi',
  classColumn: 'Classe',
  health: 'Salute',
  strength: 'Forza',
  weapon: 'Arma',
  carried: 'Porta anche',
  quickslot: 'Casella rapida',
  known: "Identificati dall'inizio",
  unlock: 'Sblocco',
  none: 'niente',
  always: "dall'inizio",
  unlockShort: 'dopo la {boss}',
  quantity: '{item} × {n}',
  common:
    "Ogni classe inizia anche con un'{armor} (equipaggiata), una {food} e un {keyring}. Tutto l'equipaggiamento iniziale è identificato.",
  unlockHuntress:
    'La classe {huntress} resta bloccata finché la {boss} (piano {depth}) non è stata uccisa almeno una volta, in una partita qualsiasi e con una classe qualsiasi.',
  traits: 'Tratti della classe',
  quoted: '“{text}”',
  warrior1: 'La forza è {str}; le altre classi iniziano con {base}.',
  warrior2: 'La {sword} si può riforgiare: vedi {upgrading}.',
  warrior3:
    "Quando lanci, la precisione viene calcolata come se l'arma richiedesse {points} punti di forza in più. Il danno e il tempo di lancio non cambiano.",
  warrior4: 'Mangiare un cibo qualsiasi fa anche recuperare fino a {heal} punti di salute.',
  warrior5: "La {potion} è identificata dall'inizio.",
  mage1: 'La {wand} si può disincantare: vedi {upgrading}.',
  mage2:
    'Per un mago si ricaricano più in fretta solo le bacchette migliorate: il tempo per una carica è di {base} turni diviso la radice quadrata del livello della bacchetta più uno. Una bacchetta non migliorata si ricarica esattamente come per le altre classi, compresa quella iniziale, anche se il testo del gioco non lo dice. Una bacchetta rotta conta come non migliorata.',
  chargeLevel: 'Livello della bacchetta',
  chargeMage: 'Mago: turni per carica',
  chargeOther: 'Altri',
  mage3:
    'Mangiare un cibo qualsiasi ripristina {charge} carica a ogni bacchetta che porti, sia equipaggiata sia nello zaino.',
  mage4:
    'Solo un mago può equipaggiare una bacchetta come arma. Non ha un requisito di forza; per i danni in mischia vedi {wands}.',
  mage5: "La {scroll} è identificata dall'inizio.",
  rogue1: "L'anello iniziale è l'{ring} +{level}, già indossato.",
  rogue2: 'Indossare un anello di tipo sconosciuto ne rivela il tipo, non il livello.',
  rogue3:
    "Ogni punto di forza oltre quella richiesta dall'armatura indossata aggiunge {bonus} di evasione. Vale con qualsiasi armatura; con una più leggera restano semplicemente più punti di forza in eccesso. Il testo del gioco parla solo di armature leggere.",
  rogue4:
    'La probabilità di notare una casella nascosta mentre cammini è più alta: {low} al livello {first} e {high} dal livello {last} in poi, contro {otherLow} e {otherHigh} delle altre classi. Dopo aver caricato una partita salvata viene calcolata come al livello {first}; vedi {noticing}.',
  rogue5: 'La fame aumenta una volta ogni {rogue} turni invece che ogni {other}. Vedi {hunger}.',
  rogue6: "La {scroll} è identificata dall'inizio.",
  huntress1: 'La salute iniziale è {health} invece di {base}.',
  huntress2:
    'Il {boomerang} ritorna dopo il lancio e, a differenza delle altre armi da lancio, si può migliorare.',
  huntress3:
    "La forza in eccesso aggiunge danni alle armi da lancio e non alle armi da mischia, al contrario delle altre classi. Quando lanci, anche la precisione e la velocità vengono calcolate come se l'arma richiedesse {points} punti di forza in meno.",
  huntress4:
    'Una goccia di rugiada cura {extra} punti in più: {near} ai piani da {first} a {every} e {far} dal piano {from} in poi, dove le altre classi recuperano {otherNear} e {otherFar}.',
  huntress5:
    'I mostri a esattamente {distance} caselle di distanza sono visibili anche attraverso i muri.',
  throwEquip:
    "Il {rogue} e la {huntress} possono anche equipaggiare le armi da lancio nello spazio dell'arma; le altre classi no.",
  armorTitle: "Abilità dell'armatura di classe",
  armorFrom: "L'abilità appartiene a questa armatura: {armor}.",
  subclassTitle: 'Sottoclassi e tomo della maestria',
  tomeWhere:
    "Una sottoclasse si ottiene leggendo il {tome}; ogni classe ne ha due tra cui scegliere. Il {tengu}, boss del piano {depth}, lascia il tomo, tranne nell'eccezione qui sotto.",
  tomeBadge:
    'Raccogliere un tomo per la prima volta fa ottenere la medaglia della maestria della classe.',
  choices: 'Sottoclassi: {first}, {second}.',
  gladiator:
    "Contano solo i colpi con un'arma da mischia (non a mani nude, né con bacchette o armi da lancio). Dal colpo numero {from} di una combo, ogni colpo aggiunge una parte dei suoi danni dopo l'armatura: {bonus} all'inizio, poi {step} in più per ogni colpo successivo. La combo si interrompe se il colpo successivo arriva troppo tardi. Vedi {combo}.",
  berserkerFury:
    'Se, dopo aver perso salute, ti resta al massimo {share} della salute massima, ricevi lo stato {fury}: danni × {factor}, con armi da mischia, a mani nude e con armi da lancio, finché la salute non torna sopra {share}. Lo ricevi anche se scegli questa sottoclasse con una salute pari o inferiore a {share}, o se la salute pagata per il balzo eroico ti lascia a quel livello.',
  berserkerSpeed:
    'Con almeno {from} creature sulle caselle attorno, amiche comprese (il testo del gioco dice nemici), gli attacchi in mischia sono più veloci: {two} di tempo in meno con {from}, {each} in meno per ognuna in più, {eight} in meno con tutte le otto caselle occupate. I lanci non cambiano. Vedi {speed}.',
  warlock:
    "Si attiva ogni volta che guadagni esperienza, anche con la {experience}; il testo del gioco dice dopo aver ucciso un nemico, ma un'uccisione che non dà esperienza non ha effetto. Recupera {min} punti di salute ai piani da {first} a {every}, {step} in più ogni {every} piani successivi, {max} dal piano {from} in poi, e riduce la fame di {hunger} turni.",
  battlemage:
    "Serve una bacchetta nello spazio dell'arma. Un colpo che fa danni prima le ripristina {charge} carica, poi aggiunge ai danni le cariche attuali: da {empty} con una bacchetta senza cariche fino alle cariche massime della bacchetta ({cap} per quella iniziale, al massimo {most} dopo i miglioramenti). Una bacchetta già piena non guadagna cariche e, se migliorata, perde un punto di durabilità.",
  battlemageMark: 'Anche un lancio a segno mette il bersaglio nel mirino, come fa il {sniper}.',
  assassin:
    "Gli attacchi in mischia (anche a mani nude) e le armi da lancio fanno danni extra a un mostro che non ti ha notato, e un colpo più forte può aggiungerne di più: un colpo che farebbe {damage} danni, per esempio, ne riceve da {min} a {max} in più. Usando una bacchetta non c'è bonus, e questo danno extra non si applica a: {exempt}. Vedi {surprise}.",
  freerunnerSpeed:
    "Se non stai morendo di fame e la tua forza basta per l'armatura, ti muovi a una velocità pari a {speed} volte quella normale.",
  freerunnerEvasion:
    "Alle stesse condizioni, l'evasione è × {evasion} mentre stai andando da qualche parte, anche quando ti avvicini per attaccare o raccogliere qualcosa. Se ricevi un colpo il cammino si ferma, e il bonus manca finché non cammini di nuovo. Stando fermo o attaccando da dove ti trovi non lo hai.",
  sniper:
    "Le armi da lancio ignorano l'armatura del bersaglio. Un lancio a segno mette il bersaglio nel mirino per {mark} volte il normale tempo di attacco dell'arma; se il lancio successivo è contro il bersaglio nel mirino, richiede {half} del tempo normale. Il tuo lancio successivo contro qualsiasi creatura consuma il vecchio segno. Gli attacchi in mischia, comprese le lame spettrali, non ottengono nulla.",
  wardenBark:
    "Entrare nell'erba alta o calpestare una pianta dà lo stato {barkskin} con forza pari a un terzo della salute massima (arrotondata per difetto); si aggiunge all'armatura e cala di uno a ogni turno.",
  wardenLoot:
    "Ogni volta che una pianta si attiva, a causa di chiunque o di qualsiasi cosa, può lasciare un seme (probabilità: {seed}) e una goccia di rugiada (probabilità: {dew}). L'erba alta non dà niente in più.",
  allTitle: 'Comune a tutti gli eroi',
  growth:
    "Ogni livello guadagnato aumenta la salute massima, la precisione e l'evasione, non la forza. Per i valori e l'esperienza richiesta da ogni livello, vedi {levels}.",
  cap: "Non c'è un livello massimo. Quando superi il livello {limit}, nessun mostro dà più esperienza; la {experience} fa ancora salire di livello.",
  searching:
    "La ricerca controlla le caselle fino a una distanza di {distance} e trova sempre ciò che vi è nascosto. Richiede {turns} turni se non trova niente; se trova qualcosa, può richiederne {long}: la probabilità è {low} al livello {first} e {high} dal livello {last} in poi ({rogueLow} e {rogueHigh} per il {rogue}). La distanza cambia con l'{ring}. Notare le cose camminando: {noticing}.",
  regeneration:
    'Recuperi {health} punti di salute ogni {turns} turni, tranne quando stai morendo di fame. Vedi {regen}.',
  strengthLinks: 'Forza: la {potion} la aumenta; vedi {short} e {damage}.',
  lowStrength: 'forza insufficiente',
  spareStrength: 'il tuo danno',
  comboLink: 'la tabella delle combo',
  armorShared: "Tutte le abilità dell'armatura di classe",
  armorKit: "L'armatura di classe si crea con il {kit} che il {king} lascia al piano {depth}.",
  upgradingSection: '“Migliorare gli oggetti”',
  noticingSection: '“Notare le cose nascoste”',
  levelsSection: "“Esperienza e livelli dell'eroe”",
  wandsLink: 'la pagina delle bacchette',
} satisfies WikiTranslation<typeof en>;
