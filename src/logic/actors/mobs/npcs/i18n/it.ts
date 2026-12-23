// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'ape dorata',
    desc: 'Nonostante siano piccole, le api dorate difendono con ferocia il loro padrone. Però non vivono a lungo.',
  },
  Blacksmith: {
    name: 'fabbro troll',
    gold1:
      "Ehi, umano! Vuoi renderti utile, eh? Prendi 'sto piccone e scavami un po' di _minerale d'oro oscuro_, _15 pezzi_ dovrebbero bastare. Come sarebbe, con cosa ti pago? Che avidità...\nOk, ok, soldi non ne ho, ma posso farti qualche lavoretto da fabbro. Ritieniti fortunato, sono l'unico fabbro in giro.",
    blood1:
      "Ehi, umano! Vuoi renderti utile, eh? Prendi 'sto piccone e _uccidici un pipistrello_, mi serve il suo sangue sulla punta. Come sarebbe, con cosa ti pago? Che avidità...\nOk, ok, soldi non ne ho, ma posso farti qualche lavoretto da fabbro. Ritieniti fortunato, sono l'unico fabbro in giro.",
    noPickaxe: "Mi prendi in giro? Dov'è il mio piccone?!",
    gold2: "Minerale d'oro oscuro. 15 pezzi. Sul serio, è così difficile?",
    blood2: 'Ho detto che mi serve sangue di pipistrello sul piccone. Sbrigati!',
    completed: 'Oh, rieccoti... Meglio tardi che mai.',
    getLost: 'Sono occupato. Vattene!',
    looksBetter: 'ora ha decisamente un aspetto migliore: {item}',
    differentItems: 'Scegli 2 oggetti diversi, non due volte lo stesso!',
    sameType: 'Scegli 2 oggetti dello stesso tipo!',
    identify: 'Devo sapere su cosa lavoro, prima identificali!',
    cursed: 'Non lavoro con oggetti maledetti!',
    junk: 'È robaccia, la qualità è troppo scarsa!',
    cannotReforge: 'Non posso riforgiare questi oggetti!',
    desc: "Questo fabbro troll ha l'aspetto di tutti i troll: è alto e magro, e la sua pelle somiglia alla pietra sia per colore che per consistenza. Sta armeggiando con attrezzi sproporzionatamente piccoli.",
  },
  Ghost: {
    name: 'fantasma triste',
    defenseVerb: 'eluso',
    desc: "Il fantasma è appena visibile. Assomiglia ad un'informe macchia di luce tenue con una faccia dolente.",
    rose1:
      "Salve a te che vai all'avventura... Un tempo ero come te: forte e sicuro di me... E ora ho perso la vita... Ma non posso lasciare questo posto... Non finché non riavrò la mia _rosa essiccata_... È molto importante per me... Un mostro l'ha rubata dal mio corpo...",
    rose2: 'Ti prego... Aiutami... _Trova la rosa_...',
    rose3:
      'Sì! Sì!!! È proprio lei! Dammela, ti prego! E puoi prendere uno di questi oggetti, forse ti saranno utili nel tuo viaggio...',
    rat1: "Salve a te che vai all'avventura... Un tempo ero come te: forte e sicuro di me... E ora ho perso la vita... Ma non posso lasciare questo posto... Non finché non avrò la mia vendetta... Uccidi il _ratto fetido_ che mi ha tolto la vita...",
    rat2: "Ti prego... Aiutami... _Uccidi quell'abominio_...",
    rat3: "Sì! L'orrida creatura è stata uccisa e posso finalmente riposare... Ti prego, prendi uno di questi oggetti, forse ti saranno utili nel tuo viaggio...",
    curse1:
      "Salve a te che vai all'avventura... Un tempo ero come te: forte e sicuro di me... E ora ho perso la vita... Ma non posso lasciare questo posto, perché mi lega un'orribile maledizione... Ti prego... Aiutami... _Distruggi la maledizione_...",
    curse2:
      'Grazie, {hero}! La maledizione è spezzata e posso finalmente riposare... Ti prego, prendi uno di questi oggetti, forse ti saranno utili nel tuo viaggio...',
    yes: 'Sì, lo farò per te',
    no: 'No, non posso aiutarti',
    weapon: 'Arma del fantasma',
    armor: 'Armatura del fantasma',
    farewell: 'Addio e buona avventura!',
  },
  Imp: {
    name: 'diavoletto ambizioso',
    defenseVerb: 'eluso',
    desc: 'I diavoletti sono demoni minori. Non si distinguono né per forza né per talento magico, ma sono piuttosto svegli e socievoli. Molti diavoletti preferiscono vivere tra i non demoni.',
    golems1:
      "Vai all'avventura? Adoro chi va all'avventura! Si può sempre contare su gente così se c'è qualcosa da uccidere. Dico bene? Per una ricompensa, naturalmente ;)\nNel mio caso sono i _golem_ che vanno uccisi. Vedi, sto per avviare una piccola attività qui, ma questi stupidi golem fanno male agli affari! È difficilissimo trattare con dei massi di granito ambulanti, accidenti a loro! Quindi, ti prego, uccidine... diciamo _6_ e la ricompensa è tua.",
    monks1:
      "Vai all'avventura? Adoro chi va all'avventura! Si può sempre contare su gente così se c'è qualcosa da uccidere. Dico bene? Per una ricompensa, naturalmente ;)\nNel mio caso sono i _monaci_ che vanno uccisi. Vedi, sto per avviare una piccola attività qui, ma quei pazzi non comprano niente e faranno scappare gli altri clienti. Quindi, ti prego, uccidine... diciamo _8_ e la ricompensa è tua.",
    golems2: 'Come va il safari ai golem?',
    monks2:
      'Oh, vivi ancora! Sapevo che il tuo kung-fu era più forte ;) Non dimenticare di prendere i gettoni di quei monaci.',
    cya: 'Ci vediamo, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      "Oh sì! Hai compiuto un'impresa da leggenda!\nQuanto alla ricompensa, al momento non ho contanti con me, ma ho qualcosa di meglio. Questo è un anello di famiglia: mio nonno lo sfilò dal dito di un paladino morto.",
    reward: "Prendi l'anello",
  },
  ImpShopkeeper: {
    greetings: 'Ciao, amico!',
    name: 'diavoletto ambizioso',
    desc: 'I diavoletti sono demoni minori. Non si distinguono né per forza né per talento magico, ma sono piuttosto svegli e socievoli, e molti di loro preferiscono vivere e fare affari tra i non demoni.',
  },
  MirrorImage: {
    name: 'immagine speculare',
    desc: 'Questa illusione ti somiglia molto, ma è più pallida e ha qualche tremolio.',
  },
  RatKing: {
    name: 're dei topi',
    notSleeping: 'Non sto dormendo!',
    nonsense:
      'Che succede? Non ho tempo per queste sciocchezze. Il mio regno non si governa da solo!',
    desc: "Questo ratto è un po' più grande di un normale ratto marsupiale e porta una minuscola corona in testa.",
  },
  Shopkeeper: {
    name: 'negoziante',
    desc: 'Questo tizio robusto sembra più adatto a un quartiere commerciale di qualche grande città che a un dungeon. I suoi prezzi spiegano perché preferisce fare affari qui.',
  },
  Wandmaker: {
    name: 'vecchio fabbricante di bacchette',
    defenseVerb: 'assorbito',
    desc: "Questo signore vecchio ma arzillo ha un'espressione un po' confusa. È protetto da uno scudo magico.",
    message:
      'Oh, vedo che hai avuto successo! Spero non ti abbia dato troppi problemi. Come promesso, puoi scegliere una delle mie bacchette di altissima qualità.',
    battle: 'Bacchetta da battaglia',
    nonBattle: 'Bacchetta non da battaglia',
    farewell: 'Buona fortuna nella tua avventura, {hero}!',
    berry1:
      'Oh, che piacevole sorpresa incontrare una persona perbene in un posto simile! Sono venuto qui per un ingrediente raro: un _seme di baccamarcia_. Usando la magia, so difendermi benissimo dai mostri del posto, ma finisco per perdermi in un attimo, è molto imbarazzante. Potresti forse aiutarmi? Sarei felice di ripagarti con una delle mie migliori bacchette.',
    berry2: 'Novità sul _seme di baccamarcia_, {hero}? No? Non preoccuparti, non ho fretta.',
    dust1:
      'Oh, che piacevole sorpresa incontrare una persona perbene in un posto simile! Sono venuto qui per un ingrediente raro: la _polvere di cadavere_. Si può raccogliere dai resti di scheletri, e nel dungeon ce ne sono in abbondanza. Usando la magia, so difendermi benissimo dai mostri del posto, ma finisco per perdermi in un attimo, è molto imbarazzante. Potresti forse aiutarmi? Sarei felice di ripagarti con una delle mie migliori bacchette.',
    dust2:
      "Novità sulla _polvere di cadavere_, {hero}? I mucchi d'ossa sono il posto più ovvio dove cercare.",
    fish1:
      "Oh, che piacevole sorpresa incontrare una persona perbene in un posto simile! Sono venuto qui per un ingrediente raro: un _pesce fantasma_. Si può prendere a mani nude, ma è molto difficile vederlo nell'acqua. Usando la magia, so difendermi benissimo dai mostri del posto, ma finisco per perdermi in un attimo, è molto imbarazzante. Potresti forse aiutarmi? Sarei felice di ripagarti con una delle mie migliori bacchette.",
    fish2: 'Novità sul _pesce fantasma_, {hero}? Prova a cercarlo in una delle pozze qui intorno.',
  },
} satisfies Translation<typeof en, 'it'>;
