## {region.5} {#sewers}

<!-- rules: logic/actors/mobs/Swarm.ts logic/actors/mobs/Crab.ts logic/actors/mobs/Albino.ts logic/actors/mobs/Goo.ts logic/actors/mobs/npcs/Ghost.ts logic/actors/mobs/FetidRat.ts logic/actors/mobs/CursePersonification.ts content/Bestiary.ts | digest: 71d04dea4982 -->

{table.sewers}

{rules}

- {actors.mobs.Crab} moves faster than you.
- {actors.mobs.Albino} bites cause [bleeding](entry:actors.buffs.Bleeding).

{advice}

- Do not count on outrunning {actors.mobs.Crab}: [it is fast](entry:actors.mobs.Crab), so leave it alone while you are hurt.
- Heal up and bring healing to the boss: once {actors.mobs.Goo} moves, [the stairs are flooded](entry:actors.mobs.Goo) and there is no way back. See [bosses](page:tactics/bosses#goo).

**Quest: {actors.mobs.npcs.Ghost}** (one of floors {ghost.floors})

- For the rose, kill {actors.mobs.Rat}, {actors.mobs.Gnoll} or {actors.mobs.Crab}: [only kills on that floor count](entry:actors.mobs.npcs.Ghost), and the drop is certain by kill {ghost.kills}.
- For the rat skull, {actors.mobs.FetidRat} [releases paralytic gas when hit](entry:actors.mobs.FetidRat): attack from range if you can.
- Against {actors.mobs.CursePersonification}, [it knocks you back a tile](entry:actors.mobs.CursePersonification): keep chasms and traps away from your back.

## {region.10} {#prison}

<!-- rules: logic/actors/mobs/Skeleton.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Shaman.ts logic/levels/PrisonBossLevel.ts logic/actors/mobs/npcs/Wandmaker.ts content/Bestiary.ts logic/actors/mobs/Swarm.ts | digest: c084006b3d4f -->

{table.prison}

{rules}

- {actors.mobs.Skeleton} explodes on death, hurting everything around it.
- {actors.mobs.Swarm} splits into a free neighbouring tile when hit.
- {actors.mobs.Thief} steals from your backpack and runs; you get it back by killing it.
- {actors.mobs.Shaman} zaps from a distance, harder if the target stands in water.

{advice}

- Fight {actors.mobs.Swarm} in a corridor or doorway: [fewer free tiles, fewer places to split into](entry:actors.mobs.Swarm).
- When {actors.mobs.Skeleton} is low, finish it from a distance if you can: [the blast only reaches adjacent tiles](entry:actors.mobs.Skeleton).
- Go after a thief with throws or a wand: {actors.mobs.Thief} is as fast as you, and [drops what it stole when it dies](entry:actors.mobs.Thief).
- Against {actors.mobs.Shaman}, stay out of water and close in: [water makes the zap worse](entry:actors.mobs.Shaman), and next to you it can only attack in melee.
- Before entering the arena, [find the key chest](entry:items.keys.IronKey) in the room outside.

**Quest: {actors.mobs.npcs.Wandmaker}** (one of floors {wandmaker.floors})

- You [pick one of two wands](entry:actors.mobs.npcs.Wandmaker); every class can zap a wand, so it is worth doing.

## {region.15} {#caves}

<!-- rules: logic/levels/CavesLevel.ts logic/actors/mobs/Bat.ts logic/actors/mobs/Brute.ts logic/actors/mobs/Spinner.ts logic/actors/mobs/DM300.ts logic/actors/mobs/npcs/Blacksmith.ts | digest: 659cc206eac9 -->

{table.caves}

{rules}

- You see less far here: {caves.view} tiles.
- {actors.mobs.Bat} is fast and heals when it hits you.
- {actors.mobs.Brute} becomes enraged at low health and hits much harder.
- {actors.mobs.Spinner} gives you [poison](entry:actors.buffs.Poison), flees and leaves webs.

{advice}

- When {actors.mobs.Brute} is close to enraging, finish it: [enraged it hits harder](entry:actors.mobs.Brute).
- Do not rush after {actors.mobs.Spinner}: [it leaves webs as it backs away](entry:actors.mobs.Spinner).
- Bring healing to the boss: it [releases toxic gas wherever it goes](entry:actors.mobs.DM300). See [bosses](page:tactics/bosses#dm300).

**Quest: {actors.mobs.npcs.Blacksmith}** (one of floors {blacksmith.floors})

- If asked for {blacksmith.gold} pieces of {items.quest.DarkGold}: [mining costs hunger](entry:actors.mobs.npcs.Blacksmith), so take food.
- If asked for bat blood: land the [killing blow](entry:actors.mobs.npcs.Blacksmith) on {actors.mobs.Bat} with the {items.quest.Pickaxe} in hand.
- The reward is one [reforge](entry:actors.mobs.npcs.Blacksmith).

## {region.20} {#city}

<!-- rules: logic/actors/mobs/Elemental.ts logic/actors/mobs/Warlock.ts logic/actors/mobs/Monk.ts logic/actors/mobs/Golem.ts logic/actors/mobs/npcs/Imp.ts logic/actors/buffs/Burning.ts | digest: c0380802c430 -->

{table.city}

{rules}

- {actors.mobs.Elemental} sets you alight, is immune to fire and is hurt by frost.
- {actors.mobs.Warlock} shoots shadow bolts from a distance.
- {actors.mobs.Monk} can knock the weapon out of your hand.
- {actors.mobs.Golem} has heavy armor and attacks slowly.

{advice}

- Do not use fire on {actors.mobs.Elemental}: [it is immune](entry:actors.mobs.Elemental).
- Get next to {actors.mobs.Warlock} quickly: [adjacent it only attacks in melee](entry:actors.mobs.Warlock), which armor reduces.
- When {actors.mobs.Monk} disarms you, [the weapon lies at your feet](entry:actors.mobs.Monk): picking up and equipping take a turn each. {items.weapon.melee.Knuckles} cannot be knocked away.
- If {actors.mobs.Elemental} sets you alight, step into water: [it puts the fire out](entry:actors.buffs.Burning).
- Do not rely on {items.scrolls.ScrollOfTerror} or {items.scrolls.ScrollOfLullaby} against {actors.mobs.Golem}: [it is immune](entry:actors.mobs.Golem).

**Quest: {actors.mobs.npcs.Imp}** (one of floors {imp.floors})

- He asks for {imp.golem} tokens ({items.quest.DwarfToken}) from golems or {imp.monk} from monks. The reward is an identified [upgraded but cursed ring](entry:actors.mobs.npcs.Imp): to be able to take it off, read {items.scrolls.ScrollOfRemoveCurse} while it is still in the backpack.

## {region.26} {#halls}

<!-- rules: logic/levels/HallsLevel.ts logic/items/Torch.ts logic/actors/buffs/Light.ts logic/actors/mobs/Succubus.ts logic/actors/mobs/Eye.ts logic/actors/mobs/Scorpio.ts logic/levels/HallsBossLevel.ts logic/levels/LastShopLevel.ts logic/actors/buffs/Charm.ts logic/actors/hero/HeroActions.ts | digest: 57f725a5acaf -->

{table.halls}

{rules}

- On ordinary floors sight shortens with depth, as short as {halls.min}; the boss floor has {halls.boss}. Each of floors {halls.torchFloors} gets one {items.Torch}.
- {actors.mobs.Succubus} [can charm you](entry:actors.buffs.Charm).
- The beam of {actors.mobs.Eye} ignores armor.
- {actors.mobs.Scorpio} attacks only when not adjacent.

{advice}

- Light a {items.Torch} before exploring: [you see farther](entry:items.Torch) and spot enemies first.
- Get next to {actors.mobs.Scorpio}, ideally in a dead end or doorway: [adjacent it cannot attack](entry:actors.mobs.Scorpio), it only tries to back off.
- Low on health, leave the straight line of {actors.mobs.Eye} and get behind a wall: [its beam flies straight and armor does not stop it](entry:actors.mobs.Eye).
- If {actors.mobs.Succubus} has charmed you, use thrown weapons or a wand: [charm only stops melee on the charmer](entry:actors.buffs.Charm).
- Bring healing and ranged attacks to the boss floor: [the stairs vanish](entry:actors.mobs.Yog). See [bosses](page:tactics/bosses#yog).
