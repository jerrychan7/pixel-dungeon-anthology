// 每条 es 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      [
        'las abejas tienden a proteger su colmena',
        'las abejas doradas tienden a proteger a su amo',
      ],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'mi. _15 piezas_ deberían bastar. ¿Qué dices? ¿Qué como',
        'mí. _15 piezas_ deberían bastar. ¿Qué dices? ¿Que cómo',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [['¿Qué como', '¿Que cómo']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [['esta', 'está']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.gold2': ['remixed', 'Blacksmith_Txt3'],
  'Blacksmith.blood2': ['remixed', 'Blacksmith_Txt4'],
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    reason: '去掉仓库译文首尾的空格',
  },
  'Blacksmith.getLost': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
    edits: [['¡Pierdete!', '¡Piérdete!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.looksBetter': ['remixed', 'Blacksmith_LooksBetter'],
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [['¡identifícalo', '¡identifícalos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [['musculoso', 'delgado']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Hola aventurero...Una vez fui como tu,fuerte y con confianza... Y ahora estoy muerto... Pero no puedo dejar este lugar... no hasta que tenga mi _rosa seca_ ... Es muy importante para mi... Unos monstruos la robaron',
        'Hola, aventurero... Una vez fui como tú: fuerte y con confianza... Y ahora estoy muerto... Pero no puedo dejar este lugar... No hasta que tenga mi _rosa marchita_... Es muy importante para mí... Un monstruo la robó',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Ghost.rose2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [['favor', 'favor,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [['tu,', 'tú,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'Ghost.farewell': {
    from: ['shattered', 'windows.wndsadghost.farewell'],
    edits: [['pronto', 'pronto,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': {
    from: ['remixed', 'Imp_Defense'],
    edits: [['esquivado', 'esquivó']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.desc': ['remixed', 'Imp_Desc'],
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      ['Veras', 'Verás'],
      [
        'En mi caso quiero acabar con estos _golems_.',
        'En mi caso, son _golems_ lo que hay que matar.',
      ],
      ['mata a...digamos', 'mata a... digamos'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [['a...digamos', 'a... digamos']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [['simbolos', 'símbolos']],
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
        'Diablillos son demonios menores. Ellos no son notables ni por su fuerza, ni por su talento mágico, pero ellos son bastante inteligentes y sociales. Muchos diablillos prefieren vivir y hacer negocios entre no-demonios.',
        'Los diablillos son demonios menores. No destacan por su fuerza ni por su talento mágico, pero son bastante inteligentes y sociables. Muchos diablillos prefieren vivir y hacer negocios entre quienes no son demonios.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [['mas', 'más']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [['reinar', 'gobernar']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [['mas grande que una rata', 'más grande que una rata marsupial']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['absorbido', 'absorbió']],
    reason: '去掉仓库译文首尾的空格；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    reason: '去掉仓库译文首尾的空格',
  },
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
        'que agradable sorpresa conocer a alguien decente por aquí! Estoy aquí para buscar un ingrediente raro, una _semilla de Bayapodrida_.Como mago que soy, puedo defenderme de los monstruos de la zona por mi mismo, pero me pierdo con facilidad. Que vergüenza. ¿Podrías ayudarme? Estaría encantado de pagarte',
        'qué agradable sorpresa conocer a alguien decente en un sitio así! He venido a buscar un ingrediente raro: una _semilla de Putrebaya_. Como uso magia, puedo defenderme de los monstruos de la zona, pero me pierdo enseguida, es muy embarazoso. ¿Quizá podrías ayudarme? Estaría encantado de pagar tu servicio',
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
        'que agradable sorpresa conocer a alguien decente por aquí! Estoy aquí para buscar un ingrediente raro, _polvo de cadáver_. Puede obtenerse de los restos de esqueletos, y hay bastantes por aquí. Como mago que soy, puedo defenderme de los monstruos de la zona por mi mismo, pero me pierdo con facilidad. Que vergüenza. ¿Podrías ayudarme? Estaría encantado de pagarte',
        'qué agradable sorpresa conocer a alguien decente en un sitio así! He venido a buscar un ingrediente raro: _polvo cadavérico_. Se puede obtener de los restos de esqueletos, y hay bastantes en la mazmorra. Como uso magia, puedo defenderme de los monstruos de la zona, pero me pierdo enseguida, es muy embarazoso. ¿Quizá podrías ayudarme? Estaría encantado de pagar tu servicio',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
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
