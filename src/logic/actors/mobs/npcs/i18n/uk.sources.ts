// 每条 uk 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.blood1': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.noPickaxe': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.gold2': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.blood2': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['Ти гляди, повернувся... ', 'О, ти повертаєшся... ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [
      ['твій %s ', '{item}: '],
      ['є ', 'є значно '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      ['різних ', 'різні '],
      [', ', ', а '],
      ['же ', 'самий '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['однакового ', 'одного ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.identify': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.cursed': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [['взагалі ніяка!', 'нікудишня!']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    own: '自译，未经母语者审校',
  },
  'Ghost.name': {
    own: '自译，未经母语者审校',
  },
  'Ghost.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Ghost.desc': {
    from: ['shattered', 'actors.mobs.npcs.ghost.desc'],
    edits: [
      ['Привид ', 'Привида '],
      ['помітний. ', 'видно. '],
      ['безформний згусток ', 'безформну пляму тьмяного '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Ghost.rose1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [['Те, що треба! ', 'Це вона! ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      ['Привіт, мандрівнику... ', 'Вітаю, шукачу пригод... '],
      ['таким же ', 'таким, '],
      ['і ти - ', 'ти, — '],
      ['та ', 'і '],
      ['Тепер ', 'А тепер '],
      ['и я ', 'и '],
      ['завершу свою помсту... Вбий за мене _огидного ', 'помщуся... Убий _смердючого '],
      ['який позбавила ', 'що відібрав у '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Ghost.rat2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat3': {
    own: '自译，未经母语者审校',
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
  'Ghost.armor': {
    own: '自译，未经母语者审校',
  },
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': {
    own: '自译，未经母语者审校',
  },
  'Imp.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Imp.desc': {
    own: '自译，未经母语者审校',
  },
  'Imp.golems1': {
    own: '自译，未经母语者审校',
  },
  'Imp.monks1': {
    own: '自译，未经母语者审校',
  },
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      ['гляди, не помер! ', 'ще серед живих! '],
      ['зібрати з ', 'забрати в '],
      ['монахів ', 'ченців '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Imp.cya': {
    own: '自译，未经母语者审校',
  },
  'Imp.hey': {
    own: '自译，未经母语者审校',
  },
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': {
    own: '自译，未经母语者审校',
  },
  'ImpShopkeeper.name': {
    own: '自译，未经母语者审校',
  },
  'ImpShopkeeper.desc': {
    own: '自译，未经母语者审校',
  },
  'MirrorImage.name': {
    own: '自译，未经母语者审校',
  },
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [', ', ', але блідіша й '],
      ['бліда та поблискує.', 'посмикується.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RatKing.name': {
    own: '自译，未经母语者审校',
  },
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [['царство ', 'королівство ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      ['р ', 'р трохи '],
      ['інших та ', 'звичайного сумчастого щура '],
      [' й ', ' й носить '],
      ['помітно маленьку ', 'крихітну '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.name': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.desc': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      ['я ', ''],
      ['ти впорався! Сподіваюся ', 'тобі вдалося! Сподіваюся, '],
      ['особливих клопотів ', 'надто багато клопоту. '],
      [' і ', ' я й '],
      ['ти ', ''],
      ['найкращих ', 'якісних '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': {
    from: ['shattered', 'windows.wndwandmaker.farewell'],
    edits: [['у поході, %s!', 'в пошуках, {hero}!']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Wandmaker.berry1': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.berry2': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.dust1': {
    own: '自译，未经母语者审校',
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
