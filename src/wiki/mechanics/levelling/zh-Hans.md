## 经验和英雄等级 {#hero-levels}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroClass.ts logic/items/potions/PotionOfExperience.ts | digest: 5300c5b7b6e3 -->

从 L 级升到下一级需要 {xp.base} + {xp.step} × L 点经验，开局时是 {xp.first}。多出的经验留到下一级。{experiencePotion}给的经验正好是离下一级还差的数。用{ankh}复活后，当前等级已经积累的经验清零。表里只列一部分等级，其余按公式算。

{table.xp}

每升一级：生命上限 +{gain.health}（同时回复这么多），命中 +{gain.attack}，闪避 +{gain.defense}。英雄开局时命中是 {start.attack}，闪避是 {start.defense}。升级不加力量。

开局生命：

{table.startHealth}

## 发现隐藏的东西 {#noticing}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroSearch.ts | digest: cb13d13b6ea0 -->

走路时英雄可能发现附近的暗门或陷阱。每个隐藏格子的发现概率随等级上升，到 {awareness.last} 级以后不再增加。主动搜索一定能找到身边隐藏的东西。

读档以后，这个概率按 {awareness.first} 级算，要到以后某次升级升到不超过 {awareness.last} 级时才恢复；已经 {awareness.last} 级或更高的英雄读档后一直是开局时的数。

{table.awareness}

## 怪物给的经验 {#monster-experience}
<!-- rules: logic/actors/mobs/Mob.ts logic/actors/mobs/Mimic.ts | digest: 5872de836532 -->

英雄等级没超过怪物的上限时才给经验。怪物是不是你打死的都算。随机掉落要到英雄比这个上限高出超过 {loot.margin} 级才停，比较时用的是拿到这只怪物的经验以后的等级。

{table.mobs}

{mimic}随层数变强，经验也更多：

{table.mimic}

不给经验的：{none}。

## 专精 {#subclasses}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroSubClass.ts logic/actors/mobs/Tengu.ts logic/items/TomeOfMastery.ts logic/actors/buffs/Combo.ts logic/actors/buffs/Fury.ts logic/actors/buffs/SnipersMark.ts logic/actors/buffs/Barkskin.ts logic/levels/features/HighGrass.ts logic/plants/Plant.ts logic/items/weapon/missiles/MissileWeapon.ts logic/items/wands/Wand.ts | digest: 0dab61bfa4d1 -->

{tengu}在第 {tome.depth} 层掉落{tomeItem}。某个职业捡起过一次以后，这个职业的新游戏开局就带着它；这时只有你已经读掉了自己那本，{tengu}才会再掉一本。阅读需要 {tome.turns} 回合，失明时读不了。以后再读一本，可以换成本职业的另一种专精。

{table.gladiatorText}

只有近战武器的命中算数。下一下来得太晚，连击就断了。额外伤害和两下之间的时限见[命中与伤害](page:mechanics/combat#damage)。

{table.berserkerText}

受伤后生命不超过上限的 {fury.health} 时进入狂暴，伤害增加 {fury.bonus}，生命回到这条线以上时结束。

身边站着至少两个角色（敌我都算）时攻击更快：

{table.berserker}

{table.battlemageText}

把法杖装在武器栏时，造成伤害的命中先给这根法杖回复一次充能，再按回复后的充能次数增加伤害，所以拿空法杖造成伤害的一击加 {battlemage.empty} 点。已经充满的法杖不再回复；强化过的改为损耗一点耐久。战斗法师投掷时也会像狙击手一样标记目标。

{table.warlockText}

只在得到经验时触发，杀死不给经验的怪物没有效果。同时回复饱腹度：饥饿值退回 {warlock.hunger} 回合的量。各层的回复量：

{table.warlock}

{table.assassinText}

对还没发现你的怪物有效。原本造成 {assassin.damage} 点伤害时，额外伤害是 {assassin.extra}。

{table.freerunnerText}

没有挨饿、护甲也没超过你的力量时，移动速度提高 {runner.speed}，移动中闪避乘 {runner.evasion}。

{table.sniperText}

投掷武器无视护甲。投掷命中后标记目标，持续 {sniper.mark} 倍攻击耗时。下一次投掷如果还是打它，只花平时 {sniper.throw} 的时间。

{table.wardenText}

踩上高草或植物得到树肤，数值是生命上限的 {warden.bark}，每回合减一点。植物枯萎时可能留下种子（{warden.seed}）或露珠（{warden.dew}）。

## 强化物品 {#upgrading}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/WandOfMagicMissile.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/rings/RingOfHaggler.ts logic/items/rings/RingOfThorns.ts | digest: 3f28d1779bb9 -->

{upgradeScroll}可以用在武器、护甲、法杖和戒指上。不能强化的有：{notUpgradable}，以及回旋镖以外的投掷武器。强化同时解除诅咒、修好耐久，并让你知道它没有诅咒；没鉴定的物品不会因此显示等级。用在损坏的物品上只修复和解除诅咒，不加等级。

{table.upgrade}

其他加等级的办法：

- 完成任务以后，{blacksmith}能重铸一次：交给两件同样的物品，都已鉴定、没有诅咒、等级不低于零。好的那件强化一级，另一件销毁。
- 强化过的{shortSword}可以重铸：短剑用掉，另一把近战武器（{boomerang}不行）强化一级。花 {reforge.turns} 回合。
- 身上有不止一根同种法杖时，可以合并，不需要任务或鉴定。发起合并的那根消失，窗口里选中的那根留下，等级比两者中较高的再高一级。花 {merge.turns} 回合。两根的等级都已知时，结果才显示等级。
- 强化过的{magicMissile}可以分解：它消失，另选的一根法杖强化一级。花 {disenchant.turns} 回合。

## 丢失附魔 {#enchantment-loss}
<!-- rules: logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/weapon/melee/ShortSword.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/bag-mode.ts | digest: 6f5a24e844f5 -->

强化带附魔的武器或带刻印的护甲，可能把附魔或刻印弄丢。强化前是 L 级时，概率是 （L − {loss.one}）/ L；{loss.one} 级和以下不会丢。表里没列的更高等级照同样的算法。用{shortSword}重铸一定保留附魔；{blacksmith}重铸和普通强化一样可能丢。{enchantScroll}只能用在近战武器、{boomerang}和护甲上：给一个新的附魔或刻印，不改变等级。

{table.loss}

## 耐久 {#durability}
<!-- rules: logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/Weightstone.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/bag-mode.ts | digest: 990904692ef4 -->

只有强化过的物品会磨损。武器每命中一次、护甲每挨一下、法杖每施放一次、戒指每戴一回合，用掉一点耐久。知道等级的物品快坏和坏掉时会有提示；没鉴定出等级的物品完全没有提示。修好以前，损坏的武器、护甲和法杖效果按没有强化算，但力量要求和法杖的充能上限保持强化后的值；损坏的戒指按一级算。{upgradeScroll}四种都能修；{enchantScroll}能修近战武器、{boomerang}和护甲；{weightstone}能修近战武器和{boomerang}，但要选一个和现在不同的配重。每高一级，能用的次数少固定的量，到 +{durability.floor} 级降到最少，以后不再减少。坏掉前能用的次数：

{table.durability}

## 诅咒：受诅咒的装备怎样脱下 {#curses}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/Wand.ts logic/items/wands/WandOfMagicMissile.ts logic/items/bag-mode.ts logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Belongings.ts | digest: 0aa5f57053cc -->

受诅咒的武器、护甲和戒指装备以后脱不下来。解除诅咒以后就能脱下，办法有：

- 阅读{removeCurse}。身上穿戴的和背包里的物品都解除，装在别的小包里的不算。
- 强化它。任何强化都会解除被强化那一件的诅咒：{upgradeScroll}、{shortSword}重铸、合并法杖、分解{magicMissile}。
- 对近战武器、{boomerang}或护甲使用{enchantScroll}。
- 喝{wellOfHealth}的水，或者用{ankh}复活：身上穿戴的全部解除。
