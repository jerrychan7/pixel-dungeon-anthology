// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
    edits: [['Ти гляди, повернувся...', 'О, явилися...']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['однакового', 'одного']],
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
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': {
    own: '自译，未经母语者审校',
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
    own: '自译，未经母语者审校',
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
    from: ['remixed', 'ImpShopkeeper_Greetings'],
    edits: [['Привіт,', 'Вітаю,']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ImpShopkeeper.name': {
    own: '自译，未经母语者审校',
  },
  'ImpShopkeeper.desc': {
    own: '自译，未经母语者审校',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [['трохи бліда та поблискує.', 'але блідіша й трохи посмикується.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': {
    own: '自译，未经母语者审校',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.desc': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.message': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': {
    own: '自译，未经母语者审校',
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
