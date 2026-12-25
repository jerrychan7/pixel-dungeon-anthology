## What is unknown at first {#unknown}
<!-- rules: logic/items/Item.ts logic/items/potions/Potion.ts logic/items/scrolls/Scroll.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/actors/hero/init-hero.ts | digest: 07ab42fbf794 -->

On this page, identifying a potion or a scroll means learning which kind it is. A wand, ring, weapon or armor counts as identified only when its level and curse are known as well.

Each new game shuffles the looks: potion colours, scroll runes, wand woods and ring gems. Until you identify a kind you only see its look. Once you learn the kind of one item, you know that kind everywhere.

- Potions and scrolls: which kind it is.
- Wands and rings: which kind it is, plus the level, curse and (for wands) charges of that one item.
- Weapons and armor: the level and curse of that one item. An enchantment or glyph shows in the name from the start.
- Always known: thrown weapons including the {boomerang}, food, seeds and keys. The {magicMissile} is always recognised as that kind of wand.

{table.start}

The last unknown kind identifies itself: after {potions.after} of the {potions.kinds} potions, {scrolls.after} of the {scrolls.kinds} scrolls, {wands.after} of the {wands.kinds} wands or {rings.after} of the {rings.kinds} rings.

## Potions {#potions}
<!-- rules: logic/items/potions/Potion.ts logic/items/potions/PotionOfToxicGas.ts logic/items/potions/PotionOfLiquidFlame.ts logic/items/potions/PotionOfParalyticGas.ts logic/items/potions/PotionOfFrost.ts logic/items/potions/PotionOfPurity.ts | digest: cb686e358bbd -->

Drinking any potion identifies it. Throwing it identifies only some:

{table.throwing}

## Scrolls {#scrolls}
<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/InventoryScroll.ts logic/items/scrolls/ScrollOfMirrorImage.ts | digest: 24155b6e2c67 -->

Reading a scroll identifies it, except the {mirrorImage} when there is no room for any image. A scroll that asks you to pick an item is identified as soon as you read it. If this reading is what identified it and you pick nothing, you are asked to confirm: the scroll is then used up, or you go back and pick. If you already knew the kind, cancelling returns the scroll to your backpack.

## Wands {#wands}
<!-- rules: logic/items/wands/Wand.ts | digest: 06cdc92ef12a -->

- The first zap shows which kind it is.
- Zapping a wand with no charges left also shows its level.
- After {wand.uses} zaps that use a charge, everything about that wand is known.

## Rings {#rings}
<!-- rules: logic/items/rings/Ring.ts logic/items/EquipableItem.ts | digest: 460797850c64 -->

- Putting a ring on shows whether it is cursed.
- A rogue learns its kind at once.
- After {ring.turns} turns of being worn everything about that ring is known.

## Weapons and armor {#weapons-armor}
<!-- rules: logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts | digest: 6c53d538a322 -->

- Equipping shows whether it is cursed.
- A weapon shows its level after {weapon.hits} hits that land.
- Armor shows its level after {armor.hits} physical hits on you.

The count belongs to the item and is kept when you take it off.

## Other ways {#other-ways}
<!-- rules: logic/items/scrolls/ScrollOfIdentify.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/actors/blobs/WaterOfAwareness.ts logic/actors/blobs/WellWater.ts logic/levels/painters/ShopPainter.ts logic/actors/mobs/npcs/Ghost.ts logic/actors/mobs/npcs/Wandmaker.ts logic/actors/mobs/npcs/Imp.ts logic/actors/mobs/Statue.ts | digest: 6157e4775bf9 -->

- {identifyScroll} makes everything about one item known.
- The {wellOfAwareness} works once. Drinking from it identifies everything you wear, and shows only the curses of what you carry. Throwing an item in identifies that item instead.
- {upgradeScroll} shows that the item is not cursed, but not its level. On a broken item it only repairs it and removes the curse.
- Already identified: weapons and armor sold in shops, the quest rewards of the {ghost}, the {wandmaker} and the {imp}, and the weapon a {statue} drops.

## Levels of found items {#found-levels}
<!-- rules: logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts logic/items/rings/Ring.ts logic/items/wands/Wand.ts logic/items/Generator.ts logic/levels/painters/RatKingPainter.ts logic/items/rings/RingOfHaggler.ts logic/items/rings/RingOfThorns.ts logic/actors/mobs/npcs/Imp.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Bandit.ts logic/actors/mobs/DM300.ts content/item-chances.ts logic/Bones.ts | digest: f7175b012727 -->

An item generated at random can be above or below the normal level. For weapons, armor and rings, a level below zero from this roll comes with a curse. Wands are never below zero. Weapons and armor lying in the {ratKing}'s room can be below zero without a curse. Randomly dropped weapons and armor are made in pairs and the one whose strength requirement fits better is kept; the table gives the chances for a single item. The {haggler} and the {thorns} are never generated at random: the {thief}, the {bandit} and {dm300} drop them, and the remains of a previous hero can also hold one that hero wore, which is cursed. They are always +{ring.fixed} and fully identified when picked up.

{table.found}

## Cursed items: how to take them off {#cursed}
<!-- rules: logic/items/Item.ts logic/items/rings/Ring.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/Wand.ts logic/items/wands/WandOfMagicMissile.ts logic/items/bag-mode.ts logic/actors/mobs/npcs/Blacksmith.ts logic/actors/mobs/npcs/Imp.ts logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Belongings.ts logic/Bones.ts logic/items/Heap.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/npcs/Shopkeeper.ts | digest: 31de8125e175 -->

A cursed weapon, armor or ring cannot be taken off. To get free of it:

- Read a {removeCurse}. It works on everything you wear and on the items in your backpack, but not on items inside other bags.
- Upgrade the item: {upgradeScroll}, the weapon chosen in a {shortSword} reforge, the wand left after a merge, or the wand chosen when disenchanting a {magicMissile}.
- Use a {enchantScroll} on a melee weapon, the {boomerang} or armor.
- Drink from the {wellOfHealth}, or be revived by an {ankh}: both free what you wear.

About cursed items:

- You find out about a curse when you put the item on, or earlier through identification.
- Once you know it is cursed, it sells for half. It cannot be sold while equipped. The {blacksmith} refuses it.
- A piece of equipment left in the remains of a previous hero is cursed, except thrown weapons held in the hand; the {boomerang} is cursed too. Its level is unknown and at most (depth − {bones.plus}) × {bones.times} ÷ {bones.per}, rounded down, plus {bones.plus}. Opening remains that hold a cursed item calls a {wraith} on that square; if the square is taken (for example you stand on it), you lose half your current health, rounded down, instead.
- The {imp} gives a ring that is upgraded and cursed at the same time.

## Negative level {#negative-level}
<!-- rules: logic/items/Item.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/rings/Ring.ts logic/items/rings/RingOfAccuracy.ts | digest: 8d48673fea10 -->

A curse and a negative level are separate things: an item can have either without the other. Each level below zero undoes one upgrade.

- Weapon of tier {weapon.tier}: minimum damage −{weapon.min}, maximum −{weapon.max}, strength needed +{weapon.str}.
- Armor of tier {armor.tier}: maximum damage blocked −{armor.block}, never below nothing, strength needed +{armor.str}.
- Ring: the effect is reversed. A {accuracyRing} two levels below zero leaves {ring.accuracy} of your accuracy.
- Only upgraded items wear out, so these never break.
