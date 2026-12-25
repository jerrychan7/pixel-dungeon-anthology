## 一次攻击按什么次序算 {#attack-order}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts | digest: 1794e02fb039 -->

近战和投掷都按下面的次序：

- 判定打没打中。没打中就到此为止。
- 掷目标的护甲：这次挡下多少。
- 掷攻击方的伤害，再减去挡下的数，最低是零。
- 攻击方的附带效果：武器附魔，{gladiator}的连击追加伤害，{battlemageName}的法杖充能伤害等。
- 目标方的效果：{assassinName}打中没发现自己的怪物时的追加伤害；英雄挨打时是{ringThorns}、{earthroot}和护甲刻印。
- 目标对这种来源有抗性或免疫时再削减，然后扣生命。

法杖不掷命中，也不被护甲减伤。

## 能不能打中 {#hit-chance}
<!-- rules: logic/actors/Char.ts logic/actors/mobs/Eye.ts logic/actors/mobs/Shaman.ts logic/actors/mobs/Warlock.ts logic/actors/mobs/Yog.ts | digest: a3bb5e534337 -->

双方各在零到自己的命中值（或闪避值）之间随机取一个数，攻击方取到的不小于防守方就算打中。

| 闪避值是命中值的几倍 | 普通攻击 | 魔法攻击 |
|---|---|---|
| {hit.0.ratio} | {hit.0.normal} | {hit.0.magic} |
| {hit.1.ratio} | {hit.1.normal} | {hit.1.magic} |
| {hit.2.ratio} | {hit.2.normal} | {hit.2.magic} |
| {hit.3.ratio} | {hit.3.normal} | {hit.3.magic} |
| {hit.4.ratio} | {hit.4.normal} | {hit.4.magic} |

公式（A 是命中值，D 是闪避值）：

- A 不小于 D 时，打中的概率是 1 − D ÷（2 × A）。例如命中 {ex.hit.attack} 对闪避 {ex.hit.defense}，打中的概率是 {ex.hit.chance}。
- A 小于 D 时，打中的概率是 A ÷（2 × D）。例如命中 {ex.hit.attack} 对闪避 {ex.miss.defense}，是 {ex.miss.chance}；换成魔法攻击是 {ex.miss.magic}。

怪物的魔法攻击把攻击方取到的数{magicFactor}：{eye}的凝视（贴身时也是），以及{shaman}的闪电、{warlock}的暗影箭、{burningFist}隔着距离的攻击（这三种贴身时改用普通攻击）。魔法攻击不被护甲减伤，{ringThorns}、{earthroot}和护甲刻印也不起作用。

各种怪物打中你和被你打中的概率写在[怪物页](page:monsters)。

## 偷袭 {#surprise}
<!-- rules: logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts logic/actors/buffs/Paralysis.ts logic/actors/buffs/Frost.ts logic/actors/mobs/Mimic.ts logic/actors/mobs/Wraith.ts logic/actors/mobs/Yog.ts logic/actors/mobs/Swarm.ts logic/actors/mobs/Thief.ts logic/actors/mobs/Bandit.ts | digest: 8fa376bac8e5 -->

怪物上一次行动时没有发现你，它的闪避值按零算，你必定打中。睡着的、隔着门或拐角看不到你的、你{invisibility}时都是如此。挨打本身不会让它立刻发现你：要等轮到它行动。{paralysis}或{frost}的怪物闪避值也按零算。{mimic}和{wraith}一出现就已经发现了你。

{assassinName}打中没发现自己的怪物时追加伤害。这里的原伤害是减掉护甲、算完攻击方附带效果以后的数。追加的是一到原伤害减一之间的一个数，例如原伤害 {assassin.damage} 时追加 {assassin.extra}；原伤害很小时追加 {assassin.small}，被护甲全挡下时也一样。{exempt}不吃这份追加伤害。

{yog}本体一直算作没发现你：谁打它都必中。

## 你的命中值和闪避值 {#accuracy-evasion}
<!-- rules: logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts | digest: 5508dea06ecd -->

一级英雄命中值 {hero.accuracy}、闪避值 {hero.evasion}，每升一级分别加 {level.accuracy} 和 {level.evasion}。例如 {ex.level} 级的命中值是 {ex.levelAccuracy}。

先做加法：{rogue}穿着护甲且力量有富余时，每多一点力量闪避值加 {rogueEvasion}。然后乘上下面的倍数，最后向下取整：

- {ringAccuracy}每一级命中值{ring.accuracy}；{ringEvasion}每一级闪避值{ring.evasion}。逐级连乘，例如 +{ex.ringLevel} 的精准戒指是{ex.ringTwice}。
- 武器自己的精准见[武器页](page:weapons)；用{weightstone}打磨后偏向精准的武器，命中值再{imbue.accuracy}。
- 向紧挨着的敌人投掷，命中值{adjacentThrow}。
- {warrior}投掷时，力量需求当作高 {warrior.throw} 点来算命中；{huntress}投掷时当作低 {huntress.throw} 点来算命中和速度。
- 被{paralysis}时闪避值{paralysed}。
- {freerunnerName}没有挨饿、力量够穿身上的护甲、并且正在执行移动之类的动作时，闪避值{freerunner.evasion}。

算例：

- {ex.level} 级英雄戴 +{ex.ringLevel} 的精准戒指，命中值 {ex.ringAccuracy}。
- 一级{rogue}的护甲有 {ex.rogueSpare} 点力量富余、戴一级闪避戒指，闪避值 {ex.rogueEvasion}。

## 护甲 {#armor}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts logic/items/armor/Armor.ts logic/actors/buffs/Barkskin.ts logic/levels/traps/GrippingTrap.ts logic/items/Bomb.ts logic/actors/mobs/Skeleton.ts | digest: 60b1421355f4 -->

每次被打中，护甲挡下零到护甲值之间的一个整数，每个数机会相同。护甲值 = 阶数 ×（{armor.tier} + 物品等级，有刻印再加 {armor.glyph}）。例如 +{ex.plate.level} 带刻印的{plate}，阶数 {ex.plate.tier}，护甲值 {ex.plate.value}。损坏的护甲按没升级过算。{barkskin}再加在护甲值上。

怪物的护甲也这样掷。{sniper}的投掷攻击跳过目标的护甲。

气体、燃烧、中毒、饥饿这类不是「打中」的伤害，护甲不挡。三种例外也算护甲值：

- 捕猎陷阱：流血的强度减去零到护甲值一半之间的一个数。
- {bomb}爆炸：伤害减去零到护甲值之间、但不到护甲值的一个数。
- {skeleton}死时的爆炸：伤害减去零到护甲值一半之间的一个数。

## 你的伤害 {#damage}
<!-- rules: logic/actors/hero/Hero.ts logic/items/KindOfWeapon.ts logic/items/weapon/Weapon.ts logic/items/weapon/melee/MeleeWeapon.ts logic/items/wands/Wand.ts logic/actors/buffs/Fury.ts logic/actors/buffs/Combo.ts | digest: 82513d7a4173 -->

- 空手：力量不超过 {unarmed.threshold} 时固定是 {unarmed.weak}；力量 {unarmed.strength} 时是 {unarmed.strong}。
- 拿武器：在武器的最小和最大伤害之间取值，中间的数出现得多，两端少。数值见[武器页](page:weapons)。
- 力量超过武器要求时，再加零到多出点数之间的一个数。{huntress}只有投掷时有这份加成，其他职业只有近战时有。
- {fury}时掷出的伤害{fury.factor}（向下取整），然后才减护甲。例如掷出 {ex.rolled}、护甲挡下 {ex.blocked}：平时造成 {ex.plain}，狂暴时造成 {ex.furious}。{berserkerName}不论因为什么掉血，剩下的生命不超过上限的 {fury.health} 就进入这个状态；生命回到这条线以上时状态消失。
- {battlemageName}拿法杖打中时，再加上法杖当前的充能数。打出伤害而充能没满时，先回复一点再计算；已经充满时改为多消耗一点耐久。例如充满时充能是 {mage.charges} 点的{missileWand}追加 {mage.extra}。
- {gladiator}用近战武器连续打中时追加伤害，见下面的连击表。

### 连击表 {#combo}

{gladiator}用近战武器连续打中时，从第 {combo.from} 下起按本次伤害追加。两下之间的间隔超过表里的回合数，就从第一下重新数起。

| 第几下 | 追加伤害 | 最多隔几回合 |
|---|---|---|
| {combo.early} | {combo.none} | {combo.window1} |
| {combo.hit.2} | {combo.bonus.2} | {combo.window.2} |
| {combo.hit.3} | {combo.bonus.3} | {combo.window.3} |
| {combo.hit.4} | {combo.bonus.4} | {combo.window.4} |
| {combo.hit.5} | {combo.bonus.5} | {combo.window.5} |

再往后每多打中一下，追加多 {combo.step}，间隔少 {combo.shrink} 回合。例如第 {combo.last} 下打出 {ex.combo.damage} 点时追加 {ex.combo.extra}。一回合打一下最多连到第 {combo.last} 下；一下超过 {combo.window1} 回合的武器连不起来。

## 力量不够 {#low-strength}
<!-- rules: logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts | digest: 5508dea06ecd -->

装备要求的力量比你的力量高几点，就按下面两张表算，每差一点连乘一次。武器和护甲分开算。

| 差几点 | 武器：命中值只剩 | 武器：出手耗时 |
|---|---|---|
| {short.0.points} | {short.0.accuracy} | {short.0.delay} |
| {short.1.points} | {short.1.accuracy} | {short.1.delay} |
| {short.2.points} | {short.2.accuracy} | {short.2.delay} |
| {short.3.points} | {short.3.accuracy} | {short.3.delay} |

| 差几点 | 护甲：闪避值只剩 | 护甲：走路耗时 |
|---|---|---|
| {short.0.points} | {short.0.evasion} | {short.0.step} |
| {short.1.points} | {short.1.evasion} | {short.1.step} |
| {short.2.points} | {short.2.evasion} | {short.2.step} |
| {short.3.points} | {short.3.evasion} | {short.3.step} |

例如一级英雄差两点力量时命中值是 {ex.shortAccuracy}。力量不够不降低武器伤害和护甲值。

## 出手快慢 {#attack-speed}
<!-- rules: logic/actors/Char.ts logic/actors/hero/Hero.ts logic/items/weapon/Weapon.ts logic/items/weapon/missiles/MissileWeapon.ts logic/actors/buffs/Slow.ts logic/actors/buffs/SnipersMark.ts | digest: 493a20012d92 -->

一次攻击花的时间是武器自己的耗时（空手是一回合，见[武器页](page:weapons)），再乘上：

- 力量不够的倍数（上表）。
- 偏向速度的武器{imbue.speed}。
- {berserkerName}身边八格里的角色达到 {berserker.from} 个时，每个角色让近战耗时减少原来的 {berserker.share}，敌我都算。两个时{berserker.two}，八格站满时{berserker.eight}。
- {ringHaste}每一级让你做任何事的速度{ring.haste}。
- {slowName}状态下耗时乘（1 + 剩余回合 ÷ {slow.divisor}）：还剩 {slow.turns} 回合时{slow.factor}，剩 {slow.half} 回合时{slow.halfFactor}。
- {sniper}和{battlemageName}投掷命中后会标记目标，下一次向它投掷耗时{sniperMark}。标记只维持这件武器平时出手耗时的{markLasts}，要马上接着投。

例如{spear}力量够时一下 {ex.spear.fit} 回合，差一点时 {ex.spear.short} 回合。

{crippleName}只影响走路（耗时{cripple}），不影响出手。{freerunnerName}没有挨饿、力量也够穿身上的护甲时，跑动速度{freerunner.speed}。
