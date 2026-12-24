## 经验和英雄等级

从 L 级升到下一级需要 {xp.base} + {xp.step} × L 点经验，开局时是 {xp.first}。多出的经验留到下一级。{experiencePotion}给的经验正好是离下一级还差的数。

{table.xp}

每升一级：生命上限 +{gain.health}（同时回复这么多），命中 +{gain.attack}，闪避 +{gain.defense}。英雄开局时命中是 {start.attack}，闪避是 {start.defense}。升级不加力量。

开局生命：

{table.startHealth}

## 发现隐藏的东西

走路时英雄可能发现附近的暗门或陷阱。每个隐藏格子的发现概率随等级上升，到 {awareness.last} 级以后不再增加。主动搜索一定能找到身边隐藏的东西。

{table.awareness}

## 怪物给的经验

英雄等级没超过怪物的上限时才给经验。怪物是不是你打死的都算。随机掉落要到英雄比这个上限高出超过 {loot.margin} 级才停。

{table.mobs}

{mimic}随层数变强，经验也更多：

{table.mimic}

不给经验的：{none}。

## 子职业

{tengu}在第 {tome.depth} 层掉落{tomeItem}。某个职业捡起过一次以后，这个职业的新游戏开局就带着它；这时只有你已经读掉了自己那本，{tengu}才会再掉一本。阅读需要 {tome.turns} 回合，失明时读不了。以后再读一本，可以换成本职业的另一个子职业。

{table.gladiatorText}

只有近战武器的命中算数。下一下来得太晚，连击就断了。

{table.combo}

{table.berserkerText}

受伤后生命不超过上限的 {fury.health} 时进入狂怒，伤害增加 {fury.bonus}，生命回到这条线以上时结束。

身边站着至少两个角色（敌我都算）时攻击更快：

{table.berserker}

{table.battlemageText}

把法杖装在武器栏时，每次命中按它现有的充能次数增加伤害。造成伤害的命中给这根法杖回复一次充能。已经充满的法杖不再回复；强化过的改为损耗一点耐久。战斗法师投掷时也会像狙击手一样标记目标。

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

踩上高草或植物得到树皮护甲，数值是生命上限的 {warden.bark}，每回合减一点。植物枯萎时可能留下种子（{warden.seed}）或露珠（{warden.dew}）。

## 强化物品

{upgradeScroll}可以用在武器、护甲、法杖和戒指上。不能强化的有：{notUpgradable}，以及回旋镖以外的投掷武器。强化同时解除诅咒、修好耐久，并让你知道它没有诅咒；没鉴定的物品不会因此显示等级。用在损坏的物品上只修复和解除诅咒，不加等级。

{table.upgrade}

完成任务以后，{blacksmith}能重铸一次：交给两件同样的物品，都已鉴定、没有诅咒、等级不低于零。好的那件强化一级，另一件销毁。合并两根同种法杖会用掉一根，剩下那根的等级比两者中较高的再高一级。

## 丢失附魔

强化带附魔的武器或带刻印的护甲，可能把附魔或刻印弄丢。强化前是 L 级时，概率是 (L − {loss.one}) / L；{loss.one} 级和以下不会丢。表里没列的更高等级照同样的算法。{enchantScroll}给一个新的附魔或刻印，不改变等级。

{table.loss}

## 耐久

只有强化过的物品会磨损。武器每命中一次、护甲每挨一下、法杖每施放一次、戒指每戴一回合，用掉一点耐久。快坏时会有提示。修好以前，损坏的武器、护甲和法杖按没有强化算，损坏的戒指按一级算。{upgradeScroll}和{enchantScroll}能修，武器还可以用{weightstone}。每高一级，能用的次数少固定的量，表里没列的更高等级也一样。坏掉前能用的次数：

{table.durability}

## 诅咒

受诅咒的武器、护甲和戒指装备以后脱不下来。{removeCurse}解除身上穿戴的和背包里物品的诅咒，装在别的小包里的不算。{upgradeScroll}和{enchantScroll}解除所选物品的诅咒。
