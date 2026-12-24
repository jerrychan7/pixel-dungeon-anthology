// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: '这根细{wood}法杖触碰起来很温暖。谁知道使用它会发生什么事呢？',
    damage: '当这支法杖用于近战时，它的平均伤害是每次攻击 {damage} 点。',
    weapon: '你可以把这根法杖当作近战武器来使用。',
    fizzles: '你的法杖滋滋作响：一定是没能量了',
    selfTarget: '你不能瞄准你自己！',
    identify: '你现在了解了你的{item}。',
    merged: '你将两根法杖合并成了一根{item}。',
    selectToMerge: '选择一个要合并的法杖',
    prompt: '选择要施放魔法的位置',
    broken: '损坏的{item}',
    unknownName: '{wood}法杖',
    woods: {
      holly: '冬青木',
      yew: '紫杉木',
      ebony: '乌木',
      cherry: '樱桃木',
      teak: '柚木',
      rowan: '花楸木',
      willow: '杨柳木',
      mahogany: '红木',
      bamboo: '竹',
      purpleheart: '紫心木',
      oak: '橡木',
      birch: '白桦木',
    },
  },
  WandOfAmok: {
    name: '狂乱法杖',
    nothing: '什么事也没有发生',
    info: '这根法杖发出的紫光会使目标进入狂乱状态，随机攻击视野内的其他生物。',
  },
  WandOfAvalanche: {
    name: '落石法杖',
    killed: '你用你的落石法杖自杀了……',
    info: '当这根法杖释放的能量击中了墙壁（或者其他坚固的障碍物）时，它会造成岩石下塌，对那片区域的生物造成麻痹及伤害。',
  },
  WandOfBlink: {
    name: '闪现法杖',
    info: '这个法杖允许你向选定的方向传送，但会被生物和墙壁挡住。',
  },
  WandOfDisintegration: {
    name: '解离法杖',
    info: '这根法杖释放的毁灭性射线会对路径上的所有生物造成伤害。其穿透的目标数越多，造成的伤害就越大。',
  },
  WandOfFirebolt: {
    name: '火球法杖',
    killed: '你用你的火球法杖自杀了……',
    info: '这根法杖可以释放出爆裂性的火焰。它会使可燃的地形燃烧，对击中的生物造成伤害并点燃他们。',
  },
  WandOfFlock: {
    baa1: '咩！',
    baa2: '咩？',
    baa3: '咩。',
    baa4: '咩……',
    name: '羊圈法杖',
    info: '当使用这个法杖时你可以召唤一群魔法绵羊，造一堵临时的、不可越过的羊墙。',
    sheep: '绵羊',
    sheepInfo:
      '这是一只魔法绵羊。为什么叫它魔法绵羊？因为你杀不死它。它只会站在那里直到它消失，它会做的事情只有边反刍边对你翻白眼。',
  },
  WandOfLightning: {
    name: '雷霆法杖',
    killed: '你用雷霆法杖害死了自己……',
    info: '这根法杖可以释放出致命的电弧，会对目标及其相邻的数个生物造成伤害。',
  },
  WandOfMagicMissile: {
    selectWand: '选择一个要升级的法杖',
    disenchanted: '你分解了你的魔弹法杖来升级你的{item}。',
    name: '魔弹法杖',
    killed: '你用你的魔弹法杖自杀了……',
    info: '这根法杖可以发射具有魔法能量的飞弹，对目标生物造成中级的伤害。',
  },
  WandOfPoison: {
    name: '剧毒法杖',
    nothing: '什么事也没有发生',
    info: '这根法杖会对目标灌注致命的剧毒。生物会在剧毒作用下受到持续伤害直到效果结束。剧毒的持续回合会随着法杖等级而提升。',
  },
  WandOfReach: {
    transported: '你用念动魔法将{item}收入了你的背包',
    name: '取物法杖',
    info: '这根实用的法杖可以隔着距离抓取物品，还能和敌人交换位置。它释放的魔力波会影响沿途所有的格子：触发陷阱、踏平高草、打开关着的门、关上开着的门。',
  },
  WandOfRegrowth: {
    name: '再生法杖',
    nothing: '什么事也没有发生',
    info: '“枯木逢春，始渡终，终启始，永生永存！”',
  },
  WandOfSlowness: {
    name: '缓慢法杖',
    nothing: '什么事也没有发生',
    info: '这个法杖会使目标在作用时间内以一半的速度移动和攻击。',
  },
  WandOfTeleportation: {
    name: '传送法杖',
    teleported: '{name}将{target}传送到了某个地方。',
    nothing: '什么事也没有发生',
    info: '这个法杖会将目标传送至当前层的随机位置。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
