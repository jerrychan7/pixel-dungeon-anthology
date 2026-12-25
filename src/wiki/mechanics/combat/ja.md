<!-- en: 8a37b421b978 -->
## 一回の攻撃の順序 {#attack-order}

近接攻撃も投擲も、次の順で処理する。

- 命中の判定をする。外れれば攻撃はそこで終わる。
- 相手の防御力を抽選し、今回防ぐ量を決める。
- 攻撃側のダメージを抽選し、防いだ量を引く。ゼロより下にはならない。
- 攻撃側の追加効果：武器のエンチャント、{gladiator}のコンボダメージ、{battlemageName}の杖のチャージなど。
- 相手側の効果：まだ気づいていないモンスターに対する{assassinName}の追加ダメージ。ヒーローが攻撃を受けた場合は、{ringThorns}、{earthroot}、鎧の刻印。
- この攻撃の種類に耐性があるか無効なら、ダメージが減る。そのあと体力が減る。

杖は命中の判定をせず、防御力でダメージが減ることもない。

## 命中するかどうか {#hit-chance}

双方がそれぞれ、ゼロから自分の命中値（または回避値）までの数を無作為に一つ選ぶ。攻撃側の数が防御側の数以上なら命中する。

| 命中値に対する回避値 | 通常の攻撃 | 魔法攻撃 |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

命中値をA、回避値をDとすると、式は次のとおり。

- AがD以上のとき、命中率は1 − D ÷ (2 × A)。例えば、命中値{ex.hit.attack}で回避値{ex.hit.defense}の相手を攻撃すると、命中率は{ex.hit.chance}。
- AがD未満のとき、命中率はA ÷ (2 × D)。例えば、命中値{ex.hit.attack}で回避値{ex.miss.defense}の相手なら{ex.miss.chance}、魔法攻撃なら{ex.miss.magic}。

モンスターの魔法攻撃では、攻撃側の数が{magicFactor}になる。該当するのは、{eye}の視線（隣接していても同じ）と、離れた場所からの{shaman}の稲妻、{warlock}のシャドウボルト、{burningFist}の攻撃（この三つは隣接していると通常の攻撃になる）。魔法攻撃は防御力でダメージが減らず、{ringThorns}、{earthroot}、鎧の刻印も働かない。

モンスターごとの、あなたの命中率とあなたへの命中率は[モンスターのページ](page:monsters)に載っている。

## 奇襲 {#surprise}

モンスターが直前の自分のターンにあなたに気づいていなかった場合、そのモンスターの回避値はゼロとして扱い、攻撃は必ず命中する。眠っているモンスター、扉や曲がり角の向こうであなたが見えなかったモンスター、{invisibility}の状態で行う攻撃がこれに当たる。攻撃を受けてもすぐには気づかない。気づくのは、そのモンスターのターンが回ってきてからだ。{paralysis}や{frost}の状態のモンスターも回避値がゼロになる。{mimic}と{wraith}は、現れた瞬間にあなたに気づく。

{assassinName}は、まだ気づいていないモンスターに追加ダメージを与える。ここでのダメージは、防御力を引き、攻撃側の追加効果を加えたあとの値を指す。追加分は一から「そのダメージより一少ない数」までの数で、例えばダメージが{assassin.damage}なら{assassin.extra}になる。ダメージがごく小さいときは{assassin.small}で、防御力にすべて防がれた場合も同じ。次の相手には追加ダメージがない：{exempt}。

{yog}本体は、常にあなたに気づいていない扱いになる。本体への攻撃はすべて命中する。

## あなたの命中値と回避値 {#accuracy-evasion}

レベル一のヒーローは命中値{hero.accuracy}、回避値{hero.evasion}で、レベルが一上がるごとに{level.accuracy}と{level.evasion}ずつ増える。例えば、レベル{ex.level}の命中値は{ex.levelAccuracy}。

まず加算する。鎧を着た{rogue}は、過剰な力があると、その一点につき回避値が{rogueEvasion}増える。次に下の倍率を掛け、端数を切り捨てる。

- {ringAccuracy}は強化値一につき命中値{ring.accuracy}。{ringEvasion}は強化値一につき回避値{ring.evasion}。倍率は一段ごとに掛け合わさり、例えば+{ex.ringLevel}の正確の指輪なら{ex.ringTwice}になる。
- 武器ごとの正確さは[武器のページ](page:weapons)に載っている。{weightstone}で正確さ重視にした武器は、命中値がさらに{imbue.accuracy}になる。
- 隣接する敵に投げるときは、命中値{adjacentThrow}。
- {warrior}が投げるときは、命中の計算で必要な力が{warrior.throw}高いものとして扱う。{huntress}が投げるときは、命中と速さの計算で必要な力が{huntress.throw}低いものとして扱う。
- {paralysis}の状態の間は、回避値{paralysed}。
- {freerunnerName}は、飢餓の状態でなく、着ている鎧に力が足りていて、移動などの行動中なら、回避値{freerunner.evasion}。

計算例：

- +{ex.ringLevel}の正確の指輪をつけたレベル{ex.level}のヒーローは、命中値{ex.ringAccuracy}。
- 鎧に対して過剰な力が{ex.rogueSpare}あり、強化値が一の回避の指輪をつけたレベル一の{rogue}は、回避値{ex.rogueEvasion}。

## 鎧 {#armor}

攻撃を受けるたびに、鎧はゼロから防御力までの整数の量を防ぐ。どの数も同じ確率で出る。防御力 = ティア × （{armor.tier} + 強化値、刻印があればさらに{armor.glyph}を足す）。例えば、ティア{ex.plate.tier}で刻印のある+{ex.plate.level}の{plate}は、防御力{ex.plate.value}になる。壊れた鎧は強化していないものとして扱う。{barkskin}の分は防御力に加算される。

モンスターの防御力も同じように抽選する。{sniper}の投擲攻撃は相手の防御力を無視する。

毒ガス、燃焼、毒、空腹のように、攻撃が当たって受けるのではないダメージは、鎧で防げない。ただし次の三つは防御力が関係する。

- 捕縛の罠：流血の強さが、ゼロから防御力の半分までの数だけ減る。
- {bomb}の爆発：ダメージが、ゼロ以上で防御力未満の数だけ減る。
- {skeleton}が死ぬときの爆発：ダメージが、ゼロから防御力の半分までの数だけ減る。

## あなたのダメージ {#damage}

- 素手：力が{unarmed.threshold}以下の間は常に{unarmed.weak}。力が{unarmed.strength}なら{unarmed.strong}。
- 武器あり：その武器の最小から最大までの値で、両端より中間の値が出やすい。詳しくは[武器のページ](page:weapons)。
- 力が武器の必要な力を超えている場合は、ゼロから過剰な力の点数までの数が加わる。{huntress}は投げるときだけ、他の職業は近接攻撃のときだけこの効果がある。
- {fury}の状態では、抽選したダメージが{fury.factor}（端数切り捨て）になり、そのあとで防御力を引く。例えば、抽選値が{ex.rolled}で防がれる量が{ex.blocked}なら、通常は{ex.plain}、この状態では{ex.furious}を与える。{berserkerName}は、原因を問わず体力が減って、残りが最大体力の{fury.health}以下になると、この状態になる。体力がそれを上回るまで戻ると解ける。
- {battlemageName}が杖で攻撃を当てると、杖の現在のチャージ数がダメージに加わる。ダメージを与えたとき杖が満タンでなければ、先にチャージが一回復する。満タンの場合は、代わりに耐久度が余分に減る。例えば、チャージが{mage.charges}で満タンの{missileWand}は{mage.extra}を追加する。
- {gladiator}は近接武器で続けて命中させると追加ダメージを与える。下のコンボ表を参照。

### コンボ表 {#combo}

{gladiator}が近接武器で続けて命中させると、{combo.from}回目から追加ダメージがつく。次の命中までの間隔が表のターン数を超えると、数え直しになる。

| 何回目 | 追加ダメージ | 次までの最大ターン数 |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

その先は一回命中するごとに、追加ダメージがさらに{combo.step}増え、許される間隔が{combo.shrink}ターン短くなる。例えば、{combo.last}回目のダメージが{ex.combo.damage}なら{ex.combo.extra}が追加される。一ターンに一回の攻撃では、コンボは{combo.last}回目で途切れる。一回の攻撃に{combo.window1}ターンを超える武器では、コンボはつながらない。

## 力が足りない場合 {#low-strength}

アイテムの必要な力が自分の力を何点上回っているかを数える。不足一点ごとに倍率が掛け合わさる。武器と鎧は別々に数える。

| 不足する力 | 武器：残る命中値 | 武器：攻撃時間 |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| 不足する力 | 鎧：残る回避値 | 鎧：歩行時間 |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

例えば、力が二点足りないレベル一のヒーローは、命中値{ex.shortAccuracy}になる。力が足りなくても、武器のダメージと防御力は下がらない。

## 攻撃の速さ {#attack-speed}

一回の攻撃には、武器ごとの時間（素手は一ターン。[武器のページ](page:weapons)を参照）に、次の倍率を掛けた時間がかかる。

- 上の表の、力が足りない場合の倍率。
- 速さ重視にした武器：{imbue.speed}。
- {berserkerName}は、周囲八マスにキャラクターが{berserker.from}体以上いると、敵味方を問わず、一体につき近接攻撃の時間が{berserker.share}ずつ減る。二体なら{berserker.two}、八マスすべて埋まっていれば{berserker.eight}になる。
- {ringHaste}は、強化値一につき、すべての行動の速さが{ring.haste}になる。
- {slowName}の状態の間は、時間に（1 + 残りターン数 ÷ {slow.divisor}）が掛かる。残り{slow.turns}ターンなら{slow.factor}、残り{slow.half}ターンなら{slow.halfFactor}。
- {sniper}か{battlemageName}が投げて命中させると、相手に目印がつき、同じ相手への次の投擲の時間が{sniperMark}になる。目印は、その武器の通常の攻撃時間の{markLasts}の間しか残らないので、すぐにもう一度投げよう。

例えば、{spear}の一回の攻撃は、力が足りていれば{ex.spear.fit}ターン、一点足りないと{ex.spear.short}ターンかかる。

{crippleName}の状態が影響するのは歩行だけで（時間{cripple}）、攻撃には影響しない。{freerunnerName}は、飢餓の状態でなく、着ている鎧に力が足りていれば、走る速さが{freerunner.speed}になる。
