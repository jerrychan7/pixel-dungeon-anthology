// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '你的{item}紧裹在你身上，使你感到很疼。',
    identify: '你已经对{item}足够熟悉并且可以因此鉴定它。它是{result}。',
    broken: '损坏的{item} :{str}',
    incompatible: '不同属性的魔法相冲突，消除了护甲上的刻印！',
    enchanted: '它被附魔了。',
    absorb: '\n\n这件{name}对受到的每次攻击最多抵挡{absorb}点伤害。',
    encumberedWorn: '\n\n由于力量不足，你的移动速度和防御力都下降了。',
    encumberedUnworn: '\n\n你的力量不足，穿戴这套护甲会降低你的移动速度和防御能力。',
    typical: '\n\n一般情况下，{name}对受到的每次攻击最多抵挡{absorb}点伤害，需要{str}点力量。',
    tooHeavy: '这件护甲对你来说也许太重了。',
    wearing: '\n\n你正穿着这件{name}。',
    wearingCursed: '\n\n你正穿着这件{name}，并且因为它被诅咒了，你无力将其脱下。',
    lurking: '\n\n你能感受到{name}中潜伏着一股恶毒的魔力。',
  },
  ClassArmor: {
    lowHealth: '你的体力值太低了！',
    notEquipped: '你需要穿戴这套护甲才能使用它的特技！',
    info: '这件东西看起来很棒！',
  },
  ClothArmor: {
    name: '布甲',
    info: '这件轻便的护甲能提供最基本的防御。',
  },
  HuntressArmor: {
    noEnemies: '视野内未发现敌人。',
    notHuntress: '只有女猎手才能使用这件护甲！',
    name: '猎手披风',
    info: '穿着此斗篷的女猎手可以召唤出数把灵魂飞刃。每把飞刀都将飞向你视野中的一个敌人并根据手中装备的武器造成伤害。',
  },
  LeatherArmor: {
    name: '皮甲',
    info: '用鞣制的兽皮制成的护甲。没有布甲轻，但提供更好的防御。',
  },
  MageArmor: {
    notMage: '只有法师才能使用这件护甲！',
    name: '法师长袍',
    info: '穿着这件华丽的长袍时，法师可以使用一种熔解大地的咒语：所有视野内的敌人将被点燃并且寸步难移。',
  },
  MailArmor: {
    name: '链甲',
    info: '由金属链环环相扣制成的一套结实又不失灵活的护甲。',
  },
  PlateArmor: {
    name: '板甲',
    info: '厚重的金属板拼接到一起，为能承受其骇人重量的冒险家提供无与伦比的防御。',
  },
  RogueArmor: {
    fov: '你只能跳到视野范围内的空格子里',
    notRogue: '只有盗贼才能使用这件护甲！',
    name: '盗贼风衣',
    prompt: '选择要跳到的位置',
    info: '穿上这件深色的衣服，盗贼可以表演一出酷炫的把戏，叫做“烟雾弹”（尽管没有真正的爆炸）：他会致盲看到他的敌人并且跳到一边去。',
  },
  ScaleArmor: {
    name: '鳞甲',
    info: '在厚实的皮背心中缝入金属鳞片，形成了灵活而高防御的护甲。',
  },
  WarriorArmor: {
    notWarrior: '只有战士才能使用这件护甲！',
    name: '战士套装',
    prompt: '选择要飞跃到的地方',
    info: '这份装甲看起来很沉重，但却能使得战士能够使用"英勇之跃"到达指定地点，冲击地面并眩晕所有周围的敌人。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
