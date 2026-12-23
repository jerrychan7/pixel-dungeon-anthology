// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: '回旋镖',
    info: '被投向敌人后，这把扁平的曲状木制投掷武器能够自动回到投掷者手中。',
  },
  CurareDart: {
    name: '麻痹毒镖',
    info: '这些沾染邪恶的飞镖伤害不高，却能让目标无助地麻痹一段时间。',
  },
  Dart: {
    name: '飞镖',
    info: '手腕轻抖，这些简易金属尖菱就会精准地飞向目标。',
  },
  IncendiaryDart: {
    name: '燃烧飞镖',
    info: '飞镖上的刺能让它钉入目标，而在飞镖上的不稳定物质则会在目标身上燃起烈焰。',
  },
  Javelin: {
    name: '标枪',
    info: '对金属长柄的加重与平衡使其能始终以尖端为首破空飞行。',
  },
  MissileWeapon: {
    title: '投掷武器',
    yes: '是的，我知道我在做什么',
    no: '不，我改变主意了',
    sure: '你确实要把它做为近战武器使用吗？',
    average: '\n\n这件武器平均每次攻击能造成{damage}点伤害。',
    encumbered: '因为你的力量不足，你在使用这把{name}攻击时，精准度和攻速因而下降。',
    strong: '因为你的力量已远远高过武器所需，你在使用这把{name}攻击时伤害会增加。',
    held: '\n\n你已经握着这件{name}。',
  },
  Shuriken: {
    name: '手里剑',
    info: '锋锐的星形金属刃片能有效伤害目标。它能够以非常高的速率掷出。',
  },
  Tamahawk: {
    name: '飞斧',
    info: '这种投掷斧并没有多重，却需要相当的力量才能有效运用它。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
