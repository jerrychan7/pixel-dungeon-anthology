// 英雄页新写的句子。游戏自己的职业特性、专精说明和物品名直接向游戏对象取。

export const en = {
  compare: 'The four classes',
  classColumn: 'Class',
  health: 'Health',
  strength: 'Strength',
  weapon: 'Weapon',
  carried: 'Also carried',
  quickslot: 'Quick slot',
  known: 'Known from the start',
  unlock: 'Unlock',
  none: 'nothing',
  always: 'from the start',
  unlockShort: 'after {boss}',
  quantity: '{item} × {n}',
  common:
    'Every class also starts with {armor} (equipped), a {food} and a {keyring}. All starting equipment is identified.',
  unlockHuntress:
    'The {huntress} is locked until {boss} (floor {depth}) has been killed once, in any game with any class.',
  traits: 'Class traits',
  quoted: '“{text}”',
  warrior1: 'Strength is {str}; the others start with {base}.',
  warrior2: 'The {sword} can be reforged: see {upgrading}.',
  warrior3:
    'When throwing, accuracy is worked out as if the weapon needed {points} more strength. Damage and throwing time are not affected.',
  warrior4: 'Eating any food also restores up to {heal} health.',
  warrior5: '{potion} is known from the start.',
  mage1: 'The {wand} can be disenchanted: see {upgrading}.',
  mage2:
    'Only upgraded wands recharge faster for a mage: the time for one charge is {base} turns divided by the square root of the wand’s level plus one. A wand that has not been upgraded recharges exactly as fast as for anyone else, the starting wand included, although the game’s text does not say so. A broken wand counts as not upgraded.',
  chargeLevel: 'Wand level',
  chargeMage: 'Mage: turns per charge',
  chargeOther: 'Others',
  mage3: 'Eating any food restores {charge} charge to each wand you carry, equipped or packed.',
  mage4:
    'Only a mage can equip a wand as a weapon. It has no strength requirement; see {wands} for its melee damage.',
  mage5: '{scroll} is known from the start.',
  rogue1: 'The starting ring is the {ring} +{level}, already worn.',
  rogue2: 'Putting on a ring of an unknown kind reveals its kind, not its level.',
  rogue3:
    'Each point of strength above what the worn armor requires adds {bonus} evasion. It works with any armor; lighter armor simply leaves more spare points. The game’s text only speaks of light armor.',
  rogue4:
    'The chance to notice a hidden tile while walking is higher: {low} at level {first} and {high} from level {last}, against {otherLow} and {otherHigh} for the other classes. After loading a saved game it is worked out as if at level {first}; see {noticing}.',
  rogue5: 'Hunger grows once every {rogue} turns instead of every {other}. See {hunger}.',
  rogue6: '{scroll} is known from the start.',
  huntress1: 'Starting health is {health} instead of {base}.',
  huntress2:
    'The {boomerang} returns after being thrown and, unlike other thrown weapons, can be upgraded.',
  huntress3:
    'Spare strength adds damage to thrown weapons and not to melee weapons, the reverse of the other classes. When throwing, accuracy and speed are also worked out as if the weapon needed {points} less strength.',
  huntress4:
    'A dewdrop heals {extra} more: {near} on floors {first} to {every} and {far} from floor {from} on, where others get {otherNear} and {otherFar}.',
  huntress5: 'Monsters exactly {distance} tiles away are visible even through walls.',
  throwEquip:
    'The {rogue} and the {huntress} can also equip thrown weapons in the weapon slot; other classes cannot.',
  armorTitle: 'Class armor ability',
  armorFrom: 'The ability belongs to the {armor}.',
  subclassTitle: 'Subclasses and the Tome of Mastery',
  tomeWhere:
    'A subclass comes from reading the {tome}; each class has two to choose from. {tengu}, the boss of floor {depth}, drops it, with the exception below.',
  tomeBadge: 'Picking up a tome for the first time earns the class’s mastery badge.',
  choices: 'Subclasses: {first}, {second}.',
  gladiator:
    'Only hits with a melee weapon count (not bare hands, wands or thrown weapons). From hit number {from} of a chain, each hit adds a share of its damage after armor: {bonus} at first, {step} more per further hit. A chain breaks if the next hit comes too late. See {combo}.',
  berserkerFury:
    'After losing health, if {share} of your maximum or less is left, you get {fury}: damage × {factor}, with melee weapons, bare hands and thrown weapons alike, until health is above {share} again. You also get it if you choose this subclass while at {share} or less, or if the health paid for the heroic leap leaves you there.',
  berserkerSpeed:
    'With at least {from} characters on the surrounding tiles, friends included (the game’s text says enemies), melee attacks are faster: {two} less time with {from}, {each} less for each one more, {eight} less with all eight tiles filled. Throwing is not affected. See {speed}.',
  warlock:
    'Triggers whenever you gain experience, including from {experience}; the game’s text says after killing an enemy, but a kill that gives no experience does nothing. It restores {min} health on floors {first} to {every}, {step} more every {every} floors after that, {max} from floor {from} on, and takes hunger back by {hunger} turns.',
  battlemage:
    'Needs a wand in the weapon slot. A hit that does damage first restores {charge} charge to it, then adds its current charges to the damage: from {empty} with an empty wand up to the wand’s maximum charges ({cap} for the starting wand, at most {most} after upgrades). A full wand gains no charge and, if upgraded, loses a point of durability.',
  battlemageMark: 'A throw that hits also marks the target, as the {sniper} does.',
  assassin:
    'Melee attacks (bare hands included) and thrown weapons do extra damage to a monster that has not noticed you, and a harder hit can add more: a hit that would deal {damage}, for example, gets {min} to {max} more. Wand zaps get no bonus, and {exempt} do not take this extra damage. See {surprise}.',
  freerunnerSpeed:
    'While you are not starving and your strength covers your armor, you move at {speed} times normal speed.',
  freerunnerEvasion:
    'Under the same conditions, evasion is × {evasion} while you are on your way somewhere, including walking up to attack or pick something up. Being hit stops the walk, and the bonus is gone until you walk again. Standing still or attacking from where you are gets none.',
  sniper:
    'Thrown weapons ignore the target’s armor. A throw that hits marks the target for {mark} times the weapon’s usual attack time; if your next throw is at the marked target, it takes {half} of the usual time. Your next throw at any creature uses up the old mark. Melee attacks, including spectral blades, gain nothing.',
  wardenBark:
    'Stepping into high grass or onto a plant gives {barkskin} of a third of your maximum health (rounded down); it adds to armor and drops by one each turn.',
  wardenLoot:
    'Whenever a plant is triggered, by anyone or anything, it may leave a seed ({seed}) and a dewdrop ({dew}). High grass gives nothing extra.',
  allTitle: 'Common to all heroes',
  growth:
    'Each level raises maximum health, accuracy and evasion, not strength. For the amounts and the experience each level takes, see {levels}.',
  cap: 'There is no highest level. Once you are above level {limit}, no monster gives experience any more; {experience} still raises you a level.',
  searching:
    'Searching checks the tiles up to {distance} away and always finds what is hidden there. It takes {turns} turns if nothing is found; when something is, it may take {long}: the chance is {low} at level {first} and {high} from level {last} ({rogueLow} and {rogueHigh} for the {rogue}). {ring} changes the distance. Noticing things while walking: {noticing}.',
  regeneration: 'You regain {health} health every {turns} turns unless starving. See {regen}.',
  strengthLinks: 'Strength: {potion} raises it; see {short} and {damage}.',
  lowStrength: 'not enough strength',
  spareStrength: 'your damage',
  comboLink: 'the combo table',
  armorShared: 'All class armor abilities',
  armorKit: 'Class armor is made with the {kit} that the {king} drops on floor {depth}.',
  upgradingSection: '“Upgrading items”',
  noticingSection: '“Noticing hidden things”',
  levelsSection: '“Experience and hero levels”',
  wandsLink: 'the wands page',
} as const;
