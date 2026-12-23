// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: '迴力鏢',
    info: '將這支扁平彎曲的木製投擲武器擲向敵人後，它會回到投擲者手中。',
  },
  CurareDart: {
    name: '麻痺飛鏢',
    info: '這些邪門的小飛鏢傷害不高，卻能讓目標麻痺，一時間動彈不得、任人宰割。',
  },
  Dart: {
    name: '飛鏢',
    info: '這些簡單的金屬尖刺經過配重，手腕一抖就能直飛目標、刺中獵物。',
  },
  IncendiaryDart: {
    name: '燃燒飛鏢',
    info: '每支飛鏢的尖刺會將它固定在目標身上，而綁在鏢身上的不穩定混合物會爆出明亮的火焰。',
  },
  Javelin: {
    name: '標槍',
    info: '這根金屬長桿經過配重，飛行時槍尖始終朝前。',
  },
  MissileWeapon: {
    title: '投擲武器',
    yes: '是的，我知道我在做什麼',
    no: '不，我改主意了',
    sure: '你確定要把它當作近戰武器裝備嗎？',
    average: '\n\n這件武器平均能造成{damage}點傷害。',
    encumbered: '因為你的力量不足，你在使用這把{name}攻擊時，精準度和攻速因而下降。',
    strong: '因為你的力量已遠遠高過武器所需，你在使用這把{name}攻擊時傷害會增加。',
    held: '\n\n你正握著{name}，隨時準備出手。',
  },
  Shuriken: {
    name: '手裡劍',
    info: '刃口鋒利如剃刀的星形金屬片，擊中目標時傷害可觀，還能以極快的速度投擲。',
  },
  Tamahawk: {
    name: '飛斧',
    info: '看上去這飛斧並不重，但它依然需要足夠的力量來能有效發揮作用。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
