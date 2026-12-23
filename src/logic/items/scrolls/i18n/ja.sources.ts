// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [
      ['スクロール "%s"', '巻物 "{rune}"'],
      ['巻物 "', '「'],
      ['}"', '}」の巻物'],
    ],
    reason: '只差引号和空白；按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Scroll.unknownInfo': ['remixed', 'Scroll_Info'],
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      ['スクロール', '巻物'],
      ['スクロール', '巻物'],
      ['費は', '費'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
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
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['階層', '階']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [['階層', '階']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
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
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [['がパック', 'がバックパック']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRecharging.info': ['remixed', 'ScrollOfRecharging_Info'],
  'ScrollOfRecharging.charged.one': {
    from: ['remixed', 'ScrollOfRecharging_Info1a'],
    edits: [['がパック', 'がバックパック']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [['がパック', 'がバックパック']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [['パック', 'バックパック']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [['パック', 'バックパック']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      ['スクロール', '巻物'],
      ['リング', '指輪'],
      ['呪いを', '邪悪なエンチャントを'],
      ['な邪悪な', 'な'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [['階層の別の場所', '同じ階の別の場所']],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      ['階層内', 'ダンジョンの階層内'],
      ['ダンジョンの階層内の', 'ダンジョンの同じ階の'],
    ],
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
