// 附魔和刻印页新写的文字。

import type { Draft } from '../core/draft-format';

export const draft = {
  intro: {
    en: 'Enchantments are on weapons and can take effect when you hit. Glyphs are on armor and can take effect when you are hit. An item holds one at a time. In the tables below, the columns are the upgrade level of the item.',
    'zh-Hans':
      '附魔在武器上，打中时可能发动；刻印在护甲上，挨打时可能发动。一件装备同时只能有一个。下面表格的列是装备的强化等级。',
    rules: {
      files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
      digest: '6c53d538a322',
    },
  },
  sources: {
    en: 'Sources: {scroll} puts one on, replacing the current one with a different one. A melee weapon or armor you find may already have one (weapon: {weapon}, armor: {armor}). The weapon of a {statue} always has one.',
    'zh-Hans':
      '来源：{scroll}可以加上一个，已经有的话换成另一种。捡到的近战武器和护甲可能自带（武器：{weapon}，护甲：{armor}）。{statue}拿的武器一定带附魔。',
    rules: {
      files: [
        'logic/items/weapon/Weapon.ts',
        'logic/items/armor/Armor.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/actors/mobs/Statue.ts',
        'logic/items/scrolls/ScrollOfEnchantment.ts',
      ],
      digest: 'ee4a8c4491f3',
    },
  },
  price: {
    en: 'An enchanted melee weapon or inscribed armor is worth {percent} more.',
    'zh-Hans': '带附魔的近战武器、带刻印的护甲价钱多 {percent}。',
    rules: {
      files: ['logic/items/armor/Armor.ts', 'logic/items/weapon/melee/MeleeWeapon.ts'],
      digest: 'cc4781b8e8c8',
    },
  },
  broken: {
    en: 'For chances and effects, a broken or degraded item counts as upgrade level zero.',
    'zh-Hans': '算概率和效果时，损坏或降级的装备按零级算。',
    rules: {
      files: ['logic/items/Item.ts', 'logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
      digest: '3fb45d2b291e',
    },
  },
  lossTitle: { en: 'Upgrading can remove it', 'zh-Hans': '升级可能去掉附魔和刻印' },
  loss: {
    en: 'Upgrading with {scroll} or at the blacksmith may remove the enchantment or glyph. The column is the level before the upgrade.',
    'zh-Hans': '用{scroll}或铁匠升级时，附魔和刻印可能消失。列是升级前的等级。',
    rules: {
      files: [
        'logic/items/weapon/Weapon.ts',
        'logic/items/armor/Armor.ts',
        'logic/actors/mobs/npcs/Blacksmith.ts',
        'logic/items/scrolls/ScrollOfUpgrade.ts',
      ],
      digest: '80cb60b05ad4',
    },
  },
  lost: { en: 'Chance to lose it', 'zh-Hans': '消失概率' },
  blockTitle: { en: 'Every glyph adds protection', 'zh-Hans': '有刻印的护甲减伤更高' },
  block: {
    en: 'Whatever the glyph, inscribed armor can block more damage. Class armor keeps the protection it had when it was made: a glyph added later does not raise it.',
    'zh-Hans':
      '不管是哪种刻印，护甲每次最多能挡的伤害都会提高。职业护甲的减伤在改造时就定下了，之后加刻印不再提高。',
    rules: {
      files: ['logic/items/armor/Armor.ts', 'logic/items/armor/ClassArmor.ts'],
      digest: 'fa54b849c4e0',
    },
  },
  classGold: {
    en: 'Class armor costs {gold} gold per hit.',
    'zh-Hans': '职业护甲每次花 {gold} 金币。',
    rules: {
      files: ['logic/items/armor/ClassArmor.ts', 'logic/items/armor/glyphs/AutoRepair.ts'],
      digest: 'b61675b03cea',
    },
  },
  extraBlock: { en: 'Extra damage blocked (maximum)', 'zh-Hans': '减伤上限增加' },
  weaponList: { en: 'Weapon enchantments', 'zh-Hans': '武器附魔' },
  glyphList: { en: 'Armor glyphs', 'zh-Hans': '护甲刻印' },
  noWeaponHarm: {
    en: 'No weapon enchantment harms the one wielding it.',
    'zh-Hans': '武器附魔都不会伤到使用者自己。',
    rules: {
      files: [
        'logic/items/weapon/enchantments/Death.ts',
        'logic/items/weapon/enchantments/Fire.ts',
        'logic/items/weapon/enchantments/Horror.ts',
        'logic/items/weapon/enchantments/Instability.ts',
        'logic/items/weapon/enchantments/Leech.ts',
        'logic/items/weapon/enchantments/Luck.ts',
        'logic/items/weapon/enchantments/Paralysis.ts',
        'logic/items/weapon/enchantments/Poison.ts',
        'logic/items/weapon/enchantments/Shock.ts',
        'logic/items/weapon/enchantments/Slowness.ts',
        'logic/items/weapon/enchantments/Tempering.ts',
      ],
      digest: '0ecbdde40a0e',
    },
  },
  glow: { en: 'Glow', 'zh-Hans': '发光颜色' },
  share: { en: 'Share when picked at random', 'zh-Hans': '随机时抽中的比例' },
  harmsYou: { en: 'Has a cost or risk for the wearer', 'zh-Hans': '对穿戴者有代价或风险' },
  yes: { en: 'Yes', 'zh-Hans': '有' },
  comma: { en: ', ', 'zh-Hans': '、' },
  fast: { en: 'blinks faster', 'zh-Hans': '闪得更快' },
  statuses: { en: 'Status effects:', 'zh-Hans': '相关状态：' },
  immune: { en: 'No effect on:', 'zh-Hans': '对这些无效：' },
  partly: { en: 'Only partly works on:', 'zh-Hans': '对这些只有部分效果：' },
  extraDamage: { en: 'Extra damage', 'zh-Hans': '额外伤害' },
  setOnFire: { en: 'Chance to set on fire', 'zh-Hans': '点燃概率' },
  poisonTotal: { en: 'Total poison damage', 'zh-Hans': '毒伤总计' },
  healUpTo: { en: 'Heals up to (of damage dealt)', 'zh-Hans': '最多回血（占造成的伤害）' },
  hitDamage: { en: 'Damage of the hit', 'zh-Hans': '这一击的伤害' },
  picked: { en: 'Acts as', 'zh-Hans': '当作' },
  averageExtra: { en: 'Average extra damage', 'zh-Hans': '平均额外伤害' },
  rooted: { en: 'Turns rooted', 'zh-Hans': '定身回合' },
  shield: { en: 'Damage absorbed', 'zh-Hans': '可吸收伤害' },
  attackerCharmed: { en: 'Attacker charmed', 'zh-Hans': '攻击者被魅惑' },
  youCharmed: { en: 'You are charmed', 'zh-Hans': '你被魅惑' },
  attackerFrozen: { en: 'Attacker frozen', 'zh-Hans': '攻击者被冰冻' },
  youBurn: { en: 'You catch fire', 'zh-Hans': '你着火' },
  goldPerHit: { en: 'Gold spent per hit taken', 'zh-Hans': '每次挨打花的金币' },
  onAttacker: { en: 'On the attacker', 'zh-Hans': '挂在攻击者身上' },
  onWearer: { en: 'On the wearer', 'zh-Hans': '挂在穿戴者身上' },
  whenHeroHit: { en: 'When the weapon is used against you', 'zh-Hans': '这把武器用来打你时' },
  fire: {
    en: 'Deals extra fire damage and may set the target on fire.',
    'zh-Hans': '造成额外的火焰伤害，还可能点燃目标。',
    rules: { files: ['logic/items/weapon/enchantments/Fire.ts'], digest: '944ef88a76f7' },
  },
  poison: {
    en: 'Poisons the target. It takes damage every turn.',
    'zh-Hans': '让目标中毒，之后每回合掉血。',
    rules: {
      files: ['logic/items/weapon/enchantments/Poison.ts', 'logic/actors/buffs/Poison.ts'],
      digest: '70ad0ded7ba0',
    },
  },
  death: {
    en: 'Kills the target outright.',
    'zh-Hans': '直接杀死目标。',
    rules: { files: ['logic/items/weapon/enchantments/Death.ts'], digest: 'e53fa58a6799' },
  },
  paralysis: {
    en: 'Paralyses the target. Taking damage can wake it early.',
    'zh-Hans': '让目标麻痹。受到伤害可能让它提前恢复。',
    rules: {
      files: ['logic/items/weapon/enchantments/Paralysis.ts', 'logic/actors/Char.ts'],
      digest: '287fafd3ac9b',
    },
  },
  slowness: {
    en: 'Slows the target. The longer the slow has left, the slower it is.',
    'zh-Hans': '让目标减速。剩余时间越长，动作越慢。',
    rules: {
      files: ['logic/items/weapon/enchantments/Slowness.ts', 'logic/actors/buffs/Slow.ts'],
      digest: 'f632fbb311f9',
    },
  },
  leech: {
    en: 'Each hit restores a random amount of your health, from nothing up to the share below. It cannot go above your maximum.',
    'zh-Hans': '每次打中随机恢复生命，从零到下表的比例，不超过生命上限。',
    rules: { files: ['logic/items/weapon/enchantments/Leech.ts'], digest: '38fc78f27a2d' },
  },
  shock: {
    en: 'Lightning hits the target for extra damage, less than half of the hit (at least one). It then jumps to characters next to it, each taking about half or more of the previous jolt. It never jumps to you. Damage in water is doubled.',
    'zh-Hans':
      '闪电对目标追加伤害，不到这一击的一半（至少一点），再跳到旁边的角色身上，每次大约是上一次的一半或更多。不会跳到你身上。站在水里伤害加倍。',
    rules: { files: ['logic/items/weapon/enchantments/Shock.ts'], digest: '5d82d87c73bf' },
  },
  instability: {
    en: 'Each hit acts as one of the other enchantments, picked at random. The chance below is that the pick takes effect.',
    'zh-Hans': '每次打中随机当作另一种附魔来结算。下表是抽到的那种附魔发动的概率。',
    rules: {
      files: ['logic/items/weapon/enchantments/Instability.ts', 'logic/items/weapon/Weapon.ts'],
      digest: 'd105bd592af8',
    },
  },
  horror: {
    en: 'Frightens the target so it flees (up to {terror} turns). Damaging it again later can end the fear. Used against you, it makes you dizzy for {vertigo} turns instead.',
    'zh-Hans':
      '让目标恐惧逃跑（最多 {terror} 回合），之后再伤到它可能让它清醒。用来打你时改为让你眩晕 {vertigo} 回合。',
    rules: {
      files: ['logic/items/weapon/enchantments/Horror.ts', 'logic/actors/buffs/Terror.ts'],
      digest: '42d8fd19b900',
    },
  },
  luck: {
    en: 'Rolls your damage again, more times at higher levels, and keeps the best result.',
    'zh-Hans': '多掷几次伤害（等级越高次数越多），取最好的一次。',
    rules: { files: ['logic/items/weapon/enchantments/Luck.ts'], digest: '987e23ac3866' },
  },
  luckScene: {
    en: 'The numbers assume a short sword, just enough strength for it and a target without armor. Against armored targets it triggers more often.',
    'zh-Hans': '数值按短剑、力量刚好够用、目标没有护甲计算。对有护甲的目标发动得更多。',
    rules: {
      files: ['logic/items/weapon/enchantments/Luck.ts', 'logic/actors/Char.ts'],
      digest: '22ba8cff8b7c',
    },
  },
  tempering: {
    en: 'Every hit restores durability ({restored} point), so the weapon practically never wears out.',
    'zh-Hans': '每次打中都修复耐久（{restored} 点），武器基本不会磨坏。',
    rules: {
      files: [
        'logic/items/weapon/enchantments/Tempering.ts',
        'logic/items/weapon/Weapon.ts',
        'logic/items/Item.ts',
      ],
      digest: '594620773340',
    },
  },
  affection: {
    en: 'An adjacent attacker may be charmed, and you are charmed by it too. A charmed character cannot attack the one who charmed it. Upgrades past a certain level no longer help.',
    'zh-Hans':
      '贴身攻击你的角色可能被魅惑，你也会被它魅惑。被魅惑时不能攻击对方。强化超过一定等级后概率不再提高。',
    rules: { files: ['logic/items/armor/glyphs/Affection.ts'], digest: 'd133e3df9cb0' },
  },
  antiEntropy: {
    en: 'May freeze an adjacent attacker and set you on fire. Damaging the frozen attacker thaws it.',
    'zh-Hans': '可能冻住贴身的攻击者，同时让你着火。打被冻住的目标会解冻。',
    rules: {
      files: ['logic/items/armor/glyphs/AntiEntropy.ts', 'logic/actors/Char.ts'],
      digest: '0c396348e5cc',
    },
  },
  autoRepair: {
    en: 'Every hit you take spends gold and restores one point of durability, even when the armor is already undamaged. Without enough gold nothing happens.',
    'zh-Hans': '每次挨打花金币修复一点耐久，护甲完好时也照样花钱。金币不够时不发动。',
    rules: { files: ['logic/items/armor/glyphs/AutoRepair.ts'], digest: 'df7a6b4cb329' },
  },
  bounce: {
    en: 'May push an adjacent attacker one tile away, if the tile behind it is free.',
    'zh-Hans': '可能把贴身的攻击者推开一格（身后有空位时）。',
    rules: { files: ['logic/items/armor/glyphs/Bounce.ts'], digest: 'ce82a2e010c8' },
  },
  displacement: {
    en: 'May teleport you to a random tile in sight. Does nothing on boss floors.',
    'zh-Hans': '可能把你随机传送到视野内的一格。首领层不发动。',
    rules: { files: ['logic/items/armor/glyphs/Displacement.ts'], digest: '221b028f8fde' },
  },
  displacementScene: {
    en: 'The chance depends on how much free floor you can see. The table assumes open ground with {cells} free tiles in sight.',
    'zh-Hans': '概率取决于视野里有多少空地。表中按视野里有 {cells} 格空地的开阔地计算。',
  },
  entanglement: {
    en: 'May root you in place and give you herbal armor, which absorbs damage until you move. Higher levels root you for less time. Flying characters are not rooted.',
    'zh-Hans':
      '可能把你定在原地，同时给你草药护甲，在你移动之前替你吸收伤害。等级越高定身越短。飞行时不会被定身。',
    rules: {
      files: [
        'logic/items/armor/glyphs/Entanglement.ts',
        'logic/plants/Earthroot.ts',
        'logic/actors/buffs/Roots.ts',
      ],
      digest: 'e1aa2c1549dc',
    },
  },
  metabolism: {
    en: 'May turn food into health: heals less than {share} of your maximum health and costs as much hunger as {turns} turns. Does nothing while starving or at full health.',
    'zh-Hans':
      '可能消耗饱食度回血：回复量不到生命上限的 {share}，多消耗相当于 {turns} 回合的饥饿度。饿到极点或满血时不发动。',
    rules: {
      files: ['logic/items/armor/glyphs/Metabolism.ts', 'logic/actors/buffs/Hunger.ts'],
      digest: '9b0b85743499',
    },
  },
  multiplicity: {
    en: 'May create a mirror image of you next to you, at the cost of up to {share} of your maximum health. This can kill you.',
    'zh-Hans': '可能在身边造出你的镜像，代价是扣掉最多 {share} 生命上限的血量，可能致死。',
    rules: { files: ['logic/items/armor/glyphs/Multiplicity.ts'], digest: 'f761bebdbda7' },
  },
  potential: {
    en: 'When an adjacent enemy hits you, lightning may strike you both. It takes up to the damage of the hit, and you take up to what it took.',
    'zh-Hans': '贴身挨打时可能放电：对方受到最多等于这一击的伤害，你受到最多等于对方所受的伤害。',
    rules: { files: ['logic/items/armor/glyphs/Potential.ts'], digest: 'ec53c018ef74' },
  },
  stench: {
    en: 'May release toxic gas under an adjacent attacker. The gas spreads and can hurt you as well.',
    'zh-Hans': '可能在贴身攻击者脚下放出毒气。毒气会扩散，也会伤到你。',
    rules: {
      files: ['logic/items/armor/glyphs/Stench.ts', 'logic/actors/blobs/ToxicGas.ts'],
      digest: '29c3b1562dab',
    },
  },
  viscosity: {
    en: 'May hold back the damage of a hit and deal it to you later, {n} point per turn. It adds up.',
    'zh-Hans': '可能把这一击的伤害延后，之后每回合扣 {n} 点，可以累积。',
    rules: { files: ['logic/items/armor/glyphs/Viscosity.ts'], digest: '138ccd906665' },
  },
  orange: { en: 'orange', 'zh-Hans': '橙色' },
  indigo: { en: 'dark violet', 'zh-Hans': '深紫色' },
  black: { en: 'black', 'zh-Hans': '黑色' },
  gold: { en: 'yellow', 'zh-Hans': '黄色' },
  darkRed: { en: 'dark red', 'zh-Hans': '暗红色' },
  blue: { en: 'blue', 'zh-Hans': '蓝色' },
  darkGrey: { en: 'dark grey', 'zh-Hans': '深灰色' },
  brightGreen: { en: 'bright green', 'zh-Hans': '亮绿色' },
  dustyPink: { en: 'dusty pink', 'zh-Hans': '灰粉色' },
  white: { en: 'white', 'zh-Hans': '白色' },
  pink: { en: 'pink', 'zh-Hans': '粉色' },
  deepBlue: { en: 'deep blue', 'zh-Hans': '深蓝色' },
  beige: { en: 'beige', 'zh-Hans': '米色' },
  skyBlue: { en: 'sky blue', 'zh-Hans': '天蓝色' },
  red: { en: 'red', 'zh-Hans': '红色' },
  green: { en: 'green', 'zh-Hans': '绿色' },
  purple: { en: 'purple', 'zh-Hans': '紫色' },
  lightBlue: { en: 'light blue', 'zh-Hans': '浅蓝色' },
  darkGreen: { en: 'dark green', 'zh-Hans': '暗绿色' },
} satisfies Draft;
