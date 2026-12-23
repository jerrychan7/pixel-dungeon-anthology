// 每条 ru 译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// own 是没照抄的原因。
export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      ['свой улей', 'своего хозяина'],
      ['пчелы стремятся', 'золотые пчёлы стремятся'],
    ],
    reason: '英文是保护主人，原译是蜂巢；按术语表统一用词',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'ты жадный... Ладно, ладно, нету у меня денег, но я могу предложить тебе своё ремесло. Ты, считай, везунчик, нашёл единственного кузнеца',
        'и жадность... Ладно, ладно, нету у меня денег, но я могу предложить тебе своё ремесло. Считай, повезло тебе: я единственный кузнец',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Blacksmith.noPickaxe': ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [['Самородки Мракозлата. 15 ошмётков', 'Руда тёмного золота. 15 кусков']],
    reason: '按术语表统一用词',
  },
  'Blacksmith.blood2': ['remixed', 'Blacksmith_Txt4'],
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['вернулся...', 'явление...']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Blacksmith.getLost': ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
  'Blacksmith.looksBetter': ['remixed', 'Blacksmith_LooksBetter'],
  'Blacksmith.differentItems': ['remixed', 'Blacksmith_Verify1'],
  'Blacksmith.sameType': ['remixed', 'Blacksmith_Verify2'],
  'Blacksmith.identify': ['remixed', 'Blacksmith_Verify3'],
  'Blacksmith.cursed': ['remixed', 'Blacksmith_Verify4'],
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': ['remixed', 'Blacksmith_Verify6'],
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [['сутулый,', 'худощавый,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': {
    from: ['remixed', 'Ghost_Defense'],
    edits: [['отклонился', 'уклонение']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.desc': ['shattered', 'actors.mobs.npcs.ghost.desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      ['_сухая', '_засохшая'],
      ['Чудище стащило ', 'Какой-то монстр стащил '],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [['Найди розу', '_Найди розу_']],
    reason: '改错别字或补回下划线',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [['пригодится...', 'пригодиться...']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [['мерзкую крысу', 'вонючую крысу']],
    reason: '按术语表统一用词',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [['Одолей эту тварь', '_Одолей эту тварь_']],
    reason: '改错别字或补回下划线',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      ['их', 'из'],
      ['пригодится...', 'пригодиться...'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': { own: '自译，未经母语者审校' },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': {
    from: ['remixed', 'Imp_Defense'],
    edits: [['отклонился', 'уклонение']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [['являются', 'является']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Imp.golems1': ['remixed', 'Imp_Golems1'],
  'Imp.monks1': ['remixed', 'Imp_Monks1'],
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['там наше големово сафари?', 'идёт твоё сафари на големов?']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [['не умер!', 'ещё дышишь!']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': ['shattered', 'windows.wndimpold.message'],
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.impshopkeeper.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [['являются', 'является']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MirrorImage.name': ['shattered', 'actors.mobs.npcs.mirrorimage.name'],
  'MirrorImage.desc': ['remixed', 'MirrorImage_Desc'],
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': ['shattered', 'actors.mobs.npcs.ratking.not_sleeping'],
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [
      ['само собой ', ''],
      ['управлять!', 'управлять собой само!'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [['крупнее обычной.', 'крупнее обычной сумчатой крысы.']],
    reason: '按术语表统一用词',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
  'Wandmaker.name': ['shattered', 'actors.mobs.npcs.wandmaker.name'],
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['отмахнулся', 'поглощение']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [['мужчина,', 'мужчина']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        'ты преуспел! Надеюсь, это не доставило тебе особых хлопот. Как обещано, ты волен',
        'у тебя получилось! Надеюсь, это не доставило тебе особых хлопот. Как обещано, можешь',
      ],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': { own: '自译，未经母语者审校' },
  'Wandmaker.farewell': ['shattered', 'windows.wndwandmaker.farewell'],
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [['_семян Гниловики_', '_семени Гнилоягоды_']],
    reason: '按术语表统一用词',
  },
  'Wandmaker.berry2': { own: '自译，未经母语者审校' },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      ['_трупной пыли_. Её', '_праха мертвеца_. Его'],
      ['собрать с', 'собрать из'],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Wandmaker.dust2': { own: '自译，未经母语者审校' },
  'Wandmaker.fish1': { own: '自译，未经母语者审校' },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
