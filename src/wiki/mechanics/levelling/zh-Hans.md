## 经验和英雄等级 {#hero-levels}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroClass.ts logic/items/potions/PotionOfExperience.ts | digest: 5300c5b7b6e3 -->

从 L 级升到下一级需要 {xp.base} + {xp.step} × L 点经验，开局时是 {xp.first}。多出的经验留到下一级。{experiencePotion}给的经验正好是离下一级还差的数。用{ankh}复活后，当前等级已经积累的经验清零。表里只列一部分等级，其余按公式算。

{table.xp}

英雄每升一级：生命上限 +{gain.health}（同时回复这么多），命中 +{gain.attack}，闪避 +{gain.defense}。英雄开局时命中是 {start.attack}，闪避是 {start.defense}。英雄升级不加力量。

开局生命随职业不同，见[英雄](page:heroes#compare)。

## 发现隐藏的东西 {#noticing}
<!-- rules: logic/actors/hero/Hero.ts logic/actors/hero/HeroSearch.ts | digest: 05ee241a3281 -->

走路时英雄可能发现附近的隐藏门或陷阱。每个隐藏格子的发现概率随等级上升，到 {awareness.last} 级以后不再增加。主动搜索一定能找到身边隐藏的东西。

读档以后，这个概率按 {awareness.first} 级算，要到以后某次英雄升级升到不超过 {awareness.last} 级时才恢复；已经 {awareness.last} 级或更高的英雄读档后一直是开局时的数。

{table.awareness}

## 怪物给的经验 {#monster-experience}
<!-- rules: logic/actors/mobs/Mob.ts logic/actors/mobs/Mimic.ts | digest: 5872de836532 -->

英雄等级没超过怪物的上限时才给经验。怪物是不是你打死的都算。随机掉落要到英雄比这个上限高出超过 {loot.margin} 级才停，比较时用的是拿到这只怪物的经验以后的等级。

{table.mobs}

{mimic}随层数变强，经验也更多：

{table.mimic}

不给经验的：{none}。

## 专精 {#subclasses}
<!-- rules: logic/actors/mobs/Tengu.ts logic/items/TomeOfMastery.ts | digest: 75d302a713ae -->

读{tomeItem}获得专精，由第 {tome.depth} 层的{tengu}掉落。怎样得到书、八个专精各自的效果，见[英雄](page:heroes#subclasses)。

## 物品升级 {#upgrading}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/WandOfMagicMissile.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/rings/RingOfHaggler.ts logic/items/rings/RingOfThorns.ts | digest: 3f28d1779bb9 -->

{upgradeScroll}可以用在武器、护甲、法杖和戒指上。不能升级的有：{notUpgradable}，以及回旋镖以外的投掷武器。升级同时解除诅咒、修好耐久，并让你知道它没有诅咒；没鉴定的物品不会因此显示等级。用在损坏的物品上只修复和解除诅咒，不加等级。

{table.upgrade}

其他加等级的办法：

- 完成任务以后，{blacksmith}能重铸一次：交给两件同一种物品，都已鉴定、没有诅咒、等级不低于零。等级高的那件升一级，另一件销毁。
- 升级过的{shortSword}可以重铸：短剑用掉，另一把近战武器（{boomerang}不行）升一级。花 {reforge.turns} 回合。
- 身上有不止一根同种法杖时，可以合并，不需要任务或鉴定。发起合并的那根消失，窗口里选中的那根留下，等级比两者中较高的再高一级。花 {merge.turns} 回合。两根的等级都已知时，结果才显示等级。
- 升级过的{magicMissile}可以分解：它消失，另选的一根法杖升一级。花 {disenchant.turns} 回合。

## 丢失附魔 {#enchantment-loss}
<!-- rules: logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/weapon/melee/ShortSword.ts logic/actors/mobs/npcs/Blacksmith.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/bag-mode.ts | digest: 6f5a24e844f5 -->

升级带附魔的武器或带刻印的护甲，可能把附魔或刻印弄丢。升级前是 L 级时，概率是 （L − {loss.one}）/ L；{loss.one} 级和以下不会丢。表里没列的更高等级照同样的算法。用{shortSword}重铸一定保留附魔；{blacksmith}重铸和普通升级一样可能丢。{enchantScroll}只能用在近战武器、{boomerang}和护甲上：给一个新的附魔或刻印，不改变等级。

{table.loss}

## 耐久 {#durability}
<!-- rules: logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/items/weapon/missiles/Boomerang.ts logic/items/Weightstone.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/bag-mode.ts | digest: 990904692ef4 -->

只有升级过的物品会磨损。武器每命中一次、护甲每挨一下、法杖每施放一次、戒指每戴一回合，用掉一点耐久。知道等级的物品快坏和坏掉时会有提示；没鉴定出等级的物品完全没有提示。修好以前，损坏的武器、护甲和法杖效果按没升级过算，但力量需求和法杖的充能上限保持升级后的值；损坏的戒指按一级算。{upgradeScroll}四种都能修；{enchantScroll}能修近战武器、{boomerang}和护甲；{weightstone}能修近战武器和{boomerang}，但要选一种和现在不同的打磨方式。每高一级，能用的次数少固定的量，到 +{durability.floor} 级降到最少，以后不再减少。坏掉前能用的次数：

{table.durability}

## 诅咒：受诅咒的装备怎样脱下 {#curses}
<!-- rules: logic/items/Item.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/Wand.ts logic/items/wands/WandOfMagicMissile.ts logic/items/bag-mode.ts logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Belongings.ts | digest: 0aa5f57053cc -->

受诅咒的武器、护甲和戒指装备以后脱不下来。解除诅咒以后就能脱下，办法有：

- 阅读{removeCurse}。身上穿戴的和背包里的物品都解除，装在别的小包里的不算。
- 升级它。任何升级都会解除被升级那一件的诅咒：{upgradeScroll}、{shortSword}重铸、合并法杖、分解{magicMissile}。
- 对近战武器、{boomerang}或护甲使用{enchantScroll}。
- 喝{wellOfHealth}的水，或者用{ankh}复活：身上穿戴的全部解除。
