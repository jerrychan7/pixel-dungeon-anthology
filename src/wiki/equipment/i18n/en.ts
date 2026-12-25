// 武器和护甲两页新写的文字。

export const en = {
  // 小标题和表头
  weapon: 'Weapon',
  meleeTitle: 'Melee weapons',
  strengthTitle: 'Strength need',
  upgradeTitle: 'Upgrades',
  wearTitle: 'Durability',
  foundTitle: 'Random finds',
  changeTitle: 'Changing a weapon',
  thrownTitle: 'Thrown weapons',
  classTitle: 'Class armor',
  missing: 'Strength short by',
  accuracy: 'Accuracy',
  attackTime: 'Turns per attack',
  timeFactor: 'Attack time',
  dodge: 'Dodging',
  moveSpeed: 'Movement speed',
  spare: 'Spare strength',
  extraDamage: 'Extra damage per hit',
  upTo: 'up to {n}',
  strengthNeed: 'Strength need',
  hits: 'Hits before breaking',
  blocks: 'Damage blocked per hit',
  blocksGlyph: 'With a glyph',
  quantity: 'Found in bundles of',
  each: 'Sells for, each',
  throwTime: 'Turns per throw',
  onHit: 'On a hit',
  getTitle: 'Where to get it',
  sold: 'Floor {depth} shop: {price} gold',
  randomFind: 'Can turn up as a random weapon in the dungeon.',
  randomArmor: 'Can turn up as random armor in the dungeon.',
  rooms: 'Rooms',
  source: 'Made from',
  madeCell: 'need {str}, blocks {blocks}',
  // 规则
  weaponShort:
    'A weapon that needs more strength than you have hits less often and attacks more slowly.',
  weaponSpare:
    'Spare strength adds random damage to melee hits. The huntress gets it on thrown hits instead, not on melee ones.',
  thrownNeed:
    'When throwing, the warrior needs {warrior} more strength than shown for full accuracy. The huntress needs {huntress} less for accuracy and {speed} less for speed.',
  adjacent: 'Throwing at an adjacent enemy has {factor} of the usual accuracy.',
  thrownLoss:
    'A thrown weapon that hits is used up. One that misses lands on the floor and can be picked up. The boomerang comes back either way.',
  upgradeWeapon:
    'Each upgrade of a melee weapon lowers its strength need by one and raises its damage. A degraded one needs more strength and does less.',
  upgradeArmorText: 'Each upgrade of armor lowers its strength need by one and lets it block more.',
  wear: 'Only upgraded equipment wears out. Items at level zero or below never break. Every hit you land with an upgraded weapon, and every hit you take in upgraded armor, uses it once. Once you know an item’s level you are warned when it is about to break and when it breaks; an item whose level is unknown gives no warning at all.',
  brokenEffect:
    'A broken item fights like a level zero one. Its strength need stays as it was, and it sells for half.',
  identifyWeapon: 'The level of an unidentified weapon becomes known after {hits} hits.',
  identifyArmor:
    'The level of unidentified armor becomes known after you are hit {hits} times in it.',
  cursed: 'A cursed item cannot be taken off, and sells for half once you know it is cursed.',
  enchantedPrice: 'An enchanted weapon or inscribed armor sells for {factor} of the listed price.',
  shopRule:
    'Sale prices are for an item that is not cursed. Shops charge more the deeper they are.',
  stone:
    '{stone} balances a weapon one way or the other: for speed, attacks take {time} of the usual time; for accuracy, accuracy is {accuracy}.',
  rogueSpare:
    'For a rogue, each point of spare strength helps dodging as much as {levels} level-up.',
  armorShort:
    'Armor that needs more strength than you have makes you dodge worse and move more slowly.',
  classMade:
    'Class armor is made by using {kit}, dropped by {king}, on any armor. It keeps that armor’s strength need, damage blocking and glyph as they are at that moment.',
  classFixed:
    'It cannot be upgraded afterwards, never wears out and has no sale price. Only the matching class can wear it.',
  incendiaryFire: 'Starts a fire if the tile can burn.',
  bleedingFromDamage: 'Strength equals the damage of the hit.',
  thrownHeld:
    'Only the huntress and the rogue can wield thrown weapons. Used in melee, each hit uses one up, except for the boomerang.',
  foundWeapon:
    'A randomly generated melee weapon may already be upgraded or degraded; a degraded one is cursed. About {special} are enchanted. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
  foundArmor:
    'Randomly generated armor may already be upgraded or degraded; a degraded piece is cursed. {special} carry a glyph. Of two random candidates the game keeps the one whose strength need is closer to what you should have by then.',
  ratKing:
    'Exception: the chests of {king} degrade weapons and armor further without adding a curse. These can be as low as level {lowest} and need not be cursed. Thrown weapons there come one at a time.',
  statueWeapon:
    'The weapon dropped by {statue} is always enchanted, never cursed and never degraded.',
  equipSpeed:
    'Changing armor takes longer when your movement is slowed, for example by armor that is too heavy.',
  equipTime: 'Turns needed to put one on: {one}. To swap it for the one in use: {swap}.',
  beforePick:
    'Chance of each level for one random candidate. Keeping one of two shifts the real odds a little.',
  repair:
    'Any upgrade restores full durability. On a broken item {upgrade} only repairs and adds no level.',
  repairEnchant:
    '{enchant} also repairs, but replaces the enchantment or glyph with a different one.',
  repairStone:
    '{stone} repairs a weapon too, but you must pick a balance it does not already have.',
  repairTempering: '{tempering} restores one use on each hit.',
  repairAuto:
    '{autoRepair} restores one use each time you are hit, for {gold} gold, the heavier the armor the more. Without enough gold nothing is repaired.',
  beyondHits: 'Above {top}, each level takes away {step} more, down to {floor} from level {level}.',
  reforge:
    '{sword} of level one or higher can be reforged: it is used up and another melee weapon gains a level, keeping its enchantment.',
  smith:
    'After you finish their quest, {smith} will merge two items of one kind, once. Both must be identified, uncursed and not degraded. The higher one gains a level and the other disappears. As with any upgrade, its enchantment or glyph may be lost.',
  classWorn:
    'The ability works only while the armor is worn. The damage it blocks was fixed when it was made.',
  classNpc:
    'Abilities also hit characters who are not enemies. A {shopkeeper} hit this way flees, and all goods for sale vanish.',
  healthCost:
    'Using the ability costs a third of your current health and needs at least {minimum} health.',
  warriorArmor:
    'Heroic leap: jump to a chosen tile. Everyone next to the landing spot gets {paralysis} for {turns} turns. A {berserker} whose health is left at {share}% or less gets {fury}.',
  mageArmor: 'Molten earth: everyone in sight gets {burning}, and {roots} for {turns} turns.',
  rogueArmor:
    'Smoke bomb: jump to a free tile in sight. Everyone you could see gets {blindness} for {turns} turns, and enemies lose track of you.',
  huntressArmor:
    'Spectral blades: attack everyone in sight with the weapon in your hand, in the time of one attack.',
  onEmptyCell: 'Thrown at an empty tile',
  lasts: '{status}: {turns} turns',
  bleeds: '{status}, starting at the damage dealt',
  furyCondition: 'Berserker only, when the leap leaves health low enough.',
  starts: 'Starting item of',
  labelled: '{label}: {value}',
  rulesTitle: 'General rules',
  seeNotes: '{line} (see General rules)',
  soldSometimes: 'Floor {depth} shop: {price} gold, stocked with a {chance} chance',
  beyondTable:
    'Tables stop at {top}. Each level above changes by the same amounts as the last two rows.',
  losesEnchantment:
    'Upgrading an enchanted weapon can remove the enchantment; the higher the level, the more likely. Odds: {page}.',
  losesGlyph:
    'Upgrading inscribed armor can remove the glyph; the higher the level, the more likely. Odds: {page}.',
} as const;
