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
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.blood2': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.completed': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.getLost': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
    edits: [['Idź stąd!', 'Spadaj!']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Blacksmith.looksBetter': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.identify': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.cursed': {
    own: '自译，未经母语者审校',
  },
  'Blacksmith.junk': {
    own: '自译，未经母语者审校',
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
  'Ghost.rose3': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat1': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat2': {
    own: '自译，未经母语者审校',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Paskudna kreatura została pokonana i mogę w końcu',
        'Paskudne stworzenie zabite i mogę wreszcie',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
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
  'Ghost.farewell': {
    own: '自译，未经母语者审校',
  },
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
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
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': {
    own: '自译，未经母语者审校',
  },
  'Imp.message': {
    own: '自译，未经母语者审校',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': {
    from: ['remixed', 'ImpShopkeeper_Greetings'],
    edits: [['Witaj', 'Witaj,']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    own: '自译，未经母语者审校',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    own: '自译，未经母语者审校',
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
  'Wandmaker.battle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.nonBattle': {
    own: '自译，未经母语者审校',
  },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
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
