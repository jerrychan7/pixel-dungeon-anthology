## {region.5} {#sewers}

<!-- rules: logic/actors/mobs/Swarm.ts logic/actors/mobs/Crab.ts logic/actors/mobs/Albino.ts logic/actors/mobs/Goo.ts logic/actors/mobs/npcs/Ghost.ts logic/actors/mobs/FetidRat.ts logic/actors/mobs/CursePersonification.ts | digest: 0e192956a0a1 -->

**[Rules]**

- {actors.mobs.Swarm} splits into a free neighbouring cell when hit.
- {actors.mobs.Crab} moves faster than you.
- {actors.mobs.Albino} bites cause {actors.buffs.Bleeding}.
- The boss is {actors.mobs.Goo}.

**[Advice]**

- Fight {actors.mobs.Swarm} in a corridor or doorway: [fewer free cells, fewer places to split into](entry:actors.mobs.Swarm).
- Do not count on outrunning {actors.mobs.Crab}: [it is fast](entry:actors.mobs.Crab), so leave it alone while hurt.
- Heal up and bring healing to the boss: once {actors.mobs.Goo} moves, [the stairs are flooded](entry:actors.mobs.Goo) and there is no way back. See [bosses](page:tactics/bosses#goo).

**Quest: {actors.mobs.npcs.Ghost}** (one of floors {ghost.floors})

- For the rose, [only monsters on that floor count](entry:actors.mobs.npcs.Ghost); the drop is certain by kill {ghost.kills}.
- For the rat skull, {actors.mobs.FetidRat} [releases paralytic gas when hit](entry:actors.mobs.FetidRat): attack from range if you can.
- Against {actors.mobs.CursePersonification}, [it knocks you back a cell](entry:actors.mobs.CursePersonification): keep chasms and traps away from your back.

## {region.10} {#prison}

<!-- rules: logic/actors/mobs/Skeleton.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Shaman.ts logic/levels/PrisonBossLevel.ts logic/actors/mobs/npcs/Wandmaker.ts | digest: 0d660f146e20 -->

**[Rules]**

- {actors.mobs.Skeleton} explodes on death, hurting everything around it.
- {actors.mobs.Thief} steals from your backpack and runs; you get it back by killing it.
- {actors.mobs.Shaman} zaps from a distance, harder if the target stands in water.
- The boss is {actors.mobs.Tengu}.

**[Advice]**

- When {actors.mobs.Skeleton} is low, finish it from a distance if you can: [the blast only reaches adjacent cells](entry:actors.mobs.Skeleton); otherwise keep your armor on.
- Chase a thief at once: {actors.mobs.Thief} [drops what it stole when it dies](entry:actors.mobs.Thief).
- Against {actors.mobs.Shaman}, stay out of water and close in: [water makes the zap worse](entry:actors.mobs.Shaman), and adjacent it can only strike.
- Before entering the arena, [find the key chest](entry:items.keys.IronKey) in the room outside.

**Quest: {actors.mobs.npcs.Wandmaker}** (one of floors {wandmaker.floors})

- You [pick one of two wands](entry:actors.mobs.npcs.Wandmaker); every class can zap a wand, so it is worth doing.

## {region.15} {#caves}

<!-- rules: logic/levels/CavesLevel.ts logic/actors/mobs/Bat.ts logic/actors/mobs/Brute.ts logic/actors/mobs/Spinner.ts logic/actors/mobs/DM300.ts logic/actors/mobs/npcs/Blacksmith.ts | digest: 659cc206eac9 -->

**[Rules]**

- You see less far here: {caves.view} cells.
- {actors.mobs.Bat} is fast and heals when it hits you.
- {actors.mobs.Brute} becomes enraged at low health and hits much harder.
- {actors.mobs.Spinner} gives you {actors.buffs.Poison}, flees and leaves webs.
- The boss is {actors.mobs.DM300}.

**[Advice]**

- When {actors.mobs.Brute} is close to enraging, finish it: [enraged it hits harder](entry:actors.mobs.Brute).
- Do not rush after {actors.mobs.Spinner}: [it leaves webs as it backs away](entry:actors.mobs.Spinner).
- Bring healing to the boss: it [releases toxic gas wherever it goes](entry:actors.mobs.DM300). See [bosses](page:tactics/bosses#dm300).

**Quest: {actors.mobs.npcs.Blacksmith}** (one of floors {blacksmith.floors})

- If asked for {blacksmith.gold} of {items.quest.DarkGold}: [mining costs hunger](entry:actors.mobs.npcs.Blacksmith), so take food.
- If asked for bat blood: land the [killing blow](entry:actors.mobs.npcs.Blacksmith) on {actors.mobs.Bat} with the {items.quest.Pickaxe} in hand.
- The reward is one [reforge](entry:actors.mobs.npcs.Blacksmith).

## {region.20} {#city}

<!-- rules: logic/actors/mobs/Elemental.ts logic/actors/mobs/Warlock.ts logic/actors/mobs/Monk.ts logic/actors/mobs/Golem.ts logic/actors/mobs/npcs/Imp.ts | digest: 8f022b2a1197 -->

**[Rules]**

- {actors.mobs.Elemental} sets you alight, is immune to fire and is hurt by frost.
- {actors.mobs.Warlock} shoots shadow bolts from a distance.
- {actors.mobs.Monk} can knock the weapon out of your hand.
- {actors.mobs.Golem} has heavy armor and attacks slowly.
- The boss is {actors.mobs.King}.

**[Advice]**

- Do not use fire on {actors.mobs.Elemental}: [it is immune](entry:actors.mobs.Elemental).
- Get next to {actors.mobs.Warlock} quickly: [adjacent it only strikes](entry:actors.mobs.Warlock), which armor reduces.
- Pick your weapon up at once when {actors.mobs.Monk} disarms you: [it lies at your feet](entry:actors.mobs.Monk).
- Do not rely on {items.scrolls.ScrollOfTerror} or {items.scrolls.ScrollOfLullaby} against {actors.mobs.Golem}: [it is immune](entry:actors.mobs.Golem).

**Quest: {actors.mobs.npcs.Imp}** (one of floors {imp.floors})

- It asks for {imp.golem} or {imp.monk} of {items.quest.DwarfToken}. The reward is a [strong but cursed ring](entry:actors.mobs.npcs.Imp): decide before putting it on, because it stays on.

## {region.26} {#halls}

<!-- rules: logic/levels/HallsLevel.ts logic/items/Torch.ts logic/actors/buffs/Light.ts logic/actors/mobs/Succubus.ts logic/actors/mobs/Eye.ts logic/actors/mobs/Scorpio.ts logic/levels/HallsBossLevel.ts | digest: 233f2030bb32 -->

**[Rules]**

- Sight shortens with depth; every floor but the boss floor gets one {items.Torch}.
- {actors.mobs.Succubus} can give you {actors.buffs.Charm}.
- The beam of {actors.mobs.Eye} ignores armor.
- {actors.mobs.Scorpio} attacks only when not adjacent.
- The boss is {actors.mobs.Yog}.

**[Advice]**

- Light a {items.Torch} before exploring: [you see farther](entry:items.Torch) and spot enemies first.
- Get next to {actors.mobs.Scorpio}, ideally in a dead end or doorway: [adjacent it cannot attack](entry:actors.mobs.Scorpio), it only tries to back off.
- Low on health, leave the straight line of {actors.mobs.Eye} and get behind a wall: [its beam flies straight and armor does not help](entry:actors.mobs.Eye).
- Bring healing and ranged attacks to the last floor: [the stairs vanish](entry:actors.mobs.Yog). See [bosses](page:tactics/bosses#yog).
