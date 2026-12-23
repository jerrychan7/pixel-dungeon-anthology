// 每条 zh-Hant 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': {
    from: ['shattered', 'actors.mobs.bee.name'],
    edits: [['金黄', '金黃']],
    reason: '按术语表统一称呼和写法',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [
      ['開玩', '開什麼玩'],
      ['喔?阿我', '？俺的'],
      ['咧?!', '呢？！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [
      ['個，我認', '塊。說'],
      ['。這難道很', '，有那麼'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [['我說了我需要鎬子上沾有蝙蝠血，趕快！', '俺說了，要讓鎬子沾上蝙蝠血。快點！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [
      ['噢，', '喔，'],
      ['終於', ''],
      ['來了', '來啦'],
      ['…總', '…遲到總'],
      ['比回', '比'],
      ['來要', '到'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.getLost': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
    edits: [
      ['我很', '俺'],
      ['忙。', '忙著呢。'],
      ['給我', ''],
      ['滾!', '滾開！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [
      [' %s ', '{item}'],
      ['更強大', '好多'],
    ],
    reason: '通用句全項目統一說法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [['鑒', '鑑']],
    reason: '按术语表统一称呼和写法',
  },
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [
      ['是個', '是'],
      ['，質', '，品質'],
      ['質量', '質'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        '這只巨魔看起來和任何其他巨魔一樣：又高又瘦，皮膚的色澤和紋理看起來就像石頭一樣。這位巨魔鐵匠正拿著一把與他體型不相稱的小錘子不停地修補。',
        '這名巨魔鐵匠看起來和所有巨魔一樣：又高又瘦，皮膚的色澤和紋理都像石頭。他正擺弄著一些小得不相稱的工具。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Ghost_Defense'],
  'Ghost.desc': {
    from: ['shattered', 'actors.mobs.npcs.ghost.desc'],
    edits: [
      [
        '這個幽靈幾乎不能被看見。它看起來像是由一片無形的昏暗光斑和一張悲痛的面孔所組成的。',
        '幽靈幾乎看不見。它像是一團沒有固定形狀的微光，帶著一張悲傷的面孔。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [['枯幹玫瑰', '乾枯玫瑰']],
    reason: '按术语表统一称呼和写法',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      ['請交', '請把它交'],
      ['後挑', '後你可以從這些物品中挑'],
      ['物品拿', '帶'],
      ['走吧', '走'],
      ['說不定', '也許'],
      ['助您一臂之力...', '幫上你……'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Ghost.rat1': ['remixed', 'Ghost_Rat1'],
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        '爽！那醜八怪一死，我終能安息了... 挑一件物品拿走吧，說不定它會在旅途中助您一臂之力...',
        '太好了！那醜陋的怪物死了，我終於能安息了……請從這些物品中挑一件帶走，也許它會在旅途中幫上你……',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': {
    from: ['shattered', 'windows.wndsadghost.farewell'],
    edits: [['家!', '家！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Imp_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [['大的', '大']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [['強：', '強 ;']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.cya': {
    from: ['shattered', 'actors.mobs.npcs.imp.cya'],
    edits: [['我們會再見面的，%s!', '後會有期，{hero}！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.hey': {
    from: ['shattered', 'actors.mobs.npcs.imp.hey'],
    edits: [['喂喂喂，%s!', '喂喂喂，{hero}！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.message': {
    from: ['shattered', 'windows.wndimpold.message'],
    edits: [
      ['啦!', '啦！'],
      ['雄!', '雄！'],
      ['戒:', '戒：'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [['大的', '大']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': ['remixed', 'MirrorImage_Desc'],
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': {
    from: ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
    edits: [['覺!', '覺！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [
      ['了?', '了？'],
      ['去!', '去！'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [['這只', '這隻']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
    edits: [['地下城', '地牢']],
    reason: '按术语表统一称呼和写法',
  },
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': { own: 'remixed 译成了「全神贯注」，意思不对，未经母语者审校' },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      ['老當益壯', '年邁但硬朗'],
      ['一臉懵逼', '神情略顯困惑'],
      ['他被', '他受到'],
      ['護著', '護'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.farewell': {
    from: ['shattered', 'windows.wndwandmaker.farewell'],
    edits: [['祝你在試煉中好運，%s!', '祝你在試煉中好運，{hero}！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.gold1': { own: '自译，未经母语者审校' },
  'Blacksmith.blood1': { own: '自译，未经母语者审校' },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rat2': { own: '自译，未经母语者审校' },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Imp.golems1': { own: '自译，未经母语者审校' },
  'Imp.monks1': { own: '自译，未经母语者审校' },
  'Wandmaker.message': { own: '自译，未经母语者审校' },
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.berry1': { own: '自译，未经母语者审校' },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': { own: '自译，未经母语者审校' },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
