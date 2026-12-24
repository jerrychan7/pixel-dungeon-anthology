## Experience and hero levels

Going from level L to the next takes {xp.base} + {xp.step} × L experience: {xp.first} at the start. Spare experience carries over. A {experiencePotion} gives exactly what is missing for the next level.

{table.xp}

Each level gives +{gain.health} maximum health (and heals that much), +{gain.attack} accuracy and +{gain.defense} evasion. A hero starts with accuracy {start.attack} and evasion {start.defense}. Levels do not give strength.

Starting health:

{table.startHealth}

## Noticing hidden things

While walking, the hero may notice a hidden door or trap nearby. The chance for each hidden tile rises up to level {awareness.last} and then stays. Searching on purpose always finds what is hidden next to you.

{table.awareness}

## Experience from monsters

A monster gives experience only while the hero's level is not above its limit. You get it whether you killed the monster or something else did. Random drops continue until the hero is {loot.margin} levels above that limit.

{table.mobs}

The {mimic} gets stronger with depth and gives more experience:

{table.mimic}

No experience: {none}.

## Subclasses

{tengu} drops the {tomeItem} on floor {tome.depth}. Once you have picked it up with a class, new games with that class start with it; {tengu} then drops another only if you have already read yours. Reading it takes {tome.turns} turns and you cannot read while blinded. A later tome lets you switch to the other subclass of your class.

{table.gladiatorText}

Only melee weapon hits count. The chain ends if the next hit comes too late.

{table.combo}

{table.berserkerText}

Fury starts when damage leaves you at or below {fury.health} of maximum health, adds {fury.bonus} damage and ends once you are above that line.

Attacks are faster when at least two characters, friend or foe, stand next to you:

{table.berserker}

{table.battlemageText}

With a wand in the weapon slot, each hit adds the wand's current charges to the damage. A hit that does damage restores one charge to that wand. A full wand gains nothing and loses a point of durability instead, if it is upgraded. Battlemages also mark targets like snipers when they throw.

{table.warlockText}

It happens only when you gain experience, so killing a monster that gives none does nothing. It also feeds you: hunger goes back by as much as {warlock.hunger} turns add. Health restored by depth:

{table.warlock}

{table.assassinText}

It works on a monster that has not noticed you. For a hit of {assassin.damage} damage the extra is {assassin.extra}.

{table.freerunnerText}

While not starving and not wearing armor too heavy for you, you move {runner.speed} faster and your evasion while moving is multiplied by {runner.evasion}.

{table.sniperText}

Thrown weapons ignore armor. A thrown hit marks the target for {sniper.mark} attack times. If your next throw is at the marked target, it takes {sniper.throw} of the usual time.

{table.wardenText}

Stepping on high grass or a plant gives barkskin worth {warden.bark} of maximum health, which fades by one point each turn. A plant that withers may leave a seed ({warden.seed}) or a dewdrop ({warden.dew}).

## Upgrading items

{upgradeScroll} works on weapons, armor, wands and rings. These cannot be upgraded: {notUpgradable}, and thrown weapons other than the boomerang. An upgrade also removes a curse, restores durability and shows that the item is not cursed. It does not reveal the level of an unidentified item. On a broken item the scroll only repairs it and removes the curse, without adding a level.

{table.upgrade}

After the quest, the {blacksmith} reforges once: give two identical items, both identified, neither cursed nor below level zero. The better one gets an upgrade and the other is destroyed. Merging two wands of the same kind consumes one and leaves the other one level above the higher of the two.

## Losing an enchantment

Upgrading an enchanted weapon or inscribed armor can remove the enchantment or glyph. For level L before the upgrade, the chance is (L − {loss.one}) / L. It never happens at level {loss.one} or below. Levels above the table follow the same rule. {enchantScroll} gives a new enchantment or glyph without changing the level.

{table.loss}

## Durability

Only upgraded items wear out. A weapon loses a use per hit, armor per hit taken, a wand per zap and a ring per turn worn. You get a warning near the end. Until it is repaired, a broken weapon, armor or wand works like one without upgrades, and a broken ring like a level one ring. {upgradeScroll} and {enchantScroll} repair it, and so does {weightstone} for a weapon. Each further level breaks sooner by the same number of uses, above the table too. Uses until it breaks:

{table.durability}

## Curses

A cursed weapon, armor or ring cannot be taken off once equipped. {removeCurse} removes the curse from everything you wear and from the items in your backpack, but not from items inside other bags. {upgradeScroll} and {enchantScroll} remove it from the chosen item.
