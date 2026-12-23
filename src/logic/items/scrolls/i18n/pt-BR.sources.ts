// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    reason: '只差引号和空白',
  },
  'Scroll.unknownInfo': ['remixed', 'Scroll_Info'],
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [[' p', 'o pe']],
    reason: '原译有错字',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    from: ['remixed', 'InventoryScroll_Title'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.roar': ['remixed', 'ScrollOfChallenge_Info1'],
  'ScrollOfChallenge.info': ['remixed', 'ScrollOfChallenge_Info'],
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
  'ScrollOfLullaby.one': ['remixed', 'ScrollOfLullaby_Info2'],
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': ['remixed', 'ScrollOfPsionicBlast_Info'],
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': ['remixed', 'ScrollOfRecharging_Info'],
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.other': ['remixed', 'ScrollOfRecharging_Info1b'],
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': ['remixed', 'ScrollOfRemoveCurse_Info'],
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [['atual.', 'da masmorra.']],
    reason: '按术语对照表统一，顺带改错字和语法',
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
      [
        'atualizar um único item melhorando sua qualidade. Varinhas irão aumentar em poder em um número de cargas; Uma arma vai causar mais dano ou encontra sua marca com mais frequencia; Uma armadura irá desviar golpes adicionais; O efeito de um anel será intensificado. Armas e armaduras também exigirã menos força para sua utilização, e qualquer encantamento',
        'aprimorar um único item, melhorando sua qualidade. Uma varinha ganhará poder e número de cargas; uma arma causará mais dano ou acertará o alvo com mais frequência; uma armadura desviará golpes adicionais; o efeito de um anel será intensificado. Armas e armaduras também exigirão menos força para serem usadas, e qualquer maldição',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'ScrollOfWipeOut.blinded': ['shattered', 'items.scrolls.scroll.blinded'],
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
