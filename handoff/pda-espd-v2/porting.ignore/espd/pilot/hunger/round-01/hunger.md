# 简单发芽：饥饿、回血和升级

英雄走一步不等于饥饿增加一次。[Hunger](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#Hunger,level,STEP,HUNGRY,STARVING) 是独立行动的 `Buff`，也实现了[死因回调 `Hero.Doom`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1970-L1972)；私有浮点数 `level` 从零开始，越大越饿。要区分[轮到状态自己行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#act)和[别人调用 `satisfy`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#satisfy)：从 690 到 700，前者会报饿、请求伤害并中断行动，后者可以只刷新图标。

## 谁推进时间

[开局](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L222-L227)先造英雄，[`live`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#live) 先加再生再加饥饿，之后才初始化职业。[`affect` 两参数版](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L75-L82,L58-L66)复用[首个匹配实例](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L351-L358)，找不到才无参构造并尝试挂上；构造或挂载抛出 `Exception` 返回空，挂载只返回假却仍会交回对象。[免疫时不设目标，否则先设 `target` 再加到角色并检查集合](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L17,L23-L37)；[英雄处于沙漏停滞时拒收](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1584-L1590,L1630)，正常则[进状态集合和行动者集合](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L370-L373)，[自己的时间累加当前时刻，已在集合则跳过](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L242-L260)。

[画面更新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/GameScene.java#L411-L440)在英雄活着且没有当前行动者时启动或唤醒处理线程。[调度](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L82-L84,L163-L210)选最小时间，同刻英雄优先于其他角色，角色优先于状态；两个状态先遍历到的先动，不比较 [`Buff` 设置的优先级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L11-L15)。集合没有固定遍历顺序，不能由 `live` 的添加顺序断言总是先回血。[移动等待只针对角色](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L184-L206)；[饥饿行动](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#act:39-89)不等动画，返回真，正常立即再选，若英雄已死则[清当前对象，通知画面并等待](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L206-L239)。

进入 `act` 时目标已死就[把自己的时间设为最大有限单精度数](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L44-L46)，不抽随机数、不解绑；活着才强转为英雄，不能给普通怪物套用。[结算末尾](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#L40-L45,L79-L89)不再检查存活，盗贼等 `STEP × 1.2`，其他职业等 `STEP`，仍有 [Shadows](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Shadows.java#L12,L50-L57) 再乘 1.5；只是普通隐身不算。[时间加到状态自己身上](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#spend)，不走[英雄的冻结沙漏和角色速度换算](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L459-L469)；冻结时[充能未耗尽便截住英雄的花时，耗尽时解除并放行本次花时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TimekeepersHourglass.java#L259-L274)。

## 两条界线和扣血次序

1. [尚未挨饿](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#isStarving,act:53-77)：把 `level + STEP`（加 10）算在临时变量里。优先看新值是否至少为 `STARVING`（700）：先发负面日志 `starve`，以状态实例为来源调 `hero.damage(1, this)`，再 `interrupt()`。否则只有从小于 `HUNGRY`（600）到至少 600 才发警告 `hunger`。两条路都在这些操作之后才写新值，不封顶；只有触发提示才主动刷新。初次跨到 700 不查楼层和麻痹，也不抽持续伤害的随机数。
2. [进入时已达到 700](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#act:45-53)：不继续增加，不重复提示。先抽一次[无参浮点随机数](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L21-L23)，小于 `0.15f` 才查 `paralysed == 0`、深度不在 51 至 54；通过才请求四舍五入后的当前生命值（HP）的 5% 伤害，可能为零。不是按生命上限（HT）算，也没有至少扣一点的保证。
3. [中断](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L595-L609)仅在仍活着且正在向未到达的目标移动或上下楼时保存当前行动供恢复，随后无条件清当前行动；不清 `resting`。[饥饿来源跳过一般受伤中断和停止休息](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1257-L1268)，所以跨线时的显式中断不能删，持续伤害也不能补上它。[休息中的英雄没有当前行动时还会花休息时间并交还调度](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L504-L522,L1185-L1192)。

### 请求伤害不等于实际扣血

[英雄受伤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1257-L1283)遇 `timeStasis` 直接返回，但挡不住调用者后续的中断与写值；否则即使伤害为零也会解除困倦并警告。荆棘斗篷收到空攻击者，[不能靠这一击增加充能或反伤，但激活中仍随机减伤并可能积经验升级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/CapeOfThorns.java#L69-L101)；然后按坚韧总等级和已损生命比例缩放并向上取整，再进父类。

[角色受伤](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L256-L300)对已死目标返回；否则先解除冰冻和魔法睡眠，再按来源类查免疫、抗性，接着若有麻痹状态就比较两次随机整数，可能解除并在可见时提示。[英雄的抗性查询](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1950-L1963)即使不会抵抗饥饿，也可能因[元素戒指](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/rings/RingOfElements.java#L36-L55)消耗随机数；[单参数 `Int` 上界非正时直接回零](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L25-L27)。[护盾先抵扣，余量扣 HP；饥饿伤害为正才显示数字，显示的是抵盾前的伤害，HP 非正才调用死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L284-L299)。

[父类返回后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1283-L1302)，狂战士存活且达到低血线才挂愤怒；还有自动喝药状态且 HP/HT 严格小于一成时，找到治疗药就移除一瓶、提示并[补到上限、解异常、发治疗消息](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/potions/PotionOfHealing.java#L24-L41)，没有则警告。这个检查在死亡处理后，不是致死前的保护；[正常移除英雄会逐个卸掉状态](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L302-L310,L473-L477)。

### 哪次死亡才记为饿死

[英雄先清行动，优先找祝福十字架](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1659-L1692)。有祝福就满血、解麻痹、抵消冷却、消耗十字架并提示和计数，直接返回，原饥饿还在；没有祝福才[校正时间、走父类死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1694-L1707)，[移出调度触发卸载](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L272-L283)。卸载[从目标移除但不清 `target`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Buff.java#L35-L37)，故正在执行的饥饿仍能走到末尾。

- [没有十字架就立即 `reallyDie`，普通十字架则先取走、删档并询问](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1697-L1707)，[第二个参数为假会保留楼层档](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1209-L1224)。[同意](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndResurrect.java#L48-L58)后先[恢复满血、清金币与经验、处理装备并再调 `live`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#resurrect)，重新挂饥饿，不调用旧状态的死因回调；然后[锁层重建、否则重置](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/InterlevelScene.java#L437-L450)。
- [拒绝时先关窗、提交一次失败，再以保存的原因真正死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndResurrect.java#L26-L34,L62-L85)；[窗口还在时走 `saveAll` 也会关窗转入真正死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1027-L1042)，没有拒绝按钮那次预提交。[关窗会销毁窗口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/Window.java#L112-L121)，从而清掉实例，避免再次保存时重入。
- [真正死亡](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1710-L1736,L1748-L1768)处理地图、遗骨和掉落，先通知游戏结束，再对实现 `Doom` 的原因调用 `onDeath`，最后删档。[饥饿回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#onDeath)先交给 [`fail`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1244-L1253) 写[饥饿死因](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ResultDescriptions.java#HUNGER)，背包查不到十字架才提交失败，随后尝试保存并吞掉保存异常；返回后才发 `die`。所以拒绝最后一枚普通十字架可能提交两次，[记录取提交当时的死因，详情写入失败仍留记录](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Rankings.java#L36-L62)，不能提前合并。

## 不等回合就能改变饥饿的调用

[`satisfy(float energy)`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#satisfy) 没有返回值。查目标身上的 `hornRecharge`，有且受诅咒才把入参乘 `0.67f` 四舍五入为整数，并先发 `horn`；然后减去能量，把结果限制在 0 至 700，哪怕没变也请求刷新。不花时间、不走跨线分支。状态由[号角提供](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L131-L133)，[激活时加、卸下成功时去掉，等级和诅咒随装备实时读取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/Artifact.java#L81-L105,L209-L218)。

### 负数、零和按当前数值计算的参数

- [上楼](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L993-L1021,L1046-L1063,L1088-L1111,L1136-L1153)：站在目标入口，34、41 层单独处理；其余排除首层、超过 26 且不属[城镇](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L725-L727)、25/55/99、超过 55 且锁层的情况。三处都是清行动后，存在饥饿且未到 700 才传 `-STARVING / 10`，早于处理宠物和保存；保存抛出输入输出异常仍切场景，不回滚。尚未到入口只尝试靠近或待命。
- [上楼切层](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/InterlevelScene.java#L380-L395)时，41 层去 40 层入口，34 层去首层入口，其余正常上楼去上一层出口，不再调一次 `satisfy`。
- [镐](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/quest/Pickaxe.java#L51-L80,L81-L133)：11–15、56–65 或 27 层挖相邻装饰墙，先花时、忙碌并播放攻击；完成回调改墙、处理暗金或蘑菇后，存在且未挨饿才传 `-STARVING / 50`，又显式刷新一次，最后交给英雄操作完成。挖硬墓是另一个回调，不扣这笔。
- [沙漏](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TimekeepersHourglass.java#L57-L89,L209-L250)：已装备、无正在用的效果、充能大于一且无诅咒，选择停滞而非冻结。父类挂载失败返回假；成功时状态花 `charge - 1`，英雄先 [`spendAndNext(charge)`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L466-L470)，存在饥饿且未到 700 才传原充能，之后清充能、增加隐身、更新快捷栏并观察。到期卸载、减隐身（若为正）、清活动状态并重新观察。
- [武器附魔 Nomnom](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/enchantments/Nomnom.java#L23-L66)：遗物近战和魔杖重载直接返回假。[英雄攻击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1194-L1201)经[普通武器](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/weapon/Weapon.java#L64-L68)调用时，令 `L = max(0, 武器等级 × 3)`，`Int(L + 100) >= 75` 才触发。先以守方当前 HP 请求伤害（可能先结算击杀经验），再由本次传入伤害算 `maxValue = damage × (L + 2) / (L + 3)`，整数除法。随机抽 0 至该值且受缺血量限制，正值才治疗并显示；填饱用的是上界而非实回量，即使为零也调用，显示食物效果并返回真。
- [生命泉](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/blobs/WaterOfHealth.java#L24-L51)对英雄先治疗、[解除装备诅咒](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Belongings.java#L168-L170)再传 `STARVING`，随后特效、中断、提示并移除日志条目；[解除诅咒会改变物品标记](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfRemoveCurse.java#L61-L74)，所以不能提前缓存号角诅咒。物品分支只处理未满露珠瓶，不喂英雄。

### 吃东西还发生了什么

[普通食物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Food.java#L22-L26,L47-L56)只在吃的动作里先记截断后的旧饥饿，移除一份，再传 `energy`，再打进食日志。默认能量是 `HUNGRY`；也有[两线之差的十分之一](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blackberry.java#L20)、[一半](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Nut.java#L18)、[整个差值](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Meat.java#L18)、[上界一半](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/ChargrilledMeat.java#L13)和[上界](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Pasty.java#L13)。

1. [职业效果](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Food.java#L55-L82)在缺血时随机回血且不超过 HT，战士抽 `Int(3, max(7, round(energy / 40)))`，法师先充能再抽 `Int(1, 3)`，猎手也抽后者。盗贼分支没有 `break`，若回一次还缺血，进入猎手分支再抽一次。[两参数 `Int` 不含右端，`IntRange` 含右端](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#L29-L35)。
2. [号角等级大于 48](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Food.java#L84-L100)且旧读数减新读数至少等于旧读数时，按 `(整数化的原能量 - 旧读数) / 20` 取整数，正且仍缺血才封顶加血、发粒子及 `overfull`。诅咒只改 `satisfy` 内的局部参数，不改食物能量。随后操作动画、忙碌、食物效果、声音、花三单位时间。
3. 子类不都先调父类。[蓝莓](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blueberry.java#L37-L53)在深层没有魔法视野时提前返回也已吃过；[体质药](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/PotionOfConstitution.java#L15-L39)先按默认食物吃再提升上限、调整生命并解异常。[蓝奶](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/BlueMilk.java#L31-L43,L73-L78)、[毒蘑菇](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/DeathCap.java#L29-L76)、[地星](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Earthstar.java#L30-L42,L78-L85)、[金色果冻](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/GoldenJelly.java#L30-L42,L72)、[南瓜灯](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/JackOLantern.java#L30-L42,L77)、[小伞菇](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/PixieParasol.java#L33-L45,L83)在首领层先拒绝，其他层先做特殊效果再吃；如毒蘑菇先伤怪、自伤，若已导致英雄卸掉状态，接下来普通食物第一次读取饥饿没有判空。
4. [无味果](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Blandfruit.java#L68,L89-L114,L134-L177)吃时另走一套：无药性先移除再传两线之差的一半、记日志和播放效果；有药性先传 `HUNGRY` 再移除，花时、忙碌后处理药效（非特殊分支调用药剂 `apply`，可再触发升级），再播放效果，战士缺血回五封顶、法师充能。两路都只花一单位时间，不走普通食物的额外回血。
5. [直接吃号角里的食物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L40,L49-L55,L64-L123)未装备或充能为零只提示；成功传 `70 × charge`，至少两格才有战士回五封顶或法师充能。至少八格时，等级大于 15 且缺血则在 1 至缺口中随机回血并提示；等级大于 47 又独立抽浮点数，小于 0.7 才增加 5 至 10 点 HT 并提示，不同步补 HP。最后清充能，播放效果、记录进食、花三单位时间并更新图标与快捷栏。

[存入食物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L51-L54,L205-L225)不是吃：已装备、低于十级且无诅咒时提供操作，拒绝无药性的无味果，接受则花时、升级至多到 10、移除食物，不调 `satisfy`。[号角初始已强化且可升级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L29-L35,L58-L62)，[背包允许选强化品](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndBag.java#L398)，[升级卷轴](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/scrolls/ScrollOfUpgrade.java#L20,L27-L49)对神器低于自身上限或已到 50 才拒绝，故达到 10 后可继续升至 50，不能删掉高等级分支。[充能状态自己每次花一单位时间](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/HornOfPlenty.java#L164-L201)，未满且未诅咒才累积进度，达到 50 增一格，满时提示，既不增加饥饿也不自动进食。

## 挨饿挡住哪些回血，升级又怎么算

[英雄查询](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#isStarving)在没有状态时返回假。[再生](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Regeneration.java#act)独立行动，目标死则停用；活着且 HP 低于 HT、查询为假才先加一。血杯未诅咒且等级大于 10 时再按 `(等级 - 10) × HT × 0.0005` 四舍五入补血，不超过剩余缺口；这轮恰好回满才取消休息。无论回不回血，活着就排下次：通常等 10，诅咒血杯等 15，正常血杯等 `max(10 - 等级, 0.5)`。而[浆果再生](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/BerryRegeneration.java#L51-L70)只看生死和缺血，不问饥饿。

[护甲刻印](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1237-L1253)经[护甲](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/armor/Armor.java#L169-L173)在[常规攻击最终扣血前](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L135-L160)执行。[新陈代谢](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/armor/glyphs/Metabolism.java#L23-L50)先抽触发和治疗量，受缺口限制后为正且有饥饿状态又未挨饿才先刷新、加血并显示，原伤害照返；消耗饥饿的行是注释。饥饿直接叫 `damage` 不触发刻印。[疾行者](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L423-L435)在护甲力量不足时走减速分支，否则未挨饿才开启[返回入参的冲刺显示](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/HeroSprite.java#L99-L102)，隐身时四倍、否则 1.5 倍；[移动按速度倒数花时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1418-L1425)，不是改饥饿的 `STEP`。

[普通怪物移除](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/Mob.java#L532-L555)先走父类销毁、退出关卡集合，英雄活着且经验为正就先显示并给英雄整份，之后才查宠物并给同额；敌对性只限制击杀统计。[宠物自己的升级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/PET.java#L178-L188)不走英雄的饥饿逻辑。英雄还可从[经验药](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/potions/PotionOfExperience.java#L17-L21)拿到距下一级的差额；[糖梅仙子](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/mobs/pets/SugarplumFairy.java#L92-L114)冷却为零且相邻、通过 `Int(1)` 判断时先尝试治疗，`Int(20) == 0` 给五经验后才显示消息，之后还有独立的加生命抽取。[英雄窗口两处长按](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L189-L207,L283-L308)也可进入[测试方法](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/HeroClass.java#L260-L268,L282)：属性页要求站水里且无甲，楼层页无此限制；首次开启时补到下一级，楼层页随后还直接改生命等属性。

[`earnExp` 不要求未挨饿](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1506-L1571)，顺序如下：

1. 累加经验，每够一次当前 `5 + 5 × 等级` 就先扣再升，HP 和 HT 各加五、攻防技能各加一，新等级低于十时更新察觉。连升后只按最终等级发一次日志、飘字和声音；缺血才补满并发粒子。术士若新等级为正且生命低于 `HT + 等级`，再补到该值、出粒子和超额提示。
2. 不论是否升级，术士取缺血量与 `1 + (深度 - 1) / 5` 的较小值（整数除法），正才治疗并发粒子，然后总调一次 `satisfy(100)`。刚超额的术士不会被扣回上限。
3. 任何职业若号角状态等级大于 30，再调 `satisfy(本次传入的经验 × 5)`，不是用扣完升级所需经验后的余数。两次分别处理诅咒、限制范围、记录并刷新，不检查有无饥饿状态；缺失时不能像再生那样当成没饿而跳过。

## 图标、百分比和读档

[`icon`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#icon) 依次比较是否小于两条界线，分别返回不显示、饥饿、挨饿；[`toString` 和 `desc`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#toString,desc) 只按是否小于 700 选名字与开头，说明再拼公共尾段。[请求刷新](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/BuffIndicator.java#L199-L203)只在有英雄栏时置标志，[更新时才过滤隐藏项、重排和更新图标](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/BuffIndicator.java#L108-L124,L152-L164)，[点击](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/ui/BuffIndicator.java#L192-L196)再[读取名字和说明](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndInfoBuff.java#L24-L40)。[英雄窗口状态页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L368-L399)也过滤无图标项；[属性页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L227-L230)只要求状态存在，先用 [`hungerLevel()`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#hungerLevel) 向零截断，再显示 `100 - round(读数 / 7)` 百分比，不额外限幅。

[活着保存先统一减最小行动时间](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1027-L1035,L940)，[随后 `now` 归零](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L100-L116)。[英雄经父类存取](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L221-L225,L249-L253,L273)整组[角色状态](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L97-L121)，[每个对象写类名和自身数据](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#L337-L349)。[`storeInBundle`、`restoreFromBundle`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#LEVEL,storeInBundle,restoreFromBundle) 都先由[行动者处理时间与编号](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L54-L67)，再以 `LEVEL`（`level`）写读浮点值，不截断、不夹到 700，也不重放提示。[容器读浮点用 `optDouble` 再转单精度，反射恢复异常返回空，集合解析异常保留已读部分](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#L73-L75,L85-L103,L175-L189)；角色跳过空项，其余重新 `attachTo`，不是调用 `live` 修复缺项。[加载楼层清调度、切层重建](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1190-L1195,L743-L749)，[随英雄重新加入的状态只进集合并执行 `onAdd`，不会再叠加英雄的延迟](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L118-L131,L250-L269)。

还有一条容易漏的恢复路径：[装备依次激活](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Belongings.java#L66-L99)时，沙漏从[神器保存的充能](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/Artifact.java#L226-L242)及[活动效果子档](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TimekeepersHourglass.java#L156-L182,L101-L105)恢复，没有冻结用的 `PARTIALTIME` 就重建停滞，再走挂载。若此时充能为零、英雄有饥饿但未挨饿，[仍会传零再观察](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/artifacts/TimekeepersHourglass.java#L212-L234)，已挂诅咒号角仍能提示。这里不能断言一定读档成功：[加载英雄时全局英雄暂为空，无参观察先读它的视距才进判空地图的重载](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/Dungeon.java#L1129-L1130,L1263-L1271)，走到该处会抛空引用异常，[外层反射会把英雄读成空](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#L85-L108)。若楼层正常读回且走读取英雄位置的分支，[换层线程捕获后按非输入输出错误重新抛出](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/scenes/InterlevelScene.java#L423-L434,L257-L260,L308-L316)。

## 网页版怎么拆、谁调用

按[目录边界](../../architecture/boundaries.md#目录骨架)和[逻辑约定](../../architecture/logic-core.md)，建议保留一个 `src/logic/actors/buffs/Hunger.ts`，继承 `Buff`。保持同一实例，因为伤害要识别来源类型，卸载后死因仍要回调它。不要把每次修改都合并为带提示的赋值器。接口如下，`level`、`STEP`、存档键保留为私有；用逻辑层的死因类型标记实现运行时判断，不能依赖编译后消失的接口。

```ts
interface HungerActions {
  act(): boolean;
  satisfy(energy: number): void;
  isStarving(): boolean;
  hungerLevel(): number;
  icon(): number;
  toString(): string;
  desc(): string;
  onDeath(): void;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
}
```

- 由调度器调 `act`，英雄和物品调 `satisfy` 或读数，食物和上楼等还要读类上的只读 `HUNGRY`、`STARVING`。再生、英雄伤害、升级及复活选择分别留在 `src/logic/actors/buffs/Regeneration.ts`、`src/logic/actors/hero/Hero.ts` 及相关逻辑，按上文次序调用，不在饥饿状态里再算一次。英雄与状态反向查类经 `classOf`，在 `src/logic/register/actors-buffs.ts` 登记，启动时注册到存档容器；[漏登记](../../architecture/logic-core.md#漏登记)不按坏档吞掉。
- 状态只需目标的存活、职业、麻痹、生命、状态查询、伤害和中断接口，以及当前深度、失败结算、调度时间和日志。行动时间由 `Actor` 持有，不设网页计时器。[平台接口](../../architecture/logic-core.md#随机数时钟和存档)由 `src/ui/` 入口通过 `connect` 注入 `src/platform/` 的随机数、时钟与存档实现；在上述各分支到达时取随机数，排行榜生成详情文件名才读平台时钟，容器只转换对象，实际读写和删档经逻辑层存档服务。
- [通知和等待](../../architecture/logic-core.md#通知画面)分开：日志用 `GLog`，死因文字归 `src/content/`；状态栏刷新通知可合并，`src/ui/` 经 `GameQueries` 读取图标、文字和百分比，`src/render/` 只接收冲刺、飘字和粒子等事件。冲刺布尔值由逻辑自己算，不向画面取返回值。复活和沙漏选项用 `ask`，由 `GameInput` 交回答案，保存时关闭未决复活询问并执行对应死亡路径，不把关闭当成按钮拒绝。
- [进食的操作动画和挖矿的攻击回调](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/sprites/CharSprite.java#L424-L443)要用 `waitFor` 保存不同的后续动作，完成后 `GameInput.finish` 交还编号；普通进食已结算饥饿，挖矿这时才改地图和饥饿。两者最终经[英雄操作完成](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1805-L1841)到[角色的 `next`](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Char.java#L543-L545)，[只有当前行动者本人能清当前对象](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/Actor.java#L148-L156)。不要让饥饿自己的图标刷新也阻塞回合。

## 怎样验证容易写错的地方

按[语言差异](../../conventions/java-to-typescript.md)，以下是建议的对照用例，不是已运行的测试。

- [初次跨线](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#act)给 699、深度 52、麻痹、护盾一点：先提示，普通伤害仍可触发解麻痹和抵盾，之后中断，写 709；[属性页](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/windows/WndHero.java#L227-L230)应显示 −1%。下一次行动只消耗一次概率抽取，不扣血。若统一封顶或先按楼层返回，两次都不对。
- [持续伤害](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#L45-L52)在 50 与 55 层、未麻痹、固定抽到 0.1，HP 为 9 与 10 分别请求 0 与 1；有困倦时两次都应醒。[受伤入口](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1257-L1268)不能因为参数为零就略过。以单精度相等的 `0.15f` 做边界，必须不触发；不能把比较写成小于等于。
- [上楼传 −70](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1015-L1018)，[诅咒后](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#satisfy)取 −47，原值 660 到 700，只报号角和刷新，不请求一点伤害。对照[食物](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/items/food/Food.java#L84-L92)能量 100、旧读数 81、49 级无诅咒号角，即使吃完且仍缺血，`19 / 20` 必须截成零，不能产生小数回血或额外提示。
- [再生与饥饿同刻](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Regeneration.java#act)时，设 690、缺两点、无其他修正；先再生则回一再扣一，先挨饿则扣一且跳过回血。固定两种遍历次序分别验，不能写死先加的状态先跑。
- [术士升级](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/hero/Hero.java#L1506-L1566)从一级零经验一次得 25、无其他修正，连升到三级，最终生命至少为新上限加三；31 级号角再让饥饿分别减少 100 和 125（无诅咒、原值足够）。[诅咒时](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#satisfy)应见两次提示，即使第一次已经归零。
- [坏档缺 `level`](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#L73-L75)时按 `optDouble` 无默认值的非数值结果处理。[判断与图标](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/actors/buffs/Hunger.java#isStarving,hungerLevel,icon,toString,desc)的比较都为假，因此不是挨饿判定，却显示挨饿图标和文案；Java 转整数得零，要单独处理，不能只写 `Math.trunc(NaN)`。

未决问题：同刻两个状态在不同运行中的实际遍历顺序不能由源码唯一确定；建议与行动者调度共用同一种可复现顺序，不在此额外设优先级。上述异常和重复提交按源码保留，是否另行修正不属于本次拆分。
