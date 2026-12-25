## The order of one attack {#attack-order}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts | digest: 1794e02fb039 -->

Melee and thrown attacks both go like this:

- Roll to hit. A miss ends the attack.
- Roll the target's armor: how much it blocks this time.
- Roll the attacker's damage and subtract the blocked amount, down to zero at least.
- The attacker's extras: weapon enchantment, the {gladiator}'s combo damage, the {battlemageName}'s wand charges and so on.
- The target's effects: the {assassinName}'s extra damage to a monster that has not noticed them; when the hero is hit, {ringThorns}, {earthroot} and the armor glyph.
- Resistance or immunity to this source reduces the damage, then health is lost.

Wands do not roll to hit, and armor does not reduce them.

## Whether you hit {#hit-chance}
<!-- rules: logic/actors/Char.ts logic/actors/mobs/Eye.ts logic/actors/mobs/Shaman.ts logic/actors/mobs/Warlock.ts logic/actors/mobs/Yog.ts | digest: a3bb5e534337 -->

Each side picks a random number between zero and its own accuracy (or evasion). The attack hits if the attacker's number is not lower than the defender's.

| Evasion compared with accuracy | Normal attack | Magic attack |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

The formula, with accuracy A and evasion D:

- When A is at least D, the chance to hit is 1 − D ÷ (2 × A). For example, accuracy {ex.hit.attack} against evasion {ex.hit.defense} hits with {ex.hit.chance}.
- When A is below D, the chance to hit is A ÷ (2 × D). For example, accuracy {ex.hit.attack} against evasion {ex.miss.defense} gives {ex.miss.chance}; as a magic attack, {ex.miss.magic}.

Magic attacks of monsters have the attacker's number {magicFactor}: the gaze of the {eye} (also when adjacent), and the lightning of the {shaman}, the shadow bolt of the {warlock} and the attack of the {burningFist} from a distance (these three attack normally when adjacent). Armor does not reduce magic attacks, and {ringThorns}, {earthroot} and armor glyphs do not act on them.

The chances to hit and be hit for each monster are on the [monster page](page:monsters).

## Surprise attacks {#surprise}
<!-- rules: logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts logic/actors/buffs/Paralysis.ts logic/actors/buffs/Frost.ts logic/actors/mobs/Mimic.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/Yog.ts logic/actors/mobs/Swarm.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Bandit.ts | digest: 8fa376bac8e5 -->

If a monster had not noticed you on its last turn, its evasion counts as zero and you always hit. This covers sleeping monsters, monsters that could not see you behind a door or a corner, and attacks made while you are {invisibility}. Being hit does not make it notice you at once: it has to get its turn first. A monster that is {paralysis} or {frost} also has zero evasion. The {mimic} and the {wraith} notice you as soon as they appear.

The {assassinName} deals extra damage to a monster that has not noticed them. The damage here means what is left after armor and the attacker's extras. The extra is a number from one up to one less than that damage, for example {assassin.extra} on {assassin.damage} damage; on very small damage it is {assassin.small}, also when armor blocked everything. These do not take the extra: {exempt}.

{yog} itself always counts as not having noticed you: every attack on it hits.

## Your accuracy and evasion {#accuracy-evasion}
<!-- rules: logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts | digest: 5508dea06ecd -->

A level one hero has {hero.accuracy} accuracy and {hero.evasion} evasion, and gains {level.accuracy} and {level.evasion} with each level. For example, accuracy at level {ex.level} is {ex.levelAccuracy}.

First add: a {rogue} wearing armor with strength to spare gets {rogueEvasion} evasion for each extra point. Then multiply by the following and round down:

- Each level of the {ringAccuracy}: accuracy {ring.accuracy}. Each level of the {ringEvasion}: evasion {ring.evasion}. Levels compound, for example a +{ex.ringLevel} ring of accuracy is {ex.ringTwice}.
- Each weapon's own accuracy is on the [weapon page](page:weapons). On a weapon balanced for accuracy with a {weightstone}, accuracy is multiplied once more: {imbue.accuracy}.
- Throwing at an adjacent enemy: accuracy {adjacentThrow}.
- When the {warrior} throws, the strength requirement counts as {warrior.throw} higher for accuracy. When the {huntress} throws, it counts as {huntress.throw} lower for accuracy and speed.
- While you are {paralysis}: evasion {paralysed}.
- A {freerunnerName} who is not starving, is strong enough for the worn armor and is in the middle of an action such as moving: evasion {freerunner.evasion}.

Worked examples:

- A level {ex.level} hero with a +{ex.ringLevel} ring of accuracy has accuracy {ex.ringAccuracy}.
- A level one {rogue} with {ex.rogueSpare} strength to spare in armor and a level one ring of evasion has evasion {ex.rogueEvasion}.

## Armor {#armor}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts logic/items/armor/Armor.ts logic/actors/buffs/Barkskin.ts logic/levels/traps/GrippingTrap.ts logic/items/Bomb.ts logic/actors/mobs/Skeleton.ts | digest: 60b1421355f4 -->

Each time you are hit, armor blocks a whole number from zero to its armor value, all equally likely. Armor value = tier × ({armor.tier} + upgrade level, plus {armor.glyph} with a glyph). For example {plate} +{ex.plate.level} with a glyph, tier {ex.plate.tier}, has armor {ex.plate.value}. Broken armor counts as not upgraded. {barkskin} adds to the armor value.

Monster armor is rolled the same way. Thrown attacks of the {sniper} ignore the target's armor.

Armor does not block damage that is not a hit: gases, burning, poison, hunger and the like. Three exceptions use the armor value too:

- The gripping trap: the strength of the bleeding is reduced by a number from zero to half the armor value.
- A {bomb} blast: damage is reduced by a number from zero up to, but not including, the armor value.
- The blast of a dying {skeleton}: damage is reduced by a number from zero to half the armor value.

## Your damage {#damage}
<!-- rules: logic/actors/hero/Hero.ts logic/items/KindOfWeapon.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/wands/Wand.ts logic/actors/buffs/Fury.ts logic/actors/buffs/Combo.ts | digest: 82513d7a4173 -->

- Unarmed: always {unarmed.weak} while strength is at most {unarmed.threshold}; at {unarmed.strength} strength it is {unarmed.strong}.
- With a weapon: between the weapon's minimum and maximum, middle values more often than the ends. See the [weapon page](page:weapons).
- With more strength than the weapon needs, add a number from zero to the spare points. The {huntress} gets this only when throwing, other classes only in melee.
- Under {fury}, the rolled damage is {fury.factor} (rounded down), and armor is subtracted afterwards. For example, rolling {ex.rolled} against {ex.blocked} blocked deals {ex.plain} normally and {ex.furious} under fury. A {berserkerName} enters it after losing health for any reason and being left with {fury.health} of maximum health or less; it ends when health is above that again.
- A {battlemageName} hitting with a wand adds the wand's current charges. When the hit deals damage and the wand is not full, one charge is restored first; a full wand loses extra durability instead. For example a full {missileWand} with {mage.charges} charges adds {mage.extra}.
- A {gladiator} hitting repeatedly with a melee weapon deals extra damage: see the combo table below.

### Combo table {#combo}

A {gladiator} hitting repeatedly with a melee weapon gets extra damage from hit {combo.from} on. If the time to the next hit exceeds the turns in the table, the count starts over.

| Hit | Extra | Max turns to next |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

Every hit after that adds {combo.step} more and allows {combo.shrink} turns less. For example {ex.combo.damage} damage on hit {combo.last} adds {ex.combo.extra}. With one hit per turn the chain ends at hit {combo.last}; weapons taking more than {combo.window1} turns per hit cannot chain.

## Too little strength {#low-strength}
<!-- rules: logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts | digest: 5508dea06ecd -->

Count how many points the requirement of an item is above your strength; each point compounds. Weapon and armor are counted separately.

| Points short | Weapon: accuracy left | Weapon: attack time |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Points short | Armor: evasion left | Armor: walking time |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

For example, a level one hero two points short has accuracy {ex.shortAccuracy}. Too little strength does not lower weapon damage or armor value.

## Attack speed {#attack-speed}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts logic/items/weapon/missiles/MissileWeapon.ts logic/actors/buffs/Slow.ts logic/actors/buffs/SnipersMark.ts | digest: 493a20012d92 -->

An attack takes the weapon's own time (one turn unarmed, see the [weapon page](page:weapons)), multiplied by:

- The strength penalty above.
- A weapon balanced for speed: {imbue.speed}.
- For a {berserkerName} with at least {berserker.from} characters in the eight tiles around, each of them takes {berserker.share} off the melee attack time, friend or foe. With two the time is {berserker.two}, with all eight tiles taken {berserker.eight}.
- Each level of the {ringHaste} makes everything you do {ring.haste} as fast.
- While you are {slowName} the time is multiplied by (1 + turns left ÷ {slow.divisor}): {slow.factor} with {slow.turns} turns left, {slow.halfFactor} with {slow.half}.
- A thrown hit by a {sniper} or a {battlemageName} marks the target; the next throw at it takes {sniperMark} the time. The mark lasts only {markLasts} the weapon’s usual attack time, so throw again at once.

For example a {spear} takes {ex.spear.fit} turns per hit with enough strength and {ex.spear.short} one point short.

Being {crippleName} only affects walking (time {cripple}), not attacking. A {freerunnerName} who is not starving and is strong enough for the worn armor runs at {freerunner.speed} speed.
