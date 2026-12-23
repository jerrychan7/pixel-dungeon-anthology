// 每条 ko 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': ['remixed', 'Blacksmith_Gold1'],
  'Blacksmith.blood1': ['remixed', 'Blacksmith_Blood1'],
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [['장난 아니거든?', '지금 장난해?']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Blacksmith.gold2': ['remixed', 'Blacksmith_Txt3'],
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      ['박쥐 피', '곡괭이에 박쥐 피를'],
      ['묻혀오라고', '묻혀 오라고'],
    ],
    reason: '按术语表统一用词',
  },
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [
      ['%s는(은)', '%s은(는)'],
      ['좋아진것같다.', '좋아진 것 같군.'],
    ],
    reason: '统一韩语助词写法；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [['식별부터', '감정부터']],
    reason: '按术语表统一用词',
  },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      ['생겼다.', '생겼습니다.'],
      ['있다.', '있습니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [['마른 장미_를', '메마른 장미_를']],
    reason: '按术语表统一用词',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [['장미를 찾아 주시게', '_장미를 찾아 주시게_']],
    reason: '改错别字或补回下划线',
  },
  'Ghost.rose3': ['remixed', 'WndSadGhost_Rose'],
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [['반갑게', '반갑네']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [['그 끔찍한 놈을 없애 주게', '_그 끔찍한 놈을 없애 주게_']],
    reason: '改错别字或补回下划线',
  },
  'Ghost.rat3': ['remixed', 'WndSadGhost_Rat'],
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      ['데몬들이다.', '데몬들입니다.'],
      ['때문이다.', '때문입니다.'],
      ['좋아한다.', '좋아합니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [['안되요', '안 돼요']],
    reason: '改错别字或补回下划线',
  },
  'Imp.monks1': ['remixed', 'Imp_Monks1'],
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': ['remixed', 'Imp_Monks2'],
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': {
    from: ['shattered', 'windows.wndimpold.reward'],
    edits: [['반지를 가져간다', '반지 받기']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      ['데몬들이다.', '데몬들입니다.'],
      ['때문이다.', '때문입니다.'],
      ['좋아한다.', '좋아합니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [['아른거린다.', '아른거립니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      ['주머니 쥐보다', '주머니쥐보다'],
      ['있다.', '있습니다.'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
    edits: [
      ['작은', '뚱뚱한'],
      ['거대한 도시보단 던전에 틀어박혀 장사를 하는 것에', '던전보다 대도시의 상점가에'],
      [
        '소질이 있는 것 같습니다. 손님들에게 바가지를 씌우는 걸',
        '어울려 보입니다. 그가 매기는 가격을',
      ],
      ['그런지 ', '여기서 장사하는지 '],
      ['있죠.', '있습니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': ['remixed', 'WandMaker_Defense'],
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      ['혼란스런', '혼란스러운'],
      ['있다.', '있습니다.'],
      ['있다.', '있습니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Wandmaker.message': ['remixed', 'WndWandmaker_Message'],
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      ['_썩은딸기의 씨_', '_썩은열매의 씨앗_'],
      ['마법봉으로', '마법 막대로'],
    ],
    reason: '按术语表统一用词',
  },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [['마법봉으로', '마법 막대로']],
    reason: '按术语表统一用词',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
