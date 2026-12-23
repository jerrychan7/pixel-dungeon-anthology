// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: '你不能在失明时阅读卷轴。',
    unknownName: '"{rune}"卷轴',
    unknownInfo: '这张羊皮纸上写满了难以破译的文字，以{rune}符文作为标题。大声念出来会发生什么？',
  },
  InventoryScroll: {
    warning: '你真的想终止这张卷轴的施放？它仍旧会被消耗掉。',
    yes: '是的，我确定',
    no: '不，我改变主意了',
    title: '选择一个物品',
  },
  ScrollOfChallenge: {
    name: '挑战卷轴',
    roar: '卷轴发出的挑衅怒吼在地牢中回荡！',
    info: '当你大声吟诵时，这张卷轴将会释放出一声挑衅的咆哮，这声咆哮将会唤醒所有怪物并指示他们导向吟诵者之处。',
  },
  ScrollOfEnchantment: {
    glows: '你的{item}在黑暗中发光',
    name: '注魔卷轴',
    title: '选择一件可以附魔的物品',
    info: '这张卷轴能给一件武器或护甲注入随机的附魔，赋予它特殊的力量。',
  },
  ScrollOfIdentify: {
    name: '鉴定卷轴',
    title: '选择一样要鉴定的物品',
    itIs: '这是{item}。',
    info: '永久揭示一件物品的所有秘密。',
  },
  ScrollOfLullaby: {
    name: '催眠卷轴',
    melody: '这张卷轴发出了一种舒缓的旋律。',
    one: '这张卷轴发出了一种舒缓的旋律使{name}陷入了沉睡！',
    many: '这张卷轴发出了一种舒缓的旋律使怪物陷入了沉睡！',
    info: '一段舒缓的旋律会让你视野中的所有敌人陷入沉睡中，让你有机会逃跑或是突袭他们。',
  },
  ScrollOfMagicMapping: {
    layout: '你熟悉了这层的地形。',
    name: '探地卷轴',
    info: '阅读这张卷轴时，一幅明晰的景象会刻入你的记忆中，告知你整个楼层的精确布局并揭开所有隐藏的秘密。不过道具位置和生物分布依旧是未知状态。',
  },
  ScrollOfMirrorImage: {
    name: '镜像卷轴',
    info: '此卷轴上的咒语将创造阅读者的幻象双胞胎，幻象将追逐他的敌人。',
  },
  ScrollOfPsionicBlast: {
    name: '灵能震爆卷轴',
    info: '这张卷轴含有破坏性的能量，可以通过灵能引导对视野范围内的所有生物造成巨大伤害。随之而来的闪光会暂时性地使效果范围内的所有人失明，包括卷轴的阅读者。',
  },
  ScrollOfRecharging: {
    name: '充能卷轴',
    nothing: '一股能量喷涌而出，但什么事也没有发生',
    info: '阅读后将你的法杖充满能量。',
    charged: {
      other: '一股能量涌入了你的背包，为你的法杖充能',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: '你的背包闪耀着净化的光芒，一股恶毒的能量从中消散。',
    notCleansed: '你的背包闪耀着净化的光芒，不过什么事也没有发生。',
    name: '祛邪卷轴',
    info: '卷轴上的咒语能够瞬间清除使用者所装备的武器、护甲、戒指和携带物品的诅咒。',
  },
  ScrollOfTeleportation: {
    teleported: '眨眼之间你就被传送到本层的另外一个位置。',
    noTeleport: '强大的魔力流阻止了你的传送！',
    name: '传送卷轴',
    info: '这张羊皮纸上的咒语会立即将阅读者传送到当前层的随机位置。它可以在危险的情况用来逃避，但不幸的读者可能会发现自己处在一个更危险的地方。',
  },
  ScrollOfTerror: {
    name: '恐惧卷轴',
    flash: '这个卷轴产生了一阵明亮的红色闪光。',
    one: '这个卷轴产生了一阵明亮的红色闪光的同时{name}逃跑了！',
    many: '这个卷轴产生了一阵明亮的红色闪光的同时怪物们逃跑了！',
    info: '一道红色闪光将以恐惧压垮使用者视觉范围内生物的心智并使它们转身逃跑。攻击正在逃跑的敌人将会打消该效果。',
  },
  ScrollOfUpgrade: {
    looksBetter: '你的{item}看起来更强大了',
    name: '升级卷轴',
    title: '选择一件要升级的物品',
    info: '强化一件物品。将使法杖效果更强并增加最大充能数；武器伤害更高并提高命中；护甲会提供更高的防御效果；戒指效果会更好。同时也会降低武器和防具的重量以及驱除物品上的诅咒。',
  },
  ScrollOfWipeOut: {
    blinded: '你不能在失明时阅读卷轴。',
    name: '灭绝卷轴',
    info: '阅读这张卷轴会释放地牢之灵的怒火，杀死当前层的一切。好吧，是几乎一切。一些较强大的生物可能不受影响。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
