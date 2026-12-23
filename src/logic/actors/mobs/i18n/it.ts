// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Senti qualcosa morire a distanza.',
    description: 'La vera descrizione arriverà presto!',
    yell: '{name}: "{line}" ',
    exp: '{exp} ESP',
  },
  Sleeping: {
    status: '{name}: sta dormendo',
  },
  Wandering: {
    status: '{name}: sta girovagando',
  },
  Hunting: {
    status: '{name}: sta cacciando',
  },
  Fleeing: {
    status: '{name}: sta fuggendo',
  },
  Passive: {
    status: '{name}: non reagisce',
  },
  Acidic: {
    name: 'scorpione acido',
  },
  Albino: {
    name: 'ratto albino',
  },
  Bandit: {
    name: 'bandito pazzo',
  },
  Bat: {
    name: 'pipistrello vampiro',
    defenseVerb: 'eluso',
    desc: 'Questi vivaci e tenaci abitanti delle grotte possono sconfiggere gli avversari molto più grandi di loro recuperando la loro salute con ogni attacco riuscito.',
  },
  Brute: {
    name: 'gnoll bruto',
    desc: 'I bruti sono i più grossi, forti e resistenti di tutti gli gnoll. Quando sono gravemente feriti, vanno su tutte le furie e infliggono ancora più danni ai nemici.',
    enraged: '{name} va su tutte le furie!',
    enragedStatus: 'furia',
  },
  Crab: {
    name: 'granchio delle fogne',
    defenseVerb: 'parato',
    desc: 'Questi enormi granchi sono in cima alla catena alimentare delle fogne. Sono estremamente veloci e il loro spesso esoscheletro resiste a colpi pesanti.',
  },
  CursePersonification: {
    name: 'personificazione della maledizione',
    desc: 'Questa creatura ricorda il fantasma triste, ma è avvolta da un vortice di oscurità. Il suo volto esprime disperazione.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Questa macchina fu creata dai Nani parecchi secoli fa. Più tardi, i Nani hanno cominciato a rimpiazzare i macchinari con golem, elementali e persino demoni. Alla fine ciò ha portato il declino della loro civiltà. La DM-300 e altre simili macchine erano tipicamente usate per la costruzione e lo scavo e, in alcuni casi, per la difesa della città.',
    otherName: 'DM-350',
    repairs: 'DM-300 si autoripara!',
    missionFailed: 'Missione fallita. Arresto in corso.',
    unauthorised: 'Rilevato personale non autorizzato.',
  },
  Elemental: {
    name: 'elementale del fuoco',
    desc: "Gli elementali del fuoco vaganti sono un sottoprodotto dell'evocazione di entità più grandi. Per natura sono troppo caotici perché possa controllarli anche il più potente dei demonologi.",
  },
  Eye: {
    name: 'occhio maligno',
    desc: 'Uno degli altri nomi di questo demone è "sfera dell\'odio", perché quando vede un nemico usa il suo sguardo mortale senza ritegno, spesso ignorando gli alleati e ferendoli.',
    deathgaze: '{name}: il suo sguardo mortale ti ha ucciso...',
  },
  FetidRat: {
    name: 'ratto fetido',
    defenseVerb: 'eluso',
    desc: 'Questo ratto marsupiale è molto più grande di uno normale. È circondato da una nube fetida.',
  },
  Gnoll: {
    name: 'gnoll esploratore',
    desc: 'Gli gnoll sono umanoidi simili a iene. Vivono nelle fogne e nei dungeon e di tanto in tanto salgono a razziare la superficie. Gli gnoll esploratori sono membri comuni del branco: non sono forti come i bruti né intelligenti come gli sciamani.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'bloccato',
    desc: 'I nani cercarono di unire la loro conoscenza dei meccanismi al potere appena scoperto di vincolare gli elementi. Usarono spiriti della terra come "anima" dei corpi meccanici dei golem, che si credeva fossero i più controllabili di tutti. Eppure il minimo errore nel rituale poteva causare una rivolta.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Si sa poco di Goo. È possibile che non sia neppure una creatura, ma piuttosto un conglomerato di sostanze delle fogne che ha acquisito un rudimento di libero arbitrio.',
    spawnName: 'progenie di Goo',
    pumping: 'Goo si sta caricando!',
    glurp: 'glurp... glurp...',
    glurpGlurp: 'GLURP-GLURP!',
  },
  King: {
    name: 'Re dei Nani',
    defenseVerb: 'parato',
    desc: "L'ultimo re dei nani era noto per la sua profonda comprensione dei processi della vita e della morte. Convinse i membri della sua corte a partecipare a un rituale che avrebbe dovuto donare loro l'eterna giovinezza. Alla fine fu l'unico a ottenerla, con in più un esercito di non-morti.",
    otherName: 'Re dei Nani non-morto',
    cannotKill: 'Non puoi uccidermi, {hero}... Io sono... immortale...',
    arise: 'Sorgete, schiavi!',
    howDare: 'Come osi!',
  },
  Undead: {
    name: 'nano non-morto',
    defenseVerb: 'bloccato',
    desc: 'Questi nani non-morti, risorti dalla volontà del Re dei Nani, furono membri della sua corte. Appaiono ora come scheletri, dotati di una sorprendente barba.',
  },
  Mimic: {
    name: 'mimic',
    desc: 'I mimic sono creature magiche che possono assumere qualsiasi forma. Nei dungeon scelgono quasi sempre quella di un forziere, perché sanno come attirare un avventuriero.',
  },
  Monk: {
    name: 'nano monaco',
    defenseVerb: 'parato',
    desc: "Questi monaci sono dei fanatici, che hanno dedicato loro stessi nel proteggere i segreti della loro città da tutti gli stranieri. Non usano alcuna armatura o arma, affidandosi solamente all'arte del combattimento corpo a corpo.",
    disarm: "{name} ti ha fatto cadere di mano l'arma: {weapon}!",
  },
  Piranha: {
    name: 'piranha gigante',
    desc: 'Questi pesci carnivori non sono abitanti naturali delle pozze sotterranee. Sono stati allevati specificamente per proteggere le camere del tesoro allagate.',
  },
  Rat: {
    name: 'ratto marsupiale',
    desc: 'I ratti marsupiali sono abitanti delle fogne aggressivi ma piuttosto deboli. Sono pericolosi solo in gran numero. !aggiunge un testo sul ratto albino',
  },
  Scorpio: {
    name: 'scorpione',
    desc: 'Queste enormi creature demoniache simili ad aracnidi evitano in ogni modo il combattimento ravvicinato, scagliando da lontano aculei seghettati che azzoppano.',
  },
  Senior: {
    name: 'monaco anziano',
  },
  Shaman: {
    name: 'gnoll sciamano',
    desc: 'Gli gnoll più intelligenti sanno padroneggiare la magia sciamanica. Gli sciamani gnoll preferiscono gli incantesimi da battaglia per compensare la poca forza e non esitano a usarli contro chi mette in dubbio il loro rango nella tribù.',
    lightning: '{name}: il suo fulmine ti ha ucciso...',
  },
  Shielded: {
    name: 'bruto corazzato',
    defenseVerb: 'bloccato',
  },
  Skeleton: {
    name: 'scheletro',
    defenseVerb: 'bloccato',
    desc: "Gli scheletri sono composti dalle ossa di avventurieri sfortunati e abitanti del dungeon, animate dalle emanazioni di magia malvagia che salgono dalle profondità. Quando hanno subito troppi danni, si disintegrano in un'esplosione di ossa.",
    explosion: "L'esplosione di ossa ti ha ucciso...",
  },
  Spinner: {
    name: 'ragno delle caverne',
    desc: 'Questi ragni delle caverne, pelosi e verdognoli, evitano lo scontro diretto e preferiscono aspettare a distanza mentre la vittima, impigliata nella ragnatela che hanno secreto, muore lentamente per il loro morso velenoso.',
  },
  Statue: {
    name: 'statua animata',
    desc: "Si direbbe solo un'altra brutta statua del dungeon, ma i suoi occhi rossi e luminosi la tradiscono. La statua è di pietra, ma l'arma che impugna (_{weapon}_) sembra vera.",
  },
  Succubus: {
    name: 'succuba',
    desc: "Le succubi sono demoni dall'aspetto di ragazze seducenti (in modo un po' gotico). Con la loro magia possono affascinare l'eroe, che non potrà attaccare nulla finché l'effetto non svanisce.",
  },
  Swarm: {
    name: 'sciame di mosche',
    defenseVerb: 'eluso',
    desc: 'Il micidiale sciame di mosche ronza rabbioso. Ogni attacco non magico lo dividerà in due sciami più piccoli ma altrettanto pericolosi.',
  },
  Tengu: {
    name: 'Tengu',
    desc: "I Tengu sono membri di un antico clan di assassini, chiamato anch'esso Tengu. Questi assassini sono noti per il largo uso di shuriken e trappole.",
    otherName: 'ricordo di Tengu',
    freeAtLast: 'Finalmente libero...',
    gotcha: 'Beccato, {hero}!',
  },
  Thief: {
    name: 'ladro pazzo',
    desc: 'I piani più profondi del dungeon sono da sempre il nascondiglio di criminali di ogni sorta. Non tutti sono riusciti a mantenere la mente lucida così a lungo lontano dalla luce del sole. Da molto tempo questi ladri e banditi pazzi hanno dimenticato chi sono e perché rubano.',
    stole: '{name} ti ha rubato: {item}!',
    carries: '\n\n{name} ha con sé: _{item}_. Rubato, ovviamente.',
  },
  Warlock: {
    name: 'nano stregone',
    desc: "Quando gli interessi dei nani passarono dall'ingegneria alle arti arcane, in città salirono al potere gli stregoni. Cominciarono con la magia elementale, ma presto passarono alla demonologia e alla negromanzia.",
    shadowBolt: "{name}: il suo dardo d'ombra ti ha ucciso...",
  },
  Wraith: {
    name: 'spettro',
    defenseVerb: 'eluso',
    desc: "Uno spettro è lo spirito vendicativo di un peccatore la cui tomba è stata disturbata. Essendo un'entità eterea, è molto difficile colpirlo con un'arma normale.",
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'eco di Yog-Dzewa',
    desc: "Yog-Dzewa è un Vecchio Dio, una potente entità dei regni del caos. Un secolo fa gli antichi nani vinsero a stento la guerra contro il suo esercito di demoni, ma non riuscirono a uccidere il dio. Lo imprigionarono invece nelle sale sotto la loro città, credendolo troppo debole per risorgere. !negazione invertita nell'ultima frase",
    hope: "La speranza è un'illusione...",
  },
  RottingFist: {
    name: 'pugno putrefatto',
  },
  BurningFist: {
    name: 'pugno ardente',
  },
  Larva: {
    name: 'larva del dio',
  },
} satisfies Translation<typeof en, 'it'>;
