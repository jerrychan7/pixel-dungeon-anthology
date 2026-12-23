// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['enquanto estiver cego.', 'às cegas.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    reason: '只差引号和空白',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'é tem uma escrita indecifrável, e tem um título de runa %s. Quem sabe o que vai acontecer quando',
        'está coberto por uma escrita indecifrável e traz como título a runa {rune}. Quem sabe o que vai acontecer quando for',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [['todo o calabouço', 'toda a masmorra']],
    reason: '按术语对照表统一叫法',
  },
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
  'ScrollOfIdentify.itIs': {
    from: ['remixed', 'ScrollOfIdentify_Info1'],
    edits: [['Isto é %s', 'Este item é: {item}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [['o %s', '{name}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfLullaby.many': ['remixed', 'ScrollOfLullaby_Info3'],
  'ScrollOfLullaby.info': ['remixed', 'ScrollOfLullaby_Info'],
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'A localização de itens e de criaturas permanecerão desconhecidos.',
        'As localizações de itens e de criaturas permanecerão desconhecidas.',
      ],
      ['deste nível', 'deste andar'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': ['remixed', 'ScrollOfMirrorImage_Info'],
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'canalizados para infligir um grande dano a todas as criaturas dentro do campo de visão. Um flash de luz acompanhada de cegueira temporaria afetará todos na área de efeito, incluindo o leitor de',
        'canalizada para causar um grande dano a todas as criaturas dentro do campo de visão. O clarão que a acompanha cegará temporariamente todos na área de efeito, inclusive o leitor do',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [['através de seu pacote,', 'percorre sua mochila,']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'ligado neste pergaminho irá, quando lançado,',
        'preso neste pergaminho irá, quando liberado,',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.charged.one': {
    from: ['remixed', 'ScrollOfRecharging_Info1a'],
    edits: [['através de seu pacote,', 'percorre sua mochila e']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [['através de seu pacote,', 'percorre sua mochila e']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': ['remixed', 'ScrollOfRemoveCurse_Info'],
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [['foi teletransportado para outro lugar no', 'apareceu em outro lugar do']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [['magia', 'mágica']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      ['atual.', 'da masmorra.'],
      ['no nível da masmorra', 'no andar da masmorra'],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': ['shattered', 'items.scrolls.scrollofterror.one'],
  'ScrollOfTerror.many': ['shattered', 'items.scrolls.scrollofterror.many'],
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [
      ['seu %s certamente está melhor agora.', 'este item com certeza parece melhor agora: {item}'],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['atualizar', 'aprimorar']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['enquanto estiver cego.', 'às cegas.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'ScrollOfWipeOut.name': {
    own: '自译，未经母语者审校',
  },
  'ScrollOfWipeOut.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
