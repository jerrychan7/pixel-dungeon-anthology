// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。
// 飘字（status）要画在画布上，原版位图字体没有汉字，暂时保留英文。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: '有害药剂！',
    beneficialTitle: '有益药剂',
    yes: '是的，我知道我在做什么',
    no: '不，我改变主意了',
    sureDrink: '你确定要饮用它吗？大多数情况下你该把它扔向敌人的。',
    sureThrow: '你确定要投掷它吗？大多数情况下把它喝下去会更有用。',
    shatter: '药瓶碎裂开来，{color}色液体无害地溅出了。',
    unknownName: '{color}药剂',
    unknownInfo: '这瓶里装着些不断打旋的{color}色液体，谁知道投掷或饮用它们时会有什么效果呢？',
    colors: {
      turquoise: '青绿',
      crimson: '猩红',
      azure: '湛蓝',
      jade: '碧绿',
      golden: '金黄',
      magenta: '品红',
      charcoal: '煤黑',
      ivory: '乳白',
      amber: '琥珀',
      bistre: '深褐',
      indigo: '靛紫',
      silver: '银灰',
    },
  },
  PotionOfExperience: {
    name: '经验药剂',
    desc: '众多战斗积累而来的经验被浓缩为液态，这种药剂能够瞬间提升你的等级。',
  },
  PotionOfFrost: {
    name: '冰霜药剂',
    desc: '一旦暴露在空气中，这种化学品会挥发成为一片冰冷的气雾，使任何接触它的生物冻结在原地无法行动。',
  },
  PotionOfHealing: {
    name: '治疗药剂',
    desc: '一支让你瞬间回满生命值并清除毒素的万能药剂。',
    apply: '你的伤口完全愈合了。',
  },
  PotionOfInvisibility: {
    name: '隐形药剂',
    desc: '饮用这种药剂会使你暂时隐形。隐身期间，敌人将无法看见你。攻击敌人，或在敌人面前使用法杖和卷轴，会让药剂效果立即消失。',
    apply: '你看到你的手隐形了！',
  },
  PotionOfLevitation: {
    name: '浮空药剂',
    desc: '饮用这种奇怪的药水能让你漂浮到空中，从而轻易地越过陷阱和裂隙。然而当火焰和气体充斥在空气当中时，在空中漂浮并不能避免它们的危险。',
    apply: '你漂浮到了空中！',
  },
  PotionOfLiquidFlame: {
    name: '液火药剂',
    desc: '该药瓶里装着一种不稳定的化合物，一旦暴露在空气中就会猛烈地燃烧起来。',
  },
  PotionOfMight: {
    name: '根骨药剂',
    apply: '新生的力量在你体内喷薄而出。',
    desc: '这种强力的液体会冲刷你的根骨，永久性增加1点力量值和5点生命上限。',
    status: '+1 str, +5 ht',
  },
  PotionOfMindVision: {
    name: '灵视药剂',
    desc: '喝下这个，你的心智将与大范围内的生物精神同调，让你能感受到围墙背后的生体所在。该药剂还能够让你的视野无视身边门墙的阻挡。',
    others: '你可以感受到其他生物的存在！',
    alone: '你能判定现在本层内就只有你一个人。',
  },
  PotionOfParalyticGas: {
    name: '麻痹药剂',
    desc: '暴露于空气时，烧瓶里的液体会气化成一片令人失去知觉的黄色云雾。任何吸入气体的生物都会立即麻痹，直到气体消散后一段时间才能行动。可以把该物件扔到远处的敌群中，让气体覆盖影响它们。',
  },
  PotionOfPurity: {
    name: '净化药剂',
    desc: '这种试剂能迅速中和掉作用区域内的一切有害气体。饮用它将使你暂时免疫这些气体。',
    freshness: '你闻到了空气中不寻常的清新气息。',
    noSmell: '你什么都闻不到了！',
  },
  PotionOfStrength: {
    name: '力量药剂',
    desc: '这种强力的液体会洗刷你的肌肉，永久性增加1点力量值。',
    apply: '新生的力量在你的体内喷薄而出。',
    status: '+1 str',
  },
  PotionOfToxicGas: {
    name: '毒气药剂',
    desc: '打开或摔碎这个密封的药瓶将导致内容物爆发成一团剧毒的绿色云雾。你应该选择从远处将这瓶药剂扔向敌人，而不是手动开封。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
