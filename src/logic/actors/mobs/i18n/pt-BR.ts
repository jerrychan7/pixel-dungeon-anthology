// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Você ouve algo morrer a distância.',
    description: 'A descrição real está chegando em breve!',
  },
  Sleeping: {
    status: '{name} está dormindo',
  },
  Wandering: {
    status: '{name} está caminhando',
  },
  Hunting: {
    status: '{name} está caçando',
  },
  Fleeing: {
    status: '{name} está fugindo',
  },
  Passive: {
    status: '{name} é passivo',
  },
  Acidic: {
    name: 'escorpião ácido',
  },
  Albino: {
    name: 'rato albino',
  },
  Bandit: {
    name: 'Bandido Louco',
  },
  Bat: {
    name: 'Morcego Vampiro',
    defenseVerb: 'evitou',
    desc: 'Estes habitantes vivos e tenazes de cavernas podem derrotar adversários muito maiores, repondo a sua vida a cada ataque bem sucedido.',
  },
  Brute: {
    name: 'Gnoll Bruto',
    desc: 'Brutamontes são os maiores, mais fortes e mais resistentes de todos os gnolls. Quando gravemente feridos, eles ficam furiosos, causando ainda mais danos aos seus inimigos.',
    enraged: '{name} fica enfurecido!',
    enragedStatus: 'Enfurecido',
  },
  Crab: {
    name: 'caranguejo de esgoto',
    defenseVerb: 'bloqueou',
    desc: 'Estes enormes caranguejos estão no topo da cadeia alimentar nos esgotos. Eles são extremamente rápidos e seu exoesqueleto grosso pode resistir a golpes pesados.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Esta máquina foi criada pelos anões há vários séculos. Mais tarde, os anões começaram a substituir as máquinas por golems, elementais e até mesmo demônios. Eventualmente, isso levou sua civilização ao declínio. O DM-300 e máquinas semelhantes foram normalmente utilizados para a construção e mineração e, em alguns casos, para a defesa da cidade.',
    repairs: 'DM-300 está se consertando!',
    missionFailed: 'Missão falhou. Desligando.',
  },
  Elemental: {
    name: 'elemental de fogo',
    desc: 'Elementais do fogo errantes são conhecidas por convocar outras entidades. Eles são muito caóticos e são dificeis de serem controlados até pelo mais poderoso Demonologista.',
  },
  Eye: {
    name: 'Olho Demoníaco',
    desc: 'Um dos outros nomes deste demônio é "esfera de ódio", porque quando vê um inimigo, ele usa seu Olhar da Morte de forma imprudente, muitas vezes ignorando seus aliados e ferindo-os.',
    deathgaze: 'Olhar da Morte de {name} matou você...',
  },
  FetidRat: {
    name: 'Rato fétido',
    defenseVerb: 'evitou',
    desc: 'O rato marsupial é muito maior que um normal. É cercado por uma nuvem poluída.',
  },
  Gnoll: {
    name: 'Gnoll explorador',
    desc: 'Gnolls são criaturas que lembram hienas humanoides. Eles moram em esgotos e masmorras, aventurando-se para invadir a superfície de tempos em tempos. Gnolls exploradores são membros comuns em seus grupos. Eles não são tão fortes como os brutos e não tão inteligentes quanto os xamãs.',
  },
  Golem: {
    defenseVerb: 'bloqueou',
    desc: 'Os Anões tentaram combinar seu conhecimento mecânico com o poder de elementais. Eles usaram espíritos da terra, como uma "alma" dos órgãos mecânicos dos golems, que se acreditava ser mais controlável de todas. Apesar disso, o menor erro no ritual poderia causar um surto.',
  },
  Goo: {
    name: 'Goo',
    pumping: 'Goo está bombeando!',
    glurp: 'gulp... gulp...',
  },
  King: {
    name: 'Rei dos Anões',
    defenseVerb: 'bloqueou',
    cannotKill: 'Você não pode me matar, {hero}... eu sou... imortal...',
    arise: 'Levantem-se, escravos!',
    howDare: 'Como se atreve!',
  },
  Undead: {
    name: 'anão morto-vivo',
    defenseVerb: 'bloqueou',
    desc: 'Estes anões zumbi, aumentados pela vontade do rei dos anões, eram membros de sua corte. Eles aparecem como esqueletos com uma quantidade impressionante de cabelo em sua face.',
  },
  Mimic: {
    name: 'mímico',
  },
  Monk: {
    name: 'monge anão',
    defenseVerb: 'bloqueou',
    desc: 'Estes monges são fanáticos, que se dedicaram a proteger segredos de suas cidades de todos os estrangeiros. Eles não usam nenhum tipo de armadura ou armas, contando apenas com a arte de combate corpo-a-corpo.',
    disarm: '{name} derrubou {weapon} de suas mãos!',
  },
  Piranha: {
    name: 'piranha gigante',
    desc: 'Estes peixes carnívoros não são habitantes naturais de poços subterrâneos. Eles foram criados especificamente para proteger cofres do tesouro alagadas.',
  },
  Rat: {
    name: 'rato marsupial',
    desc: 'Ratos marsupiais são habitantes agressivos, mas fracos de esgotos. Eles só podem ser perigosos em grandes números.',
  },
  Scorpio: {
    name: 'escorpião',
    desc: 'Estas enormes criaturas demoníacas parecidas com aracnídeos evitam o combate de perto, disparando pontas serrilhadas de longas distâncias.',
  },
  Senior: {
    name: 'monge sênior',
  },
  Shaman: {
    name: 'gnoll xamã',
    desc: 'Os gnolls mais inteligentes podem dominar magia Xamã. Gnolls Xamãs preferem uma batalha de feitiços para compensar a falta de coragem, não hesitando em usá-los sobre aqueles que questionam o seu status na tribo.',
    lightning: 'O raio de {name} matou você...',
  },
  Shielded: {
    name: 'brutamonte blindado',
    defenseVerb: 'bloqueou',
  },
  Skeleton: {
    name: 'esqueleto',
    defenseVerb: 'bloqueou',
    desc: 'Esqueletos são compostos de ossos de cadáveres de aventureiros azarados e moradores da masmorra, animados por emanações de magia negra das profundezas abaixo. Depois de terem sido danificados o suficiente, eles se desintegram em uma explosão de ossos.',
    explosion: 'Você foi morto por uma explosão de ossos...',
  },
  Spinner: {
    name: 'aranha da caverna',
    desc: 'Estas aranhas de caverna de pelos esverdeados tentam evitar o combate direto, preferindo esperar na distância, enquanto a sua vítima fica presa na teia de aranha excretado e morre lentamente de sua mordida venenosa.',
  },
  Statue: {
    name: 'estátua animada',
    desc: 'Você poderia pensar que é apenas uma outra estátua feia deste calabouço, mas os seus olhos vermelhos podem ser vistos à distância. Enquanto a estátua em si é feita de pedra, o _{weapon}_ que está empunhando parece bem real.',
  },
  Succubus: {
    name: 'súcubo',
    desc: 'Os súcubos são demônios que parecem meninas sedutoras (de maneira um pouco gótica). Usando sua magia, o súcubo pode encantar um herói, que se tornará incapaz de atacar qualquer coisa até que o encanto desapareça.',
  },
  Swarm: {
    name: 'enxame de moscas',
    defenseVerb: 'evitou',
    desc: 'O enxame mortal de moscas zune furiosamente. Cada ataque não mágico irá dividi-lo em dois menores, porém, igualmente perigosos enxames.',
  },
  Tengu: {
    name: 'Tengu',
    freeAtLast: 'Finalmente livre...',
    gotcha: 'Peguei você, {hero}!',
  },
  Thief: {
    name: 'ladrão louco',
    stole: '{name} roubou {item} de você!',
    carries: '\n\n{name} é portador de _{item}_. Roubado obviamente...',
  },
  Warlock: {
    name: 'anão bruxo',
    shadowBolt: 'Raio das sobras de {name} matou você...',
  },
  Wraith: {
    name: 'espectro',
    defenseVerb: 'evitou',
    desc: 'Um espectro é um espírito vingativo de um pecador, cujo túmulo foi perturbado. Sendo uma entidade etérea, é muito difícil atingi-los com uma arma comum.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    desc: 'Yog-Dzewa é um Deus Antigo, uma poderosa entidade do Reino do Caos. Um século atrás, os anões antigos quase venceram a guerra contra o seu exército de demônios, mas foram incapazes de matar o próprio deus. Em vez disso, eles então o aprisionaram nos salões abaixo sua cidade, acreditando ser fraco demais para subir outra vez.',
    hope: 'A esperança é uma ilusão...',
  },
  RottingFist: {
    name: 'punho pútrido',
  },
  BurningFist: {
    name: 'punho flamejante',
  },
  Larva: {
    name: 'larva divina',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
