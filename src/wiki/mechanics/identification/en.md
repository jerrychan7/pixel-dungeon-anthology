## What is unknown at first

Each new game shuffles the looks: potion colours, scroll runes, wand woods and ring gems. Until you identify a kind you only see its look. Once you learn the kind of one item, you know that kind everywhere.

- Potions and scrolls: which kind it is.
- Wands and rings: which kind it is, plus the level, curse and (for wands) charges of that one item.
- Weapons and armor: the level and curse of that one item. An enchantment or glyph shows in the name from the start.
- Always known: thrown weapons including the {boomerang}, food, seeds and keys. The {magicMissile} is always recognised as that kind of wand.

{table.start}

The last unknown kind identifies itself: after {potions.after} of the {potions.kinds} potions, {scrolls.after} of the {scrolls.kinds} scrolls, {wands.after} of the {wands.kinds} wands or {rings.after} of the {rings.kinds} rings.

## Potions

Drinking any potion identifies it. Throwing it identifies only some:

{table.throwing}

## Scrolls

Reading a scroll identifies it, except the {mirrorImage} when there is no room for any image. A scroll that asks you to pick an item is identified as soon as you read it; if you then pick nothing, it is still used up.

## Wands

- The first zap shows which kind it is.
- Zapping a wand with no charges left also shows its level.
- After {wand.uses} zaps that use a charge, everything about that wand is known.

## Rings

- Putting a ring on shows whether it is cursed.
- A rogue learns its kind at once.
- After {ring.turns} turns of being worn everything about that ring is known.

## Weapons and armor

- Equipping shows whether it is cursed.
- A weapon shows its level after {weapon.hits} hits that land.
- Armor shows its level after {armor.hits} physical hits on you.

The count belongs to the item and is kept when you take it off.

## Other ways

- {identifyScroll} makes everything about one item known.
- The {wellOfAwareness} works once. Drinking from it identifies everything you wear, and shows only the curses of what you carry. Throwing an item in identifies that item instead.
- {upgradeScroll} shows that the item is not cursed, but not its level. On a broken item it only repairs.
- Already identified: weapons and armor sold in shops, the quest rewards of the {ghost}, the {wandmaker} and the {imp}, and the weapon a {statue} drops.

## Levels of found items

An item generated at random can be above or below the normal level. For weapons, armor and rings, a level below zero from this roll comes with a curse. Wands are never below zero. The {ratKing} keeps weapons and armor that can be below zero without a curse.

{table.found}

## Cursed items

- A cursed weapon, armor or ring cannot be taken off. You find out when you put it on, or earlier through identification.
- Once you know it is cursed, it sells for half. It cannot be sold while equipped. The {blacksmith} refuses it.
- {removeCurse} lifts the curse from everything you wear and from the items in your backpack, but not from items inside other bags. {upgradeScroll} and {enchantScroll} lift it from one item. Drinking from the {wellOfHealth} or being revived by an {ankh} lifts it from what you wear.
- A piece of equipment left in the remains of a previous hero is cursed. Its level is unknown and cannot be higher than a limit set by the depth. Opening remains that hold a cursed item calls a {wraith}, or takes half your health if there is no room for one.
- The {imp} gives a ring that is upgraded and cursed at the same time.

## Negative level

A curse and a negative level are separate things: an item can have either without the other. Each level below zero undoes one upgrade.

- Weapon of tier {weapon.tier}: minimum damage −{weapon.min}, maximum −{weapon.max}, strength needed +{weapon.str}.
- Armor of tier {armor.tier}: damage blocked −{armor.block}, never below nothing, strength needed +{armor.str}.
- Ring: the effect is reversed. A {accuracyRing} two levels below zero leaves {ring.accuracy} of your accuracy.
- Only upgraded items wear out, so these never break.
