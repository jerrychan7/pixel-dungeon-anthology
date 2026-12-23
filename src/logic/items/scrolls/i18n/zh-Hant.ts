// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: '你在失明時無法閱讀卷軸。',
    unknownName: '「{rune}」卷軸',
    unknownInfo:
      '這張羊皮紙上寫滿了難以辨認的文字，標題是符文{rune}。誰知道大聲念出來會發生什麼事？',
  },
  InventoryScroll: {
    warning: '確定要取消使用這張卷軸嗎？即使取消，卷軸也會消耗。',
    yes: '是的，我確定',
    no: '不，我改主意了',
    title: '選擇一個物品',
  },
  ScrollOfChallenge: {
    name: '挑戰卷軸',
    roar: '卷軸發出的挑釁怒吼在地牢中迴盪！',
    info: '當你大聲吟誦時，這張卷軸將會釋放出一聲挑釁的咆哮，這聲咆哮將會喚醒所有怪物並指示他們導向吟誦者之處。',
  },
  ScrollOfEnchantment: {
    glows: '你的{item}在黑暗中發光',
    name: '附魔卷軸',
    title: '選擇一件可附魔的物品',
    info: '這張卷軸能為武器或護甲注入隨機附魔，賦予它特殊力量。',
  },
  ScrollOfIdentify: {
    name: '鑑定卷軸',
    title: '選擇你要鑑定的物品',
    itIs: '這是{item}',
    info: '永久的揭示一件物品的所有秘密。',
  },
  ScrollOfLullaby: {
    name: '催眠卷軸',
    melody: '這張卷軸發出了一種舒緩的旋律。',
    one: '這張卷軸發出了一種舒緩的旋律使{name}陷入了沉睡！',
    many: '這張卷軸發出了一種舒緩的旋律使怪物陷入了沉睡！',
    info: '一段舒緩的旋律會讓你視野中的所有敵人陷入沉睡中，讓你有機會逃跑或是突襲他們。',
  },
  ScrollOfMagicMapping: {
    layout: '你熟悉了這層的地形。',
    name: '探地卷軸',
    info: '閱讀這種卷軸時，一幅明晰的景象會刻入你的記憶中，告知你整個樓層的精確佈局並揭開所有隱藏的祕密。不過道具位置和生物分佈依舊是未知狀態。',
  },
  ScrollOfMirrorImage: {
    name: '鏡像卷軸',
    info: '此卷軸上的咒語將創造閱讀者的幻象雙胞胎，他們會追逐敵人。',
  },
  ScrollOfPsionicBlast: {
    name: '靈能爆破卷軸',
    info: '這張卷軸蘊含毀滅性的能量，能以靈能引導，對視野內的所有生物造成大量傷害。隨之而來的閃光會使效果範圍內的所有人暫時失明，包括閱讀卷軸的人。',
  },
  ScrollOfRecharging: {
    name: '充能卷軸',
    nothing: '一股能量噴湧而出，但什麼事也沒有發生',
    info: '這張羊皮紙中封存的原始魔力一旦釋放，就會為閱讀者的所有法杖充滿能量。',
    charged: {
      one: '一股能量噴湧而出，你的法杖能量滿了',
      other: '一股能量噴湧而出，你的法杖全都充滿了能量',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: '你的背包發出淨化的光芒，邪惡的能量消散了。',
    notCleansed: '你的背包發出淨化的光芒，但什麼事也沒有發生。',
    name: '祛邪卷軸',
    info: '這張卷軸上的咒語能立即解除閱讀者的武器、護甲、戒指和隨身物品上任何讓人無法將其脫下的邪惡附魔。',
  },
  ScrollOfTeleportation: {
    teleported: '眨眼之間你就被傳送到本層的另外一個位置。',
    noTeleport: '強大的能量阻止了你的傳送！',
    name: '傳送卷軸',
    info: '這張羊皮紙上的咒語會立即將閱讀者傳送到地牢當前層的隨機位置。它可以在危險的情況用來逃避，但不幸的讀者可能會發現自己處在一個更危險的地方。',
  },
  ScrollOfTerror: {
    name: '恐懼卷軸',
    flash: '這張卷軸產生了一陣明亮的紅色閃光。',
    one: '這張卷軸產生的明亮的紅色閃光使得{name}逃跑了！',
    many: '這張卷軸產生的明亮的紅色閃光使得怪物們全逃跑了！',
    info: '一道紅光會讓視野內的所有生物陷入恐懼，使它們轉身逃跑。攻擊逃跑中的敵人會解除效果。',
  },
  ScrollOfUpgrade: {
    looksBetter: '你的{item}看起來更強大了',
    name: '升級卷軸',
    title: '選擇要升級的物品',
    info: '這張卷軸能升級一件物品，提升它的品質。法杖的威力和充能次數會增加；武器造成的傷害更高或更容易命中；護甲能擋下更多攻擊；戒指給佩戴者的效果會增強。武器和護甲所需的力量也會降低，物品上的詛咒也會解除。',
  },
  ScrollOfWipeOut: {
    blinded: '你在失明時無法閱讀卷軸。',
    name: '滅絕卷軸',
    info: '閱讀這張卷軸會釋放地牢之靈的怒火，殺死目前樓層的一切。好吧，是幾乎一切。某些較強大的生物可能不受影響。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
