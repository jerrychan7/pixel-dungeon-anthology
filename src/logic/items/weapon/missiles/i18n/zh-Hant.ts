// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: '迴力鏢',
    info: '投向敵人後，這具扁平的曲狀木製投擲物能夠自動回到投擲者手中。',
  },
  CurareDart: {
    name: '麻痹飛鏢',
    info: '這些邪門的小飛鏢傷害不高，卻能讓目標麻痹，一時間動彈不得、任人宰割。',
  },
  Dart: {
    name: '飛鏢',
    info: '這些簡單的金屬尖刺經過配重，手腕一抖就能直飛目標、刺中獵物。',
  },
  IncendiaryDart: {
    name: '燃燒飛鏢',
    info: '鏢頭牢牢插在敵人身上，而鏢身上的不穩定無機熔點低分子混合物（燃料）繼以起燃。',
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
    encumbered: '因為你的力量不足，您在使用這把{name}攻擊時，精準度和攻速因而下降。',
    strong: '因為您的力量已遠遠高過武器所需，您在使用這把{name}攻擊時傷害會增加。',
    held: '\n\n您已經握著這件{name}。',
  },
  Shuriken: {
    name: '手裏劍',
    info: '刃口鋒利如剃刀的星形金屬片，擊中目標時傷害可觀，還能以極快的速度投擲。',
  },
  Tamahawk: {
    name: '飛斧',
    info: '看上去這飛斧並不重，但它依然需要足夠的力量來能有效發揮作用。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
