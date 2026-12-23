// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '这把{name}是一把 {tier} 阶近战武器。',
      upgraded: '这把{name}是一把升级过的 {tier} 阶近战武器。',
      degraded: '这把{name}是一把负等级的 {tier} 阶近战武器。',
      broken: '这把{name}是一把损坏的 {tier} 阶近战武器。',
    },
    damage: '它的平均伤害是每次攻击 {damage} 点。',
    typicalDamage:
      '一般情况下这把武器每次攻击能造成平均 {damage} 点伤害，并需要 {str} 点力量才能正常使用。',
    tooHeavy: '也许这把武器对你来说太重了。',
    balance: {
      fast: '这是一把比较快速的武器。',
      slow: '这是一把比较缓慢的武器。',
      accurate: '这是一把比较精准的武器。',
      inaccurate: '这是一把不太精准的武器。',
      fastAccurate: '这是一把比较快速并且精准的武器。',
      fastInaccurate: '这是一把比较快速但是不太精准的武器。',
      slowAccurate: '这是一把比较缓慢但是精准的武器。',
      slowInaccurate: '这是一把比较缓慢并且不太精准的武器。',
    },
    balancedSpeed: '经打磨后，它更轻巧了。',
    balancedAccuracy: '经打磨后，它变得更精准了。',
    enchanted: '它已被附魔。',
    encumbered: '\n\n由于你的力量不足，你在使用这把{name}攻击时，精准度和攻速有所下降。',
    strong: '\n\n由于你的力量已远远高过武器所需，你在使用这把{name}攻击时伤害会增加。',
    held: '\n\n你正握着这把{name}。',
    heldCursed: '\n\n你正握着这把{name}，并且因为它被诅咒了，你无法将其放下。',
    lurking: '\n\n你能感受到{name}中潜伏着一股恶毒的魔力。',
  },
  BattleAxe: {
    name: '战斧',
    info: '这把有着硕大钢制头部的战斧能将庞大的力量倾注在每次挥动中。',
  },
  Dagger: {
    name: '匕首',
    info: '配以磨损木柄的简单钢匕首。',
  },
  Glaive: {
    name: '关刀',
    info: '由一支长木杆和末端接上的利刃组成。',
  },
  Knuckles: {
    name: '指虎',
    info: '一块打造得刚好套在指节上的铁块。',
  },
  Longsword: {
    name: '长剑',
    info: '利用这把大剑进行的每次沉重斩击都能造成大量伤害。',
  },
  Mace: {
    name: '硬头锤',
    info: '这把武器的铁头能够造成可观的伤害。',
  },
  Quarterstaff: {
    name: '铁头棍',
    info: '这是两端以铁包覆的硬木棍。',
  },
  ShortSword: {
    selectWeapon: '选择一个武器来升级',
    reforged: '你分解了你的短剑来升级你的{item}。',
    notBoomerang: '你不能以这种方式为回旋镖升级',
    name: '短剑',
    info: '它确实相当短，不比一把匕首长出几英寸。',
  },
  Spear: {
    name: '长矛',
    info: '这是一根装着锋锐铁刺的细长木杆。',
  },
  Sword: {
    name: '单手剑',
    info: '如剃刀般锋利的剑刃上闪着令人安心的光芒。',
  },
  WarHammer: {
    name: '战锤',
    info: '很少有生物能抵挡这铅铁巨块的辗压，但也只有最强壮的冒险者才能有效使用它。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
