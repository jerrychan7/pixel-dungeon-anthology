## 饥饿怎样增长 {#growth}
<!-- rules: logic/actors/buffs/Hunger.ts logic/actors/hero/Hero.ts logic/actors/buffs/Shadows.ts logic/actors/blobs/Foliage.ts | digest: 4db0f4fae821 -->

每个英雄有一个饥饿值，从零开始，每 {interval} 回合涨 {gain}，吃东西降低。

| 阶段 | 饥饿值 | 第几回合 | {rogue} |
|---|---|---|---|
| 饥饿 | {hungry} | {hungryAfter} | {rogue.hungry} |
| 极度饥饿 | {starving} | {starvingAfter} | {rogue.starving} |

{rogue}每 {rogue.interval} 回合才涨一次。表里是新开局的英雄进入各阶段的回合。第一次增长在第零回合，吃到饥饿值为零以后重新计算时，最多再晚一个间隔。处在{shadows}状态时（站在{garden}的光里，并且没看到敌人），间隔从 {interval} 回合变成 {shadows.interval} 回合（{rogue}是 {shadows.rogue} 回合）。

## 各阶段有什么影响 {#stages}
<!-- rules: logic/actors/buffs/Hunger.ts logic/actors/buffs/Regeneration.ts logic/actors/hero/Hero.ts | digest: 7bb1728ccb21 -->

**饥饿**：只有提示和图标，没有别的影响。

**极度饥饿**：

- 每 {interval} 回合（{rogue}是 {rogue.interval} 回合）有 {starve.chance} 的概率掉 {starve.damage} 点生命，并打断正在做的事。会饿死。只有一种例外：生命只剩一点而且{paralysis}时不掉。平均约 {starve.average} 回合掉一点（{rogue}更慢）。
- 不再自然恢复生命。休息到痊愈也会停下。
- {freerunner}的闪避和速度加成失效。

## 自然恢复 {#regeneration}
<!-- rules: logic/actors/buffs/Regeneration.ts logic/items/rings/RingOfMending.ts | digest: 18fd78632b19 -->

没有极度饥饿而且生命不满时，每 {regen.interval} 回合恢复一点生命。戴{ringMending}间隔变短，诅咒或负等级的戒指让它变长：

| 戒指等级 | 几回合恢复一点 |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## 吃什么回多少 {#food}
<!-- rules: logic/items/food/Food.ts logic/items/food/Pasty.ts logic/items/food/OverpricedRation.ts logic/items/food/MysteryMeat.ts logic/items/food/ChargrilledMeat.ts logic/items/food/FrozenCarpaccio.ts logic/items/Heap.ts | digest: 3bb630493021 -->

吃一份食物花 {eat.turns} 回合。下表是饥饿值降低多少，降到零为止，多出来的浪费。例如饥饿值 {meal.before} 时吃一份{ration.name}，降到 {meal.after}。

| 食物 | 降低饥饿值 |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}有 {mystery.side} 的概率带来坏结果（{burning}、{roots}、{poison}或{slowName}）。烤熟或冻住以后就没有了。
- {carpaccio.name}有 {carpaccio.side} 的概率带来好结果（{invisibility}、{barkskin}、解除异常状态或回血）。
- {warrior}每吃一份食物回复最多 {warrior.heal} 点生命；{mage}吃东西给法杖充能。

## 别的影响饥饿值的事 {#other-changes}
<!-- rules: logic/actors/blobs/WaterOfHealth.ts logic/actors/hero/Hero.ts logic/actors/hero/HeroActions.ts logic/items/quest/Pickaxe.ts logic/items/armor/glyphs/Metabolism.ts | digest: fd8f90053735 -->

- 喝生命之泉：饥饿值清零。
- 用{ankh}复活：饥饿值从零开始，不管是怎么死的。
- {warlock}得到经验时（击杀或喝经验药剂）：饥饿值降 {warlock.energy}，并回复生命（第 {warlock.depth} 层最多 {warlock.heal} 点，层数越深越多）。
- 上下楼梯：饥饿值涨 {stairs}。
- 用{pickaxe}挖暗金矿：涨 {pickaxeCost}。
- 护甲的{metabolism}刻印触发回血时：涨 {metabolismCost}。

后三项在已经极度饥饿时不再增加，代谢刻印这时也不回血。

## {ringSatiety} {#ring-of-satiety}
<!-- rules: logic/actors/buffs/Hunger.ts logic/items/rings/RingOfSatiety.ts | digest: 3fa6d66b7594 -->

每次的增长是 {gain} 减去戒指等级，两枚戒指相加。例如 +{satiety.example} 的戒指每次涨 {satiety.exampleGain}。诅咒或负等级的戒指等级是负数，让人饿得更快。更高的等级照这个算法。下表是不是{rogue}时的情形。

| 戒指等级 | 每次涨 | 第几回合饥饿 | 第几回合极度饥饿 |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## 食物从哪里来 {#food-sources}
<!-- rules: logic/actors/hero/init-hero.ts logic/levels/Level.ts logic/levels/RegularLevel.ts logic/levels/LastShopLevel.ts logic/levels/painters/ShopPainter.ts logic/levels/painters/StoragePainter.ts logic/levels/painters/PitPainter.ts content/item-chances.ts logic/Dungeon.ts | digest: 8e78078b837f -->

- 每个英雄开局带一份{ration.name}。
- 每一层生成时放一份食物（{floor.ration} 是{ration.name}，{floor.pasty} 是{pasty.name}），但这些层没有：{floors.none}。
- 储藏室和坑底房间里可能另有食物。
- 第 {shops.all} 层的商店各卖 {shops.rations} 份{overpriced.name}，全部货物见[楼层页](page:floors)。{shopFloor21}
- 有些怪物会掉食物，见[怪物页](page:monsters)。
- 开了「{noFood}」挑战时，地上本来会出现的食物换成金币。
