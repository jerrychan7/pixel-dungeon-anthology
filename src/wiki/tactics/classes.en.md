## {class.WARRIOR} {#warrior}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/actors/hero/Hero.ts logic/actors/buffs/Combo.ts logic/actors/buffs/Fury.ts | digest: 6f817a007e40 -->

**[Rules]**

- Starts with a little more strength, a {items.weapon.melee.ShortSword} and darts, and knows {items.potions.PotionOfStrength}. Eating restores health.

**[Advice]**

- Eat when you are both hurt and hungry: [food heals you](page:mechanics/hunger#food).
- Pick {sub.GLADIATOR} if you keep swinging a melee weapon: [hits in a row add damage](page:mechanics/combat#combo); thrown weapons do not count.
- Pick {sub.BERSERKER} if you dare fight on low health: [damage rises then](page:mechanics/levelling#subclasses).

## {class.MAGE} {#mage}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/items/wands/Wand.ts logic/actors/hero/Hero.ts | digest: fc58b498e401 -->

**[Rules]**

- Starts with {items.weapon.melee.Knuckles} and {items.wands.WandOfMagicMissile}, and knows {items.scrolls.ScrollOfIdentify}. Only the mage can wield a wand as a melee weapon; eating charges wands.

**[Advice]**

- Wear enemies down with the wand and switch to melee when it is empty: [wands slowly recharge](page:wands).
- Eat when charges are low: [food charges your wands](page:mechanics/hunger#food).
- Pick {sub.BATTLEMAGE} if you will fight with the wand in hand: [melee charges it and adds damage](page:mechanics/levelling#subclasses).
- Pick {sub.WARLOCK} if you clear many monsters: [kills heal and ease hunger](page:mechanics/levelling#subclasses); monsters too weak to give experience do not.

## {class.ROGUE} {#rogue}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/actors/buffs/Hunger.ts logic/actors/hero/HeroSearch.ts logic/actors/mobs/Mob.ts | digest: ba87938ea046 -->

**[Rules]**

- Starts with a {items.weapon.melee.Dagger}, {items.rings.RingOfShadows} and darts, and knows {items.scrolls.ScrollOfMagicMapping}. Notices hidden things more easily and grows hungry more slowly.

**[Advice]**

- Approach behind doors and unseen: with the ring [you are harder to notice](entry:items.rings.RingOfShadows), and [an unaware monster cannot dodge](page:mechanics/combat#surprise).
- Do not wear armor beyond your strength: [spare strength gives you extra dodge](page:mechanics/combat#accuracy-evasion).
- Pick {sub.ASSASSIN} if you like ambushes: [surprise attacks deal extra damage](page:mechanics/combat#surprise), though not against every monster.
- Pick {sub.FREERUNNER} if you like to move and break off: [dodge and speed rise on the move](page:mechanics/levelling#subclasses), not while starving.

## {class.HUNTRESS} {#huntress}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/items/weapon/missiles/Boomerang.ts logic/actors/buffs/SnipersMark.ts logic/levels/features/HighGrass.ts | digest: 6d19127d043d -->

**[Rules]**

- Starts with less maximum health, a {items.weapon.melee.Dagger} and a {items.weapon.missiles.Boomerang}, and senses nearby monsters. Spare strength adds to thrown damage.

**[Advice]**

- Throw the {items.weapon.missiles.Boomerang} before closing in: [it comes back and can be upgraded](entry:items.weapon.missiles.Boomerang).
- Do not wait until they are beside you to throw: [accuracy against an adjacent target is halved](page:mechanics/combat#hit-chance).
- Pick {sub.SNIPER} if you mostly throw: [ranged hits ignore armor](page:mechanics/combat#armor).
- Pick {sub.WARDEN} if you like tall grass: [grass gives bark armor and plants help more](page:mechanics/levelling#subclasses); less under the no-herbalism challenge.
