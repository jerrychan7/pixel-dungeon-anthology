// 每条 pt-BR 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      [
        'as abelhas tendem a proteger sua colmeia',
        'as abelhas douradas tendem a proteger seu mestre',
      ],
      ['Embora elas não vivam', 'No entanto, não vivem'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'Ei humano! Quer ser útil, não é? Tome este picareta e me consiga algumas pedras de _Ouro Escuro_, _15 peças_ devem ser suficiente. O que quer dizer, como é que eu vou te pagar? Você gananciosos... Ok, ok, eu não tenho dinheiro para pagar, mas posso forjar para você. Considere-se com sorte, eu',
        'Ei, humano! Quer ser útil, é? Pegue esta picareta e me consiga um pouco de _minério de ouro escuro_, _15 peças_ devem ser suficientes. Como assim, como é que eu vou pagar? Seu ganancioso... Ok, ok, eu não tenho dinheiro para pagar, mas posso forjar algo para você. Considere-se com sorte,',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'Ei humano! Quer ser útil, não é? Tome este picareta e _mate um Morcego_, e me mostre seu sague na ponta da picareta. O que quer dizer, como é que eu vou te pagar? Você gananciosos... Ok, ok, eu não tenho dinheiro para pagar, mas posso forjar para você. Considere-se com sorte, eu',
        'Ei, humano! Quer ser útil, é? Pegue esta picareta e _mate um morcego_ com ela, preciso do sangue dele na ponta. Como assim, como é que eu vou pagar? Seu ganancioso... Ok, ok, eu não tenho dinheiro para pagar, mas posso forjar algo para você. Considere-se com sorte,',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': ['remixed', 'Blacksmith_Txt3'],
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [['sangue', 'de sangue']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [
      ['%s parece estar muito melhor agora', 'este item com certeza parece melhor agora: {item}'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [['é o', 'o']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [['em primeiro lugar!', 'os itens primeiro!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [['pobre!', 'ruim!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['artigos!', 'itens!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'Troll Ferreiro se parece muito com todos os trolls: ele é alto e magro, e sua pele se assemelha a pedra na cor e textura. O ferreiro trolls mexe com suas pequenas ferramentas de tamanho desproporcinal.',
        'troll ferreiro se parece com todos os trolls: é alto e magro, e sua pele lembra pedra tanto na cor quanto na textura. O troll ferreiro mexe com ferramentas desproporcionalmente pequenas.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': {
    from: ['shattered', 'actors.mobs.npcs.ghost.desc'],
    edits: [['é quase invisível.', 'mal é visível.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Olá aventureiro... Uma vez eu era como você - forte e confiante... E agora eu estou morto... Mas eu não posso deixar este lugar... Não até eu ter a minha _Rosa Seca_... É muito importante para mim... Algum monstro roubou de',
        'Olá, aventureiro... Já fui como você: forte e confiante... E agora estou morto... Mas não posso deixar este lugar... Não até ter a minha _rosa murcha_... É muito importante para mim... Algum monstro a roubou do',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Ghost.rose2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [['dê-me!', 'dê para mim!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.rat1': ['remixed', 'Ghost_Rat1'],
  'Ghost.rat2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [['feia e grotesca está morta, mas', 'horrenda foi morta e']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.curse1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.curse2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.yes': {
    own: '自译，未经母语者审校',
  },
  'Ghost.no': {
    own: '自译，未经母语者审校',
  },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'São demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos diabinhos',
        'Imps são demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos imps',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      ['claro;)', 'claro ;)'],
      ['começand ', 'começando '],
      [
        'uma recompensa, é claro ;) No meu caso, são _Golems_ que precisam ser mortos. Você vê, eu estou começando um pequeno negócio aqui, mas esses golems estúpidos são ruins para os negócios! É muito difícil de negociar com pedaços de granito errante, malditos sejam! Então, por favor, mate ...',
        'de uma recompensa, é claro ;) No meu caso, são _golems_ que precisam ser mortos. Sabe, eu estou começando um pequeno negócio aqui, mas esses golems estúpidos são ruins para os negócios! É muito difícil de negociar com pedaços de granito errantes, malditos sejam! Então, por favor, mate...',
      ],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Você sempre pode contar com eles, se algo precisa ser morto. Estou certo? Em troca uma recompensa, é claro;) No meu caso, são _Monges_ que precisam ser mortos. Você vê, eu estou começand um pequeno negócio aqui, mas esses lunáticos não comprar nada e ainda assustam os outros clientes! Então, por favor, mate ...',
        'Sempre dá para contar com eles quando algo precisa ser morto. Estou certo? Em troca de uma recompensa, é claro ;) No meu caso, são _monges_ que precisam ser mortos. Sabe, vou começar um pequeno negócio aqui, mas esses lunáticos não compram nada e ainda assustam os outros clientes. Então, por favor, mate...',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['safari golem?', 'safári de golems?']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [['estes símbolos', 'as insígnias']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'São demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos diabinhos',
        'Imps são demônios menores. Eles não são notáveis por sua força nem por seu talento mágico, mas eles são muito inteligentes e sociáveis. Muitos imps',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': ['remixed', 'MirrorImage_Desc'],
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': ['remixed', 'RatKing_Desc'],
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [['antigo, mas forte cavalheiro usa', 'senhor idoso, mas vigoroso, tem']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [['incomodado muito.', 'dado muito trabalho.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'tal lugar! Eu vim aqui para um ingrediente raro - uma _Semente de Rotberry_. Sendo um usuário de magia, eu sou bem capaz de me defender contra os monstros locais, mas eu estou ficando perdido e tenho pouco tempo, é muito constrangedor. Provavelmente, você poderia me ajudar? Eu ficaria feliz em pagar por',
        'um lugar assim! Vim aqui atrás de um ingrediente raro: uma _semente de putrifruta_. Como uso magia, sei me defender dos monstros daqui, mas me perco num instante, é muito constrangedor. Será que você poderia me ajudar? Eu ficaria feliz em pagar pelo',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Wandmaker.berry2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'tal lugar! Eu vim aqui para um ingrediente raro - _Pó de Cadáver_. Ela pode ser obtida de restos de esqueletos e há um amplo número deles no calabouço. Sendo um usuário de magia, eu sou bem capaz de me defender contra os monstros locais, mas eu estou ficando perdido e tenho pouco tempo, é muito constrangedor. Provavelmente, você poderia me ajudar? Eu ficaria feliz em pagar por',
        'um lugar assim! Vim aqui atrás de um ingrediente raro: _pó de cadáver_. Ele pode ser obtido de restos de esqueletos, e há muitos deles na masmorra. Como uso magia, sei me defender dos monstros daqui, mas me perco num instante, é muito constrangedor. Será que você poderia me ajudar? Eu ficaria feliz em pagar pelo',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wandmaker.dust2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.fish1': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.fish2': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
