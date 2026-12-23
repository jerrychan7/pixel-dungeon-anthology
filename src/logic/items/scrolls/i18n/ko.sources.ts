// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['없다.', '없습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [['두루마리', '주문서']],
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [['%s로', '%s(으)로']],
    reason: '统一韩语助词写法',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      ['이 두루마리의', '이 주문서의'],
      ['그래도 두루마리는', '그래도 주문서는'],
    ],
    reason: '按术语表统一用词',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': {
    from: ['shattered', 'items.scrolls.inventoryscroll.no'],
    edits: [],
    reason: '去掉原译文里多打的空格',
  },
  'InventoryScroll.title': {
    from: ['remixed', 'InventoryScroll_Title'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['두루마리', '주문서']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [
      ['두루마리가', '주문서가'],
      ['표효를', '포효를'],
    ],
    reason: '只差引号和空白；按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      ['두루마리를 소리내어 읽을때,이 두루마리는 ', '주문서를 소리 내어 읽으면, 이 주문서는 '],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [['식별할', '감정할']],
    reason: '按术语表统一用词',
  },
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['두루마리에서', '주문서에서']],
    reason: '按术语表统一用词',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [['두루마리가 %s 에게', '주문서가 %s에게']],
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [['두루마리에서', '주문서에서']],
    reason: '按术语表统一用词',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      ['시야안에 ', '시야 안에 '],
      ['기습공격를 ', '기습 공격을 '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
    edits: [['되었다.', '되었습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [
      ['이 두루마리에', '이 주문서에'],
      ['두루마리를 읽은', '주문서를 읽은'],
    ],
    reason: '按术语表统一用词',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [['두루마리', '주문서']],
    reason:
      '更高次序仓库里同一句英文用在别的东西上，不套用；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [
      ['이 두루마리는', '이 주문서는'],
      ['두루마리를 읽은', '주문서를 읽은'],
    ],
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': ['remixed', 'ScrollOfRecharging_Info2'],
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      ['두루마리를 읽은', '주문서를 읽은'],
      ['마법봉을', '마법 막대를'],
    ],
    reason: '按术语表统一用词',
  },
  'ScrollOfRecharging.charged.one': {
    from: ['remixed', 'ScrollOfRecharging_Info1a'],
    edits: [['마법봉을', '마법 막대를']],
    reason: '按术语表统一用词',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [['마법봉들을', '마법 막대들을']],
    reason: '按术语表统一用词',
  },
  'ScrollOfRemoveCurse.cleansed': ['remixed', 'ScrollOfRemoveCurse_Proced'],
  'ScrollOfRemoveCurse.notCleansed': ['remixed', 'ScrollOfRemoveCurse_NoProced'],
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [
      ['이 두루마리에', '이 주문서에'],
      ['방어구', '갑옷'],
    ],
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [['이동했다.', '이동했습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      ['이 두루마리에', '이 주문서에'],
      ['같은층의', '같은 던전 층의'],
    ],
    reason: '按术语表统一用词',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [['나왔다.', '나왔습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [['도망쳤다!', '도망쳤습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [['도망쳤다!', '도망쳤습니다!']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfTerror.info': ['remixed', 'ScrollOfTerror_Info'],
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'ScrollOfUpgrade_LooksBetter'],
    edits: [['%s는/은', '%s은(는)']],
    reason: '统一韩语助词写法',
  },
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['업그레이드 할', '강화할']],
    reason: '按术语表统一用词',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      ['두루마리는', '주문서는'],
      ['마법봉은 ', '마법 막대는 '],
      ['막을수 ', '막을 수 '],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['없다.', '없습니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
