## {class.WARRIOR} {#warrior}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/actors/hero/Hero.ts logic/actors/buffs/Combo.ts logic/actors/buffs/Fury.ts | digest: 6f817a007e40 -->

**【规则】**

- 开局力量多一点，带{items.weapon.melee.ShortSword}和飞镖，认识{items.potions.PotionOfStrength}。吃东西时回血。

**【建议】**

- 受伤又饿了的时候再吃：[吃东西能回血](page:mechanics/hunger#food)。
- 专精选{sub.GLADIATOR}：适合一直拿近战武器连续砍的打法，[连续命中叠伤害](page:mechanics/combat#combo)，投掷不算。
- 专精选{sub.BERSERKER}：适合敢在低血量继续打的人，[生命低时伤害提高](page:mechanics/levelling#subclasses)。

## {class.MAGE} {#mage}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/items/wands/Wand.ts logic/actors/hero/Hero.ts | digest: fc58b498e401 -->

**【规则】**

- 开局带{items.weapon.melee.Knuckles}和{items.wands.WandOfMagicMissile}，认识{items.scrolls.ScrollOfIdentify}。只有法师能把法杖装备成近战武器，吃东西给法杖充能。

**【建议】**

- 平时用法杖远程削血，法杖空了再近战：[法杖会慢慢回充能](page:wands)。
- 快没充能时吃东西：[吃东西给法杖充能](page:mechanics/hunger#food)。
- 专精选{sub.BATTLEMAGE}：打算拿着法杖近战时，[近战能给它充能并加伤害](page:mechanics/levelling#subclasses)。
- 专精选{sub.WARLOCK}：打算多清怪时，[击杀回血并减饥饿](page:mechanics/levelling#subclasses)；太弱而不给经验的怪不回。

## {class.ROGUE} {#rogue}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/actors/buffs/Hunger.ts logic/actors/hero/HeroSearch.ts logic/actors/mobs/Mob.ts | digest: ba87938ea046 -->

**【规则】**

- 开局带{items.weapon.melee.Dagger}、{items.rings.RingOfShadows}和飞镖，认识{items.scrolls.ScrollOfMagicMapping}。更容易发现隐藏的东西，饥饿增长更慢。

**【建议】**

- 多用关门和潜行接近：戴着潜行戒指[更难被发现](entry:items.rings.RingOfShadows)，[没发现你的怪物不会闪避](page:mechanics/combat#surprise)。
- 护甲别换得超过力量：[力量富余才有闪避加成](page:mechanics/combat#accuracy-evasion)。
- 专精选{sub.ASSASSIN}：喜欢偷袭时，[偷袭额外加伤害](page:mechanics/combat#surprise)；对部分怪物无效。
- 专精选{sub.FREERUNNER}：喜欢边走边打、随时撤时，[走动中闪避和速度提高](page:mechanics/levelling#subclasses)，挨饿时失效。

## {class.HUNTRESS} {#huntress}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/items/weapon/missiles/Boomerang.ts logic/actors/buffs/SnipersMark.ts logic/levels/features/HighGrass.ts | digest: 6d19127d043d -->

**【规则】**

- 开局生命上限低一些，带{items.weapon.melee.Dagger}和{items.weapon.missiles.Boomerang}，能感知近处的怪物。力量富余加在投掷伤害上。

**【建议】**

- 先扔{items.weapon.missiles.Boomerang}再近战：[回旋镖会飞回来，还能升级](entry:items.weapon.missiles.Boomerang)。
- 别让怪物贴上来才扔：[对相邻的目标投掷命中减半](page:mechanics/combat#hit-chance)。
- 专精选{sub.SNIPER}：以投掷为主时，[远程无视护甲](page:mechanics/combat#armor)。
- 专精选{sub.WARDEN}：喜欢利用高草时，[踩草得树皮护甲，植物更有用](page:mechanics/levelling#subclasses)；开了禁用草药的挑战时收益变少。
