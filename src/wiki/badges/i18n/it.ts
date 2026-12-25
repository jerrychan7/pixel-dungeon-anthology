import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoilerBadges: 'Questa pagina mostra come si ottiene ogni medaglia.',
  spoilerChallenges:
    'Questa pagina mostra che cosa cambia ogni sfida e come si calcola il punteggio.',
  intro:
    'Ogni medaglia che ottieni resta per tutte le partite successive. I contatori dietro la maggior parte delle medaglie ripartono da zero a ogni nuova partita.',
  listTitle: "Come l'elenco delle medaglie ne nasconde alcune",
  listRule:
    "L'elenco nel gioco mostra solo la migliore di ogni serie: il livello più alto di una medaglia a livelli; l'ultima in ordine tra le medaglie dei boss; la medaglia per tutte e quattro le cause di morte invece delle singole; la medaglia per tutti gli oggetti invece delle quattro medaglie di identificazione; qualsiasi altra medaglia nella sezione Vittoria invece della prima medaglia dell'amuleto; la medaglia per tutte le sottoclassi invece di quella per tutte le classi. Le medaglie nascoste restano comunque ottenute.",
  unlocks: 'Che cosa sbloccano le medaglie',
  unlockNeeds: '{what}: serve {badge}',
  colon: ': ',
  unlockHuntress: 'la classe {name}',
  unlockTome:
    'Quando una classe ha raccolto da terra il {tome} (vale anche con lo zaino pieno), le sue partite successive iniziano con un tomo. Se poi affronti questo boss senza aver scelto una sottoclasse, non ne lascia un secondo: {boss}.',
  run: 'una partita',
  across: 'su più partite',
  groupGrowth: 'Livello, forza, oggetti',
  groupKills: 'Combattimento',
  groupBosses: 'Boss',
  groupCollect: 'Raccogliere e identificare',
  groupDeaths: 'Morti',
  groupVictory: 'Vittoria',
  groupGames: 'Numero di partite',
  level: "L'eroe raggiunge il livello qui sotto.",
  strength:
    'La forza di base raggiunge il valore qui sotto dopo aver bevuto la {a} o la {b}. Per queste medaglie lo stato Indebolito non la riduce.',
  itemLevel:
    'Possiedi un oggetto di cui conosci il livello e che raggiunge il livello qui sotto. Il controllo avviene quando lo raccogli, lo identifichi o lo migliori.',
  monsters:
    "In una partita muore questo numero di mostri ostili. Le morti per trappole o altre cause contano finché l'eroe è in vita.",
  piranhas: 'Uccisioni in una partita: {n} × {piranha}.',
  night:
    "{n} uccisioni notturne di fila. Un piano conta come notte se il tuo ingresso è avvenuto prima delle ore {hour} (ora locale); riaprendo una partita salvata, il piano viene giudicato di nuovo in base all'ora di quel momento. Un'uccisione su un piano che non conta come notte azzera il conteggio.",
  noKill:
    "Da quando raggiungi per la prima volta un piano a quando raggiungi per la prima volta quello più profondo successivo, nel dungeon non muore nessun mostro ostile; ottieni la medaglia quando scendi per le scale. Arrivare cadendo, o passare dal piano {shop} al successivo, non dà nulla sul momento, ma finché non raggiungi un nuovo piano più profondo, risalire e scendere di nuovo per le scale la assegna ancora. I piani dei boss non contano. Chiudere e riaprire il gioco annulla sia un'occasione già guadagnata sia il tratto in corso.",
  combo:
    "Raggiungi una combo di {n} colpi con un'arma da mischia come {gladiator}. Le mani nude e le armi da lancio non contano.",
  grim: "Colpisci con un'arma che ha l'incantamento {death} e uccidi il bersaglio con la sua morte istantanea.",
  rare: 'Uccidi almeno una volta ognuno di questi mostri rari, anche in partite diverse. Uno che cade in un baratro conta nel totale dei mostri ma non qui. Sono:',
  boss: 'Uccidi questo boss: {boss} ({floor}).',
  bossClasses: 'Uccidi questo boss una volta con ognuna delle quattro classi: {boss}.',
  bossSubclasses:
    'Uccidi questo boss una volta con ognuna delle otto sottoclassi: {boss}. Un eroe senza sottoclasse non conta.',
  gold: "Raccogli in totale questa quantità d'oro in una sola partita. Contano anche i soldi delle vendite, e le spese non riducono il totale.",
  food: 'Mangia questo numero di volte in una partita. Conta ogni tipo di cibo.',
  cooked:
    'Trasforma i semi in una pozione in un calderone alchemico questo numero di volte in una partita.',
  identified:
    "Conosci {n} dei {total} tipi in una partita; l'ultimo diventa allora noto automaticamente. Contano anche i tipi che conosci dall'inizio.",
  identifiedRings:
    "Conosci {n} qualsiasi dei {total} tipi in una partita, anche se la descrizione dice tutti. Contano anche i tipi che conosci dall'inizio.",
  allItems:
    'Aver ottenuto tutte e quattro le medaglie di identificazione qui sopra, anche in partite diverse. Viene assegnata nella partita in cui ne ottieni una mentre le altre tre sono già ottenute.',
  bags: 'Ottieni tutte queste borse nella stessa partita:',
  soldOn: 'negozio ai piani {floors}',
  haggler:
    'Raccogli un {ring}. Non fa parte degli anelli lasciati a caso. Anche i resti di un eroe precedente possono contenerne uno.',
  thorns:
    'Raccogli un {ring}. Non fa parte degli anelli lasciati a caso. Anche i resti di un eroe precedente possono contenerne uno.',
  droppedBy: 'Lasciato da',
  deathNote:
    'Una morte conta solo quando la partita è davvero finita: essere rianimati da un {ankh} non conta, tranne per le morti causate da un glifo.',
  fire: 'Muori per i danni dello stato {what}.',
  poison: 'Muori per i danni dello stato {what}.',
  gas: 'Muori nel gas tossico. Gli altri gas non contano.',
  hunger: 'Muori di fame.',
  glyph: 'Muori per i danni causati dal glifo sulla tua armatura: {list}.',
  fall: 'Muori per i danni di una caduta in un baratro.',
  yasd: 'Aver perso la vita per fuoco, per veleno, nel gas tossico e per fame, anche in partite diverse.',
  victory: "Raccogli l'{amulet}. Non serve uscirne in vita.",
  victoryClasses: "Raccogli l'{amulet} con ognuna delle quattro classi.",
  happyEnd: "Porta l'{amulet} in superficie e lascia il primo piano.",
  champion:
    "Vinci con almeno una sfida attiva, uscendo dal dungeon oppure terminando la partita all'amuleto.",
  games:
    'Concludi questo numero di partite in totale: ogni morte o vittoria che entra nella classifica. Le partite abbandonate non contano.',
  hidden: 'Registrazioni nascoste',
  hiddenText:
    "Alcune condizioni vengono registrate senza avere una medaglia propria: quali classi hanno ucciso il primo boss, quali sottoclassi il terzo, quali classi hanno raccolto il tomo della maestria (la “medaglia della maestria” di cui parlano altre pagine) o l'amuleto, quali mostri rari sono stati uccisi e quali borse hai ottenuto in questa partita.",
  threshold: 'Richiesto',
  comboTable: 'tabella della combo',
  unobtainable: 'Medaglie impossibili da ottenere',
  unobtainableText:
    'Questa medaglia esiste nei dati del gioco, ma niente la assegna (la funzione di donazione a cui apparteneva non fa parte di questo gioco):',
  challengesIntro:
    'Le sfide si sbloccano quando hai questa medaglia: {badge}. Sceglile prima di iniziare una nuova partita, in qualsiasi combinazione. Non si possono cambiare durante quella partita.',
  effectsOnRecords:
    "La formula del punteggio e l'ordine della classifica ignorano le sfide, ma l'oro che sostituisce gli oggetti vietati conta comunque per il punteggio e per le medaglie dell'oro. Le medaglie si ottengono come al solito, tranne quelle elencate sotto ogni sfida; la vittoria assegna anche questa: {badge}.",
  goldTitle: "Che cosa significa “sostituito dall'oro”",
  goldRule:
    "Ogni volta che un oggetto vietato verrebbe messo a terra (bottino del piano, merci del negozio, bottino dei mostri, risultati dell'alchimia, qualcosa che lasci a terra o un lancio che cade), si trasforma in oro pari al suo prezzo di vendita (un oggetto non identificato vale il suo prezzo da non identificato). In un negozio quell'oro si prende gratis. Gli oggetti che vanno direttamente nello zaino non cambiano.",
  replaced: "Sostituiti dall'oro",
  blocks: 'Rende impossibili queste medaglie',
  noFood: 'Il cibo con cui inizi resta.',
  noArmor:
    "Conservi la {cloth} iniziale. La ricompensa in armatura del {ghost} è sempre una {cloth} di livello {level}; se lo zaino è pieno cade a terra e si trasforma in oro. L'armatura di classe si può ancora creare, ma il suo prezzo di vendita è zero: quando viene messa a terra (lasciata, lanciata o tolta con lo zaino pieno) è persa.",
  noHealing:
    "Il {well} può ancora trasformare un'altra pozione in una pozione della guarigione. Gli altri modi di curarsi non cambiano. Questa medaglia si può ancora ottenere: {badge}. Quando gli altri tipi sono noti, la pozione della guarigione diventa nota automaticamente.",
  noHerbalism:
    "Calpestare l'erba alta non dà semi né gocce di rugiada. I semi di altre fonti restano. Il {warden} riceve ancora la pelle coriacea dall'erba.",
  swarm:
    "Quando un mostro che dorme nota il suo bersaglio (di solito te, forse un'immagine speculare), tutti gli altri mostri del piano vengono richiamati dove il bersaglio si trova in quel momento. La {statue}, {yog}, i negozianti e le altre creature non ostili ignorano il richiamo.",
  darkness:
    'La vista è più corta nei piani qui sotto; gli altri piani non cambiano, e nemmeno quanto lontano vedono i mostri. Con la luce di una {torch} vedi anche in quel caso per {n} caselle.',
  floorsHead: 'Piani',
  normalHead: 'Normale',
  darkHead: 'Oscurità',
  noScrolls:
    "La {upgrade} si può ancora trovare, e la {wipe} non cambia. Il {well} trasforma la {upgrade} in una {enchant}. Le pergamene che conosci già all'inizio restano note.",
  rankings: 'Classifica e punteggio',
  scoreRule:
    "Punteggio = (oro raccolto nella partita + livello dell'eroe × piano più profondo raggiunto × {k}), moltiplicato per {win} in caso di vittoria. I soldi delle vendite contano come raccolti, e le spese non riducono il punteggio.",
  rankingKept:
    'La classifica conserva {n} partite, ordinate per punteggio. La più recente viene sempre conservata, anche con un punteggio basso.',
  identifiedWands:
    "Conosci {n} dei {total} tipi in una partita; l'ultimo diventa allora noto automaticamente. Contano anche i tipi che conosci dall'inizio. La {wand} è sempre nota e non fa parte dei {total}.",
} satisfies WikiTranslation<typeof en>;
