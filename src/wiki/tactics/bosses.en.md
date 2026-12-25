## What works on bosses {#what-works}

<!-- rules: logic/actors/mobs/Goo.ts logic/actors/mobs/Tengu.ts logic/actors/mobs/DM300.ts logic/actors/mobs/King.ts logic/actors/mobs/Yog.ts | digest: 0de9f4d283ab -->

The table compares only paralysis, terror, lullaby, poison, fire and toxic gas; what a row does not name works.

{table.works}

Terror keeps {actors.mobs.Goo}, {actors.mobs.Tengu} and {actors.mobs.King} from attacking for a while: a chance to drink a potion. Lullaby helps little: next to you they soon wake.

## {actors.mobs.Goo} {#goo}

<!-- rules: logic/actors/mobs/Goo.ts logic/levels/SewerBossLevel.ts logic/actors/buffs/Ooze.ts logic/actors/buffs/Burning.ts logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts | digest: f9640fff3078 -->

{table.goo}

{rules}

- Once it moves, the stairs up are flooded until it dies. In water it regains {goo.heal} health per turn.
- Phase: before attacking it may charge for {goo.pumpTurns} turns ("!!!"); the charged attack reaches {goo.reach} tiles.
- Its hits may cover you in [ooze](entry:actors.buffs.Ooze).

{advice}

- While it sleeps, throw first from a distance: [it cannot dodge before it notices you](page:mechanics/combat#surprise). Unless you wear a {items.rings.RingOfShadows}, levitate or are invisible, walking up always wakes it.
- On "!!!", move until you are at least {goo.away} tiles from it: [the moment it has to step, the charge is lost](entry:actors.mobs.Goo). If you cannot get that far, stay and keep hitting.
- Lure it onto dry ground: [water heals it](entry:actors.mobs.Goo).
- Ooze does not wear off: step into water to [wash it off](entry:actors.buffs.Ooze), then draw it away again.
- {items.potions.PotionOfLiquidFlame} works: [it is not immune to fire](entry:actors.mobs.Goo), but [water puts fire out](entry:actors.buffs.Burning).

## {actors.mobs.Tengu} {#tengu}

<!-- rules: logic/actors/mobs/Tengu.ts logic/levels/PrisonBossLevel.ts | digest: 7aa75930ee88 -->

{table.tengu}

{rules}

- It hits from any distance along a clear straight line; when it sees you but cannot hit, it teleports.
- Phase: from its attack number {tengu.attacks} on, if adjacent it teleports away instead, then starts counting again. Each teleport may turn floor in the arena into visible poison dart traps. The tiles along the walls never change.
- The arena door is locked; the {items.keys.IronKey} is in a chest in the room outside.

{advice}

- Get the key first: [its chest is in the room outside](entry:items.keys.IronKey).
- Do not take long ways round because of traps: [new ones are visible](entry:actors.mobs.Tengu) and when you tap a distant tile the hero walks around them; every extra step is another hit on you.
- With melee only, just close in: [distance does not stop it hitting you](entry:actors.mobs.Tengu).

## {actors.mobs.DM300} {#dm300}

<!-- rules: logic/actors/mobs/DM300.ts logic/levels/CavesBossLevel.ts logic/actors/buffs/GasesImmunity.ts logic/actors/mobs/AiState.ts logic/actors/blobs/ToxicGas.ts logic/items/potions/PotionOfPurity.ts | digest: 0743ca1f4e93 -->

{table.dm300}

{rules}

- It releases toxic gas where it stands every turn.
- Phase: only when it walks do rocks fall (they may paralyse whoever is beside it), and when it steps on an inactive trap it repairs itself.
- The entrance closes behind you until it dies.

{advice}

- Stay next to it and do not back off: [adjacent it does not walk](entry:actors.mobs.DM300); step away and it follows, dropping rocks and repairing.
- Bring healing and drink it on the spot rather than walking off to recover: [it releases more gas every turn](entry:actors.mobs.DM300).
- Use ranged attacks while it walks up, then fight in melee. [Paralysis works](page:tactics/bosses#what-works): throw {items.potions.PotionOfParalyticGas} from afar, use ranged attacks while it is held, and stay out of the gas.
- Do not use terror on it: it walks off, and on an inactive trap it [repairs itself](entry:actors.mobs.DM300).
- Drinking {items.potions.PotionOfPurity} [protects you from toxic gas and paralysis](entry:actors.buffs.GasesImmunity) for {purity.turns} turns, good for finishing the fight in melee.

## {actors.mobs.King} {#king}

<!-- rules: logic/actors/mobs/King.ts logic/actors/Char.ts logic/levels/CityBossLevel.ts | digest: 0a1176dc22be -->

{table.king}

{rules}

- His armor is heavy. While short of minions he walks to a pedestal to summon {actors.mobs.King.Undead} instead of attacking; the two pedestals alternate.
- Phase: the lower his health, the more minions can exist at once ([table](entry:actors.mobs.King)).

{advice}

- While he walks to a pedestal he does not attack, so follow and hit him: [short of minions he goes to summon](entry:actors.mobs.King).
- Do not clear the minions first: [he only summons more](entry:actors.mobs.King).
- Use wands if you have them: [a wand does not roll to hit and armor does not reduce it](page:mechanics/combat#attack-order).
- Do not let the minions surround you: their hits can [paralyse](entry:actors.mobs.King.Undead).
- The minions outlive him and keep attacking: you can simply leave, as killing them [gives no experience](entry:actors.mobs.King.Undead).

## {actors.mobs.Yog} {#yog}

<!-- rules: logic/actors/mobs/Yog.ts logic/levels/HallsBossLevel.ts logic/actors/Char.ts logic/actors/buffs/Burning.ts logic/actors/blobs/Fire.ts | digest: 9cbfaa607ab1 -->

{table.yog}

{rules}

- When you leave the stairs, it appears with two fists and the stairs vanish. It neither moves nor attacks.
- Phase: while the fists live it takes far less damage ([shares](entry:actors.mobs.Yog)). Killing it kills the fists.
- A melee or thrown-weapon hit on it spawns {actors.mobs.Yog.Larva} beside it.
- {actors.mobs.Yog.RottingFist} heals in water; {actors.mobs.Yog.BurningFist} attacks from a distance and sets its surroundings on fire.

{advice}

- Kill the fists before the body: [hitting the body while they live is mostly wasted](entry:actors.mobs.Yog).
- Use wands on the body: [only melee and thrown hits spawn larvae](entry:actors.mobs.Yog.Larva).
- Draw {actors.mobs.Yog.RottingFist} onto dry ground: [water heals it](entry:actors.mobs.Yog.RottingFist).
- With a wand or throws, fight {actors.mobs.Yog.BurningFist} from a distance: [its ranged attack takes twice as long](entry:actors.mobs.Yog.BurningFist). Closing in pays off only in very heavy armor.
- Water does not help while you stand by it, since it relights the floor every turn: move away, then [step into water](entry:actors.buffs.Burning).
- Do not quit to the title mid-fight and reload: [a bug kept from the original makes the body tougher](entry:actors.mobs.Yog). If you must stop, close the whole page and open it again.
