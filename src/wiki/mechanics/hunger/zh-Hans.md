## 饥饿怎样增长

每个英雄有一个饥饿值，从零开始，每 {interval} 回合涨 {gain}，吃东西降低。

| 阶段 | 饥饿值 | 回合 | {rogue}的回合 |
|---|---|---|---|
| 饥饿 | {hungry} | {hungryAfter} | {rogue.hungry} |
| 饿坏 | {starving} | {starvingAfter} | {rogue.starving} |

{rogue}每 {rogue.interval} 回合才涨一次。表里的回合数从饥饿值为零算起。处在{shadows}状态时（没看到敌人、站在{garden}的叶丛里），间隔从 {interval} 回合变成 {shadows.interval} 回合。

## 各阶段有什么影响

**饥饿**：只有提示和图标，没有别的影响。

**饿坏**：

- 每 {interval} 回合（{rogue}是 {rogue.interval} 回合）有 {starve.chance} 的概率掉 {starve.damage} 点生命，并打断正在做的事。会饿死。只有一种例外：生命只剩一点而且{paralysis}时不掉。
- 不再自然恢复生命。休息到痊愈也会停下。
- {freerunner}的闪避和速度加成失效。

## 自然恢复

没饿坏而且生命不满时，每 {regen.interval} 回合恢复一点生命。戴{ringMending}间隔变短：

| 戒指等级 | 几回合恢复一点 |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |

## 吃什么回多少

吃一份食物花 {eat.turns} 回合。下表是饥饿值降低多少，降到零为止，多出来的浪费。

| 食物 | 降低饥饿值 |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}有 {mystery.side} 的概率带来坏结果（着火、定身、中毒或减速）。烤熟或冻住以后就没有了。
- {carpaccio.name}有 {carpaccio.side} 的概率带来好结果（隐身、树皮护甲、解除异常或回血）。
- {warrior}每吃一份食物回复最多 {warrior.heal} 点生命；{mage}吃东西给法杖充能。

## 别的影响饥饿值的事

- 喝生命之泉：饥饿值清零。
- {warlock}击杀得到经验时：饥饿值降 {warlock.energy}，并回复生命（第 {warlock.depth} 层最多 {warlock.heal} 点，层数越深越多）。
- 上下楼梯：饥饿值涨 {stairs}。
- 用{pickaxe}挖暗金矿：涨 {pickaxeCost}。
- 护甲的{metabolism}刻印触发回血时：涨 {metabolismCost}。

后三项在已经饿坏时不再增加，代谢刻印这时也不回血。

## {ringSatiety}

戒指每一级让每次的增长少一点，两枚戒指相加。诅咒或降级的戒指反过来让人饿得更快。下表是不是{rogue}时的情形。

| 戒指等级 | 每次涨 | 几回合后饥饿 | 几回合后饿坏 |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |

## 食物从哪里来

- 每个英雄开局带一份{ration.name}。
- 首领层以外的每一层生成时放一份食物：{floor.ration} 是{ration.name}，{floor.pasty} 是{pasty.name}。
- 商店出售{overpriced.name}，有些怪物会掉食物，见[怪物页](page:monsters)。
- 开了「{noFood}」挑战时，地上本来会出现的食物换成金币。
