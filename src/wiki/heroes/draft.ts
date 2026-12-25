// 英雄页新写的句子。游戏自己的职业特性、专精说明和物品名直接向游戏对象取。

import type { Draft, DraftEntry } from '../core/draft-format';
import { draft as equipment } from '../equipment/draft';
import { draft as miscItems } from '../misc-items/draft';

const rule = (en: string, zh: string, digest: string, files: readonly string[]): DraftEntry => ({
  en,
  'zh-Hans': zh,
  rules: { files, digest },
});
const label = (en: string, zh: string): DraftEntry => ({ en, 'zh-Hans': zh });

const HERO = 'logic/actors/hero/Hero.ts';
const INIT = 'logic/actors/hero/init-hero.ts';
const WEAPON = 'logic/items/weapon/Weapon.ts';
const WAND = 'logic/items/wands/Wand.ts';
const FOOD = 'logic/items/food/Food.ts';

export const draft = {
  // 护甲技能和精通之书的这几句已经写在装备和物品分类里，原样拿来用，两页说法才一致。
  warriorArmor: equipment.warriorArmor,
  mageArmor: equipment.mageArmor,
  rogueArmor: equipment.rogueArmor,
  huntressArmor: equipment.huntressArmor,
  healthCost: equipment.healthCost,
  classWorn: equipment.classWorn,
  classNpc: equipment.classNpc,
  tomeRead: miscItems['TomeOfMastery.1'],
  tomeStart: miscItems['TomeOfMastery.2'],

  compare: label('The four classes', '四个职业对比'),
  classColumn: label('Class', '项目'),
  health: label('Health', '生命'),
  strength: label('Strength', '力量'),
  weapon: label('Weapon', '手里的武器'),
  carried: label('Also carried', '另带'),
  quickslot: label('Quick slot', '快捷栏'),
  known: label('Known from the start', '开局就认得'),
  unlock: label('Unlock', '解锁'),
  none: label('nothing', '无'),
  always: label('available', '一开始就能选'),
  unlockShort: label('after {boss}', '打败{boss}以后'),
  quantity: label('{item} × {n}', '{item} × {n}'),
  common: rule(
    'Every class also starts with {armor} (equipped), a {food} and a {keyring}. All starting equipment is identified.',
    '每个职业还带着{armor}（已穿上）、一份{food}和{keyring}。开局的装备都是鉴定好的。',
    '60337f7d7109',
    [INIT],
  ),
  unlockHuntress: rule(
    'The {huntress} is locked until {boss} (floor {depth}) has been killed once, in any game with any class.',
    '{huntress}要先打败过一次{boss}（第 {depth} 层）才能选，用哪个职业、哪一局打败的都行。',
    '9d8431970a5c',
    ['ui/pages/start-state.ts', 'logic/Badges.ts'],
  ),

  starting: label('At the start', '开局'),
  traits: label('Class traits', '职业特性'),
  labelled: label('{label}: {value}', '{label}：{value}'),
  quoted: label('“{text}”', '「{text}」'),

  warrior1: rule(
    'Strength is {str}; the others start with {base}.',
    '力量是 {str}，其他职业是 {base}。',
    '60337f7d7109',
    [INIT],
  ),
  warrior2: rule(
    'The {sword} can be reforged: see {upgrading}.',
    '{sword}可以重铸，见{upgrading}。',
    'ece78d8e86c4',
    ['logic/items/weapon/melee/ShortSword.ts'],
  ),
  warrior3: rule(
    'When throwing, accuracy is worked out as if the weapon needed {points} more strength. Damage and throwing time are not affected.',
    '投掷时，命中值按武器的力量要求高了 {points} 点来算。伤害和出手时间不受影响。',
    'e2d9038c065d',
    [WEAPON],
  ),
  warrior4: rule(
    'Eating any food also restores up to {heal} health.',
    '吃任何食物都顺带回复最多 {heal} 点生命。',
    'c38a48e928b8',
    [FOOD],
  ),
  warrior5: rule('{potion} is known from the start.', '开局就认得{potion}。', '60337f7d7109', [
    INIT,
  ]),

  mage1: rule(
    'The {wand} can be disenchanted: see {upgrading}.',
    '{wand}可以分解，见{upgrading}。',
    '6ce08ab2bfe7',
    ['logic/items/wands/WandOfMagicMissile.ts'],
  ),
  mage2: rule(
    'Only upgraded wands recharge faster for a mage: the time for one charge is {base} turns divided by the square root of the wand’s level plus one. A wand that has not been upgraded recharges exactly as fast as for anyone else, the starting wand included, although the game’s text does not say so.',
    '法师只有强化过的法杖充得更快：充一次的时间是 {base} 回合除以“法杖等级加一”的平方根。没强化过的法杖（包括开局那根）和别的职业一样快，游戏的文字没有提这个条件。',
    '06cdc92ef12a',
    [WAND],
  ),
  chargeLevel: label('Wand level', '法杖等级'),
  chargeMage: label('Mage: turns per charge', '法师充一次（回合）'),
  chargeOther: label('Others', '其他职业'),
  mage3: rule(
    'Eating any food restores {charge} charge to each wand you carry, equipped or packed.',
    '吃任何食物，身上的每根法杖（装备着的和背包里的）都回复 {charge} 点充能。',
    'ec427c7f9f55',
    [FOOD, 'logic/actors/hero/Belongings.ts'],
  ),
  mage4: rule(
    'Only a mage can equip a wand as a weapon. It has no strength requirement; see {wands} for its melee damage.',
    '只有法师能把法杖装进武器栏。当武器用没有力量要求，近战伤害见{wands}。',
    '06cdc92ef12a',
    [WAND],
  ),
  mage5: rule('{scroll} is known from the start.', '开局就认得{scroll}。', '60337f7d7109', [INIT]),

  rogue1: rule(
    'The starting ring is the {ring} +{level}, already worn.',
    '开局的戒指是 +{level} 的{ring}，已经戴上。',
    '60337f7d7109',
    [INIT],
  ),
  rogue2: rule(
    'Putting on a ring of an unknown kind reveals its kind, not its level.',
    '戴上还不认得的戒指，马上知道是哪种戒指，但不知道几级。',
    '7425ab4078b5',
    ['logic/items/rings/Ring.ts'],
  ),
  rogue3: rule(
    'Each point of strength above what the worn armor requires adds {bonus} evasion. It works with any armor; lighter armor simply leaves more spare points. The game’s text only speaks of light armor.',
    '力量每超出身上护甲的要求一点，闪避值加 {bonus}。什么护甲都算，轻甲只是多出的点数更多；游戏的文字只说轻甲。',
    '22e1aace6396',
    [HERO],
  ),
  rogue4: rule(
    'The chance to notice a hidden tile while walking is higher: {low} at level {first} and {high} from level {last}, against {otherLow} and {otherHigh} for the other classes. See {noticing}.',
    '走路时发现隐藏格子的概率更高：{first} 级 {low}，{last} 级起 {high}；其他职业是 {otherLow} 和 {otherHigh}。见{noticing}。',
    'cb13d13b6ea0',
    [HERO, 'logic/actors/hero/HeroSearch.ts'],
  ),
  rogue5: rule(
    'Hunger grows once every {rogue} turns instead of every {other}. See {hunger}.',
    '饥饿值每 {rogue} 回合涨一次，其他职业每 {other} 回合。见{hunger}。',
    '14137d7507d1',
    ['logic/actors/buffs/Hunger.ts'],
  ),
  rogue6: rule('{scroll} is known from the start.', '开局就认得{scroll}。', '60337f7d7109', [INIT]),

  huntress1: rule(
    'Starting health is {health} instead of {base}.',
    '开局生命是 {health}，其他职业是 {base}。',
    '60337f7d7109',
    [INIT],
  ),
  huntress2: rule(
    'The {boomerang} returns after being thrown and, unlike other thrown weapons, can be upgraded.',
    '{boomerang}扔出去会飞回来；和别的投掷武器不同，它能强化。',
    'adaf0b647c36',
    ['logic/items/weapon/missiles/Boomerang.ts'],
  ),
  huntress3: rule(
    'Spare strength adds damage to thrown weapons and not to melee attacks, the reverse of the other classes. When throwing, accuracy and speed are also worked out as if the weapon needed {points} less strength.',
    '多出的力量只加在投掷伤害上，近战没有这份加成（其他职业正好相反；游戏的文字没提近战）。投掷的命中和速度还按力量要求低了 {points} 点来算。',
    'e2d9038c065d',
    [WEAPON],
  ),
  huntress4: rule(
    'A dewdrop heals {extra} more: {near} on the first floor and {far} on the last, where others get {otherNear} and {otherFar}.',
    '每颗露珠多回复 {extra} 点：第一层 {near}，最后一层 {far}；其他职业是 {otherNear} 和 {otherFar}。',
    '8dd4916b9708',
    ['logic/items/Dewdrop.ts'],
  ),
  huntress5: rule(
    'Monsters exactly {distance} tiles away are visible even through walls.',
    '离你正好 {distance} 格的怪物，隔着墙也看得见。',
    '5089efb23f3c',
    ['logic/levels/Level.ts'],
  ),
  throwEquip: rule(
    'The {rogue} and the {huntress} can also equip thrown weapons in the weapon slot; other classes cannot.',
    '{rogue}和{huntress}还能把投掷武器装进武器栏，别的职业不能（游戏的特性里没写）。',
    '1fec71b06e22',
    ['logic/items/weapon/missiles/MissileWeapon.ts'],
  ),

  armorTitle: label('Class armor ability', '护甲技能'),
  armorFrom: rule(
    'The ability belongs to the {armor}, made with the {kit} that the {king} drops on floor {depth}.',
    '技能在{armor}上。用{king}（第 {depth} 层）掉落的{kit}做成。',
    '1df75af3718e',
    ['logic/items/ArmorKit.ts', 'logic/actors/mobs/King.ts'],
  ),

  subclassTitle: label('Subclasses and the Tome of Mastery', '专精和精通之书'),
  tomeWhere: rule(
    'A subclass comes from reading the {tome}. {tengu}, the boss of floor {depth}, drops it. Each class has two to choose from.',
    '读{tome}获得专精。第 {depth} 层的首领{tengu}掉落它。每个职业有两种可选。',
    '75d302a713ae',
    ['logic/actors/mobs/Tengu.ts', 'logic/items/TomeOfMastery.ts'],
  ),
  tomeBadge: rule(
    'Picking up a tome for the first time earns the class’s mastery badge.',
    '第一次捡起它，就拿到这个职业的精通徽章。',
    'dd0b2a9aef72',
    ['logic/items/TomeOfMastery.ts', 'logic/Badges.ts'],
  ),
  choices: label('Subclasses: {first}, {second}.', '专精：{first}、{second}。'),

  gladiator: rule(
    'Only hits with a melee weapon count (not bare hands, wands or thrown weapons). From hit number {from} of a chain, each hit adds a share of its damage after armor: {bonus} at first, {step} more per further hit. A chain breaks if the next hit comes too late. See {combo}.',
    '只有近战武器的命中算数（空手、法杖、投掷都不算）。连到第 {from} 下起，每下按减掉护甲后的伤害追加：起先 {bonus}，之后每多一下再多 {step}。下一下来得太晚就断。时限见{combo}。',
    'd9e0776331dd',
    [HERO, 'logic/actors/buffs/Combo.ts'],
  ),
  berserkerFury: rule(
    'After losing health, if {share} of your maximum or less is left, you get {fury}: damage × {factor}, with any weapon, until health rises above that line. Reading the tome or using the leap below the line also starts it.',
    '掉血后剩下的生命不超过上限的 {share} 时进入{fury}：任何武器的伤害 ×{factor}，生命回到这条线以上才结束。在线下读书选它、或用英勇之跃掉到线下，也会进入。',
    '8f868833c43c',
    [
      HERO,
      'logic/actors/buffs/Fury.ts',
      'logic/items/TomeOfMastery.ts',
      'logic/items/armor/WarriorArmor.ts',
    ],
  ),
  berserkerSpeed: rule(
    'With at least {from} characters on the surrounding tiles, friends included (the game’s text says enemies), melee attacks are faster: {two} less time with {from}, {eight} less with all eight tiles filled. Throwing is not affected.',
    '周围一圈的角色达到 {from} 个时近战出手更快（敌我都算，游戏的文字只说敌人）：{from} 个时耗时少 {two}，站满时少 {eight}。投掷不受影响。',
    'c61ef2482e6e',
    [HERO, 'logic/items/weapon/missiles/MissileWeapon.ts'],
  ),
  warlock: rule(
    'Triggers whenever you gain experience, including from {experience}; the game’s text says after killing an enemy, but a kill that gives no experience does nothing. It restores {min} health on the first floors, rising by region to {max}, and takes hunger back by {hunger} turns. Per floor: {table}.',
    '每次得到经验时触发，喝{experience}也算。游戏的文字说杀敌后，实际上杀掉不给经验的怪物没有效果。回复生命从前几层的 {min} 点随区域涨到 {max} 点，饥饿值同时退回 {hunger} 回合的量。各层数值见{table}。',
    'c073a4906609',
    [HERO, 'logic/items/potions/PotionOfExperience.ts'],
  ),
  battlemage: rule(
    'Needs a wand in the weapon slot. A hit that does damage first restores {charge} charge to it, then adds its current charges to the damage: from {empty} with an empty wand up to {cap} (the wand’s maximum, at most {most}). A full wand gains no charge and, if upgraded, loses a point of durability.',
    '要把法杖装在武器栏。造成伤害的命中先给它回复 {charge} 次充能，再按当前充能数加伤害：空法杖加 {empty}，最多加到充能上限（开局法杖是 {cap}，强化后最高 {most}）。满充能时不再回复，强化过的法杖改扣一点耐久。',
    'd917b627b7d6',
    [HERO, WAND],
  ),
  battlemageMark: rule(
    'A throw that hits also marks the target, as the {sniper} does.',
    '投掷命中后也会像{sniper}一样标记目标。',
    '22e1aace6396',
    [HERO],
  ),
  assassin: rule(
    'Melee attacks (bare hands included) and thrown weapons against a monster that has not noticed you add {min} to {max} damage when the hit would deal {damage}. Wand zaps get no bonus. See {surprise}.',
    '近战（空手也算）或投掷打还没发现你的怪物时追加伤害：原本打 {damage} 点时追加 {min} 到 {max}。法杖施放没有。见{surprise}。',
    '73b63446c121',
    ['logic/actors/mobs/Mob.ts', 'logic/actors/Char.ts'],
  ),
  freerunnerSpeed: rule(
    'While you are not starving and your strength covers your armor, you move at {speed} times normal speed.',
    '没有饿坏、力量够穿身上的护甲时，移动速度是平时的 {speed} 倍。',
    '22e1aace6396',
    [HERO],
  ),
  freerunnerEvasion: rule(
    'Under the same conditions, evasion is × {evasion} while you are carrying out an action such as walking somewhere; standing and waiting gets no bonus.',
    '同样条件下，正在执行动作（例如走向某处）时闪避值 ×{evasion}；站着等待时没有。',
    '22e1aace6396',
    [HERO],
  ),
  sniper: rule(
    'Thrown weapons ignore the target’s armor. A throw that hits marks the target for {mark} times that attack’s duration; if your next throw is at the marked target, it takes {half} of the usual time. Melee attacks, including spectral blades, gain nothing.',
    '投掷无视目标的护甲。投掷命中后标记目标，持续这次出手耗时的 {mark} 倍；下一次投掷还打它，只花平时 {half} 的时间。近战（包括灵魂飞刃）没有这些。',
    '58922990a61a',
    [HERO, 'logic/actors/Char.ts', 'logic/items/weapon/missiles/MissileWeapon.ts'],
  ),
  wardenBark: rule(
    'Stepping into high grass or onto a plant gives {barkskin} of {share} of your maximum health (rounded down); it adds to armor and drops by one each turn.',
    '踩进高草或踩上植物得到{barkskin}，数值是生命上限的 {share}（向下取整），加在护甲上，每回合减一。',
    'e09d856f5fec',
    [
      'logic/levels/features/HighGrass.ts',
      'logic/plants/Plant.ts',
      'logic/actors/buffs/Barkskin.ts',
    ],
  ),
  wardenLoot: rule(
    'Whenever a plant is triggered, by anyone or anything, it may leave a seed ({seed}) and a dewdrop ({dew}). High grass gives nothing extra.',
    '植物不管被谁触发，都可能留下种子（{seed}）和露珠（{dew}）。高草的掉落没有增加。',
    '9b3247fc8517',
    ['logic/plants/Plant.ts', 'logic/levels/features/HighGrass.ts'],
  ),

  allTitle: label('Common to all heroes', '所有英雄相同的规则'),
  growth: rule(
    'Each level adds {health} maximum health (and heals as much), {accuracy} accuracy and {evasion} evasion. Level one starts with {attack} accuracy and {defense} evasion. Strength does not rise with levels.',
    '每升一级：生命上限加 {health}（同时回复这么多），命中加 {accuracy}，闪避加 {evasion}。一级时命中 {attack}、闪避 {defense}。升级不加力量。',
    '22e1aace6396',
    [HERO],
  ),
  experience: rule(
    'Going from level L to the next takes {base} + {step} × L experience. See the {table}.',
    '从 L 级升到下一级要 {base} + {step} × L 点经验。见{table}。',
    '22e1aace6396',
    [HERO],
  ),
  cap: rule(
    'There is no highest level. Once you are above level {limit}, no monster gives experience any more; {experience} still raises you a level.',
    '没有等级上限。英雄高于 {limit} 级以后，杀任何怪物都不给经验了；{experience}仍然能升级。',
    '805a82626a63',
    [HERO, 'logic/actors/mobs/Mob.ts', 'logic/items/potions/PotionOfExperience.ts'],
  ),
  searching: rule(
    'Searching checks the tiles up to {distance} away and always finds what is hidden there. It takes {turns} turns, or sometimes {long} when something is found. {ring} changes the distance. Noticing things while walking: {noticing}.',
    '主动搜索检查周围 {distance} 格，藏着的东西一定找到。花 {turns} 回合，找到东西时有时要花 {long} 回合。{ring}改变范围。走路时自己发现的概率见{noticing}。',
    '1c3a2469df42',
    ['logic/actors/hero/HeroSearch.ts'],
  ),
  regeneration: rule(
    'You regain {health} health every {turns} turns unless starving. See {regen}.',
    '没饿坏时每 {turns} 回合回复 {health} 点生命。见{regen}。',
    '5014b54d044d',
    ['logic/actors/buffs/Regeneration.ts'],
  ),
  strengthLinks: label(
    'Strength: {potion} raises it; see {short} and {damage}.',
    '力量：靠{potion}提高；影响见{short}和{damage}。',
  ),
  xpTable: label('experience table', '经验表'),
  lowStrength: label('not enough strength', '力量不够'),
  spareStrength: label('your damage', '你的伤害'),
  comboLink: label('the combo table', '连击表'),
  warlockTable: label('the subclass section of levelling', '升级页的专精一节'),
  wandsLink: label('the wands page', '法杖页'),
} satisfies Draft;

export type DraftKey = keyof typeof draft;
