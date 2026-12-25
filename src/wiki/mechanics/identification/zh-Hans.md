## 一开始不知道什么 {#unknown}
<!-- rules: logic/items/Item.ts logic/items/potions/Potion.ts logic/items/scrolls/Scroll.ts logic/items/wands/Wand.ts logic/items/rings/Ring.ts logic/actors/hero/init-hero.ts | digest: 07ab42fbf794 -->

本页里，“认出”指知道一件药剂、卷轴、法杖或戒指是哪一种；“鉴定”指连等级和诅咒也全部知道。

每局新游戏都会打乱外观：药剂的颜色、卷轴的符文、法杖的木料、戒指的宝石。认出一种之前只能看到外观。知道了一件是哪一种，这一种就都认识了。

- 药剂和卷轴：是哪一种。
- 法杖和戒指：是哪一种，以及这一件的等级、诅咒，法杖还有充能次数。
- 武器和护甲：这一件的等级和诅咒。附魔和刻印从一开始就写在名字里。
- 总是已知：投掷武器（包括{boomerang}）、食物、种子和钥匙。{magicMissile}一直认得出是哪种法杖。

{table.start}

最后一种不认识的会自动认出：{potions.kinds} 种药剂认出 {potions.after} 种、{scrolls.kinds} 种卷轴认出 {scrolls.after} 种、{wands.kinds} 种法杖认出 {wands.after} 种、{rings.kinds} 种戒指认出 {rings.after} 种以后。

## 药剂 {#potions}
<!-- rules: logic/items/potions/Potion.ts logic/items/potions/PotionOfToxicGas.ts logic/items/potions/PotionOfLiquidFlame.ts logic/items/potions/PotionOfParalyticGas.ts logic/items/potions/PotionOfFrost.ts logic/items/potions/PotionOfPurity.ts | digest: cb686e358bbd -->

喝下任何药剂都能认出它。扔出去只有一部分能认出：

{table.throwing}

## 卷轴 {#scrolls}
<!-- rules: logic/items/scrolls/Scroll.ts logic/items/scrolls/InventoryScroll.ts logic/items/scrolls/ScrollOfMirrorImage.ts | digest: 24155b6e2c67 -->

阅读就能认出卷轴，例外是没有地方放镜像时的{mirrorImage}。要选物品的卷轴一读就认出。如果是靠这次阅读才认出的，什么也不选时会先弹窗确认：确认就用掉卷轴，否则回去重选。本来就认识的种类，取消后卷轴退回背包。

## 法杖 {#wands}
<!-- rules: logic/items/wands/Wand.ts | digest: 06cdc92ef12a -->

- 第一次施放就知道是哪一种。
- 用没有充能的法杖施放，还会知道它的等级。
- 耗掉充能的施放累计 {wand.uses} 次以后，这根法杖的信息全部知道。

## 戒指 {#rings}
<!-- rules: logic/items/rings/Ring.ts logic/items/EquipableItem.ts | digest: 460797850c64 -->

- 戴上就知道有没有诅咒。
- 盗贼戴上时立刻知道是哪一种。
- 戴满 {ring.turns} 回合以后，这枚戒指的信息全部知道。

## 武器和护甲 {#weapons-armor}
<!-- rules: logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts | digest: 6c53d538a322 -->

- 装备上就知道有没有诅咒。
- 武器打中 {weapon.hits} 次以后知道等级。
- 护甲挨 {armor.hits} 次物理攻击以后知道等级。

次数记在物品上，脱下来不清零。

## 其他办法 {#other-ways}
<!-- rules: logic/items/scrolls/ScrollOfIdentify.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/actors/blobs/WaterOfAwareness.ts logic/actors/blobs/WellWater.ts logic/levels/painters/ShopPainter.ts logic/actors/mobs/npcs/Ghost.ts logic/actors/mobs/npcs/Wandmaker.ts logic/actors/mobs/npcs/Imp.ts logic/actors/mobs/Statue.ts | digest: 6157e4775bf9 -->

- {identifyScroll}让一件物品的信息全部知道。
- {wellOfAwareness}只能用一次。喝井水，身上穿戴的全部鉴定，带着的只知道有没有诅咒。改为把物品扔进井里，这件物品会被鉴定。
- {upgradeScroll}让你知道这件物品没有诅咒，但不显示等级。用在损坏的物品上只修复和解除诅咒。
- 本来就鉴定好的：商店卖的武器和护甲，{ghost}、{wandmaker}、{imp}的任务奖励，{statue}掉的武器。

## 找到的物品是几级 {#found-levels}
<!-- rules: logic/items/Item.ts logic/items/weapon/Weapon.ts logic/items/armor/Armor.ts logic/items/rings/Ring.ts logic/items/wands/Wand.ts logic/items/Generator.ts logic/levels/painters/RatKingPainter.ts logic/items/rings/RingOfHaggler.ts logic/items/rings/RingOfThorns.ts logic/actors/mobs/npcs/Imp.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Bandit.ts logic/actors/mobs/DM300.ts content/item-chances.ts logic/Bones.ts | digest: f7175b012727 -->

随机生成的物品可能高于或低于普通等级。武器、护甲和戒指这样抽到负等级时带诅咒。法杖不会是负等级。{ratKing}房间里的武器和护甲可能是负等级但没有诅咒。随机掉落的武器和护甲是造两件、留下力量需求更接近的那件；表里是单件的概率。{haggler}和{thorns}不会随机生成，由{thief}、{bandit}和{dm300}掉落；此外，之前的英雄遗骸里也可能有那位英雄戴过的这两种戒指，那一枚带诅咒。它们固定 +{ring.fixed}，捡起时就完全鉴定。

{table.found}

## 诅咒物品：受诅咒的装备怎样脱下 {#cursed}
<!-- rules: logic/items/Item.ts logic/items/rings/Ring.ts logic/items/scrolls/ScrollOfRemoveCurse.ts logic/items/scrolls/ScrollOfEnchantment.ts logic/items/scrolls/ScrollOfUpgrade.ts logic/items/weapon/melee/ShortSword.ts logic/items/wands/Wand.ts logic/items/wands/WandOfMagicMissile.ts logic/items/bag-mode.ts logic/actors/mobs/npcs/Blacksmith.ts logic/actors/mobs/npcs/Imp.ts logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Belongings.ts logic/Bones.ts logic/items/Heap.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/npcs/Shopkeeper.ts | digest: 31de8125e175 -->

受诅咒的武器、护甲和戒指脱不下来。解除诅咒以后就能脱下，办法有：

- 阅读{removeCurse}。身上穿戴的和背包里的物品都解除，装在别的小包里的不算。
- 升级它：{upgradeScroll}、{shortSword}重铸选中的武器、合并后留下的法杖、分解{magicMissile}时选中的法杖。
- 对近战武器、{boomerang}或护甲使用{enchantScroll}。
- 喝{wellOfHealth}的水，或者用{ankh}复活：身上穿戴的全部解除。

关于诅咒物品：

- 装备上时就会知道有诅咒，也可能通过鉴定提前知道。
- 知道有诅咒以后卖价减半。装备着时卖不掉。{blacksmith}不收。
- 之前英雄遗骸里的装备带诅咒（拿在手上的投掷武器除外，但{boomerang}也带诅咒），等级未知，上限是（层数 − {bones.plus}）× {bones.times} ÷ {bones.per} 向下取整再加 {bones.plus}。打开装着诅咒物品的遗骸会在那一格招来一个{wraith}；那一格被占着（例如你站在上面）时，改为扣掉当前生命的一半（向下取整）。
- {imp}给的戒指既升级过又带诅咒。

## 负等级 {#negative-level}
<!-- rules: logic/items/Item.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/armor/Armor.ts logic/items/rings/Ring.ts logic/items/rings/RingOfAccuracy.ts | digest: 8d48673fea10 -->

诅咒和负等级是两回事，一件物品可以只有其中一个。每低于零一级，等于撤销一次升级。

- {weapon.tier} 阶武器：最低伤害 −{weapon.min}，最高伤害 −{weapon.max}，力量需求 +{weapon.str}。
- {armor.tier} 阶护甲：减伤上限 −{armor.block}（不会低于没有减伤），力量需求 +{armor.str}。
- 戒指：效果反过来。比零低两级的{accuracyRing}让你的命中只剩 {ring.accuracy}。
- 只有升级过的物品会磨损，所以负等级的物品不会坏。
