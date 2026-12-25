## {actors.mobs.Goo} {#goo}

<!-- rules: logic/actors/mobs/Goo.ts logic/levels/SewerBossLevel.ts logic/actors/buffs/Ooze.ts logic/actors/buffs/Burning.ts logic/actors/mobs/Mob.ts | digest: 34a1c4a229be -->

**[Rules]**

- Once it moves, the stairs up are flooded until it dies. In water it regains {goo.heal} health per turn.
- Phase: before attacking it may charge for {goo.pumpTurns} turns ("!!!"); the charged attack reaches {goo.reach} cells.
- Resists toxic gas, {items.weapon.enchantments.Death} and {items.scrolls.ScrollOfPsionicBlast}. No immunities.
- Its hits may cover you in {actors.buffs.Ooze}.

**[Advice]**

- Walk up while it sleeps and strike first: [it cannot dodge before it notices you](page:mechanics/combat#surprise).
- On "!!!", get at least {goo.away} cells away: [the moment it has to step, the charge is lost](entry:actors.mobs.Goo).
- Lure it onto dry ground: [water heals it](entry:actors.mobs.Goo).
- If you are oozed, step into water: [water washes it off](entry:actors.buffs.Ooze); then draw it away again.
- {items.potions.PotionOfLiquidFlame} works: [it is not immune to fire](entry:actors.mobs.Goo), but [water puts fire out](entry:actors.buffs.Burning).
- Do not count on toxic gas: [it resists](entry:actors.mobs.Goo).

## {actors.mobs.Tengu} {#tengu}

<!-- rules: logic/actors/mobs/Tengu.ts logic/levels/PrisonBossLevel.ts | digest: 7aa75930ee88 -->

**[Rules]**

- It hits from any distance along a clear straight line; when it sees you but cannot hit, it teleports.
- Phase: after {tengu.attacks} attacks, if adjacent it jumps away instead of attacking, and may turn floor in the arena into visible poison dart traps. The ring of cells along the walls never changes.
- The arena door is locked; the {items.keys.IronKey} is in a chest in the room outside.
- Resists toxic gas, {actors.buffs.Poison}, {items.weapon.enchantments.Death} and {items.scrolls.ScrollOfPsionicBlast}.

**[Advice]**

- Get the key first: [its chest is in the room outside](entry:items.keys.IronKey).
- Move along the walls: [no traps appear there](entry:actors.mobs.Tengu).
- With ranged attacks, keep your distance: [it only jumps after enough attacks if adjacent](entry:actors.mobs.Tengu), so fewer traps appear.
- With melee only, just close in: [distance does not stop it hitting you](entry:actors.mobs.Tengu).
- Skip poison and toxic gas: [it resists them](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

<!-- rules: logic/actors/mobs/DM300.ts logic/levels/CavesBossLevel.ts logic/actors/buffs/GasesImmunity.ts | digest: 10ef98c5ed25 -->

**[Rules]**

- It releases toxic gas where it stands every turn.
- Phase: only when it walks do rocks fall (they may paralyse whoever is beside it), and stepping on an inactive trap repairs it.
- Immune to toxic gas; resists {items.weapon.enchantments.Death} and {items.scrolls.ScrollOfPsionicBlast}.
- The entrance closes behind you until it dies.

**[Advice]**

- In melee, stay glued to it: [while adjacent it does not walk](entry:actors.mobs.DM300), so no rocks and no repairs.
- Watch your health and step out to recover when the gas bites: [gas keeps rising under it](entry:actors.mobs.DM300).
- With ranged attacks, do not let it stay beside you: [rocks only fall right around it](entry:actors.mobs.DM300), though it repairs when it walks over inactive traps.
- Do not throw {items.potions.PotionOfToxicGas}: [it is immune](entry:actors.mobs.DM300).
- Drinking {items.potions.PotionOfPurity} [protects you from toxic gas and paralysis](entry:actors.buffs.GasesImmunity) for a short while, good for a close finish.

## {actors.mobs.King} {#king}

<!-- rules: logic/actors/mobs/King.ts logic/actors/Char.ts | digest: bf685233e33f -->

**[Rules]**

- His armor is heavy. While short of minions he walks to a pedestal to summon {actors.mobs.King.Undead} instead of attacking; the two pedestals alternate.
- Phase: the lower his health, the more minions can exist at once ([table](entry:actors.mobs.King)).
- Immune to {actors.buffs.Paralysis} and {actors.buffs.Vertigo}; resists toxic gas, {items.weapon.enchantments.Death}, {items.scrolls.ScrollOfPsionicBlast} and {items.wands.WandOfDisintegration}.

**[Advice]**

- Stand on the pedestal he is heading to: [an occupied pedestal blocks the summoning](entry:actors.mobs.King). After he hits you there he turns to the other one.
- Use wands if you have them: [a wand never misses and armor does not reduce it](page:mechanics/combat#attack-order).
- Do not let the minions surround you: their hits can [paralyse](entry:actors.mobs.King.Undead).
- Do not try to paralyse him: [he is immune](entry:actors.mobs.King).
- His death does not remove the minions: [finish them too](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

<!-- rules: logic/actors/mobs/Yog.ts logic/levels/HallsBossLevel.ts logic/actors/Char.ts logic/actors/buffs/Burning.ts | digest: 65dee17d6660 -->

**[Rules]**

- When you leave the stairs, it appears with two fists and the stairs vanish. It neither moves nor attacks.
- Phase: while the fists live it takes far less damage ([shares](entry:actors.mobs.Yog)). Killing it kills the fists.
- A melee or thrown-weapon hit on it spawns {actors.mobs.Yog.Larva} beside it.
- {actors.mobs.Yog} is immune to toxic gas, {actors.buffs.Terror}, {actors.buffs.Amok}, {actors.buffs.Burning}, {items.scrolls.ScrollOfPsionicBlast} and more.
- {actors.mobs.Yog.RottingFist} heals in water; {actors.mobs.Yog.BurningFist} attacks from a distance and sets its surroundings on fire.

**[Advice]**

- Kill the fists before the body: [hitting the body while they live is mostly wasted](entry:actors.mobs.Yog).
- Use wands on the body: [only an attack that lands spawns larvae](entry:actors.mobs.Yog.Larva).
- Draw {actors.mobs.Yog.RottingFist} onto dry ground: [water heals it](entry:actors.mobs.Yog.RottingFist).
- Stay next to {actors.mobs.Yog.BurningFist}: [armor counts against its close attack](entry:actors.mobs.Yog.BurningFist); it is surrounded by fire, so [use water](entry:actors.buffs.Burning).
- No fire on {actors.mobs.Yog.BurningFist}: [it is immune to burning](entry:actors.mobs.Yog.BurningFist).
- No poison on {actors.mobs.Yog.RottingFist}: [it is immune to poison](entry:actors.mobs.Yog.RottingFist).
- Do not quit to the title mid-fight and reload: [a bug kept from the original makes the body tougher](entry:actors.mobs.Yog).
