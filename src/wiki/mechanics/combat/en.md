## The order of one attack

Melee and thrown attacks both go like this:

- Roll to hit. A miss ends the attack.
- Roll the target's armor: how much it blocks this time.
- Roll the attacker's damage and subtract the blocked amount, down to zero at least.
- The attacker's extras: weapon enchantment, the {gladiator}'s combo damage and so on.
- The target's effects: extra damage from a surprise attack; when the hero is hit, {ringThorns}, {earthroot} and the armor glyph.
- Resistance or immunity to this source reduces the damage, then health is lost.

Wands do not roll to hit, and armor does not reduce them.

## Whether you hit

Each side picks a random number between zero and its own accuracy (or evasion). The attack hits if the attacker's number is not lower than the defender's.

- When accuracy A is at least evasion D, the chance to hit is 1 − D ÷ 2A.
- When accuracy is below evasion, the chance to hit is A ÷ 2D.

| Evasion compared with accuracy | Normal attack | Magic attack |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

Ranged magic attacks of monsters (the lightning of the {shaman}, the shadow bolt of the {warlock}, the gaze of the {eye}, the attack of the {burningFist} from a distance) have the attacker's number {magicFactor}, and armor does not reduce them.

The chances to hit and be hit for each monster are on the [monster page](page:monsters).

## Surprise attacks

If a monster had not noticed you on its last turn, its evasion counts as zero and you always hit. This covers sleeping monsters, monsters that could not see you behind a door or a corner, and attacks made under {invisibility}. Being hit does not make it notice you at once: it has to get its turn first. A monster under {paralysis} or {frost} also has zero evasion. The {mimic} and the {wraith} notice you as soon as they appear.

The {assassinName} deals extra damage to a monster that has not noticed them: {assassin.extra} on top of {assassin.damage} damage, that is, from one up to one less than the damage; on very small damage the extra is {assassin.small}. The {swarm}, the {thief}, the {bandit} and {yog} itself do not take this extra damage.

## Your accuracy and evasion

A level one hero has {hero.accuracy} accuracy and {hero.evasion} evasion, and gains {level.accuracy} and {level.evasion} with each level. These are multiplied:

- Each level of the {ringAccuracy}: accuracy {ring.accuracy}. Each level of the {ringEvasion}: evasion {ring.evasion}.
- Each weapon's own accuracy is on the [weapon page](page:weapons). A weapon balanced for accuracy with a {weightstone} gets accuracy {imbue.accuracy} more.
- Throwing at an adjacent enemy: accuracy {adjacentThrow}.
- When the {warrior} throws, the strength requirement counts as {warrior.throw} higher for accuracy. When the {huntress} throws, it counts as {huntress.throw} lower for accuracy and speed.
- Under {paralysis}: evasion {paralysed}.
- A {rogue} wearing armor with strength to spare gets {rogueEvasion} evasion for each extra point.
- A {freerunnerName} who is not starving and is in the middle of an action such as moving: evasion {freerunner.evasion}.

## Armor

Each time you are hit, armor blocks a whole number from zero to its armor value, all equally likely. The armor value is the tier times ({armor.tier} + upgrade level × {armor.level}, plus {armor.glyph} with a glyph). Broken armor counts as not upgraded. {barkskin} adds to the armor value.

Monster armor is rolled the same way. Thrown attacks of the {sniper} ignore the target's armor.

Armor does not block damage that is not a hit: traps, gases, burning, poison, hunger and the like.

## Your damage

- Unarmed: always {unarmed.weak} while strength is at most {unarmed.threshold}; at {unarmed.strength} strength it is {unarmed.strong}.
- With a weapon: between the weapon's minimum and maximum, middle values more often than the ends. See the [weapon page](page:weapons).
- With more strength than the weapon needs, add a number from zero to the spare points. The {huntress} gets this only when throwing, other classes only in melee.
- Under {fury}, total damage is {fury.factor}, rounded down. A {berserkerName} enters it when hit and left with {fury.health} of maximum health or less.
- A {gladiator} hitting repeatedly with a melee weapon gets extra damage from hit {combo.from} on: first {combo.first} of that hit's damage, then {combo.step} more with each hit. A short pause between hits starts the count over.

## Too little strength

Count how many points the requirement of an item is above your strength. Weapon and armor are counted separately.

| Points short | Weapon: accuracy | Weapon: attack time |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| Points short | Armor: evasion | Armor: walking time |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

Too little strength does not lower weapon damage or armor value.

## Attack speed

An attack takes the weapon's own time (one turn unarmed, see the [weapon page](page:weapons)), multiplied by:

- The strength penalty above.
- A weapon balanced for speed: {imbue.speed}.
- For a {berserkerName} with at least {berserker.from} characters in the eight cells around, each of them shortens melee attacks by {berserker.per}, friend or foe.
- Each level of the {ringHaste} makes everything you do {ring.haste} as fast.
- Under {slowName} things take longer, the more so the more of it is left: with {slow.turns} turns left the time is {slow.factor}.
- A thrown hit by a {sniper} marks the target; the next throw at it takes {sniperMark} the time.

{crippleName} only affects walking (time {cripple}), not attacking. A {freerunnerName} who is not starving and is strong enough for the worn armor runs at {freerunner.speed} speed.
