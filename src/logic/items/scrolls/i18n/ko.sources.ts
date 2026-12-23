// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    own: '取自 remixed:Scroll_Name，按安卓字符串的规则处理了引号、空白或占位',
  },
  'Scroll.unknownInfo': ['remixed', 'Scroll_Info'],
  'InventoryScroll.warning': ['remixed', 'InventoryScroll_Warning'],
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    own: '取自 remixed:InventoryScroll_Title；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    own: '取自 remixed:ScrollOfChallenge_Name；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': {
    own: '取自 remixed:ScrollOfChallenge_Info1，按安卓字符串的规则处理了引号、空白或占位',
  },
  'ScrollOfChallenge.info': ['remixed', 'ScrollOfChallenge_Info'],
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    own: '取自 remixed:ScrollOfLullaby_Info2，按安卓字符串的规则处理了引号、空白或占位',
  },
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    own: '取自 remixed:ScrollOfPsionicBlast_Name；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    own: '取自 remixed:ScrollOfPsionicBlast_Info，按安卓字符串的规则处理了引号、空白或占位',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': ['remixed', 'ScrollOfRecharging_Info'],
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    own: '取自 remixed:ScrollOfRemoveCurse_Info，按安卓字符串的规则处理了引号、空白或占位',
  },
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': ['remixed', 'ScrollOfTeleportation_Info'],
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': ['remixed', 'ScrollOfUpgrade_Info'],
  'ScrollOfWipeOut.blinded': {
    own: '取自 remixed:Scroll_Blinded；更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1b'],
} satisfies TranslationSources<typeof en>;
