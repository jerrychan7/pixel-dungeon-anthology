// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    own: '自译，未经母语者审校',
  },
  'Scroll.unknownName': ['remixed', 'Scroll_Name'],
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
  'InventoryScroll.title': ['shattered', 'items.quest.escapecrystal.prompt'],
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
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
  'ScrollOfIdentify.title': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfIdentify.itIs': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfIdentify.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.one': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.many': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfLullaby.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfMagicMapping.layout': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfRecharging.name': {
    own: '自译，未经母语者审校',
  },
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
    own: '自译，未经母语者审校',
  },
  'ScrollOfTeleportation.noTeleport': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.flash': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.one': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.many': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfTerror.info': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfUpgrade.looksBetter': {
    own: '自译，未经母语者审校',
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
