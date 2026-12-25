<!-- en: 861ac6730dc1 -->
## 飢餓值如何增加 {#growth}

每個英雄都有飢餓值。它從零開始，每 {interval} 回合增加 {gain}，英雄吃東西時下降。

| 階段 | 飢餓值 | 第幾回合 | {rogue} |
|---|---|---|---|
| 飢餓 | {hungry} | {hungryAfter} | {rogue.hungry} |
| 極度飢餓 | {starving} | {starvingAfter} | {rogue.starving} |

{rogue}每 {rogue.interval} 回合才增加一次。表中是新開局的英雄進入各階段的回合。第一次增加發生在第零回合；吃到飢餓值歸零後重新累積，最多再多花一個間隔。處於{shadows}狀態時（站在{garden}的光裡，且視野內沒有敵人），間隔從 {interval} 回合變為 {shadows.interval} 回合（{rogue}：{shadows.rogue}）。

## 各階段的影響 {#stages}

**飢餓**：只有訊息和圖示，沒有其他影響。

**極度飢餓**：

- 每 {interval} 回合（{rogue}：{rogue.interval}）有 {starve.chance} 的機率失去 {starve.damage} 點生命，同時打斷你正在做的事。你可能餓死。唯一的例外：你處於{paralysis}狀態且只剩一點生命時，不會扣血。平均約每 {starve.average} 回合失去一點生命（{rogue}較慢）。
- 生命值不再自然恢復，休息到痊癒也會中止。
- {freerunner}的閃避和速度加成失效。

## 自然恢復 {#regeneration}

沒有陷入極度飢餓且生命值未滿時，每 {regen.interval} 回合恢復一點生命。{ringMending}縮短間隔；負等級的戒指則讓間隔變長：

| 戒指等級 | 恢復一點生命需要的回合 |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## 各種食物能填多少 {#food}

吃東西要花 {eat.turns} 回合。下表是飢餓值下降的量。飢餓值不會低於零，多出的部分浪費掉。例如飢餓值 {meal.before} 時吃一份{ration.name}，剩下 {meal.after}。

| 食物 | 減少的飢餓值 |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}：有 {mystery.side} 的機率發生壞事（{burning}、{roots}、{poison}或{slowName}）。烤熟或冷凍後就沒有這個風險。
- {carpaccio.name}：有 {carpaccio.side} 的機率發生好事（{invisibility}、{barkskin}、解除異常狀態或恢復生命）。
- {warrior}每吃一餐最多恢復 {warrior.heal} 點生命。{mage}吃東西會為法杖充能。

## 影響飢餓值的其他事情 {#other-changes}

- 喝生命之泉：飢餓值歸零。
- 用{ankh}復活：不論死因，飢餓值都從零重新開始。
- {warlock}獲得經驗時（擊殺怪物或喝經驗藥劑）：飢餓值下降 {warlock.energy}，並恢復生命（第 {warlock.depth} 層最多 {warlock.heal} 點，越深的樓層越多）。
- 走樓梯上下樓：飢餓值增加 {stairs}。
- 用{pickaxe}挖暗金礦：增加 {pickaxeCost}。
- {metabolism}的刻印為你恢復生命時：增加 {metabolismCost}。

陷入極度飢餓後，最後三項不再增加飢餓值，刻印此時也不恢復生命。

## {ringSatiety} {#ring-of-satiety}

每次增加的量是 {gain} 減去戒指等級，兩枚戒指的效果相加。例如一枚 +{satiety.example} 的戒指讓每次只增加 {satiety.exampleGain}。負等級的戒指讓你餓得更快。更高的等級按同樣的規則計算。下表適用於{rogue}以外的英雄。

| 戒指等級 | 每次增加 | 第幾回合飢餓 | 第幾回合極度飢餓 |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## 食物從哪裡來 {#food-sources}

- 每個英雄開局帶一份{ration.name}。
- 每層樓生成時會有一份食物（{floor.ration} 是{ration.name}，{floor.pasty} 是{pasty.name}），但以下樓層除外：{floors.none}。
- 儲藏室和坑底房裡可能有更多食物。
- 第 {shops.all} 層的商店各出售 {shops.rations} 份{overpriced.name}；全部貨品見[樓層頁](page:floors)。{shopFloor21}
- 有些怪物會掉落食物，見[怪物頁](page:monsters)。
- 開啟「{noFood}」挑戰時，原本會放在地上的食物變成金幣。
