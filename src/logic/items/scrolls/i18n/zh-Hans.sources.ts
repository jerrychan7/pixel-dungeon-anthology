// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': ['espd', 'items.scrolls.scroll.unknown_name'],
  'Scroll.unknownInfo': ['espd', 'items.scrolls.scroll.unknown_desc'],
  'InventoryScroll.warning': ['espd', 'items.scrolls.inventoryscroll.warning'],
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    own: '取自 espd:items.scrolls.inventoryscroll.title；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    own: '取自 remixed:ScrollOfChallenge_Name；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': ['remixed', 'ScrollOfChallenge_Info'],
  'ScrollOfEnchantment.glows': { own: '自译：三家没有这句英文的现成译文' },
  'ScrollOfEnchantment.name': {
    own: '逐条改：只有破碎版的秘卷版本，是另一样东西（自译，待用户确认）',
  },
  'ScrollOfEnchantment.title': { own: '自译：三家没有这句英文的现成译文' },
  'ScrollOfEnchantment.info': { own: '自译：三家没有这句英文的现成译文' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['espd', 'items.scrolls.scrollofidentify.inv_title'],
  'ScrollOfIdentify.itIs': ['espd', 'items.scrolls.scrollofidentify.it_is'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': ['remixed', 'ScrollOfLullaby_Info2'],
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    own: '取自 espd:items.scrolls.scrollofpsionicblast.name；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': ['remixed', 'ScrollOfPsionicBlast_Info'],
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': {
    own: '取自 remixed:ScrollOfRecharging_Info，按安卓字符串的规则处理了引号、空白或占位',
  },
  'ScrollOfRemoveCurse.cleansed': ['espd', 'items.scrolls.scrollofremovecurse.cleansed'],
  'ScrollOfRemoveCurse.notCleansed': ['espd', 'items.scrolls.scrollofremovecurse.not_cleansed'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': ['espd', 'items.scrolls.scrollofremovecurse.desc'],
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['espd', 'items.scrolls.scrollofteleportation.no_tele'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': ['remixed', 'ScrollOfTeleportation_Info'],
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['espd', 'items.scrolls.scrollofterror.desc'],
  'ScrollOfUpgrade.looksBetter': {
    own: '取自 remixed:ScrollOfUpgrade_LooksBetter；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['espd', 'items.scrolls.scrollofupgrade.inv_title'],
  'ScrollOfUpgrade.info': ['remixed', 'ScrollOfUpgrade_Info'],
  'ScrollOfWipeOut.blinded': {
    own: '取自 remixed:Scroll_Blinded；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfWipeOut.name': { own: '自译：三家没有这句英文的现成译文' },
  'ScrollOfWipeOut.info': { own: '自译：三家没有这句英文的现成译文' },
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1a'],
} satisfies TranslationSources<typeof en>;
