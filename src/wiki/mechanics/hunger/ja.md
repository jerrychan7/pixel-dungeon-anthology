<!-- en: 861ac6730dc1 -->
## 空腹の進み方 {#growth}

ヒーローには空腹度がある。ゼロから始まり、{interval}ターンごとに{gain}増え、食事をすると下がる。

| 段階 | 空腹度 | 到達ターン | {rogue} |
|---|---|---|---|
| 空腹 | {hungry} | {hungryAfter} | {rogue.hungry} |
| 飢餓 | {starving} | {starvingAfter} | {rogue.starving} |

{rogue}の空腹度は{rogue.interval}ターンごとにしか増えない。表は、新しいヒーローが各段階になるターンを示す。最初の増加はターンゼロに起こる。食事で空腹度がゼロになったあとに数え直す場合は、最大で間隔一回分だけ長くかかる。{shadows}の状態の間（{garden}の光の中に立ち、敵が視界にいないとき）は、間隔が{interval}ターンではなく{shadows.interval}ターンになる（{rogue}は{shadows.rogue}ターン）。

## 各段階の影響 {#stages}

**空腹**：メッセージとアイコンが出るだけで、他の影響はない。

**飢餓**：

- {interval}ターンごと（{rogue}は{rogue.interval}ターンごと）に、{starve.chance}の確率で体力が{starve.damage}減り、行動も中断される。飢え死にすることもある。唯一の例外として、{paralysis}の状態で体力が残り一のときは、ダメージを受けない。平均すると約{starve.average}ターンで体力が一減る（{rogue}はもっと遅い）。
- 体力が自然再生しなくなり、体力が満タンになるまでの休息も止まる。
- {freerunner}の回避と速さの効果がなくなる。

## 自然再生 {#regeneration}

飢餓の状態でなく、体力が満タンでないときは、{regen.interval}ターンごとに体力が一回復する。{ringMending}はこの間隔を短くする。強化値がマイナスの指輪は間隔を長くする。

| 指輪の強化値 | 体力が一回復するターン数 |
|---|---|
| {mending.0.level} | {mending.0.interval} |
| {mending.1.level} | {mending.1.interval} |
| {mending.2.level} | {mending.2.interval} |
| {mending.3.level} | {mending.3.interval} |
| {mending.4.level} | {mending.4.interval} |
| {mending.5.level} | {mending.5.interval} |
| {mending.6.level} | {mending.6.interval} |
| {mending.7.level} | {mending.7.interval} |

## 食べ物ごとの回復量 {#food}

食事には{eat.turns}ターンかかる。表は空腹度が下がる量を示す。空腹度はゼロより下がらず、余った分は無駄になる。例えば、空腹度が{meal.before}のときに{ration.name}を食べると、{meal.after}になる。

| 食べ物 | 下がる空腹度 |
|---|---|
| {ration.name} | {ration.energy} |
| {pasty.name} | {pasty.energy} |
| {overpriced.name} | {overpriced.energy} |
| {mystery.name} | {mystery.energy} |
| {chargrilled.name} | {chargrilled.energy} |
| {carpaccio.name} | {carpaccio.energy} |

- {mystery.name}：{mystery.side}の確率で悪いことが起こる（{burning}、{roots}、{poison}、{slowName}のいずれか）。焼くか凍らせると、この危険はなくなる。
- {carpaccio.name}：{carpaccio.side}の確率で良いことが起こる（{invisibility}、{barkskin}、状態異常の解除、体力回復のいずれか）。
- {warrior}は食事のたびに体力が最大{warrior.heal}回復する。{mage}は食事で杖がリチャージされる。

## 空腹度が変わる他の要因 {#other-changes}

- 回復の泉の水を飲む：空腹度がゼロになる。
- {ankh}で復活する：死因を問わず、空腹度はゼロから数え直しになる。
- {warlock}が経験値を得る（敵を倒すか経験値のポーションを飲む）：空腹度が{warlock.energy}下がり、体力が回復する（{warlock.depth}階では最大{warlock.heal}で、階が深いほど多い）。
- 階段で上り下りする：空腹度が{stairs}増える。
- {pickaxe}で幽金鉱石を掘る：{pickaxeCost}増える。
- {metabolism}の刻印で回復する：{metabolismCost}増える。

飢餓の状態になると、最後の三つでは空腹度が増えなくなり、この刻印も回復しなくなる。

## {ringSatiety} {#ring-of-satiety}

一回の増加量は、{gain}から指輪の強化値を引いた数になる。指輪二つの効果は合算される。例えば、+{satiety.example}の指輪をつけると、一回の増加量は{satiety.exampleGain}になる。強化値がマイナスの指輪は、空腹を早める。さらに高い強化値も同じ規則に従う。表は{rogue}以外のヒーローの場合。

| 指輪の強化値 | 一回の増加量 | 空腹になるターン | 飢餓になるターン |
|---|---|---|---|
| {satiety.0.level} | {satiety.0.gain} | {satiety.0.hungry} | {satiety.0.starving} |
| {satiety.1.level} | {satiety.1.gain} | {satiety.1.hungry} | {satiety.1.starving} |
| {satiety.2.level} | {satiety.2.gain} | {satiety.2.hungry} | {satiety.2.starving} |
| {satiety.3.level} | {satiety.3.gain} | {satiety.3.hungry} | {satiety.3.starving} |
| {satiety.4.level} | {satiety.4.gain} | {satiety.4.hungry} | {satiety.4.starving} |
| {satiety.5.level} | {satiety.5.gain} | {satiety.5.hungry} | {satiety.5.starving} |
| {satiety.6.level} | {satiety.6.gain} | {satiety.6.hungry} | {satiety.6.starving} |
| {satiety.7.level} | {satiety.7.gain} | {satiety.7.hungry} | {satiety.7.starving} |

## 食べ物の入手先 {#food-sources}

- どのヒーローも{ration.name}を一つ持って始まる。
- 各階には、生成時に食べ物が一つ置かれる（{floor.ration}で{ration.name}、{floor.pasty}で{pasty.name}）。ただし次の階は除く：{floors.none}。
- 倉庫と穴の底の部屋には、さらに食べ物があることがある。
- {shops.all}階の店は{overpriced.name}を{shops.rations}個ずつ売っている。商品の一覧は[階層のページ](page:floors)にある。{shopFloor21}
- 一部のモンスターは食べ物を落とす。詳しくは[モンスターのページ](page:monsters)。
- 「{noFood}」の挑戦では、地面に置かれるはずの食べ物がゴールドに変わる。
