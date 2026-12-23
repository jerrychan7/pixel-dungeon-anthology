// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: '你已经对{item}足够熟悉了。它是{result}。',
    unequipTitle: '取下一枚戒指',
    unequipMessage: '你只能同时戴两枚戒指。请取下一枚已经戴着的戒指。',
    known: '这是一枚{item}。',
    tightens: '你的{item}紧紧地箍在你的手指上，好痛！',
    broken: '损坏的{item}',
    unknownName: '{gem}戒指',
    unknownInfo: '这枚金属环镶嵌着一大颗{gem}，在黑暗中闪烁发光。谁知道戴上后会有什么效果？',
    onFinger: '{desc}\n\n{name}正戴在你的手指上。',
    onFingerCursed: '{desc}\n\n{name}正戴在你的手指上，同时因为它被诅咒了，你无力将其摘下。',
    lurking: '{desc}\n\n你能感受到{name}中潜伏着一股恶毒的魔力。',
    gems: {
      diamond: '钻石',
      opal: '蛋白石',
      garnet: '石榴石',
      ruby: '红宝石',
      amethyst: '紫水晶',
      topaz: '黄玉',
      onyx: '黑曜石',
      tourmaline: '碧玺',
      emerald: '绿宝石',
      sapphire: '蓝宝石',
      quartz: '石英',
      agate: '玛瑙',
    },
  },
  RingOfAccuracy: {
    name: '精准之戒',
    info: '这枚戒指增加你击中敌人的几率。',
  },
  RingOfDetection: {
    name: '侦测戒指',
    info: '戴上这枚戒指能让佩戴者自发地侦测到隐藏门和陷阱而不是花时间去搜寻。负等级的侦测戒指会使你的感知变得迟钝，甚至有时你主动探查都无法注意到隐藏门和陷阱。',
  },
  RingOfElements: {
    name: '元素之戒',
    info: '这枚戒指能为你提供多种元素抗性，譬如火焰，雷电，气体等；它还能降低负面效果的持续时间。',
  },
  RingOfEvasion: {
    name: '闪避之戒',
    info: '这枚戒指能够增加你闪避敌人攻击的几率。',
  },
  RingOfHaggler: {
    name: '还价戒指',
    info: '事实上这枚戒指并不能提供任何魔法效果，但是它能向商人证明你是盗贼工会的一员。他们会很愿意用商品的折扣来换临时的保护。升级这枚戒指并不会带来额外增益。',
  },
  RingOfHaste: {
    name: '疾速之戒',
    info: '这枚戒指能够加速佩戴者身上的时间流速，使他的一切动作都快一些。',
  },
  RingOfHerbalism: {
    name: '草药戒指',
    info: '这枚戒指能够提升你从踩倒的高草获取露珠和种子的几率。',
  },
  RingOfMending: {
    name: '代谢戒指',
    info: '这枚戒指能提高佩戴者的身体再生速率，使他们能更快地回复损失的生命值。负向等级的代谢戒指会使佩戴者的自然再生速度减慢甚至停止。',
  },
  RingOfPower: {
    name: '力量戒指',
    info: '你的法杖在戒指中辐射出来的能量场里更加强大，负等级的戒指会削弱你的法杖。',
  },
  RingOfSatiety: {
    name: '饱腹戒指',
    info: '佩戴这枚戒指会提升你对饥饿的忍耐度，负等级的戒指则会造成相反的效果。',
  },
  RingOfShadows: {
    name: '暗影戒指',
    info: '当你佩戴这枚戒指时敌人会更难注意到你，负等级的戒指会使附近的敌人更容易发现你的存在。',
  },
  RingOfThorns: {
    name: '荆棘戒指',
    info: '这枚戒指不会提供真正的荆棘，但它会把你受到的伤害的一小部分反馈给攻击方，升级这枚戒指不会给予任何额外加成。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
