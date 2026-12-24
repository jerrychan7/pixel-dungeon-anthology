// 附魔和刻印页新写的文字。

import type { Draft } from '../core/draft-format';

export const draft = {
  intro: {
    en: 'Enchantments are on weapons and can take effect when you hit. Glyphs are on armor and can take effect when you are hit. An item holds one at a time.',
    'zh-Hans':
      '附魔在武器上，打中时可能发动；刻印在护甲上，挨打时可能发动。一件装备同时只能有一个。',
    rules: {
      files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
      digest: '6c53d538a322',
    },
  },
  sources: {
    en: 'Sources: reading {scroll} puts one on a melee weapon, {boomerang} or armor, replacing the current one with a different one; it also removes a curse and repairs the item fully. A melee weapon or armor you find may already have one (weapon: {weapon}, armor: {armor}). The weapon held by the {statue} is always enchanted.',
    'zh-Hans':
      '来源：阅读{scroll}可以给近战武器、{boomerang}或护甲加上一个，已经有的话换成另一种，同时解除诅咒、修满耐久。捡到的近战武器和护甲可能自带（武器：{weapon}，护甲：{armor}）。{statue}拿的武器一定带附魔。',
    rules: {
      files: [
        'logic/items/weapon/Weapon.ts',
        'logic/items/armor/Armor.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/actors/mobs/Statue.ts',
        'logic/items/scrolls/ScrollOfEnchantment.ts',
        'logic/items/bag-mode.ts',
      ],
      digest: '5b5fda518017',
    },
  },
  price: {
    en: 'An enchanted melee weapon, or inscribed armor other than class armor, is worth {percent} more.',
    'zh-Hans': '带附魔的近战武器、带刻印的普通护甲价钱多 {percent}。',
    rules: {
      files: [
        'logic/items/armor/Armor.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/items/armor/ClassArmor.ts',
      ],
      digest: 'ab91aacc6ea7',
    },
  },
  broken: {
    en: 'A level below zero counts as zero for the chances and effects, and so does a broken item.',
    'zh-Hans': '算概率和效果时，负的强化等级按零级算，损坏的装备也按零级算。',
    rules: {
      files: ['logic/items/Item.ts', 'logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
      digest: '3fb45d2b291e',
    },
  },
  lossTitle: { en: 'Upgrading can remove it', 'zh-Hans': '升级可能去掉附魔和刻印' },
  loss: {
    en: 'Upgrading with {scroll} or by the {smith} may remove the enchantment or glyph. The column is the level before the upgrade.',
    'zh-Hans': '用{scroll}或由{smith}升级时，附魔和刻印可能消失。列是升级前的等级。',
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
  blockTitle: { en: 'Inscribed armor blocks more', 'zh-Hans': '有刻印的护甲减伤更高' },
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
  rooted: { en: '{roots} (turns)', 'zh-Hans': '{roots}回合' },
  shield: { en: 'Damage absorbed', 'zh-Hans': '可吸收伤害' },
  attackerCharmed: { en: 'Attacker: {charm}', 'zh-Hans': '攻击者{charm}' },
  youCharmed: { en: 'You: {charm}', 'zh-Hans': '你{charm}' },
  attackerFrozen: { en: 'Attacker: {freeze}', 'zh-Hans': '攻击者{freeze}' },
  youBurn: { en: 'You: {burn}', 'zh-Hans': '你{burn}' },
  goldPerHit: { en: 'Gold spent per hit taken', 'zh-Hans': '每次挨打花的金币' },
  onAttacker: { en: 'On the attacker', 'zh-Hans': '挂在攻击者身上' },
  onWearer: { en: 'On the wearer', 'zh-Hans': '挂在穿戴者身上' },
  whenHeroHit: { en: 'When a {statue} uses it against you', 'zh-Hans': '{statue}拿着它打你时' },
  fire: {
    en: 'Deals extra fire damage and may apply {burn} to the target.',
    'zh-Hans': '造成额外的火焰伤害，还可能让目标{burn}。',
    rules: { files: ['logic/items/weapon/enchantments/Fire.ts'], digest: '944ef88a76f7' },
  },
  poison: {
    en: 'Applies {poison} to the target. It takes damage every turn. Applying it again restarts the timer; it does not add up.',
    'zh-Hans': '让目标{poison}，之后每回合掉血。再次发动时重新计时，不叠加。',
    rules: {
      files: ['logic/items/weapon/enchantments/Poison.ts', 'logic/actors/buffs/Poison.ts'],
      digest: '70ad0ded7ba0',
    },
  },
  death: {
    en: 'Tries to kill the target at once. Enemies that resist take a random amount of damage, from nothing up to their current health, instead; immune ones take none. A {statue} holding it can kill you outright too.',
    'zh-Hans':
      '尝试直接杀死目标。有抗性的敌人改为受到一次随机伤害（从零到它当前的生命），免疫的不受伤害。{statue}拿着它打你时，也可能直接杀死你。',
    rules: {
      files: [
        'logic/items/weapon/enchantments/Death.ts',
        'logic/actors/Char.ts',
        'logic/actors/mobs/Statue.ts',
      ],
      digest: '35865dfd81d5',
    },
  },
  paralysis: {
    en: 'Applies {paralysis} to the target. Taking damage can end it early.',
    'zh-Hans': '让目标{paralysis}。受到伤害可能让它提前结束。',
    rules: {
      files: ['logic/items/weapon/enchantments/Paralysis.ts', 'logic/actors/Char.ts'],
      digest: '287fafd3ac9b',
    },
  },
  slowness: {
    en: 'Applies {slow} to the target. The longer it has left, the slower the target.',
    'zh-Hans': '让目标{slow}。剩余时间越长，动作越慢。',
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
    en: 'Lightning hits the target for extra damage, less than half of the hit (at least one). It then jumps to characters next to it, friend or foe. Each jolt is at least half of the one before but smaller than it, so the chain runs out. It never jumps back to the attacker. Damage in water is doubled.',
    'zh-Hans':
      '闪电对目标追加伤害，不到这一击的一半（至少一点），再跳到旁边的角色身上（不分敌我）。每一跳不少于上一跳的一半、但比上一跳小，所以连锁会停下来。不会跳回攻击者身上。站在水里伤害加倍。',
    rules: {
      files: ['logic/items/weapon/enchantments/Shock.ts'],
      digest: '5d82d87c73bf',
    },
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
    en: 'Applies {fear} so the target flees; each time adds {terror} turns. Damaging it while less than {terror} turns are left always ends it; with {terror} or more left it stays. When a {statue} uses it against you, it applies {dizzy} instead, {vertigo} turns each time.',
    'zh-Hans':
      '让目标{fear}逃跑，每次发动增加 {terror} 回合。剩余不到 {terror} 回合时再受伤，一定解除；剩余 {terror} 回合或更多时不会解除。{statue}拿着它打你时改为让你{dizzy}，每次增加 {vertigo} 回合。',
    rules: {
      files: [
        'logic/items/weapon/enchantments/Horror.ts',
        'logic/actors/buffs/Terror.ts',
        'logic/actors/mobs/Statue.ts',
      ],
      digest: 'af2550a70e31',
    },
  },
  luck: {
    en: 'Rolls your damage again, once more than the upgrade level. Each reroll is lowered by its number (the first by one, the second by two, and so on) and the best result counts. Rerolls are not reduced by the target’s armor, so armored targets gain more, and a better weapon gains more.',
    'zh-Hans':
      '重新掷伤害，次数比强化等级多一次，第几次重掷就减几点，取最好的结果。重掷的伤害不扣目标护甲，所以打有护甲的目标收益更大，武器越好加得越多。',
    rules: {
      files: ['logic/items/weapon/enchantments/Luck.ts', 'logic/actors/Char.ts'],
      digest: '22ba8cff8b7c',
    },
  },
  tempering: {
    en: 'Every hit restores durability ({restored} point), so a weapon that still works does not wear down to breaking. It does not mend a broken one.',
    'zh-Hans': '每次打中都修复耐久（{restored} 点），还没坏的武器不会被磨坏。已经损坏的修不回来。',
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
    en: 'An adjacent attacker may get {charm}, and you get it from them too. While it lasts, neither side can attack the one who caused it. Applying it again adds to the time left. The chance stops rising at {level}.',
    'zh-Hans':
      '贴身攻击你的角色可能被{charm}，你也会被它{charm}。持续期间不能攻击让自己中招的一方。再次发动时时间累加。强化到 {level} 以后概率不再提高。',
    rules: {
      files: ['logic/items/armor/glyphs/Affection.ts'],
      digest: 'd133e3df9cb0',
    },
  },
  antiEntropy: {
    en: 'May apply {freeze} to an adjacent attacker and {burn} to you. Damaging the frozen attacker thaws it.',
    'zh-Hans': '可能让贴身的攻击者{freeze}，同时让你{burn}。打攻击者会让它解冻。',
    rules: {
      files: ['logic/items/armor/glyphs/AntiEntropy.ts', 'logic/actors/Char.ts'],
      digest: '0c396348e5cc',
    },
  },
  autoRepair: {
    en: 'Every hit you take spends gold and restores one point of durability; the same hit then wears the armor as usual, so in effect the armor stops wearing down. A broken one is not mended. You pay even when the armor is undamaged, and on armor that was never upgraded or is degraded, which does not wear at all. Without enough gold nothing happens.',
    'zh-Hans':
      '每次挨打花金币修复一点耐久，随后这一下照常磨损，所以实际作用是护甲不再越打越破；已经损坏的修不回来。护甲完好时也照样花钱；没强化过或被降级的护甲本来就不磨损，钱白花。金币不够时不发动。',
    rules: {
      files: [
        'logic/items/armor/glyphs/AutoRepair.ts',
        'logic/items/armor/Armor.ts',
        'logic/items/Item.ts',
      ],
      digest: '41bd514eb4cf',
    },
  },
  bounce: {
    en: 'May push an adjacent attacker one tile away, if the tile behind it is free. Traps and chasms count as free, so the attacker can set off a trap or fall (flying ones do not fall).',
    'zh-Hans':
      '可能把贴身的攻击者推开一格（身后有空位时）。陷阱和深渊也算空位，敌人可能踩中陷阱或掉下深渊（会飞的不会掉）。',
    rules: {
      files: [
        'logic/items/armor/glyphs/Bounce.ts',
        'logic/levels/Level.ts',
        'logic/levels/Terrain.ts',
      ],
      digest: '8a009b22c608',
    },
  },
  displacement: {
    en: 'May teleport you to a random free tile in sight. The more free floor you can see, the more likely it works. Does nothing on boss floors.',
    'zh-Hans':
      '可能把你随机传送到视野内的一个空格。视野里的空地越多，越容易传送成功。首领层不发动。',
    rules: {
      files: ['logic/items/armor/glyphs/Displacement.ts'],
      digest: '221b028f8fde',
    },
  },
  entanglement: {
    en: 'May apply {roots} to you and give you {shield}, which absorbs damage from ordinary attacks until you move. It does not stop gas, fire or magic, nor the hit that set it off. Higher levels root you for less time. While flying you are not rooted.',
    'zh-Hans':
      '可能让你被{roots}在原地，同时给你{shield}，在你移动之前替你挡普通攻击的伤害。毒气、火和法术不挡，触发它的那一击也不挡。等级越高缠绕越短。飞行时不会被缠住。',
    rules: {
      files: [
        'logic/items/armor/glyphs/Entanglement.ts',
        'logic/plants/Earthroot.ts',
        'logic/actors/buffs/Roots.ts',
        'logic/actors/hero/Hero.ts',
      ],
      digest: '6bfec4365446',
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
    en: 'If there is room, may create a {image} next to you, at the cost of up to {share} of your maximum health. This can kill you.',
    'zh-Hans': '身边有空位时可能造出你的{image}，代价是扣掉最多 {share} 生命上限的血量，可能致死。',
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
  rulesTitle: { en: 'General rules', 'zh-Hans': '通用规则' },
  higher: { en: 'At {level}:', 'zh-Hans': '{level} 时：' },
  glyphTrigger: {
    en: 'Glyphs react only to an enemy’s ordinary attack that lands. Traps, gas, fire and magic such as bolts and beams do not set them off.',
    'zh-Hans': '只有敌人打中你的普通攻击能让刻印发动。陷阱、毒气、火和法术射线之类的伤害不会。',
    rules: {
      files: [
        'logic/actors/Char.ts',
        'logic/actors/mobs/Warlock.ts',
        'logic/actors/mobs/Shaman.ts',
        'logic/actors/mobs/Eye.ts',
      ],
      digest: 'fa2ca0f4972d',
    },
  },
  weaponSelf: {
    en: 'The enchantment on your own weapon does not hurt you directly. A target set on fire on something flammable can still start a fire that burns you.',
    'zh-Hans':
      '自己手里武器的附魔不会直接伤到自己。但被点燃的目标站在可燃的地面上时会引起火，火能烧到你。',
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
        'logic/actors/buffs/Burning.ts',
      ],
      digest: 'f382bdc5a51f',
    },
  },
  instabilityScene: {
    en: 'Calculated for the {sword} with just enough strength, a target without armor, and you below full health: what {sword} hits can do decides how often some picks work, and at full health the leech pick never does.',
    'zh-Hans':
      '按力量刚好够用的{sword}、目标没有护甲、你没有满血计算：抽到的部分附魔发动多少次取决于武器打出的伤害，满血时抽到血饮不会发动。',
    rules: {
      files: [
        'logic/items/weapon/enchantments/Instability.ts',
        'logic/items/weapon/enchantments/Leech.ts',
        'logic/items/weapon/enchantments/Luck.ts',
      ],
      digest: '6aac0a7e0782',
    },
  },
  luckStrength: {
    en: 'The tables assume just enough strength for the weapon.',
    'zh-Hans': '下面几张表按力量刚好够用计算。',
  },
  luckBare: {
    en: '{sword} against a target without armor:',
    'zh-Hans': '{sword}打没有护甲的目标：',
  },
  luckArmored: {
    en: '{sword} against a target armored like a {foe} (blocks up to {n}):',
    'zh-Hans': '{sword}打护甲和{foe}一样的目标（最多挡 {n} 点）：',
  },
  frozenElemental: {
    en: 'Freezing a {elemental} also deals {damage} damage to it.',
    'zh-Hans': '冻住{elemental}时它还会受到 {damage} 点伤害。',
    rules: {
      files: ['logic/actors/mobs/Elemental.ts'],
      digest: '58dce37357e6',
    },
  },
  openCells: {
    en: '{cells} free tiles',
    'zh-Hans': '{cells} 格空地',
  },
  transmutation: {
    en: 'The Well of Transmutation turns an enchanted melee weapon (not the {sword}) into another one with a new random enchantment.',
    'zh-Hans': '蜕变之泉把带附魔的近战武器（{sword}除外）换成另一种武器，附魔随机重抽。',
    rules: {
      files: ['logic/actors/blobs/WaterOfTransmutation.ts', 'logic/items/weapon/Weapon.ts'],
      digest: '84ed795935f4',
    },
  },
  lossExcept: {
    en: 'Reading {scroll} on a broken item only repairs it: no level and no loss. Reforging another melee weapon with the {sword} always keeps the enchantment.',
    'zh-Hans':
      '对已经损坏的装备阅读{scroll}只会修好它：不升级，也不会丢。用{sword}重铸别的近战武器一定保留附魔。',
    rules: {
      files: [
        'logic/items/scrolls/ScrollOfUpgrade.ts',
        'logic/items/weapon/melee/ShortSword.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
      ],
      digest: 'eef844ec4399',
    },
  },
  classLevel: {
    en: 'Class armor keeps neither the level of the armor it was made from nor can it be upgraded, so its glyph always works as in the {level} column.',
    'zh-Hans':
      '职业护甲不保留原护甲的强化等级，也不能强化，它上面的刻印总是按表中 {level} 那一列计算。',
    rules: {
      files: ['logic/items/armor/ClassArmor.ts', 'logic/items/Item.ts'],
      digest: 'd31b55ec83f7',
    },
  },
  glyphShare: {
    en: 'Picked at random, every glyph has the same share: {share}.',
    'zh-Hans': '随机时每种刻印抽中的比例相同：{share}。',
  },
  immuneAttacker: {
    en: 'No effect on these attackers (it can still affect you):',
    'zh-Hans': '这些攻击者不受影响（你仍可能中招）：',
  },
  durationTurns: {
    en: 'Duration (turns)',
    'zh-Hans': '持续回合',
  },
} satisfies Draft;
