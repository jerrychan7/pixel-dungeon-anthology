// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: '你在失明時無法閱讀卷軸。',
    unknownName: '"{rune}"卷軸',
    unknownInfo:
      '這張羊皮紙上寫滿了難以破譯的文字，並帶有{rune}的符文。高聲朗誦它時不知會有甚麼神奇的事發生呢？',
  },
  InventoryScroll: {
    warning: '您確定您要打斷此卷軸的法術嗎？反正它早晚也會被用掉。',
    yes: '是的，我確定',
    no: '不，我改主意了',
    title: '選擇一個物品',
  },
  ScrollOfChallenge: {
    name: '挑戰卷軸',
    roar: '捲軸發出的挑釁怒吼在地牢中迴盪！',
    info: '當你大聲吟誦時，這張捲軸將會釋放出一聲挑釁的咆哮，這聲咆哮將會喚醒所有怪物並指示他們導向吟誦者之處。',
  },
  ScrollOfIdentify: {
    name: '鑑定卷軸',
    title: '選擇你要鑒定的物品',
    itIs: '這是{item}',
    info: '永久的揭示一件物品的所有秘密。',
  },
  ScrollOfLullaby: {
    name: '催眠卷軸',
    melody: '這張卷軸發出了一種舒緩的旋律。',
    one: '這張卷軸發出了一種舒緩的旋律使{name}陷入了沈睡！',
    many: '這張卷軸發出了一種舒緩的旋律使怪物陷入了沈睡！',
    info: '一段舒緩的旋律會讓你視野中的所有敵人陷入沈睡中，讓你有機會逃跑或是突襲他們。',
  },
  ScrollOfMagicMapping: {
    layout: '你熟悉了這層的地形。',
    name: '探地卷軸',
    info: '閱讀這種卷軸時，一副明晰的景象會刻入你的記憶中，告知你整個樓層的精確佈局並揭開所有隱藏的祕密。不過道具位置和生物分佈依舊是未知狀態。',
  },
  ScrollOfMirrorImage: {
    name: '鏡像卷軸',
    info: '此捲軸上的咒語將創造閱讀者的幻象雙胞胎，他們會追逐敵人。',
  },
  ScrollOfPsionicBlast: {
    name: '靈能爆破卷軸',
    info: '致盲所以視野中的生物並對敵對生物造成傷害。',
  },
  ScrollOfRecharging: {
    name: '充能卷軸',
    nothing: '一股能量噴湧而出，但什麼事也沒有發生',
    info: '閱讀後將你的法杖充滿能量。',
    charged: {
      one: '一股能量噴湧而出，你的法杖能量滿了',
      other: '一股能量噴湧而出，你的法杖們能量滿了',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: '你的背包中發出潔凈的能量，而邪惡的力量消失了。',
    notCleansed: '你的背包中發出潔凈的能量，但什麼事也沒有發生。',
    name: '祛邪卷軸',
    info: '驅除你的背包中的所有詛咒。',
  },
  ScrollOfTeleportation: {
    teleported: '眨眼之間你就被傳送到本層的另外一個位置。',
    noTeleport: '強大的能量阻止了你的傳送！',
    name: '傳送卷軸',
    info: '這張羊皮紙上的咒語會立即將閱讀者傳送到當前層的隨機位置。它可以在危險的情況用來逃避，但不幸的讀者可能會發現自己處在一個更危險的地方。',
  },
  ScrollOfTerror: {
    name: '恐懼卷軸',
    flash: '這張卷軸產生了一陣明亮的紅色閃光。',
    one: '這張卷軸產生的明亮的紅色閃光使得{name}逃跑了!',
    many: '這張卷軸產生的明亮的紅色閃光使得怪物們全逃跑了!',
    info: '發出紅光，恐懼敵人。攻擊它們會使恐懼失效。',
  },
  ScrollOfUpgrade: {
    looksBetter: '你的{item}看起來更強大了',
    name: '升級卷軸',
    title: '選擇升級一件裝備',
    info: '強化一件物品。將使法杖效果更強並增加最大充能數；武器傷害更高並提高命中；護甲會提供更高的防禦效果；戒指效果會更好。同時也會降低武器和防具的重量以及驅除物品上的詛咒。',
  },
  ScrollOfWipeOut: {
    blinded: '你在失明時無法閱讀卷軸。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
