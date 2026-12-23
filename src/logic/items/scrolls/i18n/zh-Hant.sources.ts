// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['連卷軸的標題都看不到', '在失明時無法閱讀卷軸']],
    reason: '通用句全項目統一說法',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['"%s"卷軸', '「{rune}」卷軸']],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        '這張羊皮紙上寫滿了難以破譯的文字，並帶有%s的符文。高聲朗誦它時不知會有甚麼神奇的事發生呢？',
        '這張羊皮紙上寫滿了難以辨認的文字，標題是符文{rune}。誰知道大聲念出來會發生什麼事？',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      ['您確', '確'],
      ['定您', '定'],
      ['打斷此', '取消使用這張'],
      ['的法術', ''],
      ['反正它早晚', '即使取消，卷軸'],
      ['被用掉', '消耗'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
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
    edits: [['捲軸', '卷軸']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [['捲軸', '卷軸']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfIdentify.name': ['shattered', 'items.scrolls.scrollofidentify.name'],
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [['鑒', '鑑']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': ['remixed', 'ScrollOfIdentify_Info'],
  'ScrollOfLullaby.name': ['shattered', 'items.scrolls.scrolloflullaby.name'],
  'ScrollOfLullaby.melody': ['remixed', 'ScrollOfLullaby_Info1'],
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        '這張卷軸發出了一種舒緩的旋律使%s陷入了沈睡！',
        '這張卷軸發出了一種舒緩的旋律使{name}陷入了沉睡！',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [['了沈', '了沉']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [['入沈', '入沉']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfMagicMapping.layout': ['shattered', 'items.scrolls.scrollofmagicmapping.layout'],
  'ScrollOfMagicMapping.name': ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [['一副', '一幅']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfMirrorImage.name': ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [['捲軸', '卷軸']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        '致盲所以視野中的生物並對敵對生物造成傷害。',
        '這張卷軸蘊含毀滅性的能量，能以靈能引導，對視野內的所有生物造成大量傷害。隨之而來的閃光會使效果範圍內的所有人暫時失明，包括閱讀卷軸的人。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfRecharging.name': ['shattered', 'items.scrolls.scrollofrecharging.name'],
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [['也沒', '事也沒有']],
    reason: '通用句全項目統一說法',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      ['閱讀', '這張羊皮紙中封存的原始魔力一旦釋放，就會為閱讀'],
      ['後將你', '者'],
      ['的法', '的所有法'],
    ],
    reason: '只差引号和空白；对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRecharging.charged.one': ['remixed', 'ScrollOfRecharging_Info1a'],
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [
      ['杖們', '杖全都充滿了'],
      ['量滿了', '量'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      ['包中', '包'],
      ['潔凈', '淨化的光芒，邪惡'],
      ['，而邪惡的力量', ''],
      ['消失', '消散'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [
      ['也沒', '事也沒有'],
      ['包中', '包'],
      ['潔凈', '淨化'],
      ['能量', '光芒'],
    ],
    reason: '通用句全項目統一說法；对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfRemoveCurse.name': ['shattered', 'items.scrolls.scrollofremovecurse.name'],
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        '驅除你的背包中的所有詛咒。',
        '這張卷軸上的咒語能立即解除閱讀者的武器、護甲、戒指和隨身物品上任何讓人無法將其脫下的邪惡附魔。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfTeleportation.teleported': ['shattered', 'items.scrolls.scrollofteleportation.tele'],
  'ScrollOfTeleportation.noTeleport': ['remixed', 'ScrollOfTeleportation_NoTeleport'],
  'ScrollOfTeleportation.name': ['shattered', 'items.scrolls.scrollofteleportation.name'],
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [['當前層', '地牢當前層']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfTerror.name': ['shattered', 'items.scrolls.scrollofterror.name'],
  'ScrollOfTerror.flash': ['shattered', 'items.scrolls.scrollofterror.none'],
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        '這張卷軸產生的明亮的紅色閃光使得%s逃跑了!',
        '這張卷軸產生的明亮的紅色閃光使得{name}逃跑了！',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [['了!', '了！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      ['發出', '一道'],
      ['光，', '光會讓視野內的所有生物陷入'],
      ['敵人', '，使它們轉身逃跑'],
      ['擊它們', '擊逃跑中的敵人'],
      ['使恐懼失', '解除'],
      ['效。', '效果。'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfUpgrade.looksBetter': ['remixed', 'ScrollOfUpgrade_LooksBetter'],
  'ScrollOfUpgrade.name': ['shattered', 'items.scrolls.scrollofupgrade.name'],
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [
      ['擇升', '擇要升'],
      ['一件裝備', '的物品'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        '強化一件物品。將使法杖效果更強並增加最大充能數；武器傷害更高並提高命中；護甲會提供更高的防禦效果；戒指效果會更好。同時也會降低武器和防具的重量以及驅除物品上的詛咒。',
        '這張卷軸能升級一件物品，提升它的品質。法杖的威力和充能次數會增加；武器造成的傷害更高或更容易命中；護甲能擋下更多攻擊；戒指給佩戴者的效果會增強。武器和護甲所需的力量也會降低，物品上的詛咒也會解除。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [['連卷軸的標題都看不到', '在失明時無法閱讀卷軸']],
    reason: '通用句全項目統一說法',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
