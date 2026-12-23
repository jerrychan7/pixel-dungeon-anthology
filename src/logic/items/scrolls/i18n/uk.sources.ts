// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    own: '自译，未经母语者审校',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['"%s"', '«{rune}»']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Scroll.unknownInfo': {
    own: '自译，未经母语者审校',
  },
  'InventoryScroll.warning': {
    own: '自译，未经母语者审校',
  },
  'InventoryScroll.yes': {
    own: '自译，未经母语者审校',
  },
  'InventoryScroll.no': {
    own: '自译，未经母语者审校',
  },
  'InventoryScroll.title': {
    from: ['shattered', 'items.quest.escapecrystal.prompt'],
    edits: [['Оберіть', 'Обери']],
    reason: '全篇用 ти 称呼玩家',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['Сувій ', 'сувій ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfChallenge.roar': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfChallenge.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.glows': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.title': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfEnchantment.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      ['колискову ', 'колискову, '],
      ['%s ', '{name} '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [['колискову ', 'колискову, ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfLullaby.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['ви знаєте ', 'тобі відомий ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [['Сувій ', 'сувій ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfPsionicBlast.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.charged.one': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.charged.other': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.charged.few': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.charged.many': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRemoveCurse.cleansed': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [['Вас ', 'Умить тебе ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfTeleportation.noTeleport': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [
      ['блискучий ', 'сліпучий '],
      ['світла.', 'світла'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [
      ['%s ', '{item}: '],
      ['дійсно ', ''],
      ['є ', 'є значно '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.blinded': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
