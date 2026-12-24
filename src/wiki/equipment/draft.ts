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
const CLASS_ARMOR = {
  files: [
    'logic/items/armor/ClassArmor.ts',
    'logic/items/ArmorKit.ts',
    'logic/actors/mobs/King.ts',
  ],
  digest: '5ed9819444b9',
};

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
  quantity: { en: 'Found in bundles of', 'zh-Hans': '每堆数量' },
  each: { en: 'Sells for, each', 'zh-Hans': '单件卖价' },
  throwTime: { en: 'Turns per throw', 'zh-Hans': '每次投掷回合数' },
  onHit: { en: 'On a hit', 'zh-Hans': '命中时' },
  getTitle: { en: 'Where to get it', 'zh-Hans': '获得方式' },
  starts: { en: 'Starting item of', 'zh-Hans': '开局自带' },
  sold: { en: 'Floor {depth} shop: {price} gold', 'zh-Hans': '第 {depth} 层商店：{price} 金币' },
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
  incendiaryFire: {
    en: 'Starts a fire if the cell can burn.',
    'zh-Hans': '格子可燃时点起火。',
    rules: { files: ['logic/items/weapon/missiles/IncendiaryDart.ts'], digest: '070781a084d0' },
  },
  bleedingFromDamage: {
    en: 'Strength equals the damage of the hit.',
    'zh-Hans': '强度等于这一击造成的伤害。',
    rules: { files: ['logic/items/weapon/missiles/Tamahawk.ts'], digest: '8bcdb23440a1' },
  },
  soldSometimes: {
    en: 'Floor {depth} shop: {price} gold, stocked with a {chance} chance',
    'zh-Hans': '第 {depth} 层商店：{price} 金币，有 {chance} 的机会出售',
    rules: { files: ['logic/levels/painters/ShopPainter.ts'], digest: '0546eb970612' },
  },
  needsImp: {
    en: 'That shop exists only if you finished the quest of {imp} before first reaching the floor.',
    'zh-Hans': '要在第一次走到这一层以前完成{imp}的任务，这一层才有商店。',
    rules: {
      files: ['logic/levels/LastShopLevel.ts', 'logic/actors/mobs/npcs/Imp.ts'],
      digest: '72c347a38b20',
    },
  },
  thrownHeld: {
    en: 'Only the huntress and the rogue can wield thrown weapons. Used in melee, each hit uses one up, except for the boomerang.',
    'zh-Hans':
      '只有女猎手和盗贼能把投掷武器装备在手上。当近战武器用时，每打中一次用掉一个，回旋镖除外。',
    rules: {
      files: [
        'logic/items/weapon/missiles/MissileWeapon.ts',
        'logic/items/weapon/missiles/Boomerang.ts',
      ],
      digest: '70e30389f5cf',
    },
  },
  foundWeapon: {
    en: 'A randomly generated melee weapon may already be upgraded or degraded; a degraded one is cursed. About {special} are enchanted. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
    'zh-Hans':
      '随机生成的近战武器可能已经强化或劣化，劣化的带诅咒。约 {special} 带附魔。游戏每次随机两件，留下力量要求更接近你这时应有力量的那件。',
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
    en: 'Randomly generated armor may already be upgraded or degraded; a degraded piece is cursed. {special} carry a glyph. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
    'zh-Hans':
      '随机生成的护甲可能已经强化或劣化，劣化的带诅咒。{special} 带刻印。游戏每次随机两件，留下力量要求更接近你这时应有力量的那件。',
    rules: {
      files: ['logic/items/armor/Armor.ts', 'logic/items/Generator.ts'],
      digest: '73492314f851',
    },
  },
  ratKing: {
    en: 'Exception: the chests of {king} degrade weapons and armor further without adding a curse. These can be as low as level {lowest} and need not be cursed. Thrown weapons there come one at a time.',
    'zh-Hans':
      '例外：{king}房间箱子里的武器和护甲会被再降级，这一步不加诅咒，最低到 {lowest}，劣化的也可能没有诅咒。那里的投掷武器只有一个。',
    rules: { files: ['logic/levels/painters/RatKingPainter.ts'], digest: '8612bc8af054' },
  },
  statueWeapon: {
    en: 'The weapon dropped by {statue} is always enchanted, never cursed and never degraded.',
    'zh-Hans': '{statue}掉的武器一定带附魔，不带诅咒，也不劣化。',
    rules: { files: ['logic/actors/mobs/Statue.ts'], digest: 'f483d688f1ba' },
  },
  equipSpeed: {
    en: 'Changing armor takes longer when your movement is slowed, for example by armor that is too heavy.',
    'zh-Hans': '移动变慢时（例如护甲太重），穿脱护甲也更久。',
    rules: {
      files: ['logic/items/armor/Armor.ts', 'logic/actors/hero/Hero.ts'],
      digest: '16ae66af5395',
    },
  },
  equipTime: {
    en: 'Putting one on takes {one} turns; swapping it for the one in use takes {swap}.',
    'zh-Hans': '装备一件花 {one} 回合，把身上的换成另一件花 {swap} 回合。',
    rules: {
      files: [
        'logic/items/armor/Armor.ts',
        'logic/items/KindOfWeapon.ts',
        'logic/items/EquipableItem.ts',
      ],
      digest: 'c2603c8073cb',
    },
  },
  beforePick: {
    en: 'Chance of each level for one random candidate. Keeping one of two shifts the real odds a little.',
    'zh-Hans': '上表是单件随机时各等级的概率。二选一以后实际概率稍有偏移。',
    rules: {
      files: [
        'logic/items/armor/Armor.ts',
        'logic/items/weapon/Weapon.ts',
        'logic/items/Generator.ts',
      ],
      digest: '78a10c74f28b',
    },
  },
  repair: {
    en: 'Any upgrade restores full durability. On a broken item {upgrade} only repairs and adds no level.',
    'zh-Hans': '每次强化都会恢复全部耐久。{upgrade}用在损坏的装备上只修理，不加级。',
    rules: {
      files: ['logic/items/Item.ts', 'logic/items/scrolls/ScrollOfUpgrade.ts'],
      digest: '6940c9df5910',
    },
  },
  repairEnchant: {
    en: '{enchant} also repairs, but replaces the enchantment or glyph with a different one.',
    'zh-Hans': '{enchant}也能修理，但原有的附魔或刻印会换成另一种。',
    rules: {
      files: [
        'logic/items/scrolls/ScrollOfEnchantment.ts',
        'logic/items/weapon/Weapon.ts',
        'logic/items/armor/Armor.ts',
      ],
      digest: '8ae819e6b7e7',
    },
  },
  repairStone: {
    en: '{stone} repairs a weapon too, but you must pick a balance it does not already have.',
    'zh-Hans': '{stone}也能修理武器，但必须选一种和现在不同的配重。',
    rules: { files: ['logic/items/Weightstone.ts'], digest: '50a995eb9730' },
  },
  repairTempering: {
    en: '{tempering} restore one use on each hit.',
    'zh-Hans': '{tempering}每打中一次恢复一次耐久。',
    rules: { files: ['logic/items/weapon/enchantments/Tempering.ts'], digest: '616733a77864' },
  },
  repairAuto: {
    en: '{autoRepair} restore one use each time you are hit, for {gold} gold, the heavier the armor the more. Without enough gold nothing is repaired.',
    'zh-Hans':
      '{autoRepair}在你每次挨打时恢复一次耐久，收 {gold} 金币，护甲越重越贵；金币不够就不修。',
    rules: { files: ['logic/items/armor/glyphs/AutoRepair.ts'], digest: 'df7a6b4cb329' },
  },
  beyondHits: {
    en: 'Above {top}, each level takes away {step} more, down to {floor} from level {level}.',
    'zh-Hans': '{top} 以上每级再少 {step} 次，到 {level} 起固定为 {floor} 次。',
    rules: {
      files: ['logic/items/weapon/Weapon.ts', 'logic/items/armor/Armor.ts'],
      digest: '6c53d538a322',
    },
  },
  beyondWeapon: {
    en: 'Each level above {top}: strength need one lower, lowest damage up {min}, highest up {max}.',
    'zh-Hans': '{top} 以上每升一级：力量要求减一，伤害下限加 {min}，上限加 {max}。',
    rules: {
      files: [
        'logic/items/weapon/melee/MeleeWeapon.ts',
        'logic/items/weapon/missiles/Boomerang.ts',
      ],
      digest: 'e1d74ba52410',
    },
  },
  beyondArmor: {
    en: 'Each level above {top}: strength need one lower, {blocks} more damage blocked at most.',
    'zh-Hans': '{top} 以上每升一级：力量要求减一，减伤上限加 {blocks}。',
    rules: { files: ['logic/items/armor/Armor.ts'], digest: 'fcc87fb8f0b9' },
  },
  beyondPrice: {
    en: 'Sale price rises by {price} gold per level.',
    'zh-Hans': '卖价每级加 {price} 金币。',
    rules: { files: ['logic/items/Item.ts'], digest: '37d1e226207a' },
  },
  reforge: {
    en: '{sword} of level one or higher can be reforged: it is used up and another melee weapon gains a level, keeping its enchantment.',
    'zh-Hans': '强化过的{sword}可以重铸：短剑消失，另一件近战武器升一级，附魔保留。',
    rules: { files: ['logic/items/weapon/melee/ShortSword.ts'], digest: 'ece78d8e86c4' },
  },
  smith: {
    en: 'After you finish their quest, {smith} will merge two items of one kind, once. Both must be identified, uncursed and not degraded. The higher one gains a level and the other disappears. As with any upgrade, its enchantment or glyph may be lost.',
    'zh-Hans':
      '完成任务以后，{smith}可以把两件同种装备合成一次。两件都要鉴定过、没有诅咒、没有劣化。等级高的那件升一级，另一件消失。和普通强化一样，附魔或刻印可能丢失。',
    rules: { files: ['logic/actors/mobs/npcs/Blacksmith.ts'], digest: '55f1a548e05a' },
  },
  classWorn: {
    en: 'The ability works only while the armor is worn. The damage it blocks was fixed when it was made.',
    'zh-Hans': '技能只有穿在身上时能用。减伤在制作时就固定了。',
    rules: { files: ['logic/items/armor/ClassArmor.ts'], digest: '9425f5a26ff5' },
  },
  classNpc: {
    en: 'Abilities also hit characters who are not enemies. A {shopkeeper} hit this way flees, and all goods for sale vanish.',
    'zh-Hans': '技能也会波及不是敌人的角色。{shopkeeper}被波及就会逃走，在卖的货物全部消失。',
    rules: {
      files: [
        'logic/actors/mobs/npcs/Shopkeeper.ts',
        'logic/items/armor/WarriorArmor.ts',
        'logic/items/armor/MageArmor.ts',
        'logic/items/armor/RogueArmor.ts',
        'logic/items/armor/HuntressArmor.ts',
      ],
      digest: '958efb794f11',
    },
  },
  healthCost: {
    en: 'Using the ability costs a third of your current health and needs at least {minimum} health.',
    'zh-Hans': '发动技能消耗当前生命的三分之一，生命至少要有 {minimum}。',
    rules: {
      files: [
        'logic/items/armor/ClassArmor.ts',
        'logic/items/armor/WarriorArmor.ts',
        'logic/items/armor/MageArmor.ts',
        'logic/items/armor/RogueArmor.ts',
        'logic/items/armor/HuntressArmor.ts',
      ],
      digest: '4f42ee366b59',
    },
  },
  warriorArmor: {
    en: 'Heroic leap: jump to a chosen cell. Everyone next to the landing spot gets {paralysis} for {turns} turns. A {berserker} whose health is left at {share}% or less gets {fury}.',
    'zh-Hans':
      '英勇之跃：跳向选定的格子，落点旁边的所有角色{paralysis} {turns} 回合。{berserker}跳完后生命不超过上限的 {share}% 时进入{fury}。',
    rules: {
      files: ['logic/items/armor/WarriorArmor.ts', 'logic/actors/buffs/Fury.ts'],
      digest: 'dfca9cc8040e',
    },
  },
  mageArmor: {
    en: 'Molten earth: everyone in sight gets {burning}, and {roots} for {turns} turns.',
    'zh-Hans': '熔岩之怒：视野里的所有角色{burning}，并且{roots} {turns} 回合。',
    rules: { files: ['logic/items/armor/MageArmor.ts'], digest: '114dd38db31d' },
  },
  rogueArmor: {
    en: 'Smoke bomb: jump to a free cell in sight. Everyone you could see gets {blindness} for {turns} turns, and enemies lose track of you.',
    'zh-Hans':
      '烟幕爆炸：瞬移到视野里的一个空格。原来看得见的角色{blindness} {turns} 回合，敌人丢掉你的踪迹。',
    rules: { files: ['logic/items/armor/RogueArmor.ts'], digest: '8c4f1713bc2d' },
  },
  huntressArmor: {
    en: 'Spectral blades: attack everyone in sight with the weapon in your hand, in the time of one attack.',
    'zh-Hans': '灵魂飞刃：用手里的武器攻击视野里的每个角色，只花一次攻击的时间。',
    rules: { files: ['logic/items/armor/HuntressArmor.ts'], digest: 'a5cea1d2b635' },
  },
  onEmptyCell: { en: 'Thrown at an empty cell', 'zh-Hans': '掷到空格时' },
  lasts: { en: '{status}: {turns} turns', 'zh-Hans': '{status} {turns} 回合' },
  bleeds: {
    en: '{status}, starting at the damage dealt',
    'zh-Hans': '{status}，起始强度等于这一击的伤害',
  },
  furyCondition: {
    en: 'Berserker only, when the leap leaves health low enough.',
    'zh-Hans': '只对狂战士，且跳跃后生命足够低时。',
    rules: {
      files: ['logic/items/armor/WarriorArmor.ts', 'logic/actors/buffs/Fury.ts'],
      digest: 'dfca9cc8040e',
    },
  },
} satisfies Draft;
