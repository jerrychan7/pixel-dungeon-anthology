## {class.WARRIOR} {#warrior}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/actors/hero/Hero.ts logic/actors/buffs/Combo.ts logic/actors/buffs/Fury.ts | digest: 6f817a007e40 -->

**[Rules]**

- Starts with a little more strength, a {items.weapon.melee.ShortSword} and darts, and knows {items.potions.PotionOfStrength}. Eating restores health. ([start and traits](page:heroes#warrior))

**[Advice]**

- Eat when you are both hurt and hungry: [food heals you](page:mechanics/hunger#food).
- Pick [{sub.GLADIATOR}](page:heroes#gladiator) if you keep swinging a melee weapon: [hits in a row add damage](page:mechanics/combat#combo); thrown weapons do not count.
- Pick [{sub.BERSERKER}](page:heroes#berserker) if you dare fight on low health: [damage rises then](page:heroes#berserker), and you attack faster when surrounded.

## {class.MAGE} {#mage}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/items/wands/Wand.ts logic/actors/hero/Hero.ts logic/actors/hero/Belongings.ts | digest: 468564625a88 -->

**[Rules]**

- Starts with {items.weapon.melee.Knuckles} and {items.wands.WandOfMagicMissile}, and knows {items.scrolls.ScrollOfIdentify}. Only the mage can wield a wand as a melee weapon; eating charges wands. ([start and traits](page:heroes#mage))

**[Advice]**

- Wear enemies down with the wand and switch to melee when it is empty: [wands slowly recharge](page:wands).
- Wait until you are hungry to eat, and pick a moment when a wand is not full: [each wand regains one charge](page:mechanics/hunger#food).
- Pick [{sub.BATTLEMAGE}](page:heroes#battlemage) if you will fight with the wand in hand: [melee charges it and adds damage](page:heroes#battlemage).
- Pick [{sub.WARLOCK}](page:heroes#warlock) if you clear many monsters: [kills heal and ease hunger](page:heroes#warlock); monsters too weak to give experience do not.

## {class.ROGUE} {#rogue}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/actors/buffs/Hunger.ts logic/actors/hero/HeroSearch.ts logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts | digest: dac6feee90e8 -->

**[Rules]**

- Starts with a {items.weapon.melee.Dagger}, {items.rings.RingOfShadows} and darts, and knows {items.scrolls.ScrollOfMagicMapping}. Notices hidden things more easily and grows hungry more slowly. ([start and traits](page:heroes#rogue))

**[Advice]**

- Use doors to get close: with the ring [you are harder to notice](entry:items.rings.RingOfShadows), giving a chance to strike [before it sees you](page:mechanics/combat#surprise); walking up can still wake it.
- Do not wear armor beyond your strength: [spare strength gives you extra dodge](page:mechanics/combat#accuracy-evasion).
- Pick [{sub.ASSASSIN}](page:heroes#assassin) if you like ambushes: [surprise attacks deal extra damage](page:mechanics/combat#surprise), though not against every monster.
- Pick [{sub.FREERUNNER}](page:heroes#freerunner) if you like to move and break off: [dodge and speed rise on the move](page:heroes#freerunner), not while starving.

## {class.HUNTRESS} {#huntress}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/items/weapon/missiles/Boomerang.ts logic/actors/buffs/SnipersMark.ts logic/levels/features/HighGrass.ts | digest: 6d19127d043d -->

**[Rules]**

- Starts with less maximum health, a {items.weapon.melee.Dagger} and a {items.weapon.missiles.Boomerang}, and senses nearby monsters. Spare strength adds to thrown damage. ([start and traits](page:heroes#huntress))

**[Advice]**

- Throw the {items.weapon.missiles.Boomerang} before closing in: [it comes back and can be upgraded](entry:items.weapon.missiles.Boomerang).
- Do not wait until they are beside you to throw: [accuracy against an adjacent target is halved](page:mechanics/combat#hit-chance).
- Pick [{sub.SNIPER}](page:heroes#sniper) if you mostly throw: [ranged hits ignore armor](page:mechanics/combat#armor).
- Pick [{sub.WARDEN}](page:heroes#warden) if you like tall grass: [grass gives bark armor and plants help more](page:heroes#warden); less under the no-herbalism challenge.
