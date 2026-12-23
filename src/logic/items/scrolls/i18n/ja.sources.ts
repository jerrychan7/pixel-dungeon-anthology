// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['スクロール "%s"', '巻物 "{rune}"']],
    reason: '只差引号和空白；按术语表统一称呼和写法',
  },
  'Scroll.unknownInfo': ['remixed', 'Scroll_Info'],
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      ['スクロール', '巻物'],
      ['スクロール', '巻物'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': ['remixed', 'InventoryScroll_Title'],
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['スクロール', '巻物']],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按术语表统一称呼和写法',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [['スクロール', '巻物']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [['スクロール', '巻物']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': ['remixed', 'ScrollOfIdentify_InvTitle'],
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['スクロール', '巻物']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        'スクロールは心地よいメロディを発し、 %s は眠りに落ちた！',
        '巻物は心地よいメロディを発し、 {name} は眠りに落ちた！',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [['スクロール', '巻物']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [['スクロール', '巻物']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [['スクロール', '巻物']],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用；按术语表统一称呼和写法',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      ['スクロール', '巻物'],
      ['スクロール', '巻物'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': ['remixed', 'ScrollOfRecharging_Info'],
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      ['スクロール', '巻物'],
      ['リング', '指輪'],
      ['呪いを', '邪悪なエンチャントを'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [['階層内', 'ダンジョンの階層内']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      ['スクロール', '巻物'],
      ['リング', '指輪'],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
