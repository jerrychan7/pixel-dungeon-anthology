## Surprise and doors {#surprise}

<!-- rules: logic/actors/mobs/Mob.ts logic/actors/Char.ts logic/levels/Terrain.ts logic/levels/features/Door.ts | digest: b7f53ffc75df -->

**[Rules]**

- A monster that has not noticed you does not dodge: your attack always hits ([surprise](page:mechanics/combat#surprise)). Sleeping monsters too.
- A closed door blocks sight.

**[Advice]**

- When a monster follows you, wait behind the closed door: as it walks through it has not seen you yet, so your blow [cannot miss](page:mechanics/combat#surprise).
- Walk up to a sleeping monster and strike first: [it does not dodge before it notices you](page:mechanics/combat#surprise).

## Searching {#searching}

<!-- rules: logic/actors/hero/HeroSearch.ts | digest: 1c3a2469df42 -->

**[Rules]**

- Secret doors and hidden traps are invisible until found. Searching always finds those next to you; walking past is down to luck ([noticing hidden things](page:mechanics/levelling#noticing)).

**[Advice]**

- At a dead end or along a long wall, search: [a secret door beside you is always found](page:mechanics/levelling#noticing).
- Do not search at every step: searching takes time and [hunger keeps growing](page:mechanics/hunger#growth).

## Resting {#resting}

<!-- rules: logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts logic/levels/Level.ts | digest: 4bab0e56b717 -->

**[Rules]**

- You regain one health every {regen} turns, [but not while starving](page:mechanics/hunger#regeneration).
- Resting lasts until health is full; a new enemy, damage or starvation stops it.
- Killed monsters are [gradually replaced](page:floors).

**[Advice]**

- After a fight, if you are not starving, rest before opening the next door: [health returns with time](page:mechanics/hunger#regeneration).
- Do not rest longer than you need: time passes, [hunger grows](page:mechanics/hunger#growth), and food is limited.

## Food {#food}

<!-- rules: logic/actors/buffs/Hunger.ts logic/items/food/Food.ts logic/levels/Level.ts logic/actors/hero/HeroActions.ts | digest: fd96f2c9c63d -->

**[Rules]**

- {items.food.Food} takes off {food.energy} hunger. At {hungry} you are hungry; at {starving} you starve and lose health ([stages](page:mechanics/hunger#stages)).
- Every floor except boss floors gets one food item ([where food comes from](page:mechanics/hunger#food-sources)).

**[Advice]**

- Eat once you are hungry, not before: [hunger cannot drop below zero](page:mechanics/hunger#food), so eating early wastes some.
- Eat before you starve: a starving hero [does not regenerate and loses health](page:mechanics/hunger#stages).
- Do not run back and forth between floors: [every trip on stairs adds hunger](page:mechanics/hunger#other-changes).

## Trying an unknown potion {#testing-potions}

<!-- rules: logic/items/potions/Potion.ts logic/actors/blobs/ToxicGas.ts logic/actors/buffs/Burning.ts | digest: a3a9f0845b44 -->

**[Rules]**

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} and {items.potions.PotionOfParalyticGas} hurt or hold the drinker. Once known, the game asks before you drink one.
- Some are identified by throwing them ([how potions are identified](page:mechanics/identification#potions)).
- Toxic gas does [more damage on deeper floors](page:floors).

**[Advice]**

- Drink with no monster around, at or in water: [water puts out fire](entry:actors.buffs.Burning), and while paralysed you cannot move and [dodge worse](page:mechanics/combat#accuracy-evasion).
- If it is toxic gas, walk out at once: [it hurts every turn](page:floors).
- Try potions early: [toxic gas hurts more deeper down](page:floors).
- Throwing is safer, but [only some kinds are identified that way](page:mechanics/identification#potions), and a thrown {items.potions.PotionOfStrength} is gone.

## Reading an unknown scroll {#testing-scrolls}

<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/ScrollOfChallenge.ts logic/items/scrolls/ScrollOfTeleportation.ts logic/items/scrolls/ScrollOfRemoveCurse.ts | digest: 89b9affad713 -->

**[Rules]**

- Reading a scroll identifies it. Scrolls that work on an item let you pick one from your backpack ([how scrolls are identified](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} draws every monster on the floor to you; {items.scrolls.ScrollOfTeleportation} sends you elsewhere on the floor.
- You cannot read while you have {actors.buffs.Blindness}.

**[Advice]**

- Carry unidentified gear, or gear you want to upgrade, when you read: [a scroll that asks for an item](page:mechanics/identification#scrolls) is only useful with one.
- Keep suspect gear worn or in the backpack, not in a small bag: {items.scrolls.ScrollOfRemoveCurse} [only reaches those](page:mechanics/identification#cursed).
- Clear nearby monsters first: {items.scrolls.ScrollOfChallenge} [calls the whole floor](entry:items.scrolls.ScrollOfChallenge).

## Cursed gear {#curses}

<!-- rules: logic/items/EquipableItem.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/Item.ts | digest: c253a9e53ba2 -->

**[Rules]**

- Cursed weapons, armor and rings [cannot be taken off](page:mechanics/identification#cursed). Some randomly generated gear is cursed ([levels of found items](page:mechanics/identification#found-levels)).

**[Advice]**

- If there is no hurry, do not put on unidentified gear: [a curse you discover by wearing it keeps it on](page:mechanics/identification#cursed).
- Stuck with a cursed item, use {items.scrolls.ScrollOfRemoveCurse} or {items.scrolls.ScrollOfUpgrade}: [either frees it](page:mechanics/identification#cursed).

## Keys and special rooms {#rooms}

<!-- rules: logic/levels/painters/PoolPainter.ts logic/levels/painters/TrapsPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/VaultPainter.ts logic/actors/mobs/Piranha.ts | digest: 5df389d1fe4a -->

**[Rules]**

- The {items.keys.IronKey} for a locked room is generated on the same floor.
- A floor with a {rooms.STORAGE}, {rooms.TRAPS} or {rooms.POOL} room also gets the matching potion: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} or {items.potions.PotionOfInvisibility}.

**[Advice]**

- At a locked door, look for the key on this floor: [it is here](entry:items.keys.IronKey).
- On a floor with one of those three rooms, do not throw away or gulp unknown potions found there: [the one you need for the room is among them](entry:items.potions.PotionOfLiquidFlame).
- With ranged attacks, fight {actors.mobs.Piranha} from the door: [it cannot leave the water](entry:actors.mobs.Piranha) to chase you.

## Where to spend upgrade scrolls {#upgrading}

<!-- rules: logic/Dungeon.ts logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts | digest: 118511e35c57 -->

**[Rules]**

- How many {items.scrolls.ScrollOfUpgrade} the first region gives is not fixed ([how many appear](entry:items.scrolls.ScrollOfUpgrade)).
- Upgrading lowers the strength a weapon or armor asks for; the higher the tier of a weapon, the more maximum damage each level adds ([upgrading](page:mechanics/levelling#upgrading)).
- Upgraded gear [wears out](page:mechanics/levelling#durability); another upgrade repairs it.
- Above +{enchant.safe}, upgrading an enchanted weapon or inscribed armor [may remove the magic](page:mechanics/levelling#enchantment-loss).

**[Advice]**

- Put scrolls into the high-tier gear you mean to keep: [each level gives it more](page:mechanics/levelling#upgrading).
- Gear you are not strong enough for can be helped by upgrades: [each level lowers the requirement](page:mechanics/levelling#upgrading).
- If you can, keep one back: when gear is about to break, [an upgrade repairs it](page:mechanics/levelling#durability).

## Dew vial and going upstairs {#dew-vial}

<!-- rules: logic/items/DewVial.ts logic/items/Dewdrop.ts logic/actors/hero/Hero.ts | digest: 969cc1d6d776 -->

**[Rules]**

- Only a full {items.DewVial} is drunk automatically when you fall. The fuller it is, the more each share of it heals.
- With full health, a {items.Dewdrop} you walk over goes into the vial.
- Floors you leave are saved as they were, with everything on the ground.

**[Advice]**

- Collect dew while healthy, and keep a nearly full vial: [only a full one saves your life](entry:items.DewVial).
- Leave what you cannot carry or use yet and come back for it: [floors are kept](page:floors), though stairs [cost hunger](page:mechanics/hunger#other-changes).
