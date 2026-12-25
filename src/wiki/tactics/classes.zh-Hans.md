## {class.WARRIOR} {#warrior}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/actors/hero/Hero.ts logic/actors/buffs/Combo.ts logic/actors/buffs/Fury.ts | digest: 6f817a007e40 -->

**【规则】**

- 开局力量多一点，带{items.weapon.melee.ShortSword}和飞镖，{items.potions.PotionOfStrength}开局就已鉴定。吃东西时回血。（[开局和特性](page:heroes#warrior)）

**【建议】**

- 受伤又饿了的时候再吃：[吃东西能回血](page:mechanics/hunger#food)。
- 专精选[{sub.GLADIATOR}](page:heroes#gladiator)：适合一直拿近战武器连续砍的打法，[连续命中叠伤害](page:mechanics/combat#combo)，投掷不算。
- 专精选[{sub.BERSERKER}](page:heroes#berserker)：适合敢在生命很低时继续打的人，[生命低时伤害提高](page:heroes#berserker)；被围住时出手也更快。

## {class.MAGE} {#mage}

<!-- rules: logic/actors/hero/init-hero.ts logic/items/food/Food.ts logic/items/wands/Wand.ts logic/actors/hero/Hero.ts logic/actors/hero/Belongings.ts | digest: 468564625a88 -->

**【规则】**

- 开局带{items.weapon.melee.Knuckles}和{items.wands.WandOfMagicMissile}，{items.scrolls.ScrollOfIdentify}开局就已鉴定。只有法师能把法杖装备成近战武器，吃东西给法杖充能。（[开局和特性](page:heroes#mage)）

**【建议】**

- 平时用法杖远程削血，法杖空了再近战：[法杖会慢慢回充能](page:wands)。
- 等到“饥饿”再吃，挑法杖没满的时候：[每根法杖回一点充能](page:mechanics/hunger#food)。
- 专精选[{sub.BATTLEMAGE}](page:heroes#battlemage)：打算拿着法杖近战时，[近战能给它充能并加伤害](page:heroes#battlemage)。
- 专精选[{sub.WARLOCK}](page:heroes#warlock)：打算多清怪时，[击杀回血并减饥饿](page:heroes#warlock)；太弱而不给经验的怪不回。

## {class.ROGUE} {#rogue}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/actors/buffs/Hunger.ts logic/actors/hero/HeroSearch.ts logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts | digest: dac6feee90e8 -->

**【规则】**

- 开局带{items.weapon.melee.Dagger}、{items.rings.RingOfShadows}和飞镖，{items.scrolls.ScrollOfMagicMapping}开局就已鉴定。更容易发现隐藏的东西，饥饿增长更慢。（[开局和特性](page:heroes#rogue)）

**【建议】**

- 用门挡视线接近怪物：戴着{items.rings.RingOfShadows}[更难被发现](entry:items.rings.RingOfShadows)，有机会趁[它没发现你](page:mechanics/combat#surprise)打中；走到身边仍可能惊醒它。
- 护甲别换得超过力量：[力量富余才有闪避加成](page:mechanics/combat#accuracy-evasion)。
- 专精选[{sub.ASSASSIN}](page:heroes#assassin)：喜欢偷袭时，[偷袭额外加伤害](page:mechanics/combat#surprise)；对部分怪物无效。
- 专精选[{sub.FREERUNNER}](page:heroes#freerunner)：喜欢边走边打、随时撤时，[走动中闪避和速度提高](page:heroes#freerunner)，挨饿时失效。

## {class.HUNTRESS} {#huntress}

<!-- rules: logic/actors/hero/init-hero.ts logic/actors/hero/Hero.ts logic/items/weapon/missiles/Boomerang.ts logic/actors/buffs/SnipersMark.ts logic/levels/features/HighGrass.ts | digest: 6d19127d043d -->

**【规则】**

- 开局生命上限低一些，带{items.weapon.melee.Dagger}和{items.weapon.missiles.Boomerang}，能感知近处的怪物。力量富余加在投掷伤害上。（[开局和特性](page:heroes#huntress)）

**【建议】**

- 先扔{items.weapon.missiles.Boomerang}再近战：[回旋镖会飞回来，还能升级](entry:items.weapon.missiles.Boomerang)。
- 别让怪物贴上来才扔：[对相邻的目标投掷命中减半](page:mechanics/combat#hit-chance)。
- 专精选[{sub.SNIPER}](page:heroes#sniper)：以投掷为主时，[远程无视护甲](page:mechanics/combat#armor)。
- 专精选[{sub.WARDEN}](page:heroes#warden)：喜欢利用高草时，[踩草得树肤，植物更有用](page:heroes#warden)；开了禁用草药的挑战时收益变少。
