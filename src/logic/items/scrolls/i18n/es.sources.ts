// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['estando cegado.', 'a ciegas.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    reason: '只差引号和空白',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [['titulo de la runa %s ¿Quién sabe que', 'título de la runa {rune}. ¿Quién sabe qué']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'InventoryScroll.warning': ['remixed', 'InventoryScroll_Warning'],
  'InventoryScroll.yes': { own: '原译文不能直接用；自译，未经母语者审校' },
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    from: ['remixed', 'InventoryScroll_Title'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['Desafio', 'Desafío']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    reason: '只差引号和空白',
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
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        '¡El pergamino emite una melodía tranquilizadora y el %s se duerme!',
        '{name}: ¡la melodía tranquilizadora del pergamino le hace dormir!',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [['efectuar', 'huir o efectuar']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [
      ['del nivel', 'del piso'],
      ['del piso', 'de este piso'],
    ],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      ['del nivel', 'del piso'],
      ['del piso', 'de este piso'],
    ],
    reason: '按术语对照表统一楼层的叫法，和角色、物品的等级分开',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [['psionicamente', 'psiónicamente']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [['todo el poder', 'al máximo todas']],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [['eliminara', 'eliminará']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [
      ['fuiste teletransportado a otra ubicación del nivel.', 'apareces en otro lugar del piso.'],
    ],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [['¡El', '¡La']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      ['mas', 'más'],
      ['en el nivel actual', 'en el piso actual'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        '¡El pergamino emite una brillante luz roja y el %s huye!',
        '{name}: ¡huye ante el brillante resplandor rojo del pergamino!',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': ['remixed', 'ScrollOfUpgrade_InvTitle'],
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'incrementara su poder y su número de cargas; un arma infligirá mas',
        'incrementará su poder y su número de cargas; un arma infligirá más',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['estando cegado.', 'a ciegas.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
