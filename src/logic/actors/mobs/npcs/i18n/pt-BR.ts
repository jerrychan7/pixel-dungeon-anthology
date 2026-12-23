// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'Abelha Dourada',
    desc: 'Apesar de seu pequeno tamanho, as abelhas douradas tendem a proteger seu mestre ferozmente. Embora elas não vivam muito.',
  },
  Blacksmith: {
    name: 'Troll Ferreiro',
    gold1:
      'Ei, humano! Quer ser útil, é? Pegue esta picareta e me consiga um pouco de _minério de ouro escuro_, _15 peças_ devem ser suficientes. Como assim, como é que eu vou pagar? Seu ganancioso...\nOk, ok, eu não tenho dinheiro para pagar, mas posso forjar algo para você. Considere-se com sorte, sou o único ferreiro por perto.',
    blood1:
      'Ei humano! Quer ser útil, não é? Tome este picareta e _mate um Morcego_, e me mostre seu sague na ponta da picareta. O que quer dizer, como é que eu vou te pagar? Você gananciosos...\nOk, ok, eu não tenho dinheiro para pagar, mas posso forjar para você. Considere-se com sorte, eu sou o único ferreiro por perto.',
    noPickaxe: 'Cê tá brincando? Cadê a minha picareta?!',
    gold2: 'Minério de Ouro Escuro. 15 peças. Sério, não é assim tão difícil?',
    blood2: 'Eu disse que preciso sangue de morcego na picareta. Chop chop!',
    completed: 'Oh, você voltou ... Antes tarde do que nunca.',
    getLost: 'Tô ocupado. Cai fora!',
    looksBetter: '{item} parece estar muito melhor agora',
    differentItems: 'Selecione 2 itens diferentes, não é o mesmo item duas vezes!',
    sameType: 'Selecione 2 itens do mesmo tipo!',
    identify: 'Eu preciso saber em que estou trabalhando, identifique em primeiro lugar!',
    cursed: 'Eu não trabalho com itens amaldiçoados!',
    junk: 'É um lixo, a qualidade é muito pobre!',
    cannotReforge: 'Eu não posso reforjar estes artigos!',
    desc: 'Este Troll Ferreiro se parece muito com todos os trolls: ele é alto e magro, e sua pele se assemelha a pedra na cor e textura. O ferreiro trolls mexe com suas pequenas ferramentas de tamanho desproporcinal.',
  },
  Ghost: {
    name: 'fantasma triste',
    defenseVerb: 'evitou',
    desc: 'O fantasma é quase invisível. Parece uma mancha sem forma definida de luz fraca com um rosto triste.',
    rose1:
      'Olá, aventureiro... Já fui como você: forte e confiante... E agora estou morto... Mas não posso deixar este lugar... Não até ter a minha _rosa murcha_... É muito importante para mim... Algum monstro a roubou do meu corpo...',
    rose2: 'Por favor... Ajude-me... _Encontre a rosa_...',
    rose3:
      'Sim! Sim!!! É isso aí! Por favor, dê-me! E você pode levar um desses itens, talvez eles sejam úteis para você em sua jornada...',
    rat1: 'Olá aventureiro... Uma vez eu era como você - forte e confiante... E agora eu estou morto... Mas eu não posso deixar este lugar... Não até eu ter a minha vingança... Mate o _Rato Fétido_, que tomou a minha vida...',
    rat2: 'Por favor... Ajude-me... _Mate a abominação_...',
    rat3: 'Sim! A criatura feia e grotesca está morta, mas finalmente posso descansar... Por favor, pegue um desses itens, talvez eles sejam úteis para você em sua jornada...',
    curse1:
      'Olá, aventureiro... Já fui como você: forte e confiante... E agora estou morto... Mas não posso deixar este lugar, pois estou preso por uma maldição horrível... Por favor... Ajude-me... _Destrua a maldição_...',
    curse2:
      'Obrigado, {hero}! A maldição foi quebrada e finalmente posso descansar... Por favor, pegue um destes itens, talvez eles sejam úteis na sua jornada...',
    yes: 'Sim, farei isso por você',
    no: 'Não, não posso ajudar você',
    weapon: 'Arma do Fantasma',
    armor: 'Armadura do Fantasma',
    farewell: 'Adeus, aventureiro!',
  },
  Imp: {
    name: 'imp ambicioso',
    defenseVerb: 'evitou',
    desc: 'São demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos diabinhos preferem viver entre os não-demônios.',
    golems1:
      'Você é um aventureiro? Eu amo aventureiros! Você sempre pode contar com eles, se algo precisa ser morto. Estou certo? Em troca uma recompensa, é claro ;)\nNo meu caso, são _Golems_ que precisam ser mortos. Você vê, eu estou começando um pequeno negócio aqui, mas esses golems estúpidos são ruins para os negócios! É muito difícil de negociar com pedaços de granito errante, malditos sejam! Então, por favor, mate ... digamos _6 deles_ e a recompensa será sua.',
    monks1:
      'Você é um aventureiro? Eu amo aventureiros! Você sempre pode contar com eles, se algo precisa ser morto. Estou certo? Em troca uma recompensa, é claro;)\nNo meu caso, são _Monges_ que precisam ser mortos. Você vê, eu estou começand um pequeno negócio aqui, mas esses lunáticos não comprar nada e ainda assustam os outros clientes! Então, por favor, mate ... digamos _8 deles_ e a recompensa será sua.',
    golems2: 'Como vai o seu safari golem?',
    monks2:
      'Oh, você ainda está vivo! Eu sabia que o kung-fu é mais forte;) Só não se esqueça de pegar estes símbolos dos monges.',
    cya: 'Te vejo por aí, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'Aí sim! Você é meu herói!\nQuanto à sua recompensa, não tenho dinheiro comigo agora, mas tenho algo melhor para você. Este é o anel da minha família: meu avô tirou-o do dedo de um paladino morto.',
    reward: 'Pegar o anel',
  },
  ImpShopkeeper: {
    greetings: 'Olá Amigo!',
    name: 'imp ambicioso',
    desc: 'São demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos diabinhos preferem viver e fazer negócios entre os não-demônios.',
  },
  MirrorImage: {
    name: 'cópia espelhada',
    desc: 'Esta ilusão é muito semelhante a você, mas é mais pálida e se contorce um pouco.',
  },
  RatKing: {
    name: 'rei rato',
    notSleeping: 'Eu não estou dormindo!',
    nonsense: 'O quê? Não tenho tempo para essa bobagem. Meu reino não se governa sozinho!',
    desc: 'Este rato é um pouco maior do que um rato marsupial normal e ele está usando uma pequena coroa em sua cabeça.',
  },
  Shopkeeper: {
    name: 'vendedor',
    desc: 'Este sujeito robusto parece mais apropriado para um grande distrito de comércio em uma cidade grande do que em uma masmorra. Seus preços explicam por que ele prefere fazer negócio aqui.',
  },
  Wandmaker: {
    name: 'Velho Fabricante de Varinhas',
    defenseVerb: 'absorveu',
    desc: 'Este antigo, mas forte cavalheiro usa uma expressão um pouco confusa. Ele é protegido por um escudo mágico.',
    message:
      'Oh, eu vejo que você conseguiu! Eu espero que não tenha incomodado muito. Como eu prometi, você pode escolher uma das minhas varinhas de alta qualidade.',
    battle: 'Varinha de Batalha',
    nonBattle: 'Varinha não de batalha',
    farewell: 'Boa sorte em sua missão, {hero}!',
    berry1:
      'Oh, que surpresa agradável encontrar uma pessoa decente em um lugar assim! Vim aqui atrás de um ingrediente raro: uma _semente de putrifruta_. Como uso magia, sei me defender dos monstros daqui, mas me perco num instante, é muito constrangedor. Será que você poderia me ajudar? Eu ficaria feliz em pagar pelo seu serviço com uma das minhas melhores varinhas.',
    berry2:
      'Alguma sorte com a _semente de putrifruta_, {hero}? Não? Não se preocupe, não estou com pressa.',
    dust1:
      'Oh, que surpresa agradável encontrar uma pessoa decente em tal lugar! Eu vim aqui para um ingrediente raro - _Pó de Cadáver_. Ela pode ser obtida de restos de esqueletos e há um amplo número deles no calabouço. Sendo um usuário de magia, eu sou bem capaz de me defender contra os monstros locais, mas eu estou ficando perdido e tenho pouco tempo, é muito constrangedor. Provavelmente, você poderia me ajudar? Eu ficaria feliz em pagar por seu serviço com uma das minhas melhores varinhas.',
    dust2:
      'Alguma sorte com o _pó de cadáver_, {hero}? Pilhas de ossos são os lugares mais óbvios para procurar.',
    fish1:
      'Oh, que surpresa agradável encontrar uma pessoa decente em um lugar assim! Vim aqui atrás de um ingrediente raro: um _peixe fantasma_. Dá para pegá-lo com as próprias mãos, mas é muito difícil vê-lo na água. Como uso magia, sei me defender dos monstros daqui, mas me perco num instante, é muito constrangedor. Será que você poderia me ajudar? Eu ficaria feliz em pagar pelo seu serviço com uma das minhas melhores varinhas.',
    fish2:
      'Alguma sorte com o _peixe fantasma_, {hero}? Você pode tentar procurá-lo em uma das poças daqui.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
