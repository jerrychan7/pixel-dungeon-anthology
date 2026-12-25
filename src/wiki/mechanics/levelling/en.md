## Experience and hero levels {#hero-levels}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroClass.ts logic/items/potions/PotionOfExperience.ts | digest: 5300c5b7b6e3 -->

Going from level L to the next takes {xp.base} + {xp.step} × L experience: {xp.first} at the start. Spare experience carries over. A {experiencePotion} gives exactly what is missing for the next level. Being revived by an {ankh} throws away the experience gathered towards the next level. The table lists only some levels; the formula covers the rest.

{table.xp}

Each level gives +{gain.health} maximum health (and heals that much), +{gain.attack} accuracy and +{gain.defense} evasion. A hero starts with accuracy {start.attack} and evasion {start.defense}. Levels do not give strength.

Starting health depends on the class: see [heroes](page:heroes#compare).

## Noticing hidden things {#noticing}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroSearch.ts | digest: 05ee241a3281 -->

While walking, the hero may notice a hidden door or trap nearby. The chance for each hidden tile rises up to level {awareness.last} and then stays. Searching on purpose always finds what is hidden next to you.

Loading a saved game works this chance out as if the hero were level {awareness.first}. It is only corrected by a later level-up to level {awareness.last} or lower, so from level {awareness.last} on it stays at the starting value.

{table.awareness}

## Experience from monsters {#monster-experience}
<!-- rules: logic/actors/mobs/Mob.ts logic/actors/mobs/Mimic.ts | digest: 5872de836532 -->

A monster gives experience only while the hero's level is not above its limit. You get it whether you killed the monster or something else did. Random drops continue while the hero is no more than {loot.margin} levels above that limit, and stop beyond that; the level compared is the one after receiving this monster's experience.

{table.mobs}

The {mimic} gets stronger with depth and gives more experience:

{table.mimic}

No experience: {none}.

## Subclasses {#subclasses}
<!-- rules: logic/actors/mobs/Tengu.ts logic/items/TomeOfMastery.ts | digest: 75d302a713ae -->

Reading the {tomeItem} gives a subclass; {tengu} on floor {tome.depth} drops it. How to get the book and what each of the eight subclasses does: see [heroes](page:heroes#subclasses).

## Upgrading items {#upgrading}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/WandOfMagicMissile.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/rings/RingOfHaggler.ts logic/items/rings/RingOfThorns.ts | digest: 3f28d1779bb9 -->

{upgradeScroll} works on weapons, armor, wands and rings. These cannot be upgraded: {notUpgradable}, and thrown weapons other than the boomerang. An upgrade also removes a curse, restores durability and shows that the item is not cursed. It does not reveal the level of an unidentified item. On a broken item the scroll only repairs it and removes the curse, without adding a level.

{table.upgrade}

Other ways to add a level:

- After the quest, the {blacksmith} reforges once: give two items of the same kind, both identified, neither cursed nor below level zero. The one with the higher level gets an upgrade and the other is destroyed.
- An upgraded {shortSword} can be reforged away: it is used up and another melee weapon (not the {boomerang}) gets an upgrade. This takes {reforge.turns} turns.
- A wand can be merged when you carry more than one of its kind. No quest or identification is needed. The wand you merge from disappears; the one you pick stays, one level above the higher of the two. This takes {merge.turns} turns. The level of the result is shown only if both levels were known.
- An upgraded {magicMissile} can be disenchanted: it disappears and another wand you pick gets an upgrade. This takes {disenchant.turns} turns.

## Losing an enchantment {#enchantment-loss}
<!-- rules: logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/weapon/melee/ShortSword.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/bag-mode.ts | digest: 6f5a24e844f5 -->

Upgrading an enchanted weapon or inscribed armor can remove the enchantment or glyph. For level L before the upgrade, the chance is (L − {loss.one}) / L. It never happens at level {loss.one} or below. Levels above the table follow the same rule. Reforging with a {shortSword} always keeps the enchantment; the {blacksmith}'s reforge can lose it like any other upgrade. {enchantScroll} works only on melee weapons, the {boomerang} and armor: it gives a new enchantment or glyph without changing the level.

{table.loss}

## Durability {#durability}
<!-- rules: logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/Weightstone.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/bag-mode.ts | digest: 990904692ef4 -->

Only upgraded items wear out. A weapon loses a use per hit, armor per hit taken, a wand per zap and a ring per turn worn. Once you know an item's level you are warned when it is about to break and when it breaks; an item whose level is unknown gives no warning at all. Until it is repaired, a broken weapon, armor or wand has the effect of one without upgrades, though the strength it needs and a wand's maximum charges stay as upgraded; a broken ring works like a level one ring. {upgradeScroll} repairs any of them. {enchantScroll} repairs melee weapons, the {boomerang} and armor. {weightstone} repairs a melee weapon or the {boomerang}, and you must choose a balance different from the current one. Each further level breaks sooner by the same number of uses, down to a minimum reached at level +{durability.floor}. Uses until it breaks:

{table.durability}

## Curses: how to take off cursed equipment {#curses}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/Wand.ts logic/items/wands/WandOfMagicMissile.ts logic/items/bag-mode.ts logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Belongings.ts | digest: 0aa5f57053cc -->

A cursed weapon, armor or ring cannot be taken off once equipped. Ways to lift the curse:

- Read a {removeCurse}. It works on everything you wear and on the items in your backpack, but not on items inside other bags.
- Upgrade the item. Every upgrade removes its curse: {upgradeScroll}, a {shortSword} reforge, a merge, or disenchanting a {magicMissile}.
- Use a {enchantScroll} on a melee weapon, the {boomerang} or armor.
- Drink from the {wellOfHealth}, or be revived by an {ankh}: both free everything you wear.
