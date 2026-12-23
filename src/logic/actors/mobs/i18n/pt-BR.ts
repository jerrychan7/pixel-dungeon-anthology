// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Mob: {
    died: 'Você ouve algo morrer à distância.',
    description: 'A descrição real está chegando em breve!',
    yell: '{name}: "{line}" ',
    exp: '{exp}EXP',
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
    status: '{name} está passivo',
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
    desc: 'Estes ágeis e tenazes habitantes das cúpulas das cavernas podem derrotar adversários muito maiores, recuperando vida a cada ataque bem-sucedido.',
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
  CursePersonification: {
    name: 'personificação da maldição',
    desc: 'Esta criatura lembra o fantasma triste, mas está envolta em um redemoinho de escuridão. Seu rosto exibe uma expressão de desespero.',
  },
  DM300: {
    name: 'DM-300',
    desc: 'Esta máquina foi criada pelos anões há vários séculos. Mais tarde, os anões começaram a substituir as máquinas por golems, elementais e até mesmo demônios. Eventualmente, isso levou sua civilização ao declínio. O DM-300 e máquinas semelhantes eram normalmente utilizados para a construção e mineração e, em alguns casos, para a defesa da cidade.',
    otherName: 'DM-350',
    repairs: 'DM-300 está se consertando!',
    missionFailed: 'Missão falhou. Desligando.',
    unauthorised: 'Pessoal não autorizado detectado.',
  },
  Elemental: {
    name: 'elemental de fogo',
    desc: 'Os elementais de fogo errantes são um subproduto da invocação de entidades maiores. Sua natureza é caótica demais para ser controlada até pelo mais poderoso demonologista.',
  },
  Eye: {
    name: 'Olho Demoníaco',
    desc: 'Um dos outros nomes deste demônio é "esfera de ódio", porque quando vê um inimigo, ele usa seu Olhar da Morte de forma imprudente, muitas vezes ignorando seus aliados e ferindo-os.',
    deathgaze: 'O Olhar da Morte de {name} matou você...',
  },
  FetidRat: {
    name: 'Rato fétido',
    defenseVerb: 'evitou',
    desc: 'Este rato marsupial é muito maior que um normal. Ele está cercado por uma nuvem fétida.',
  },
  Gnoll: {
    name: 'Gnoll explorador',
    desc: 'Gnolls são criaturas que lembram hienas humanoides. Eles moram em esgotos e masmorras, aventurando-se para invadir a superfície de tempos em tempos. O Gnoll explorador é um membro comum do bando: não é tão forte quanto o bruto nem tão inteligente quanto o xamã.',
  },
  Golem: {
    name: 'golem',
    defenseVerb: 'bloqueou',
    desc: 'Os Anões tentaram combinar seu conhecimento mecânico com o poder de elementais. Eles usaram espíritos da terra, como a "alma" dos corpos mecânicos dos golems, que se acreditava serem os mais controláveis de todos. Apesar disso, o menor erro no ritual poderia causar um surto.',
  },
  Goo: {
    name: 'Goo',
    desc: 'Pouco se sabe sobre o Goo. É bem possível que ele não seja nem mesmo uma criatura, mas sim um conglomerado de substâncias provenientes dos esgotos que ganharam rudimentos de livre-arbítrio.',
    spawnName: 'cria de Goo',
    pumping: 'Goo está bombeando!',
    glurp: 'gulp... gulp...',
    glurpGlurp: 'GLURP-GLURP!',
  },
  King: {
    name: 'Rei dos Anões',
    defenseVerb: 'bloqueou',
    desc: 'O último rei dos anões era conhecido por sua profunda compreensão dos processos de vida e morte. Ele convenceu os membros de sua corte a participar de um ritual, que deveria ter lhes concedido juventude eterna. No final, ele foi o único que conseguiu... E um exército de mortos-vivos como um bônus.',
    otherName: 'Rei dos Anões morto-vivo',
    cannotKill: 'Você não pode me matar, {hero}... eu sou... imortal...',
    arise: 'Levantem-se, escravos!',
    howDare: 'Como se atreve!',
  },
  Undead: {
    name: 'anão morto-vivo',
    defenseVerb: 'bloqueou',
    desc: 'Estes anões mortos-vivos, erguidos pela vontade do rei dos anões, eram membros de sua corte. Eles aparecem como esqueletos com uma quantidade impressionante de pelos no rosto.',
  },
  Mimic: {
    name: 'mímico',
    desc: 'Mímicos são criaturas mágicas que podem assumir a forma que quiserem. Nas masmorras, quase sempre escolhem a forma de um baú de tesouro, porque sabem como atrair um aventureiro.',
  },
  Monk: {
    name: 'monge anão',
    defenseVerb: 'bloqueou',
    desc: 'Estes monges são fanáticos que se dedicaram a proteger os segredos de sua cidade de todos os forasteiros. Eles não usam armaduras nem armas, contando apenas com a arte do combate corpo a corpo.',
    disarm: '{name} derrubou {weapon} de suas mãos!',
  },
  Piranha: {
    name: 'piranha gigante',
    desc: 'Estes peixes carnívoros não são habitantes naturais de poços subterrâneos. Eles foram criados especificamente para proteger câmaras de tesouro alagadas.',
  },
  Rat: {
    name: 'rato marsupial',
    desc: 'O rato marsupial é um habitante agressivo, mas fraco, dos esgotos. Ele só pode ser perigoso em grandes números.',
  },
  Scorpio: {
    name: 'escorpião',
    desc: 'Estas enormes criaturas demoníacas parecidas com aracnídeos evitam a todo custo o combate de perto, disparando de longe espinhos serrilhados que aleijam.',
  },
  Senior: {
    name: 'monge sênior',
  },
  Shaman: {
    name: 'gnoll xamã',
    desc: 'Os gnolls mais inteligentes podem dominar a magia xamânica. O gnoll xamã prefere feitiços de batalha para compensar a falta de força, não hesitando em usá-los contra quem questiona seu status na tribo.',
    lightning: 'O raio de {name} matou você...',
  },
  Shielded: {
    name: 'brutamonte blindado',
    defenseVerb: 'bloqueou',
  },
  Skeleton: {
    name: 'esqueleto',
    defenseVerb: 'bloqueou',
    desc: 'Esqueletos são compostos de ossos de cadáveres de aventureiros azarados e moradores da masmorra, animados por emanações de magia negra das profundezas abaixo. Depois de sofrerem dano suficiente, eles se desintegram em uma explosão de ossos.',
    explosion: 'Você foi morto por uma explosão de ossos...',
  },
  Spinner: {
    name: 'aranha da caverna',
    desc: 'Estas aranhas de caverna de pelos esverdeados tentam evitar o combate direto, preferindo esperar à distância enquanto a vítima, presa na teia expelida pela aranha, morre lentamente por causa de sua mordida venenosa.',
  },
  Statue: {
    name: 'estátua animada',
    desc: 'Você poderia pensar que é só mais uma estátua feia deste calabouço, mas seus olhos vermelhos brilhantes a denunciam. Embora a estátua em si seja de pedra, a arma que ela empunha, _{weapon}_, parece real.',
  },
  Succubus: {
    name: 'súcubo',
    desc: 'Os súcubos são demônios que parecem meninas sedutoras (de maneira um pouco gótica). Usando sua magia, o súcubo pode encantar um herói, que se tornará incapaz de atacar qualquer coisa até que o encanto desapareça.',
  },
  Swarm: {
    name: 'enxame de moscas',
    defenseVerb: 'evitou',
    desc: 'O mortal enxame de moscas zune furiosamente. Cada ataque não mágico irá dividi-lo em dois menores, porém igualmente perigosos.',
  },
  Tengu: {
    name: 'Tengu',
    desc: 'Tengu são membros de um clã antigo de assassinos, que também é chamado de Tengu. Esses assassinos são conhecidos pelo uso extensivo de shuriken e armadilhas.',
    otherName: 'lembrança de Tengu',
    freeAtLast: 'Finalmente livre...',
    gotcha: 'Peguei você, {hero}!',
  },
  Thief: {
    name: 'ladrão louco',
    desc: 'Níveis mais profundos da masmorra sempre foram um esconderijo para todos os tipos de criminosos. Nem todos eles conseguiram manter uma mente clara durante os longos períodos longe da luz do dia. Há muito tempo, esses ladrões loucos e bandidos se esqueceram de quem são e por que eles roubam.',
    stole: '{name} roubou {item} de você!',
    carries: '\n\n{name} está carregando _{item}_. Roubado, obviamente.',
  },
  Warlock: {
    name: 'anão bruxo',
    desc: 'Quando os interesses dos anões passaram da engenharia para as artes arcanas, os bruxos chegaram ao poder na cidade. Eles começaram com magia elemental, mas logo mudaram para demonologia e necromancia.',
    shadowBolt: 'O raio das sombras de {name} matou você...',
  },
  Wraith: {
    name: 'espectro',
    defenseVerb: 'evitou',
    desc: 'Um espectro é um espírito vingativo de um pecador, cujo túmulo foi perturbado. Sendo uma entidade etérea, é muito difícil atingi-lo com uma arma comum.',
  },
  Yog: {
    name: 'Yog-Dzewa',
    otherName: 'eco de Yog-Dzewa',
    desc: 'Yog-Dzewa é um Deus Antigo, uma poderosa entidade do Reino do Caos. Um século atrás, os anões antigos mal conseguiram vencer a guerra contra o seu exército de demônios, mas foram incapazes de matar o próprio deus. Em vez disso, eles então o aprisionaram nos salões abaixo de sua cidade, acreditando ser fraco demais para se erguer novamente.',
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
