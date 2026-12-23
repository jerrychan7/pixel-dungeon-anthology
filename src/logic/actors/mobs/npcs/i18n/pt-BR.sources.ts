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
    ],
    reason: '按术语表、上下文和原版意思改过',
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
  'Blacksmith.blood1': ['remixed', 'Blacksmith_Blood1'],
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': ['remixed', 'Blacksmith_Txt3'],
  'Blacksmith.blood2': ['remixed', 'Blacksmith_Txt4'],
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': ['remixed', 'Blacksmith_LooksBetter'],
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': ['remixed', 'Blacksmith_Verify3'],
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': ['remixed', 'Blacksmith_Desc'],
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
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
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': ['remixed', 'Ghost_Rat1'],
  'Ghost.rat2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat3': ['remixed', 'WndSadGhost_Rat'],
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
  'Imp.desc': ['remixed', 'Imp_Desc'],
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      ['claro;)', 'claro ;)'],
      ['começand ', 'começando '],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Imp.monks1': ['remixed', 'Imp_Monks1'],
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': ['remixed', 'Imp_Monks2'],
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': ['remixed', 'ImpShopkeeper_Desc'],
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
  'Wandmaker.desc': ['remixed', 'WandMaker_Desc'],
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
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
  'Wandmaker.dust1': ['remixed', 'WandMaker_Dust1'],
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
