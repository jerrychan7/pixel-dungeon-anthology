## How hunger grows

Every hero has a hunger value. It starts at zero, rises by {gain} every {interval} turns and goes down when the hero eats.

| Stage | Value | Turns | {rogue} turns |
|---|---|---|---|
| Hungry | {hungry} | {hungryAfter} | {rogue.hungry} |
| Starving | {starving} | {starvingAfter} | {rogue.starving} |

For the {rogue} it rises only every {rogue.interval} turns. The turns in the table count from a hunger value of zero. Under {shadows} (standing in the foliage of the {garden} with no enemy in sight) the interval is {shadows.interval} turns instead of {interval}.

## What each stage does

**Hungry**: a message and an icon, nothing else.

**Starving**:

- Every {interval} turns ({rogue}: {rogue.interval}) there is a {starve.chance} chance to lose {starve.damage} health, which also interrupts what you are doing. You can starve to death. The one exception: it does not hurt at one health while under {paralysis}.
- Health no longer regenerates, and resting until healthy stops.
- The {freerunner}'s evasion and speed bonuses are lost.

## Regeneration

While not starving and below full health, you regain one health every {regen.interval} turns. The {ringMending} shortens the interval:

| Ring level | Turns per health point |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |

## What feeds how much

Eating takes {eat.turns} turns. The table shows how much the hunger value drops. It cannot go below zero; the rest is wasted.

| Food | Hunger reduced |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}: {mystery.side} chance of something bad (burning, rooted, poisoned or slowed). Cooking or freezing it removes that.
- {carpaccio.name}: {carpaccio.side} chance of something good (invisibility, bark skin, cure or healing).
- The {warrior} regains up to {warrior.heal} health with each meal. The {mage} recharges wands by eating.

## Other things that change hunger

- Drinking from a well of health: hunger drops to zero.
- A {warlock} gaining experience from a kill: hunger drops by {warlock.energy} and health is restored (up to {warlock.heal} on floor {warlock.depth}, more on deeper floors).
- Taking stairs up or down: hunger rises by {stairs}.
- Mining dark gold with a {pickaxe}: rises by {pickaxeCost}.
- {metabolism} healing you through its glyph: rises by {metabolismCost}.

The last three add nothing once you are starving, and the glyph does not heal then.

## {ringSatiety}

Each level of the ring makes every rise one point smaller, and two rings add up. A cursed or degraded ring makes you hungry faster. The table is for heroes other than the {rogue}.

| Ring level | Rise each time | Turns until hungry | Turns until starving |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |

## Where food comes from

- Every hero starts with one {ration.name}.
- Each floor except boss floors gets one piece of food when it is generated: {floor.ration} {ration.name}, {floor.pasty} {pasty.name}.
- Shops sell the {overpriced.name}, and some monsters drop food: see the [monster page](page:monsters).
- With the "{noFood}" challenge, food that would appear on the floor turns into gold.
