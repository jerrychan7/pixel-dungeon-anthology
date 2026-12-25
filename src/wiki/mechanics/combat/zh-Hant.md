<!-- en: 8a37b421b978 -->
## 一次攻擊的結算順序 {#attack-order}

近戰和投擲攻擊都按以下順序：

- 判定是否命中。沒命中，攻擊就到此結束。
- 擲目標的護甲值：這次能擋下多少。
- 擲攻擊方的傷害，減去擋下的部分，最低為零。
- 攻擊方的附加效果：武器附魔、{gladiator}的連擊追加傷害、{battlemageName}的法杖充能傷害等。
- 目標方的效果：{assassinName}對沒發現自己的怪物造成的追加傷害；英雄被命中時則是{ringThorns}、{earthroot}和護甲刻印。
- 目標對這種傷害來源有抗性或免疫時，傷害再減少，最後扣生命值。

法杖不用判定命中，護甲也不會減少它的傷害。

## 能否命中 {#hit-chance}

雙方各在零到自己的命中值（或閃避值）之間隨機取一個數，攻擊方的數不低於防守方的數就算命中。

| 閃避值是命中值的幾倍 | 普通攻擊 | 魔法攻擊 |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

公式（A 為命中值，D 為閃避值）：

- A 不低於 D 時，命中率是 1 − D ÷（2 × A）。例如命中值 {ex.hit.attack} 對閃避值 {ex.hit.defense}，命中率是 {ex.hit.chance}。
- A 低於 D 時，命中率是 A ÷（2 × D）。例如命中值 {ex.hit.attack} 對閃避值 {ex.miss.defense}，命中率是 {ex.miss.chance}；換成魔法攻擊則是 {ex.miss.magic}。

怪物施展魔法攻擊時，攻擊方取到的數{magicFactor}：{eye}的凝視（相鄰時也是），以及{shaman}的閃電、{warlock}的暗影箭和{burningFist}從遠處發出的攻擊（這三種在相鄰時改為普通攻擊）。護甲不會減少魔法攻擊的傷害，{ringThorns}、{earthroot}和護甲刻印對它也不起作用。

各種怪物的命中率和被命中率見[怪物頁](page:monsters)。

## 偷襲 {#surprise}

怪物上一次行動時沒發現你的話，它的閃避值按零計算，你一定命中。睡著的怪物、隔著門或拐角看不到你的怪物，以及你處於{invisibility}狀態時的攻擊，都屬於這種情況。被命中不會讓它立刻發現你，要等到它的回合才行。處於{paralysis}或{frost}狀態的怪物，閃避值同樣為零。{mimic}和{wraith}一出現就已經發現了你。

{assassinName}攻擊沒發現自己的怪物時會追加傷害。這裡的傷害指扣除護甲、算完攻擊方附加效果之後剩下的數值。追加的傷害是一到該傷害減一之間的一個數，例如傷害為 {assassin.damage} 時追加 {assassin.extra}；傷害很小時追加 {assassin.small}，即使護甲擋下了全部傷害也一樣。以下怪物不受追加傷害：{exempt}。

{yog}本體一律算作沒發現你：攻擊它一定命中。

## 你的命中值和閃避值 {#accuracy-evasion}

一級英雄有 {hero.accuracy} 點命中值和 {hero.evasion} 點閃避值，每升一級分別增加 {level.accuracy} 和 {level.evasion}。例如 {ex.level} 級時命中值是 {ex.levelAccuracy}。

先做加法：{rogue}穿著護甲且有多出的力量時，每多一點，閃避值加 {rogueEvasion}。再乘以下面的倍數，最後無條件捨去：

- {ringAccuracy}每一級：命中值{ring.accuracy}。{ringEvasion}每一級：閃避值{ring.evasion}。各級連乘，例如 +{ex.ringLevel} 的精準之戒是{ex.ringTwice}。
- 每種武器本身的精準見[武器頁](page:weapons)。用{weightstone}打磨成偏重精準的武器，命中值再{imbue.accuracy}。
- 向相鄰的敵人投擲：命中值{adjacentThrow}。
- {warrior}投擲時，計算命中值時力量需求當作高 {warrior.throw} 點。{huntress}投擲時，計算命中值和速度時力量需求當作低 {huntress.throw} 點。
- 你處於{paralysis}狀態時：閃避值{paralysed}。
- {freerunnerName}沒有陷入極度飢餓、力量足以穿戴身上的護甲，且正在進行移動之類的動作時：閃避值{freerunner.evasion}。

算例：

- {ex.level} 級英雄戴著 +{ex.ringLevel} 的精準之戒，命中值是 {ex.ringAccuracy}。
- 一級{rogue}穿護甲時有 {ex.rogueSpare} 點多出的力量，又戴著一級閃避之戒，閃避值是 {ex.rogueEvasion}。

## 護甲 {#armor}

你每次被命中時，護甲會擋下零到護甲值之間的一個整數，每個數的機率相同。護甲值 = 階 ×（{armor.tier} + 強化等級，有刻印再加 {armor.glyph}）。例如帶刻印的 +{ex.plate.level} {plate}是 {ex.plate.tier} 階，護甲值為 {ex.plate.value}。損壞的護甲按沒升級過計算。{barkskin}會加到護甲值上。

怪物的護甲也按同樣方式擲。{sniper}的投擲攻擊無視目標的護甲。

不屬於命中的傷害，護甲擋不住：毒氣、燃燒、中毒、飢餓等。有三種例外也會用到護甲值：

- 捕獵陷阱：流血的強度減去零到護甲值一半之間的一個數。
- {bomb}爆炸：傷害減去一個從零起、但達不到護甲值的數。
- {skeleton}死亡時的爆炸：傷害減去零到護甲值一半之間的一個數。

## 你的傷害 {#damage}

- 空手：力量不超過 {unarmed.threshold} 時固定為 {unarmed.weak}；力量為 {unarmed.strength} 時是 {unarmed.strong}。
- 持武器：在武器的最低傷害和最高傷害之間，中間的數值比兩端常出現。見[武器頁](page:weapons)。
- 力量超過武器需求時，再加零到多出的力量之間的一個數。{huntress}只有投擲時有這項加成，其他職業只有近戰時有。
- 處於{fury}狀態時，擲出的傷害{fury.factor}（無條件捨去），之後才扣護甲。例如擲出 {ex.rolled}、護甲擋下 {ex.blocked}，平時造成 {ex.plain}，暴怒時造成 {ex.furious}。{berserkerName}不論因何原因失去生命值後，剩餘生命值不高於生命上限的 {fury.health}，就會進入這個狀態；生命值回到這條線以上時狀態結束。
- {battlemageName}用法杖命中時，追加法杖目前的充能數。這一擊造成傷害且法杖沒充滿時，會先恢復一點充能；法杖已充滿時，改為多損耗一點耐久。例如充能為 {mage.charges} 點的滿充能{missileWand}追加 {mage.extra}。
- {gladiator}用近戰武器連續命中時會追加傷害，見下面的連擊表。

### 連擊表 {#combo}

{gladiator}用近戰武器連續命中時，從第 {combo.from} 次命中起獲得追加傷害。到下一次命中的時間超過表中的回合數，就重新計數。

| 第幾次命中 | 追加傷害 | 距下次最多幾回合 |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

之後每多命中一次，追加傷害再增加 {combo.step}，允許的間隔減少 {combo.shrink} 回合。例如第 {combo.last} 次命中造成 {ex.combo.damage} 點傷害時，追加 {ex.combo.extra}。如果每回合命中一次，連擊最多到第 {combo.last} 次；每次攻擊耗時超過 {combo.window1} 回合的武器無法連擊。

## 力量不足 {#low-strength}

算出物品的力量需求比你的力量高幾點，每差一點就連乘一次。武器和護甲分開計算。

| 差幾點 | 武器：命中值剩餘 | 武器：攻擊耗時 |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| 差幾點 | 護甲：閃避值剩餘 | 護甲：行走耗時 |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

例如一級英雄差兩點力量時，命中值是 {ex.shortAccuracy}。力量不足不會降低武器傷害和護甲值。

## 攻擊速度 {#attack-speed}

一次攻擊的耗時是武器本身的耗時（空手為一回合，見[武器頁](page:weapons)），再乘以：

- 上述力量不足的懲罰倍數。
- 打磨成偏重速度的武器：{imbue.speed}。
- {berserkerName}周圍八格內的角色不少於 {berserker.from} 個時，不分敵我，每個角色都讓近戰攻擊耗時減少原本的 {berserker.share}。有兩個時耗時{berserker.two}，八格全被佔滿時{berserker.eight}。
- {ringHaste}每一級讓你做任何事的速度{ring.haste}。
- 你處於{slowName}狀態時，耗時乘以（1 + 剩餘回合 ÷ {slow.divisor}）：剩 {slow.turns} 回合時{slow.factor}，剩 {slow.half} 回合時{slow.halfFactor}。
- {sniper}或{battlemageName}投擲命中後會標記目標，下一次向它投擲的耗時{sniperMark}。標記只持續該武器平時攻擊耗時的{markLasts}，要立刻再投。

例如{spear}在力量足夠時每次攻擊耗時 {ex.spear.fit} 回合，差一點力量時是 {ex.spear.short} 回合。

{crippleName}狀態只影響行走（耗時{cripple}），不影響攻擊。{freerunnerName}沒有陷入極度飢餓、力量足以穿戴身上的護甲時，奔跑速度{freerunner.speed}。
