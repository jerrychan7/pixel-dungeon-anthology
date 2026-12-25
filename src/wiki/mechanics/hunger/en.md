## How hunger grows {#growth}
<!-- rules: logic/actors/buffs/Hunger.ts logic/actors/hero/Hero.ts logic/actors/buffs/Shadows.ts logic/actors/blobs/Foliage.ts | digest: 4db0f4fae821 -->

Every hero has a hunger value. It starts at zero, rises by {gain} every {interval} turns and goes down when the hero eats.

| Stage | Value | On turn | {rogue} |
|---|---|---|---|
| Hungry | {hungry} | {hungryAfter} | {rogue.hungry} |
| Starving | {starving} | {starvingAfter} | {rogue.starving} |

For the {rogue} it rises only every {rogue.interval} turns. The table shows the turn on which a new hero reaches each stage. The first rise is on turn zero; counting again after eating down to zero takes at most one interval longer. While you are {shadows} (standing in the light of the {garden} with no enemy in sight) the interval is {shadows.interval} turns instead of {interval} ({rogue}: {shadows.rogue}).

## What each stage does {#stages}
<!-- rules: logic/actors/buffs/Hunger.ts logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts | digest: 7bb1728ccb21 -->

**Hungry**: a message and an icon, nothing else.

**Starving**:

- Every {interval} turns ({rogue}: {rogue.interval}) there is a {starve.chance} chance to lose {starve.damage} health, which also interrupts what you are doing. You can starve to death. The one exception: it does not hurt while you are {paralysis} and have only one health left. On average that is one health in about {starve.average} turns (slower for the {rogue}).
- Health no longer regenerates, and resting until healthy stops.
- The {freerunner}'s evasion and speed bonuses are lost.

## Regeneration {#regeneration}
<!-- rules: logic/actors/buffs/Regeneration.ts logic/items/rings/RingOfMending.ts | digest: 18fd78632b19 -->

While not starving and below full health, you regain one health every {regen.interval} turns. The {ringMending} shortens the interval; one with a negative level lengthens it:

| Ring level | Turns per health point |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## What feeds how much {#food}
<!-- rules: logic/items/food/Food.ts logic/items/food/Pasty.ts logic/items/food/OverpricedRation.ts logic/items/food/MysteryMeat.ts logic/items/food/ChargrilledMeat.ts logic/items/food/FrozenCarpaccio.ts logic/items/Heap.ts | digest: 3bb630493021 -->

Eating takes {eat.turns} turns. The table shows how much the hunger value drops. It cannot go below zero; the rest is wasted. For example, eating a {ration.name} at {meal.before} leaves {meal.after}.

| Food | Hunger reduced |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} chance of something bad ({burning}, {roots}, {poison} or {slowName}). Cooking or freezing it removes that.
- {carpaccio.name}: {carpaccio.side} chance of something good ({invisibility}, {barkskin}, a cure or healing).
- The {warrior} regains up to {warrior.heal} health with each meal. The {mage} recharges wands by eating.

## Other things that change hunger {#other-changes}
<!-- rules: logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Hero.ts logic/actors/hero/HeroActions.ts logic/items/quest/Pickaxe.ts logic/items/armor/glyphs/Metabolism.ts | digest: fd8f90053735 -->

- Drinking from a well of health: hunger drops to zero.
- Coming back with {ankh}: hunger starts again from zero, whatever killed you.
- A {warlock} gaining experience (from a kill or a potion of experience): hunger drops by {warlock.energy} and health is restored (up to {warlock.heal} on floor {warlock.depth}, more on deeper floors).
- Taking stairs up or down: hunger rises by {stairs}.
- Mining dark gold with a {pickaxe}: rises by {pickaxeCost}.
- {metabolism} healing you through its glyph: rises by {metabolismCost}.

The last three add nothing once you are starving, and the glyph does not heal then.

## {ringSatiety} {#ring-of-satiety}
<!-- rules: logic/actors/buffs/Hunger.ts logic/items/rings/RingOfSatiety.ts | digest: 3fa6d66b7594 -->

Each rise is {gain} minus the ring level, and two rings add up. For example a +{satiety.example} ring makes each rise {satiety.exampleGain}. A ring with a negative level makes you hungry faster. Higher levels follow the same rule. The table is for heroes other than the {rogue}.

| Ring level | Rise each time | Hungry on turn | Starving on turn |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## Where food comes from {#food-sources}
<!-- rules: logic/actors/hero/init-hero.ts logic/levels/Level.ts logic/levels/RegularLevel.ts logic/levels/LastShopLevel.ts logic/levels/painters/ShopPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/PitPainter.ts content/item-chances.ts logic/Dungeon.ts | digest: 8e78078b837f -->

- Every hero starts with one {ration.name}.
- Each floor gets one piece of food when it is generated ({floor.ration} {ration.name}, {floor.pasty} {pasty.name}), except these floors: {floors.none}.
- Storage rooms and pit rooms may hold more food.
- The shops on floors {shops.all} sell the {overpriced.name}, {shops.rations} each; all their goods are on the [floor page](page:floors). {shopFloor21}
- Some monsters drop food: see the [monster page](page:monsters).
- With the "{noFood}" challenge, food that would lie on the ground turns into gold.
