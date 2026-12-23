// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: '你的背包放不下{item}了。',
    throwPrompt: '选择丢出的方位',
    broken: '由于经常使用，你的{item}损坏了。',
    goingToBreak: '由于经常使用，你的{item}快要损坏了。',
  },
  Amulet: {
    name: 'Yendor护符',
    info: 'Yendor护符是来自未知领域中最强大的著名神器。据说它能够实现持有者的一切愿望，只要持有者具备足够的力量来"说服"它去做。',
  },
  Ankh: {
    name: '重生十字架',
    info: '这个古老的不朽的象征可以让你从死亡中复活，只不过所有未装备的物品都会丢失。',
  },
  ArmorKit: {
    selectArmor: '选择一件要升级的盔甲',
    upgraded: '你使用护甲配件包对你的{item}进行了升级。',
    name: '护甲配件包',
    info: '使用这配件包里的工具和材料，任何人都能将任意防具打造成 "史诗护甲"，它会继承原护甲的所有属性，并依据职业为穿戴者提供一个特殊能力。完全无需裁缝、制皮或锻造技能。',
  },
  Bomb: {
    name: '炸弹',
    killed: '你用炸弹把自己炸死了……',
    info: '这是一颗装满黑火药的小型炸弹。扔出去的时候引信会自动点燃，很方便。',
  },
  DewVial: {
    autoDrink: '露珠瓶里的露珠全部用来治疗了你的伤口。',
    collected: '你将一滴露珠收集到了瓶子里。',
    full: '你的露珠瓶满了！',
    empty: '你的露珠瓶空空如也！',
    name: '露珠瓶',
    info: '你可以把额外的露珠装进这个小瓶储存起来以供之后饮用。如果露珠瓶满了，在你濒死的那一刻它就会自动消耗露珠救活你。',
  },
  Dewdrop: {
    name: '露珠',
    info: '一颗透亮的露珠。',
  },
  EquipableItem: {
    unequipCursed: '你不能移除这个被诅咒的{item}！',
  },
  Gold: {
    name: '金币',
    collect: '收集金币来在以后使用它们。',
    pile: '一堆金币，总共{amount}枚。{hint}',
    one: '一枚金币。{hint}',
  },
  Heap: {
    mimic: '这是一个宝箱怪！',
  },
  Honeypot: {
    name: '蜂蜜罐',
    info: '这个小蜂蜜罐里没剩多少蜂蜜了，但里面有一只金色的蜜蜂，它不想离开。',
  },
  KindOfWeapon: {
    equipCursed: '你畏缩了，因为你的手不由自主地握紧了你的{item}',
  },
  LloydsBeacon: {
    preventing: '这里强大的魔力流使你无法使用时空道标！',
    creatures: '邻近生物的心灵信号正在干扰你的时空道标并使其无法被使用。',
    set: '时空道标被成功设置在了你的当前位置，现在你可以随时返回这里。',
    info: '时空道标是一个赋予使用者控制传送魔法能力的复杂魔法装置。该信标可以用来让使用者返回一个已经到过的预定地点。',
    setAt: '\n\n信标被设置在了像素地牢第{depth}层的某处。',
    name: '时空道标',
  },
  TomeOfMastery: {
    blinded: '你在失明的时候不能读书！',
    mastery: '你想走向哪一条道路？',
    decideLater: '我将稍后决定',
    remastery: '你想改修为{way}吗？',
    ok: '是的，我要改修',
    maybeLater: '以后再说',
    remasteryName: '改修之书',
    name: '精通之书',
    info: '这本皮封典籍没多厚, 但是你隐约感觉到自己能从中学到不少东西. 不过记住: 阅读这本典籍需要一些时间。',
    chosen: '你选择了走上{way}的道路！',
  },
  Torch: {
    name: '火把',
    info: '这是恶魔大厅中不可缺少的道具，那里以糟糕的照明而臭名昭著。',
  },
  Weightstone: {
    selectWeapon: '选择一件要磨制的武器',
    fast: '经过强化后，你的{item}变得更加轻盈',
    accurate: '经过强化后，你的{item}变得更加顺手',
    choice: '你希望怎样强化这件{item}?',
    forSpeed: '速度',
    forAccuracy: '命中',
    cancel: '算了',
    name: '磨刀石',
    info: '使用磨刀石能令你的近战武器攻速更快或者更精准。',
  },
  Trade: {
    sale: '待售：{item} - {price}金币',
    buy: '花{price}金币购买',
    sell: '卖出以获得{price}金币',
    sellOne: '卖出1个以获得{price}金币',
    sellAll: '全部卖出以获得{price}金币',
    cancel: '算了',
    sold: '你出售了你的{item}以获得{price}金币。',
    bought: '你购买了{item}，花了{price}金币。',
    selectItem: '选择一件要出售的物品',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
