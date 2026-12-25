## Surprise and doors {#surprise}

<!-- rules: logic/actors/mobs/Mob.ts logic/actors/Char.ts logic/levels/Terrain.ts logic/levels/features/Door.ts logic/actors/mobs/AiState.ts | digest: 866d05b339da -->

{rules}

- A monster that has not noticed you does not dodge: your attack always hits ([surprise](page:mechanics/combat#surprise)). Sleeping monsters too.
- A closed door blocks sight.

{advice}

- When a monster follows you, wait right beside the closed door: as it walks through it has not seen you yet, so your blow [cannot miss](page:mechanics/combat#surprise). Fast ones ({actors.mobs.Crab}, {actors.mobs.Bat}) may see you first.
- Throw something at a sleeping monster from a distance: [an unaware monster does not dodge](page:mechanics/combat#surprise). Unless you wear a {items.rings.RingOfShadows}, levitate or are invisible, walking up to it wakes it for certain; waking costs it a turn, so you still strike first, but it can dodge.

## Searching {#searching}

<!-- rules: logic/actors/hero/HeroSearch.ts | digest: 0ab999cbf7e3 -->

{rules}

- Secret doors and hidden traps are invisible until found. Searching always finds those next to you; walking past is down to luck ([noticing hidden things](page:mechanics/levelling#noticing)).

{advice}

- At a dead end or along a long wall, search: [a secret door beside you is always found](page:mechanics/levelling#noticing).

## Resting {#resting}

<!-- rules: logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts logic/levels/Level.ts | digest: 4bab0e56b717 -->

{rules}

- You regain one health every {regen} turns, [but not while starving](page:mechanics/hunger#regeneration).
- Resting lasts until health is full; a new enemy, damage or starvation stops it.
- Killed monsters are [gradually replaced](page:floors).

{advice}

- After a fight, if you are not starving, rest before opening the next door: [health returns with time](page:mechanics/hunger#regeneration).
- Do not rest longer than you need: time passes, [hunger grows](page:mechanics/hunger#growth), and food is limited.
- One {items.food.Food} lasts about {food.turns} turns, enough to [regain](page:mechanics/hunger#regeneration) only {food.heal} health: for a large loss, use healing.

## Food {#food}

<!-- rules: logic/actors/buffs/Hunger.ts logic/items/food/Food.ts logic/levels/Level.ts logic/actors/hero/HeroActions.ts logic/levels/LastShopLevel.ts | digest: 20048eaab1e0 -->

{rules}

- {items.food.Food} takes off {food.energy} hunger. At {hungry} you are hungry; at {starving} you starve and lose health ([stages](page:mechanics/hunger#stages)).
- Boss floors, the floor of the last shop and the bottom floor get no food; every other floor gets one ([where food comes from](page:mechanics/hunger#food-sources)).

{advice}

- Eat once you are hungry, not before: [hunger cannot drop below zero](page:mechanics/hunger#food), so eating early wastes some.
- Eat before you starve: a starving hero [does not regenerate and loses health](page:mechanics/hunger#stages).
- Do not run back and forth between floors: [every trip on stairs adds hunger](page:mechanics/hunger#other-changes).

## Trying an unknown potion {#testing-potions}

<!-- rules: logic/items/potions/Potion.ts logic/actors/blobs/ToxicGas.ts logic/actors/buffs/Burning.ts logic/actors/mobs/npcs/Shopkeeper.ts logic/actors/blobs/Blob.ts logic/levels/Terrain.ts logic/items/potions/PotionOfStrength.ts | digest: b55a9d887b1c -->

{rules}

- {items.potions.PotionOfToxicGas}, {items.potions.PotionOfLiquidFlame} and {items.potions.PotionOfParalyticGas} hurt or hold the drinker. Once known, the game asks before you drink one.
- Some are identified by throwing them ([how potions are identified](page:mechanics/identification#potions)).
- Toxic gas does [more damage on deeper floors](page:floors).

{advice}

- Read the scrolls you mean to read before trying potions: {items.potions.PotionOfLiquidFlame} [may burn scrolls in your backpack](entry:actors.buffs.Burning).
- Drink with no monster around, standing in water or right beside it: [water puts out fire](entry:actors.buffs.Burning).
- A door nearby helps too: if it is toxic gas, step out; a closed door [holds gas back](page:floors). If you cannot have both, choose the water.
- While paralysed you cannot move and [dodge worse](page:mechanics/combat#accuracy-evasion).
- Do not test potions or scrolls in front of {actors.mobs.npcs.Shopkeeper}: [he leaves with his goods](entry:actors.mobs.npcs.Shopkeeper).
- Drink {items.potions.PotionOfStrength} as soon as you know it: [the strength is permanent](entry:items.potions.PotionOfStrength).
- Try potions early: [toxic gas hurts more deeper down](page:floors).
- Throwing is safer, but [only some kinds are identified that way](page:mechanics/identification#potions), and a thrown {items.potions.PotionOfStrength} is gone.

## Reading an unknown scroll {#testing-scrolls}

<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/ScrollOfChallenge.ts logic/items/scrolls/ScrollOfTeleportation.ts logic/items/scrolls/ScrollOfRemoveCurse.ts | digest: 89b9affad713 -->

{rules}

- Reading a scroll identifies it. Scrolls that work on an item let you pick one that you wear or carry ([how scrolls are identified](page:mechanics/identification#scrolls)).
- {items.scrolls.ScrollOfChallenge} draws every monster on the floor to you; {items.scrolls.ScrollOfTeleportation} sends you elsewhere on the floor.
- You cannot read while you have [blindness](entry:actors.buffs.Blindness).

{advice}

- Carry unidentified gear, or gear you want to upgrade, when you read: [a scroll that asks for an item](page:mechanics/identification#scrolls) is only useful with one.
- Clear nearby monsters first: {items.scrolls.ScrollOfChallenge} [calls the whole floor](entry:items.scrolls.ScrollOfChallenge).

## Cursed gear {#curses}

<!-- rules: logic/items/EquipableItem.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/Item.ts | digest: c253a9e53ba2 -->

{rules}

- Cursed weapons, armor and rings [cannot be taken off](page:mechanics/identification#cursed). Some randomly generated gear is cursed ([levels of found items](page:mechanics/identification#found-levels)).

{advice}

- If there is no hurry, do not put on unidentified gear: [a curse you discover by wearing it keeps it on](page:mechanics/identification#cursed).
- Stuck with a cursed item, use {items.scrolls.ScrollOfRemoveCurse} first. {items.scrolls.ScrollOfUpgrade} [frees it too](page:mechanics/identification#cursed), but they are few: only worth it on gear you mean to keep.

## Keys and special rooms {#rooms}

<!-- rules: logic/levels/painters/PoolPainter.ts logic/levels/painters/TrapsPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/VaultPainter.ts logic/actors/mobs/Piranha.ts | digest: 5df389d1fe4a -->

{rules}

- The {items.keys.IronKey} for a locked room is generated on the same floor.
- A floor with one of the rooms {rooms.STORAGE}, {rooms.TRAPS} or {rooms.POOL} also gets the matching potion: {items.potions.PotionOfLiquidFlame}, {items.potions.PotionOfLevitation} or {items.potions.PotionOfInvisibility}.

{advice}

- At a locked door, look for the key on this floor: [it is here](entry:items.keys.IronKey).
- On a floor with one of those three rooms, do not throw away or gulp unknown potions found there: [the one you need for the room is among them](entry:items.potions.PotionOfLiquidFlame).
- Do not fight {actors.mobs.Piranha} from the doorway: the first tile inside is water and it can bite you there. Drop something in the doorway so the door stays open, step one tile back and throw: [it cannot leave the water](entry:actors.mobs.Piranha).

## Where to spend upgrade scrolls {#upgrading}

<!-- rules: logic/Dungeon.ts logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/scrolls/ScrollOfUpgrade.ts | digest: b25f54d176d2 -->

{rules}

- How many {items.scrolls.ScrollOfUpgrade} the first region gives is not fixed ([how many appear](entry:items.scrolls.ScrollOfUpgrade)).
- Upgrading lowers the strength a weapon or armor asks for; the higher the tier of a weapon, the more maximum damage each level adds ([upgrading](page:mechanics/levelling#upgrading)).
- Upgraded gear [wears out](page:mechanics/levelling#durability); another upgrade repairs it.
- From +{enchant.lose} on, upgrading an enchanted weapon or inscribed armor [may remove the magic](page:mechanics/levelling#enchantment-loss).

{advice}

- Put scrolls into the high-tier gear you mean to keep: [each level gives it more](page:mechanics/levelling#upgrading). The price: [the higher the level, the faster it wears](page:mechanics/levelling#durability).
- Gear you are not strong enough for can be helped by upgrades: [each level lowers the requirement](page:mechanics/levelling#upgrading).
- If you keep one back, use it before the gear breaks: [an upgrade restores durability](page:mechanics/levelling#durability), but on broken gear it only repairs and [adds no level](entry:items.scrolls.ScrollOfUpgrade).
- Other ways: reforging with an upgraded {items.weapon.melee.ShortSword}, merging [wands](page:wands), and the [reforge](entry:actors.mobs.npcs.Blacksmith) of {actors.mobs.npcs.Blacksmith} (keep two of a kind).

## Tombs, remains, chests and statues {#dangers}

<!-- rules: logic/items/Heap.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/Mimic.ts logic/actors/mobs/Statue.ts logic/actors/blobs/SacrificialFire.ts logic/levels/RegularLevel.ts | digest: f7cda25061dd -->

{rules}

- Opening a tomb calls up {actors.mobs.Wraith} on the free tiles above, below and beside you; some chests are {actors.mobs.Mimic}.

{advice}

- Leave tombs shut until a wand has a charge for each {actors.mobs.Wraith}, and open them where few tiles around you are free: [wands do not roll to hit](page:mechanics/combat#attack-order), melee rarely hits them.
- Before searching remains, note the nearest door: a cursed item inside [calls up](page:mechanics/identification#cursed) a {actors.mobs.Wraith}. Step out, wait right beside the door, and your strike as it comes in [cannot miss](page:mechanics/combat#surprise).
- When hurt, leave chests shut: [one may be a mimic](entry:actors.mobs.Mimic).
- Leave {actors.mobs.Statue} until you are ready: [it stays still until it takes damage](entry:actors.mobs.Statue), but reading {items.scrolls.ScrollOfTerror} or {items.scrolls.ScrollOfLullaby} with it in view also sets it moving.
- When hurt, stay off the fire of the {rooms.ALTAR}: [it draws monsters](entry:rooms.ALTAR).

## Dew vial and going upstairs {#dew-vial}

<!-- rules: logic/items/DewVial.ts logic/items/Dewdrop.ts logic/actors/hero/Hero.ts | digest: 969cc1d6d776 -->

{rules}

- Only a full {items.DewVial} is drunk automatically when your health runs out. The fuller it is, the more each share of it heals.
- With full health, a {items.Dewdrop} you walk over goes into the vial.
- Floors you leave are saved as they were, with everything on the ground.

{advice}

- Collect dew while at full health, and save a nearly full vial instead of drinking it: [only a full one saves your life](entry:items.DewVial).
- Leave what you cannot carry or use yet and come back for it: floors are kept as you left them, though stairs [cost hunger](page:mechanics/hunger#other-changes).
