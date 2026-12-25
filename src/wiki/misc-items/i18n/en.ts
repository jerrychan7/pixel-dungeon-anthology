// 本分类新写的句子。占位符的值在 ItemEntry.tsx 和 render.tsx 里从取数结果填。键是「条目名.序号」时写在那个条目里。

export const en = {
  hunger:
    'Hunger is checked at the start of a run and then every {interval} turns ({rogue}: {rogueInterval}), each check adding {step}. You are hungry at {hungry} and starving at {starving}. While starving, each check has a {chance} chance to take {damage} health.',
  eating: 'Eating any food takes {eat} turns.',
  seeds: {
    title: 'Seeds and their plants',
    use: 'Throw a seed, or plant it at your feet, which takes {turns} turn, to grow its plant. The new plant does not go off right away, even under a creature or under you: something has to step or land on that tile afterwards. It works once, when a creature walking on the ground or an item touches it, and then withers. Levitating and flying creatures pass over it.',
    alchemy:
      'Put at least three seeds into an {pot} to get a potion. The chance of a random potion is one in the number of seeds ({random} with three); otherwise the kind is picked in proportion to how many seeds of each you put in.',
    grass:
      'Trampling {grass} drops a random seed {chance} of the time without a {ring}. An upgraded ring raises this; with a degraded ring neither seeds nor dew drop. Nothing drops in the “{noHerbalism}” challenge.',
    warden:
      'For a {warden}, stepping on a plant gives {barkskin} worth a third of max health (rounded down), and a withering plant may leave a seed ({seed}) or a dewdrop ({dew}). Trampling {grass} also gives {barkskin} of the same strength.',
    common:
      'A seed sells for {price}. A random seed is each kind {chance} of the time (never a {rotberry}), and on an ordinary floor you find a given kind about {found} of the time.',
    shop: 'A {shopkeeper} touched by a plant’s fire, cold or gas leaves, and the goods vanish.',
  },
  restores: 'Hunger removed',
  points: '{points}',
  warriorMage:
    'Eating any food listed here also heals a {warrior} {heal} health and gives each of a {mage}’s wands one charge.',
  perFloor:
    'Each ordinary floor places one food, and the chance that this one food is of this kind is {chance}. The chance of finding it above is counted from many generated runs, so it can differ slightly. In the “{noFood}” challenge the food is turned into gold.',
  alchemy: 'Three of this seed in an {pot} give {potion} with a chance of {chance}.',
  alchemyRotberry:
    'One of this seed with two other seeds in an {pot} gives {potion} with a chance of {chance}. It is a quest item: brewing it means the quest cannot be finished.',
  startsWith: 'Every hero starts with one.',
  unsellable: 'Cannot be sold: {list}.',
  kept: 'Kept when an {ankh} brings you back: {list}.',
  poisonByDepth: 'Damage from the poison, by depth:',
  poisonByHealth: 'Damage from the poison, by your max health:',
  head: {
    effect: 'What happens',
    maxHealth: 'Max health',
    pile: 'Gold in a pile',
    healed: 'Healed',
    drops: 'Drops in the vial',
    healedShare: 'Healed (share of max health)',
    class: 'Class',
    ways: 'Choose one of',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Nothing else',
    upTo: '{buff} for up to {turns}',
    heal: 'Heals {percent} of max health',
    cure: 'Removes {list}',
    barkskin: '{buff} (strength {percent} of max health, fading each turn)',
  },
  rules: 'General rules',
  found: {
    normal: 'ordinary floors',
    depth: 'floor {list}',
    depths: 'floors {list}',
    others: 'other floors',
    about: '{where}, about {chance}',
    sure: '{where}, always',
  },
  bagSlot: 'A bag itself takes one slot of your backpack.',
  slots: 'Slots',
  holds: 'Holds: {list}.',
  byHealthPoison: 'longer with more max health',
  byHealthBarkskin: 'strength depends on max health',
  byDepth: 'longer on deeper floors',
  bombSurvivor: 'if it survives the blast',
  tomeFury: 'choosing berserker while badly hurt',
  untilMoved: 'while standing still',
  wardenAnyPlant: 'a warden stepping on any plant',
  ChargrilledMeat: {
    '1': 'Made from {meat} that is burned: lying in fire it always cooks. While you are {burning}, each turn one thing in your backpack (not inside a bag) is picked at random, and the meat cooks only if it is picked.',
  },
  OverpricedRation: {
    '1': 'In the “{noFood}” challenge the shop offers gold in its place.',
  },
  FrozenCarpaccio: {
    '1': 'Made from {meat} that is frozen: lying in freezing cold it always freezes. When you become {frost}, one thing in your backpack (not inside a bag) is picked at random, and the meat freezes only if it is picked.',
  },
  MysteryMeat: {
    '1': 'Eating it raw may harm you. Burning it gives {grilled} and freezing it gives {carpaccio}; neither of those is harmful.',
  },
  Firebloom: {
    Seed: {
      '1': 'Sets its tile on fire, which leaves a creature there {burning} for up to {burnTurns} turns. The fire spreads to things that can burn.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Freezes its tile and the tiles around it that do not block sight ({cells} at most): creatures there are {frost} for {frostTurns} turns, or until damaged. It also puts out fire and turns {meat} on the ground into {carpaccio}.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'The creature that steps on it gets {poisoned}. An item only withers it.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'When a creature steps on it, releases a spreading cloud; anyone inside gets {vertigo} for {vertigoTurns} turns. An item does not set off the cloud.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'The creature that steps on it gets {herbal}: {healPercent} of max health every {every} turns, until it moves or is at full health.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'The creature that steps on it gets {herbalArmor} that lasts while it does not move. For the hero it soaks attack damage, up to {blockPercent} of max health in total; it does not stop poison or fire, and does nothing for monsters.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Teleports the creature that steps on it to a random place on the same floor. It works on monsters too.',
      '2': 'Nothing is teleported on {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} or the last floor.',
    },
  },
  Rotberry: {
    Seed: {
      '1': 'A quest item for the {wandmaker}: take the seed back in exchange for a wand. Picking it up makes every monster on the floor come toward you.',
      '2': 'The grown plant releases toxic gas, drops its seed again, and a creature that touched it is {roots} for {rootsTurns} turns.',
    },
  },
  IronKey: {
    '1': 'Opens a locked door on the floor it was found on. It lies on the same floor as the door of a {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue} or {armory}; the one in a {pit} is in the remains and lets you out.',
    '2': 'The door of the boss arena on {floor10} is locked too; its key is in a chest in the room before the arena.',
  },
  GoldenKey: {
    '1': 'Opens a locked chest or a crystal chest on the same floor. It is there only when a {vault} holds a locked chest or crystal chests; some vaults just leave the prize on a pedestal. With two crystal chests there is still only one key, so you get one of the two.',
  },
  SkeletonKey: {
    '1': 'Dropped by a boss; opens the locked way down on the boss floor.',
  },
  Keyring: {
    '1': 'Keys go into it by themselves.',
    '2': 'When an {ankh} brings you back, the key ring and every key in it are lost.',
  },
  ScrollHolder: {
    '1': 'Scrolls inside it cannot be burned when you catch fire.',
    '2': 'In the “{noScrolls}” challenge the shop offers gold in its place.',
  },
  SeedPouch: {
    '1': 'Buying it moves the seeds you already carry into it, and new ones go there by themselves.',
    '2': 'In the “{noHerbalism}” challenge the shop offers gold in its place.',
  },
  WandHolster: {
    '1': 'Wands inside it keep recharging.',
  },
  CorpseDust: {
    '1': 'Wanted by the {wandmaker}, who gives one of two wands for it. It lies in skeletal remains on the floor.',
    '2': 'It is cursed: opening the remains that hold it releases a {wraith}. If there is no room for one, you lose {curseDamage} of your current health.',
  },
  PhantomFish: {
    '1': 'Wanted by the {wandmaker}, who gives one of two wands for it. It is hidden in water on the floor.',
    '2': 'You can eat it instead for {invisibility} lasting {invisibilityTurns} turns, but then it is gone.',
  },
  DriedRose: {
    '1': 'Wanted by the {ghost}, who gives a weapon or an armor for it. Once you have taken the quest, it drops from one of the {rat}, {gnoll} or {crab} kills on that floor, after {maxKills} kills at most.',
  },
  RatSkull: {
    '1': 'Wanted by the {ghost}, who gives a weapon or an armor for it. Once you have taken the quest, killing a {rat}, {gnoll} or {crab} on that floor brings out the {fetidRat}, which drops it.',
  },
  Pickaxe: {
    '1': 'The {blacksmith} lends it for their quest and takes it back. It mines dark gold from the veins in cave walls; mining takes {mineTurns} turns (picking up the gold included) and costs {mineHunger} of hunger.',
    '2': 'Wielded as a weapon it does {damage} damage and needs {strength} strength. The other version of the quest asks you to stain it with blood by killing a {bat} with it.',
  },
  DarkGold: {
    '1': 'When the {blacksmith} asks for dark gold, bring {wanted} of them and the {pickaxe}. All of them are taken, even extra ones. In return the {blacksmith} reforges once: you pick two items of the same kind, the one with the higher level is upgraded and the other one is gone. Both must be identified, not cursed and not degraded.',
  },
  DwarfToken: {
    '1': 'After you take the quest of the {imp}, the {golem} or {monk} they name drop these. Bring {golems} for the {golem} quest or {monks} for the {monk} quest.',
    '2': 'The reward is a +{rewardLow} or +{rewardHigh} ring that is cursed. Only one token is taken; the rest stay with you.',
  },
  Amulet: {
    '1': 'It lies on {lastFloor}. After picking it up you can end the game from the item, or climb back and leave by the stairs on the first floor.',
  },
  Ankh: {
    '1': 'When you are about to die, a full {vial} is drunk first; otherwise you are asked whether to use the {ankh}. You return with full health and your hunger back at zero, keeping what you have equipped and quest and other special items (but not the {rotberry}). Everything else is lost: all gold, your progress to the next level, and your bags with everything in them, so keys in the {keyring} go too. Curses on equipped items are lifted.',
    '2': 'On an ordinary floor you come back at its entrance and its monsters are reset. Keys lost with the {keyring} do not appear again, so the doors and chests of this floor that needed them stay shut. On a boss floor the whole floor is made anew and you start at its entrance.',
  },
  ArmorKit: {
    '1': 'Dropped by the {king}. Applying it takes {useTurns} turns. The new class armor keeps the old armor’s strength requirement, protection and glyph, and can use your class ability.',
    '2': 'The protection is copied as it is at that moment: used on broken armor, the class armor keeps the reduced protection for good. Repair the armor first.',
  },
  Bomb: {
    '1': 'Explodes where it lands, hurting what is on that tile and the tiles around it, you included, and destroying things that burn. Those hurt and not killed are {paralysis} for {paralysisTurns} turns. Armor lowers the damage, and blocking all of it also avoids the {paralysis}. A {shopkeeper} caught in it leaves and the goods vanish.',
    '2': 'Found in groups of {quantity}.',
    '3': 'You find it in an {armory}, and it also turns up among random items on ordinary floors (on the ground or in chests). The damage below is against a creature with no armor.',
  },
  Dewdrop: {
    '1': 'Picked up by walking over it and used at once: it heals you. If you are at full health and carry a {vial} with room, it goes into the vial instead.',
  },
  DewVial: {
    '1': 'Exactly one appears per run, lying on the ground on one of the floors from {firstFloor} to {vialFloor}. It holds {size} drops; drinking takes {useTurns} turn and empties it, and more drops heal disproportionately more. When full it is drunk for you as you are about to die.',
    '2': 'The amount healed is rounded up.',
  },
  Gold: {
    '1': 'Added to your purse when picked up. Spent in shops.',
  },
  Honeypot: {
    '1': 'Throw or shatter it to release a {bee} that fights monsters for you. It loses one health every time it acts, so it does not last.',
    '2': 'A {garden} has one {inGarden} of the time. It also turns up among random items on ordinary floors (on the ground or in chests).',
  },
  LloydsBeacon: {
    '1': 'First set it to mark where you stand, which takes {useTurns} turn; later return to that spot, even from another floor. Returning clears the mark, and the beacon can be set again.',
    '2': 'It does not work on boss floors, or with a creature next to you.',
  },
  TomeOfMastery: {
    '1': 'Reading it gives your hero a subclass and takes {turns} turns; you cannot read while blinded. A second tome lets you switch to the other one.',
    '2': 'Heroes who have already earned the class’s mastery badge start with one. {tengu} drops one too, unless you have the badge and have not chosen a subclass yet.',
    '3': 'Choosing {berserker} while at or below {furyBelow} health makes you furious at once.',
  },
  Torch: {
    '1': 'Lighting it takes {useTurns} turn and gives {light} for {lightTurns} turns: you see at least {viewDistance} tiles. It matters in the demon halls, where you see less the deeper you go. One lies on each floor there except the shop floor and the boss floor.',
  },
  Weightstone: {
    '1': 'Apply it to a melee weapon or a boomerang, which takes {useTurns} turns, and choose: {accuracy} more accuracy, or attacks that take {delay} less time. It also restores the weapon’s durability, and a new choice replaces the old one.',
  },
  grassDew:
    'Without a {ring}, trampling {grass} drops a dewdrop {chance} of the time. An upgraded ring raises this; with a degraded one nothing drops. Nothing drops in the “{noHerbalism}” challenge either.',
} as const;
