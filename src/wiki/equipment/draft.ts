// 武器和护甲两页新写的文字。

import type { Draft } from '../core/draft-format';

const WEAPON = {
  files: ['logic/items/weapon/Weapon.ts', 'logic/items/Item.ts'],
  digest: '6df0554bf2de',
};
const ARMOR = {
  files: ['logic/items/armor/Armor.ts', 'logic/actors/hero/Hero.ts'],
  digest: '16ae66af5395',
};
const HERO = {
  files: ['logic/items/weapon/Weapon.ts', 'logic/actors/hero/Hero.ts'],
  digest: '5508dea06ecd',
};
const CLASS_ARMOR = { files: ['logic/items/armor/ClassArmor.ts'], digest: '9425f5a26ff5' };

export const draft = {
  // 小标题和表头
  strengthTitle: { en: 'Strength need', 'zh-Hans': '力量要求' },
  upgradeTitle: { en: 'Upgrades', 'zh-Hans': '强化' },
  wearTitle: { en: 'Durability', 'zh-Hans': '耐久' },
  foundTitle: { en: 'Random finds', 'zh-Hans': '捡到的装备' },
  changeTitle: { en: 'Changing a weapon', 'zh-Hans': '改造武器' },
  thrownTitle: { en: 'Thrown weapons', 'zh-Hans': '投掷武器' },
  classTitle: { en: 'Class armor', 'zh-Hans': '职业护甲' },
  missing: { en: 'Strength short by', 'zh-Hans': '力量不足' },
  accuracy: { en: 'Accuracy', 'zh-Hans': '命中' },
  attackTime: { en: 'Turns per attack', 'zh-Hans': '每次攻击回合数' },
  timeFactor: { en: 'Attack time', 'zh-Hans': '攻击耗时' },
  dodge: { en: 'Dodging', 'zh-Hans': '闪避能力' },
  moveSpeed: { en: 'Movement speed', 'zh-Hans': '移动速度' },
  spare: { en: 'Spare strength', 'zh-Hans': '多出的力量' },
  extraDamage: { en: 'Extra damage per hit', 'zh-Hans': '每击额外伤害' },
  upTo: { en: 'up to {n}', 'zh-Hans': '最多 {n}' },
  fromLevel: { en: 'Level before upgrading', 'zh-Hans': '升级前的等级' },
  loseChance: { en: 'Chance to lose it', 'zh-Hans': '丢掉的概率' },
  strengthNeed: { en: 'Strength need', 'zh-Hans': '力量要求' },
  hits: { en: 'Hits before breaking', 'zh-Hans': '几次后损坏' },
  blocks: { en: 'Damage blocked per hit', 'zh-Hans': '每次减伤' },
  blocksGlyph: { en: 'With a glyph', 'zh-Hans': '带刻印时' },
  broken: { en: 'When broken', 'zh-Hans': '损坏后' },
  quantity: { en: 'Found in bundles of', 'zh-Hans': '每堆数量' },
  each: { en: 'Sells for, each', 'zh-Hans': '单件卖价' },
  throwTime: { en: 'Turns per throw', 'zh-Hans': '每次投掷回合数' },
  onHit: { en: 'On a hit', 'zh-Hans': '命中时' },
  getTitle: { en: 'Where to get it', 'zh-Hans': '获得方式' },
  starts: { en: 'Starting item of', 'zh-Hans': '开局自带' },
  sold: { en: 'Floor {depth} shop: {price} gold', 'zh-Hans': '第 {depth} 层商店：{price} 金币' },
  soldSometimes: {
    en: 'Floor {depth} shop, only in some games: {price} gold',
    'zh-Hans': '第 {depth} 层商店，不是每局都卖：{price} 金币',
  },
  randomFind: {
    en: 'Can turn up as a random weapon in the dungeon.',
    'zh-Hans': '会作为随机武器出现在地牢里。',
    rules: { files: ['content/item-chances.ts'], digest: 'c2b8cb371bc4' },
  },
  randomArmor: {
    en: 'Can turn up as random armor in the dungeon.',
    'zh-Hans': '会作为随机护甲出现在地牢里。',
    rules: { files: ['content/item-chances.ts'], digest: 'c2b8cb371bc4' },
  },
  rooms: { en: 'Rooms', 'zh-Hans': '所在房间' },
  floors: { en: 'floors {list}', 'zh-Hans': '{list} 层' },
  warrior: { en: 'Warrior', 'zh-Hans': '战士' },
  mage: { en: 'Mage', 'zh-Hans': '法师' },
  rogue: { en: 'Rogue', 'zh-Hans': '盗贼' },
  huntress: { en: 'Huntress', 'zh-Hans': '女猎手' },
  source: { en: 'Made from', 'zh-Hans': '原护甲' },
  madeCell: { en: 'need {str}, blocks {blocks}', 'zh-Hans': '力量 {str}，减伤 {blocks}' },

  // 规则
  weaponShort: {
    en: 'A weapon that needs more strength than you have hits less often and attacks more slowly.',
    'zh-Hans': '力量达不到武器要求时，命中变低，攻击变慢。',
    rules: HERO,
  },
  weaponSpare: {
    en: 'Spare strength adds random damage to melee hits. The huntress gets it on thrown hits instead, not on melee ones.',
    'zh-Hans': '力量超出要求时，近战每次命中随机多造成一些伤害。女猎手的加成在投掷上，近战没有。',
    rules: HERO,
  },
  thrownNeed: {
    en: 'When throwing, the warrior needs {warrior} more strength than shown for full accuracy. The huntress needs {huntress} less for accuracy and {speed} less for speed.',
    'zh-Hans':
      '投掷时，战士要比标出的力量多 {warrior} 点才有完整命中。女猎手的命中要求少 {huntress} 点，速度要求少 {speed} 点。',
    rules: HERO,
  },
  adjacent: {
    en: 'Throwing at an adjacent enemy has {factor} of the usual accuracy.',
    'zh-Hans': '向紧挨着的敌人投掷，命中只有平时的 {factor}。',
    rules: HERO,
  },
  thrownLoss: {
    en: 'A thrown weapon that hits is used up. One that misses lands on the floor and can be picked up. The boomerang comes back either way.',
    'zh-Hans': '投掷武器打中敌人就消耗掉；没打中会落在地上，可以捡回。回旋镖无论中不中都飞回来。',
    rules: {
      files: [
        'logic/items/weapon/missiles/MissileWeapon.ts',
        'logic/items/weapon/missiles/Boomerang.ts',
      ],
      digest: '70e30389f5cf',
    },
  },
  thrownHeld: {
    en: 'Only the huntress and the rogue can wield thrown weapons. Used in melee, each hit uses one up.',
    'zh-Hans': '只有女猎手和盗贼能把投掷武器装备在手上。当近战武器用时，每打中一次用掉一个。',
    rules: {
      files: ['logic/items/weapon/missiles/MissileWeapon.ts'],
      digest: '1fec71b06e22',
    },
  },
  upgradeWeapon: {
    en: 'Each upgrade of a melee weapon lowers its strength need by one and raises its damage. A degraded one needs more strength and does less.',
    'zh-Hans': '近战武器每强化一级，力量要求减一，伤害提高。劣化的要求更高，伤害更低。',
    rules: { files: ['logic/items/weapon/melee/MeleeWeapon.ts'], digest: 'b1460957b7f9' },
  },
  upgradeArmorText: {
    en: 'Each upgrade of armor lowers its strength need by one and lets it block more.',
    'zh-Hans': '护甲每强化一级，力量要求减一，能挡的伤害更多。',
    rules: ARMOR,
  },
  losesEnchantment: {
    en: 'Upgrading an enchanted weapon can remove the enchantment. The higher the level, the more likely.',
    'zh-Hans': '给带附魔的武器升级可能让附魔消失，原来的等级越高越容易。',
    rules: WEAPON,
  },
  losesGlyph: {
    en: 'Upgrading inscribed armor can remove the glyph. The higher the level, the more likely.',
    'zh-Hans': '给带刻印的护甲升级可能让刻印消失，原来的等级越高越容易。',
    rules: ARMOR,
  },
  wear: {
    en: 'Only upgraded equipment wears out. Items at level zero or below never break. Every hit you land with an upgraded weapon, and every hit you take in upgraded armor, uses it once. The game warns you when it is close to breaking.',
    'zh-Hans':
      '只有强化过的装备会磨损，零级和劣化的永远不坏。强化过的武器每打中一次、护甲每挨一次打，消耗一次。快损坏时游戏会提醒。',
    rules: WEAPON,
  },
  brokenEffect: {
    en: 'A broken item fights like a level zero one. Its strength need stays as it was, and it sells for half.',
    'zh-Hans': '损坏的装备效果退回零级，力量要求不变，卖价减半。',
    rules: WEAPON,
  },
  repair: {
    en: 'Any upgrade restores full durability. To repair: {upgrade} (on a broken item it only repairs) or {enchant}. A weapon can also be repaired with {stone}. {tempering} and {autoRepair} restore it bit by bit.',
    'zh-Hans':
      '每次强化都会恢复全部耐久。修理办法：{upgrade}（用在损坏的装备上只修理，不加级）或{enchant}。武器还可以用{stone}。{tempering}和{autoRepair}能一点一点地恢复。',
    rules: {
      files: [
        'logic/items/scrolls/ScrollOfUpgrade.ts',
        'logic/items/scrolls/ScrollOfEnchantment.ts',
        'logic/items/Weightstone.ts',
        'logic/items/weapon/enchantments/Tempering.ts',
        'logic/items/armor/glyphs/AutoRepair.ts',
      ],
      digest: '1aed08679d18',
    },
  },
  foundWeapon: {
    en: 'A melee weapon found in the dungeon may be anywhere from level {min} to {max}. Degraded ones are cursed. About {special} are enchanted. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
    'zh-Hans':
      '捡到的近战武器等级在 {min} 到 {max} 之间，劣化的都带诅咒，约 {special} 带附魔。游戏每次随机两件，留下力量要求更接近你这时应有力量的那件。',
    rules: {
      files: [
        'logic/items/weapon/Weapon.ts',
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/items/Generator.ts',
      ],
      digest: 'eb93c789cf2e',
    },
  },
  foundArmor: {
    en: 'Armor found in the dungeon may be anywhere from level {min} to {max}. Degraded pieces are cursed. {special} carry a glyph. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
    'zh-Hans':
      '捡到的护甲等级在 {min} 到 {max} 之间，劣化的都带诅咒，{special} 带刻印。游戏每次随机两件，留下力量要求更接近你这时应有力量的那件。',
    rules: {
      files: ['logic/items/armor/Armor.ts', 'logic/items/Generator.ts'],
      digest: '73492314f851',
    },
  },
  identifyWeapon: {
    en: 'The level of an unidentified weapon becomes known after {hits} hits.',
    'zh-Hans': '未鉴定的武器打中 {hits} 次后知道等级。',
    rules: WEAPON,
  },
  identifyArmor: {
    en: 'The level of unidentified armor becomes known after you are hit {hits} times in it.',
    'zh-Hans': '未鉴定的护甲穿着挨打 {hits} 次后知道等级。',
    rules: ARMOR,
  },
  cursed: {
    en: 'A cursed item cannot be taken off, and sells for half once you know it is cursed.',
    'zh-Hans': '带诅咒的装备脱不下来；知道它带诅咒以后，卖价减半。',
    rules: {
      files: ['logic/items/EquipableItem.ts', 'logic/items/Item.ts'],
      digest: '319ae18d7a4f',
    },
  },
  enchantedPrice: {
    en: 'An enchanted weapon or inscribed armor sells for {factor} of the listed price.',
    'zh-Hans': '带附魔的武器、带刻印的护甲，卖价是表中价格的 {factor}。',
    rules: {
      files: ['logic/items/weapon/melee/MeleeWeapon.ts', 'logic/items/armor/Armor.ts'],
      digest: 'cc4781b8e8c8',
    },
  },
  shopRule: {
    en: 'Sale prices are for an item that is not cursed. Shops charge more the deeper they are.',
    'zh-Hans': '卖价按不带诅咒算。商店越深卖得越贵。',
    rules: { files: ['logic/items/trade.ts'], digest: '6adb75c3d0f2' },
  },
  stone: {
    en: '{stone} balances a weapon one way or the other: for speed, attacks take {time} of the usual time; for accuracy, accuracy is {accuracy}.',
    'zh-Hans':
      '{stone}可以给武器配重：偏重速度时，攻击耗时变为 {time}；偏重命中时，命中变为 {accuracy}。',
    rules: {
      files: ['logic/items/Weightstone.ts', 'logic/items/weapon/Weapon.ts'],
      digest: '424e48626acf',
    },
  },
  reforge: {
    en: '{sword} of level one or higher can be reforged: it is used up and another melee weapon gains a level, keeping its enchantment. {smith} can merge two items of one kind into one with an extra level.',
    'zh-Hans':
      '强化过的{sword}可以重铸：短剑消失，另一件近战武器升一级，附魔保留。{smith}能把两件同种装备合成一件并加一级。',
    rules: {
      files: ['logic/items/weapon/melee/ShortSword.ts', 'logic/actors/mobs/npcs/Blacksmith.ts'],
      digest: '1a196e3120ff',
    },
  },
  rogueSpare: {
    en: 'For a rogue, each point of spare strength helps dodging as much as {levels} level-up.',
    'zh-Hans': '盗贼每多出一点力量，闪避能力的提升相当于升 {levels} 级。',
    rules: ARMOR,
  },
  armorShort: {
    en: 'Armor that needs more strength than you have makes you dodge worse and move more slowly.',
    'zh-Hans': '力量达不到护甲要求时，闪避变差，移动变慢。',
    rules: ARMOR,
  },
  classMade: {
    en: 'Class armor is made by using {kit}, dropped by {king}, on any armor. It keeps that armor’s strength need, damage blocking and glyph as they are at that moment.',
    'zh-Hans':
      '对任意护甲使用{king}掉落的{kit}，就得到职业护甲。它照搬原护甲当时的力量要求、减伤和刻印。',
    rules: CLASS_ARMOR,
  },
  classFixed: {
    en: 'It cannot be upgraded afterwards, never wears out and has no sale price. Only the matching class can wear it.',
    'zh-Hans': '做好以后不能再强化，不会磨损，没有卖价。只有对应的职业能穿。',
    rules: CLASS_ARMOR,
  },
  healthCost: {
    en: 'Using the ability costs {cost} of your current health and needs at least {minimum} health.',
    'zh-Hans': '发动技能消耗当前生命的 {cost}，生命至少要有 {minimum}。',
    rules: CLASS_ARMOR,
  },
  warriorArmor: {
    en: 'Heroic leap: jump to a chosen cell. Enemies next to the landing spot are paralysed for {turns} turns. A berserker left low on health by the cost becomes furious.',
    'zh-Hans':
      '英勇跳跃：跳向选定的格子，落点旁边的敌人麻痹 {turns} 回合。狂战士如果因为消耗而生命过低，会进入狂怒。',
    rules: { files: ['logic/items/armor/WarriorArmor.ts'], digest: '9598ac50c97a' },
  },
  mageArmor: {
    en: 'Every enemy in sight catches fire and is rooted for {turns} turns.',
    'zh-Hans': '视野里的所有敌人着火，并缠绕 {turns} 回合。',
    rules: { files: ['logic/items/armor/MageArmor.ts'], digest: '114dd38db31d' },
  },
  rogueArmor: {
    en: 'Jump to a free cell in sight. Every enemy you could see is blinded for {turns} turns and loses track of you.',
    'zh-Hans': '瞬移到视野里的一个空格。你原来看得见的敌人失明 {turns} 回合，并丢掉你的踪迹。',
    rules: { files: ['logic/items/armor/RogueArmor.ts'], digest: '8c4f1713bc2d' },
  },
  huntressArmor: {
    en: 'Spectral blades: attack every enemy in sight with the weapon in your hand, in the time of one attack.',
    'zh-Hans': '幻影刀刃：用手里的武器攻击视野里的每个敌人，只花一次攻击的时间。',
    rules: { files: ['logic/items/armor/HuntressArmor.ts'], digest: 'a5cea1d2b635' },
  },
  incendiaryFire: {
    en: 'Thrown at an empty flammable cell, it starts a fire there.',
    'zh-Hans': '掷到空着的可燃格子上会点起火。',
    rules: { files: ['logic/items/weapon/missiles/IncendiaryDart.ts'], digest: '070781a084d0' },
  },
  paralyses: { en: 'Paralyses for {turns} turns', 'zh-Hans': '麻痹 {turns} 回合' },
  cripples: { en: 'Cripples for {turns} turns', 'zh-Hans': '致残 {turns} 回合' },
  burns: { en: 'Sets on fire for {turns} turns', 'zh-Hans': '使目标燃烧 {turns} 回合' },
  bleeds: {
    en: 'Causes bleeding, starting at the damage dealt',
    'zh-Hans': '使目标流血，起始强度等于这一击的伤害',
  },
  bleedingFromDamage: {
    en: 'Strength equals the damage of the hit.',
    'zh-Hans': '强度等于这一击造成的伤害。',
    rules: { files: ['logic/items/weapon/missiles/Tamahawk.ts'], digest: '8bcdb23440a1' },
  },
  furyCondition: {
    en: 'Berserker only, when the leap leaves health low enough.',
    'zh-Hans': '只对狂战士，且跳跃后生命足够低时。',
    rules: { files: ['logic/items/armor/WarriorArmor.ts'], digest: '9598ac50c97a' },
  },
} satisfies Draft;
