# 气体、植物、陷阱和地形机关的具体类调研

本文逐个写三个包里的具体类：`actors.blobs` 包里除 `Blob`、`Fire`、`WellWater` 以外的类，`plants` 包里除 `Plant` 以外的类，以及 `levels.traps`、`levels.features` 两个包的全部类。

共同的机制在别处写过，这里不重复：

- 浓度怎么存、`evolve` 和数组交换、三种井的共同父类、植物和种子的基类：[气体、火和植物调研](blobs-and-plants.md)。
- 踩格子怎样触发陷阱、植物、门、高草：[踩格子触发什么](levels-and-rooms.md#踩格子触发什么)。
- 状态怎样挂上、`affect` 和 `prolong` 的区别：[状态](actors-and-buffs.md#状态)。
- 画面调用改成哪种通知：[逻辑怎样调用画面](logic-to-view-calls.md#建议的接口)。

下文说「看得见」，指 `Dungeon.visible` 里这一格是真。

## 气体

### 三种作用于角色的气体

`ToxicGas`、`ParalyticGas`、`ConfusionGas` 都先做父类的扩散，再按格子编号从小到大遍历，`cur` 大于 0、又有角色的格子才起作用。这时 `cur` 还是扩散前的浓度，所以气体刚扩散到的格子，下一回合才伤人。飞行的角色也受影响。

- `ParalyticGas`：把麻痹补到完整时长。[ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#ParalyticGas,evolve)
- `ConfusionGas`：把眩晕补到完整时长。[ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#ConfusionGas,evolve)
- 两种时长都由状态类的 `duration` 按元素戒指缩短，不取随机数。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#duration) [Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#duration) 因为用的是 `prolong`，站在里面每回合都补满，不会越积越长。
- `use` 设定粒子，`tileDesc` 是查看格子时的说明。[ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#use,tileDesc) [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#use,tileDesc) [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#use,tileDesc)

谁放出它们：

| 气体 | 放出它的地方 |
|---|---|
| 毒气 | 毒气药水、毒气陷阱、腐莓、DM-300 每次行动、恶臭刻印 [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter) [ToxicTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ToxicTrap.java#trigger) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#act) [Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#proc) |
| 麻痹气 | 麻痹药水、麻痹陷阱、恶臭老鼠每次被 `attack` 命中（近战和投掷武器都算；没命中，或者法杖、毒气这类直接调用 `damage` 的不算） [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#shatter) [ParalyticTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ParalyticTrap.java#trigger) [FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#defenseProc) |
| 眩晕气 | 只有梦草 [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#activate) |

### ToxicGas：毒气

`evolve` 在扩散以后做两件事。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#ToxicGas,evolve)

**伤人。** 伤害由血量上限加上一个随深度增长的数，再除以 40 得到。除不尽的部分用一个随机数决定要不要多 1 点：每个角色固定取一次 `Random.Int( 40 )`，余数是 0 时也取，对毒气免疫时也取。这里没有算上 `damage` 里面因为抗性、麻痹另外取的随机数。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:38-51) 伤害来源是毒气对象自己，所以按 `ToxicGas` 这个类判断免疫和抗性。

**和麻痹气抵消。** 关卡里有过麻痹气时，逐格比较两者的 `cur`：[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:53-71)

- 麻痹气不比毒气少：毒气的总和减去这一格的浓度，`cur` 清零。
- 麻痹气比毒气少：麻痹气的总和减去这一格的浓度，`cur` 清零。

抵消只在毒气行动时做，麻痹气自己不管。清毒气的那一支实际不起作用，见[原版行为的问题](#原版行为的问题)。

`onDeath` 实现 `Hero.Doom`：先判徽章，再记死因，再写日志。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#onDeath)

在这个类以外按类使用它的地方：

- 抗性和免疫集合：国王、黏液怪、天狗、雕像、Yog 和两只拳头、DM-300、食人鱼、镜像、气体免疫、元素戒指。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#RESISTANCES) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#RESISTANCES) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#RESISTANCES) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#RESISTANCES) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#RESISTANCES,IMMUNITIES) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#IMMUNITIES) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#IMMUNITIES) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#IMMUNITIES) [GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#IMMUNITIES) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#FULL)
- 国王的亡灵受到毒气伤害后，对这个对象调用 `clear`，想吸掉自己那一格的毒气。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#damage:285-290) 它在 `evolve` 途中执行。
- 净化药水按类取出毒气和麻痹气，逐格清掉。眩晕气不在内。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:54-83)

### Regrowth：再生

再生法杖放出，浓度由法杖的威力决定。[WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#onZap:58-67) 扩散以后，总和还大于 0 才往下做。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#Regrowth,evolve)

- 只看 `off` 大于 0 的格子，也就是**扩散后**还有浓度的格子；浓度高不高看的却是 `cur`，也就是**扩散前**的。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:42-49)
- 空地、灰烬、带装饰的空地一定改；草地只在浓度大于 9 时改。改成的都是高草。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:45-59) 算出来的 `c1` 有草和高草两种值，但它只用来判断要不要改，真正写进去的固定是高草。
- 改一格就通知画面一格，看得见时让旧地形淡出。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:51-59)
- 这一格有角色，就把缠绕补到一个回合。飞行的角色挂不上，但不报错。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:61-64) [Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#attachTo)
- 有任何一格变了，最后更新一次视野，因为高草挡视线。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:68-70)

它没有说明文字。粒子的颜色取自当前关卡。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#use) 不取随机数。

### Web：蛛网

蜘蛛逃跑时，每走一步先在脚下放网，再离开。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#move)

- `evolve` 不扩散，遍历整张地图，每格减一；减完还大于 0 的，把上面的角色缠住一个回合。[Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#Web,evolve) 所以浓度是 1 的网，这一回合不再缠人。
- `seed` 取较大的值，不累加，总和只加差额。[Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#seed) 原文没有写 `@Override`，但它确实覆盖了父类的方法。
- 蜘蛛免疫缠绕，不会被自己的网缠住。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#IMMUNITIES)
- 粒子和说明见 [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#use,tileDesc)。

### Foliage：花园的光

花园画师在整个房间内部铺上浓度 1，用实例方法 `seed` 逐格加。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-58)

`evolve` 不扩散也不减少，只算 `Fire` 用的那种范围（从第二行第二格数到倒数第二行倒数第二格）。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#Foliage,evolve) 依次做：

1. 有光的格子是灰烬时，变成草。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:50-53) 这里直接写关卡的 `map`，没有用 `Level.set`。
2. 英雄活着、看不见敌人、脚下有光，就给他阴影效果，并把剩余时长设满。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:62-65) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#prolong) 敌人的个数是英雄上一次行动时数的。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#visibleEnemies:900-902)
3. 有灰烬变成草时，通知画面整张地图变了，不是一格。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:67-69)
4. 有一格看得见，就把花园记进日志。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:71-73)

粒子和说明见 [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#use,tileDesc)。

### Alchemy：炼金锅

炼金锅的气泡，只有一个格子。真正决定能不能炼药的是地形，不是这个对象：关卡看到地形是炼金锅，并且落下的是物品，就调用静态方法 `transmute`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:697-701)

- `pos` 不存档，恢复时找第一个有浓度的格子。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#Alchemy,pos,restoreFromBundle)
- `evolve` 原样保留浓度；看得见时把炼金锅记进日志。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#evolve)
- `seed` 先清掉原来的格子，再换到新的。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#seed) 画师总是新建一个，不复用已有的。[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:52-54)
- `transmute` 让锅里的物品堆炼药，结果不是 `null` 就放回同一格。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#transmute) 药水不是种子，`drop` 会把它挪到旁边。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-567) 落地动画的起点仍然是锅。炼药本身见[烧、冻、煮](items-base.md#烧冻煮)。
- 粒子见 [Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#use)。没有说明文字。

### SacrificialFire：祭坛的火

它是一个要还清的数：浓度就是还差多少经验，献祭一次减掉一些，减到 0 给奖品。初始值由祭坛画师按深度给出。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:51-56)

- `pos`、`restoreFromBundle`、`seed` 和炼金锅一样。所以浓度是 0 时（给过奖品以后）读回来 `pos` 是 0，见[原版行为的问题](#原版行为的问题)。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#SacrificialFire,pos,restoreFromBundle,seed)
- `evolve`：浓度不变。火上有角色时，把献祭标记补到完整时长；角色原来没有标记、又看得见时，先放粒子和声音。最后，看得见时记进日志。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve)
- 粒子和说明见 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#use,tileDesc)。

`Marked` 是献祭标记，到时间自己消失。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#Marked,DURATION,icon,toString) 它的 `detach` 在目标已经死亡时，先调用 `sacrifice`，再调用父类的。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#detach) 角色死亡时先把血量设成 0，再去掉身上的状态，所以带着标记死去就算献祭，不管死因和死在哪里。掉进深坑也算，因为它同样调用 `destroy`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)

`sacrifice` 的次序：[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice)

1. 在角色身上显示伤口。不管有没有火都做。
2. 取**当前关卡**的火，没有就结束。
3. 算献祭的经验。怪物是它现在能给的经验，乘以 1 到 3 的随机整数；经验是 0 也取这个随机数。英雄是升到下一级需要的经验。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:100-105) 这时怪物的经验还没有发给英雄，所以按杀它之前的等级算。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy,exp)
4. 经验是 0：写「不值得」的日志，什么也不减。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:121-125,TXT_UNWORTHY)
5. 减完还大于 0：用 `seed` 写回去，写日志。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:109-112,TXT_WORTHY)
6. 否则清零，从日志里去掉，写日志，放光芒，在火的位置掉一张灭绝卷轴。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:113-120,TXT_REWARD) 整个游戏只有这里会造这张卷轴。它继承 `Item`，不是 `Scroll`，所以禁止卷轴的挑战不会把它换成金币。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#ScrollOfWipeOut) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:553-559)

## Freezing：冰冻一格

它不是气体，没有继承任何类，只有一个静态方法，返回这一格看不看得见。[Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#Freezing,affect) 冰冻药水和冰帽草对范围里的每一格各调用一次。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:42-49) [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#activate)

1. 有角色时，先取一个随机系数算出时长，再挂冰冻。没有角色就不取这个随机数；角色免疫时照样取。原来没有冰冻、这次新挂上时，还可能再取随机数：英雄从背包里随机挑一件，挑中神秘的肉就换成冻肉片，背包放不下时掉在脚下；火元素受一次随机伤害。见[冰冻](actors-and-buffs.md#冰冻)。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#attachTo) [Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-86)
2. 灭掉这一格的火。`fire` 可以是 `null`。
3. 冻地上的物品堆。装成箱子的宝箱怪会现身，可能再取随机数。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#freeze)
4. 看得见时放粒子，返回真。

返回值只有冰冻药水用，用来决定要不要认出药水。它把所有格子的结果「或」在一起，写成 `affect( … ) || visible`，次序不能反过来，否则第一格看得见以后就不再冰冻别的格子。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:47-47)

## 三种井水

三种水的 `affectHero`、`affectItem` 什么时候被调用、返回值怎么用，见 [WellWater](blobs-and-plants.md#wellwater井水)。三个类都只覆盖这两个方法，加上 `use` 和 `tileDesc`。

### WaterOfHealth：生命之井

- `affectHero` 的次序：喝水声；`PotionOfHealing.heal` 回满血并去掉中毒、残废、虚弱、流血；解除身上装备的诅咒；饥饿清零；粒子；打断英雄；日志；从图鉴日志里去掉这口井；返回真。[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#WaterOfHealth,affectHero,TXT_PROCCED) [PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#heal) 它不看英雄是不是满血，踩上去就用掉。
- 它直接对英雄的饥饿状态调用方法，不检查 `null`。[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero:48-48)
- `affectItem` 只认没有装满的露水瓶，把它装满，返回同一件。别的都返回 `null`。[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectItem)
- 粒子和说明见 [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#use,tileDesc)。

### WaterOfAwareness：感知之井

- `affectHero` 的次序：喝水声和特效；`belongings.observe` 看清装备；遍历整张地图，把带 `SECRET` 标志的地形换成现形的样子，逐格通知画面；挂上察觉效果；更新视野；打断；日志；去掉图鉴日志；返回真。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#WaterOfAwareness,affectHero,TXT_PROCCED) 必须先挂察觉再更新视野，看见物品靠的就是察觉。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:855-868)
- 察觉用的是 `affect` 带时长的重载，已经有时会累加，不是补满。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:68-68)
- `affectItem` 遇到已经鉴定的返回 `null`；否则鉴定它、检查徽章，返回同一件。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectItem)
- 特效加在 `emitter.parent` 上，所以规则代码依赖发粒子的对象已经存在。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:50-50,affectItem:88-88)
- 粒子和说明见 [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#use,tileDesc)。

### WaterOfTransmutation：嬗变之井

不覆盖 `affectHero`。`affectItem` 按近战武器、卷轴、药水、戒指、法杖、种子的次序用 `instanceof` 判断，换成别的一件；其他物品返回 `null`。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#WaterOfTransmutation,affectItem) 井上有一堆时只换最上面那件的一个，见 [WellWater](blobs-and-plants.md#wellwater井水)。

- `changeWeapon`：近战武器两两互换，共五对。短剑不在里面，返回 `null`，会被弹出来。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon) 先按原来的等级逐级升或降，再在原来有附魔时随机附魔，最后抄三个字段：等级已知、诅咒已知、诅咒。次序不能变，因为升级会改掉后两个字段。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#upgrade:265-274) 新的附魔和原来的无关。
- `changeRing`：反复从戒指里随机取，直到类不同；等级清零，再按原来的等级升或降；抄三个字段。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing)
- `changeWand`：同上，但只升不降，所以负等级的法杖换完是 0 级。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWand)
- `changeSeed`：反复随机取，直到类不同。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeSeed) 腐莓的概率是 0，换不出来。
- `changeScroll`：升级卷轴和附魔卷轴互换，这时不取随机数；其他的反复随机取，直到类不同。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeScroll)
- `changePotion`：力量药水换成威能药水，不取随机数；其他的反复随机取，直到类不同。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changePotion) 威能药水换出来的还是威能药水，见[原版行为的问题](#原版行为的问题)。
- 反复随机取用的是 `Generator.random`，每调用一次，都把这一类物品以后随机出现的权重减半，重取的那几次也算。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#random:206-225)
- 起作用以后去掉图鉴日志。武器会去掉两次，第二次找不到，没有影响。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem:59-61,changeWeapon:123-123)
- 粒子和说明见 [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#use,tileDesc)。

## 植物

八种植物的写法一样：初始化块设名字和图标，`activate` 先调用父类的再做自己的效果，`desc` 返回 `TXT_DESC`。种子类 `Seed` 在初始化块里设植物的名字、物品名、图标、植物的类、炼出的药水的类，`desc` 和植物共用同一段文字。下面只写不同的。

父类的 `activate` 已经让植物枯萎：它这时已经不在关卡里，专精守望者的英雄可能已经掉落了种子和露水，随机数也已经取过。

| 植物 | 踩的是物品（`ch` 是 `null`）时，自己的效果还有吗 | 成员 |
|---|---|---|
| `Firebloom` | 有 | [Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#Firebloom,TXT_DESC,activate,desc,Seed) |
| `Icecap` | 有 | [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#Icecap,TXT_DESC,activate,desc,Seed) |
| `Rotberry` | 有，只是没有人可缠 | [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#Rotberry,TXT_DESC,activate,desc,Seed) |
| `Dreamweed` | 没有 | [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#Dreamweed,TXT_DESC,activate,desc,Seed) |
| `Sorrowmoss`、`Sungrass`、`Earthroot` | 只有画面效果 | [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#Sorrowmoss,TXT_DESC,activate,desc,Seed) [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#Sungrass,TXT_DESC,activate,desc,Seed) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#Earthroot,TXT_DESC,activate,desc,Seed) |
| `Fadeleaf` | 只有画面效果 | [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#Fadeleaf,TXT_DESC,activate,desc,Seed) |

物品生成器的表里有全部八种种子，腐莓的概率是 0。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L179-L188)

### Firebloom：火焰花

在自己的格子上放火，看得见时放粒子。[Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#activate) 地形能不能烧都放。

### Icecap：冰帽草

以自己为中心，用寻路算出距离不超过 1、不挡视线的格子，逐格调用 `Freezing.affect`。[Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#activate) 自己这一格也在内。`Fire` 对象在父类的 `activate` 之后才取，可能是 `null`。

循环读的是全局的 `PathFinder.distance`，每一格都重新读，而冰冻一格的途中可能又触发另一株冰帽草，把这个数组改写掉。例如冻死一只火元素，它掉的药水压到另一株；或者宝箱怪现身时把原来的角色挤到另一株上。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-86) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:129-148) 冰冻药水也是这样。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:45-49)

### Dreamweed：梦草

有角色时放眩晕气。[Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#activate)

### Sorrowmoss：悲伤苔

给角色挂中毒，时长随深度增长，深度除以 2 取整，再乘以元素戒指的系数。[Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#activate) `Poison.set` 是直接覆盖，不是取较大的，所以原来更长的中毒会变短。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set) 毒陷阱的算法和它一样。[PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#trigger)

### Sungrass：阳光草

给角色挂上 `Health`。怪物也能用。[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#activate:44-46)

`Health` 是站着不动才有效的治疗：[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#Health,STEP)

- 挂上时记下目标的位置，存进存档。[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#attachTo,pos,POS,storeInBundle,restoreFromBundle)
- 每次行动：位置变了，或者血满了，就去掉自己；否则回血量上限的十分之一（取整），不超过上限，并放一个粒子。最后都要花掉一段时间，去掉自己以后也花。[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#act)
- 新状态挂上后马上轮到行动，所以第一次回血不用等一段间隔。
- 已经有 `Health` 时，`affect` 返回旧的，不更新位置，见[原版行为的问题](#原版行为的问题)。
- 图标和名字见 [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#icon,toString)。

花园画师会种它。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:43-46)

### Earthroot：地根草

给角色挂上 `Armor`，`level` 直接赋成角色的血量上限。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#activate:46-48) 这里写的是字段，不是调用 `level( int )`，所以原来更大的值会变小。看得见时放粒子、震屏。

`Armor` 是一层挡伤害的护甲：[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#Armor,STEP)

- 挂上时记下位置；每回合检查一次，位置变了就去掉自己。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#attachTo,act)
- `absorb` 用剩余的量抵消伤害，返回没抵消掉的。伤害大于等于剩余量时去掉自己。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#absorb) 只有英雄的 `defenseProc` 调用它，所以怪物有这层护甲也没有用，毒气、陷阱这类不经过 `defenseProc` 的伤害也不减。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:856-859)
- `level( int )` 取较大的值。缠绕刻印用它。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#level) [Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:46-47)
- `pos` 和 `level` 存进存档。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#pos,POS,LEVEL,storeInBundle,restoreFromBundle) 图标和名字见 [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#icon,toString)。

### Fadeleaf：消隐叶

- **英雄**：用传送卷轴的方法传送，再把当前动作清空。[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate:45-48) [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero) 传送时英雄先走 `move`，已经踩过一次新格子，随后又明确地踩一次，所以新格子上的东西触发两次，第二次多半已经没有东西了。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:69-71) 这些都嵌套在踩植物的那次 `press` 里面。
- **怪物**（NPC 也是怪物）：最多取 11 次随机格子，直到不是 -1；取到就直接改 `pos`、放好精灵。[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate:50-69) 不经过 `move`，所以新格子上的东西不触发，占格表要等下一次选行动者时才对得上。
- 取不到格子时，英雄看到一行日志，怪物留在原地。
- 最后的粒子看植物那一格看不看得见；英雄传送以后视野已经更新过，用的是新的视野。[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate:71-73)

被传送以后，调用 `move` 的代码接着播放从旧格子到新 `pos` 的移动动画，所以角色会滑到新位置。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-949) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite)

### Rotberry：腐莓

`activate`：放毒气，在原地掉一颗腐莓种子，再把角色缠住。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate) 掉种子会再踩一次这一格，这时植物已经不在，不会循环。

种子覆盖了 `collect`：父类的成功以后，关卡不是 `null` 时，全部怪物被引到英雄的位置，写日志，放粒子和声音。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect) 读档时 `Dungeon.level` 先设成 `null`，再恢复背包，所以读档不会吼。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:462-462) 有种子袋时会吼两次，得到种子袋、把种子移进去时也会吼，见[放进背包](items-base.md#放进背包)。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect:73-78)

魔杖匠的任务种下腐莓，并在背包里按类找它的种子。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#checkItem:305-307,placeItem:310-316)

## 陷阱

八个类都只有静态方法 `trigger( 格子, 角色 )`，没有共同的父类，由关卡的 `press` 和 `mobPress` 按地形分派。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:631-687,mobPress:733-765) 角色是 `null` 表示被物品或者法术触发。`trigger` 返回以后，关卡才把地形改成已触发的陷阱，所以 `trigger` 执行时地形还是陷阱。

| 类 | 做什么 | 随机数 | `ch` 是 `null` 时 |
|---|---|---|---|
| `ToxicTrap` [ToxicTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ToxicTrap.java#ToxicTrap,trigger) | 放毒气，数量随深度增长 | 无 | 一样 |
| `ParalyticTrap` [ParalyticTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ParalyticTrap.java#ParalyticTrap,trigger) | 放麻痹气，数量随深度增长 | 无 | 一样 |
| `FireTrap` [FireTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/FireTrap.java#FireTrap,trigger) | 放火和粒子 | 无 | 一样 |
| `PoisonTrap` [PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#PoisonTrap,trigger) | 挂中毒，再放粒子 | 无 | 只有粒子 |
| `AlarmTrap` [AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#AlarmTrap,trigger) | 把触发者以外的怪物都引过来 | 无 | 全部怪物都引来 |
| `GrippingTrap` [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#GrippingTrap,trigger) | 流血和残废 | 一次 | 只在格子上显示伤口 |
| `LightningTrap` [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LightningTrap,trigger) | 按当前血量伤害 | 一次，另有一次只用于粒子个数 | 只有粒子 |
| `SummoningTrap` [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#SummoningTrap,trigger) | 在周围召唤怪物 | 多次，见下 | 一样 |

- `FireTrap`、`PoisonTrap`、`LightningTrap` 放粒子时不判断看不看得见。
- `AlarmTrap` 的日志和粒子看得见才有，声音总是放。[AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#trigger:41-46) NPC、雕像、Yog 的 `beckon` 是空的，不受影响。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#beckon) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#beckon) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#beckon)
- `GrippingTrap` 的流血量是深度加一个常数，减去 0 到护甲一半（取整）的随机整数，最低 0。[GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger:33-35) `Bleeding.set` 直接覆盖，算出来是 0 时，原来的流血也没了。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#set,act)

### LightningTrap：闪电陷阱

- 伤害是当前血量的三分之一到三分之二之间，两端都取整，不含上端，最低 1。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:42-42)
- 触发者是当前英雄时：震屏；死了就记死因、写日志，死因里用陷阱的名字 `name`；活着就给身上所有没充满的法杖各加一格充能，装备着的和背包里的都算。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:43-53,name) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge) 判断死活在受伤之后，露水瓶救活的算活着。
- 两道交叉的闪电用同一个数组，中间改写。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:55-63)
- 伤害来源不是陷阱，而是静态对象 `LIGHTNING`，它的类 `Electricity` 是空的，只用来按类判断抗性。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LIGHTNING,Electricity) 萨满、电击附魔、闪电法杖、电势刻印也用它当来源；萨满和元素戒指把 `Electricity` 放进抗性集合。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:99-99,RESISTANCES) [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:81-81) [WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#hit:69-69) [Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc:46-48) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#FULL)

### SummoningTrap：召唤陷阱

`trigger` 的次序：[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger)

1. 头目层什么也不做，不取随机数。陷阱照样变成已触发。
2. 有触发者时，先在占格表里登记它，因为它的 `pos` 刚改，表里还是旧的。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:46-48)
3. 定个数：取一次 `Random.Int( 2 )`，是 0 就加一只，并再取一次，又是 0 再加一只。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:50-56)
4. 按 `NEIGHBOURS8` 的次序收集没有角色、能走或者属于「避开」的格子。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:58-65)
5. 每次随机取一个下标，把占位用的怪物 `DUMMY` 登记在那一格，从候选里按下标删掉。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:69-77,DUMMY) 全部位置先定好，再造怪。
6. 逐个位置：按深度随机造一只怪，设成游荡，以 `DELAY` 的延迟加进关卡，再用闪现法杖的方法放到位置上。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:79-84,DELAY)

要留意的：

- 怪物加进关卡时 `pos` 还是 0，所以占格表的第 0 格登记了它；真正的位置上登记的是 `DUMMY`。两处都要等下一次选行动者时重填才对。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:480-485) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:172-188)
- `appear` 会调用怪物的 `move`，不飞的怪物落地就触发脚下的东西。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move) 「避开」的格子包括看得见的陷阱和深坑，所以召唤来的怪物可能掉进深坑，也可能又踩中召唤陷阱，`trigger` 于是嵌套调用。下一层是头目层时，陷阱房可能整间铺满看得见的召唤陷阱，这种情况会连续发生。[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:34-39) 被占住的格子不会再选，所以一定会停。
- `DUMMY` 是全局共用的一个对象，嵌套时会改它的 `pos`。它不在行动列表里，只借来占格。它在类加载时就造出一只怪物。

## 地形机关

### AlchemyPot：打开炼金锅

英雄走到看得见锅的地方就能用，不用相邻。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actCook) `operate` 把英雄和锅的格子记在静态字段里，请玩家选一颗种子。[AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#AlchemyPot,operate,hero,pos,TXT_SELECT_SEED) 选了就把它扔向锅，不选什么也不做。[AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#itemSelector) 一次扔一颗，扔完花一次投掷的时间。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast) 能不能选由背包窗口判断，只有种子可选；有种子袋时直接打开种子袋。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:384-395,seedPouch)

### Chasm：深坑

- `jumpConfirmed` 是全局标志，表示玩家同意跳。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#Chasm,jumpConfirmed) 英雄走向相邻的坑、又没有同意过时，调用 `heroJump` 问一次，然后打断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:920-924)
- `heroJump` 打开两个选项的窗口，选第一个就把标志设为真，再让英雄继续刚才的动作。选第二个或者关掉窗口都什么也不做。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroJump,TXT_CHASM,TXT_YES,TXT_NO,TXT_JUMP)
- `heroFall` 由 `press` 调用：先清标志，放声音。英雄活着就打断他，设好换层的方式，落在薄地板房间时让下一层把他放进专门接人的房间，再切换场景；死了只把精灵藏起来。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall) 不是主动跳的坠落也走这里，例如漂浮在坑上方时效果结束。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#detach)
- 只有 `RegularLevel` 能查房间，别的关卡一律当作不是薄地板。查到的房间可能是 `null`。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:74-79)
- `heroLand` 在下一层的画面创建时调用。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:246-248) 溅血、震屏，挂残废，再受到血量上限三分之一到二分之一的随机伤害。残废在受伤之前。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand) 伤害来源是一个匿名的 `Hero.Doom`：判徽章、记死因、写日志。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand:94-102)
- `mobFall` 只调用 `destroy`，不调用 `die`：英雄得到经验，怪物不掉东西，写在 `die` 里的效果也没有。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)

### Door：开门和关门

- `enter` 改成开着的门，通知画面，更新视野，看得见时放声音。先更新视野再判断看不看得见。[Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#Door,enter) 它由 `press`、`mobPress`、飞行角色的 `move`、蜂群分裂调用。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:703-705,mobPress:767-768) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:489-491) [Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc:96-98) 物品落在门上也会打开它。
- `leave` 在这一格没有物品堆时才关门。[Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#leave) 只有角色从门上走开时调用。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:483-485) 角色死在门里、或者被直接改了 `pos`，门就一直开着，直到下一个角色从这里走开，并且这一格没有物品堆。

和房间之间的 `Room.Door` 不是一个类。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Door)

### HighGrass：踩倒高草

只由 `press` 调用，所以怪物走过不会踩倒高草，物品落在上面会。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:689-691) `trample` 的次序：[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#HighGrass,trample)

1. 改成草地，通知画面。`Level.set` 改的是 `Dungeon.level`，掉东西用的是参数里的关卡，两者总是同一个。
2. 没有开禁止草药的挑战时，取踩的人的草药戒指等级，没有戒指或者 `ch` 是 `null` 时是 0。等级不小于 0 时，先判断种子，再判断露水，各取两个随机数：先取左边的，再取右边的。中了种子再从生成器取一颗。[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:44-61) 等级小于 0 时一个随机数也不取。
3. 专精守望者的英雄得到树皮护甲，叶子更多。开了挑战也有。[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:65-69)
4. 放叶子，更新视野。

掉东西会再踩一次这一格，这时已经是草地，不会循环。所以地形必须先改。

高草上可以长着植物：种子扔到高草上会种下，再生也会把植物脚下的草变成高草。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#onThrow) [Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:45-59) 这时掉出种子或者露水，掉落引起的那次踩踏传入的角色是 `null`，植物先按没有角色的情况触发并枯萎；回到外层的 `press` 时植物已经不在，踩草的人得不到效果。什么都没掉时，外层照常用踩草的人触发植物。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:689-691,press:717-720) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595)

### Sign：告示牌

英雄站在告示牌上，移动动作又走不动时读它。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actMove) 一般是点自己脚下；被缠住、去不了目标、正在问要不要跳坑时，也会读到。

- 死路层显示固定的一句。[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#Sign,read:76-79,TXT_DEAD_END)
- 其他层按深度减一从 `TIPS` 里取。[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:82-85,TIPS)
- 深度超出 `TIPS` 的长度时，告示牌烧掉：毁掉地形，通知画面，粒子和声音，日志。[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:86-97,TXT_BURN) 恶魔大厅的几层会放告示牌，走的就是这条路。[HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate:97-103) 这里没有更新视野。

## 容易写错的地方

- 三种气体伤人看 `cur`，再生长草和缠人看 `off`、判断浓度高低看 `cur`，蛛网缠人看减完的值。三种写法照抄。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:42-42) [Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:42-49) [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#evolve:34-44)
- 毒气遍历途中，怪物会死、会掉东西、会再放毒气，所以每一格都要重新读 `cur` 和占格表，不要先收集一份名单。
- 毒气的伤害要用整数除法和取余，随机数的上限固定是 40，每个角色都取。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:44-47)
- 麻痹气用的是关卡里那个对象的 `cur`，它可能是 `undefined`（从来没有放过），也可能总和是 0。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:53-56)
- 只有一个格子的几种（炼金锅、祭坛的火），`evolve` 只写 `off` 的这一格，不用清别的格子；`volume` 要重新赋值，因为 `act` 已经把它清零。[Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#evolve) [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve)
- `sacrifice` 里读 `fire.volume` 的时候可能正处在别的对象的行动里，但不会处在祭坛的火自己的 `evolve` 里，所以读到的总和是准的。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:109-109)
- 献祭标记自然到期时目标活着，不算献祭；判断写在调用父类之前。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#detach)
- 嬗变时先重放等级，再抄字段；戒指和法杖先把等级设成 0 再重放。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon:106-125,changeRing:137-148) 比较的是具体的类，`do…while` 至少取一次。
- 阳光草和地根草的护甲存的是挂上时的 `pos`，不是植物的 `pos`。它们写在植物的文件里，但继承 `Buff`。
- 这两个状态恢复时，先从存档读出 `pos`，`Char` 再对它们调用 `attachTo`，把 `pos` 改成目标当时的位置。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#restoreFromBundle:120-129) 两步都照原版做，存档里的 `pos` 读出来不起作用，后果见[原版行为的问题](#原版行为的问题)。
- 直接写 `level` 字段和调用 `level( int )` 是两种结果，网页版里字段和方法不能同名，改名时不要混。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#activate:47-47,level)
- 悲伤苔、毒陷阱里深度除以 2，抓捕陷阱里护甲除以 2，闪电陷阱里两个除以 3，坠落伤害里除以 3 和除以 2，都要取整。[Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#activate:44-44) [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger:33-33) [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:42-42) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand:94-94) 闪电陷阱的上端是先乘 2 再除。
- 随机整数有两种：`Random.Int( a, b )` 不含上端，`Random.IntRange( a, b )` 含。
- 召唤陷阱的 `candidates.remove( index )` 是按下标删除，不是按值。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#trigger:75-75)
- 高草的两个随机数在同一个比较里，左边先取。[HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:53-53,trample:58-58)
- 冰冻范围和「看得见」的「或」不能写成短路跳过调用。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter:47-47)
- 要登记存档编号的有：本文的八种气体和三种井水、八种植物、八种种子，以及 `Marked`、`Health`、`Armor` 三种状态。`Freezing`、陷阱、地形机关不进存档。

## 原版行为的问题

移植时照原样写，要改的放到单独的提交里。

- 毒气和麻痹气抵消时，清掉的是毒气旧数组 `cur` 里的值，扩散后的结果已经写进 `off`，马上要换上来，所以毒气的浓度没有变少，只有麻痹气真的被清掉。毒气的总和却减了，偏小。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:63-65) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act) 减到 0 或者以下时，毒气从下一回合起不再扩散也不再伤人，画面上没有粒子，查看格子却还有说明；这时存档不写它的浓度，读档以后就没了；没有存档时，再有毒气放进来、使总和大于 0，旧的浓度又会活过来。[BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit:44-46) [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell:67-74) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#storeInBundle)
- 国王的亡灵吸毒气也是同样的问题：清的是旧数组，浓度没有少，总和偏小。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#damage:285-290) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#clear)
- 再生按浓度算出草或者高草，写进去的却总是高草。看写法，浓度低时本来应该长草。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:46-52)
- 花园里灰烬变草时没有更新标志数组，这块草不能烧，直到重新加载这一层。[Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:50-53) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#set)
- 祭坛的火给过奖品以后，对象还在，总和是 0。这时另一个还带着标记的角色死掉，会再给一张灭绝卷轴。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:97-120) 如果中间存过这一层（读档，或者离开本层再回来），浓度是 0，没有浓度写进存档，恢复以后 `pos` 是默认的 0，之后的卷轴掉在第 0 格，即地图左上角：那一格是墙时卷轴拿不到，是深坑时掉到下一层。1.9.1 源码和 1.9.2a 官方字节码在这一点上相同（`restoreFromBundle` 只找浓度大于 0 的格子，`sacrifice` 不检查浓度），所以这是原版行为，不是移植错误。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#restoreFromBundle)
- 站在一株阳光草上治疗过、旧的 `Health` 还没到下一次行动，又踩上另一株时，得到的还是旧的，记着旧位置，下一次行动就消失，第二株白费。地根草和缠绕刻印的护甲也是这样。[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#activate:45-45) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#activate:47-47) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:70-77)
- 怪物被消隐叶传走以后，精灵看不看得见用的是植物那一格，不是新格子，要等下一次更新视野，或者这只怪物下一次移动时才对。[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate:63-65) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:493-495)
- 英雄正眩晕时同意跳坑，这一步可能走偏，或者原地没动，没有掉下去。这时 `jumpConfirmed` 仍然是真，以后走进坑里不再询问，直到下一次 `heroFall` 才清掉。它是静态变量，换一局也不清。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#jumpConfirmed,heroFall:67-67)
- 英雄或者怪物离开阳光草、地根草以后，`Health` 或者护甲还没到下一次行动，这时存档再读档，状态记的位置变成新位置，治疗或者护甲跟着过来，不会消失。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#restoreFromBundle:120-129) [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#attachTo,act) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#attachTo,act) 移植时读出 `pos` 和 `attachTo` 覆盖它这两步都要照原版做。
- 高草上长着植物，踩倒高草又掉出东西时，植物按没有角色的情况触发，踩草的人得不到效果，见[踩倒高草](#highgrass踩倒高草)。
- 威能药水扔进嬗变之井，得到的还是一瓶威能药水，井水白白用掉。`PotionOfMight` 继承 `PotionOfStrength`，先判断的 `instanceof PotionOfStrength` 对它也成立，写着换成力量药水的那一支永远走不到。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changePotion:201-207) [PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight) 移植时判断的次序照抄，不要换成按具体的类比较。
- 嬗变之井换 0 级法杖时，充能上限可能偏高，见[法杖调研](wands-rings-scrolls-potions.md#原版行为有问题的地方)。负等级的法杖换完变成 0 级。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWand)
- 花园里两株阳光草抽到同一格时出错，见[房间类型和画师](levels-and-rooms.md#房间类型和画师)。

## 网页版要处理的地方

这一节只列事实，写法由统一的架构文档定。

### 要等画面或者玩家

- 要等玩家回答的有两处：`Chasm.heroJump` 的确认，`AlchemyPot.operate` 的选种子。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroJump) [AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#operate) `Sign.read` 只显示文字，关掉以后什么也不发生。[Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read)
- 选完种子以后，`Item.cast` 要等飞行动画结束。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast)
- `Chasm.heroFall` 切换场景，`Chasm.heroLand` 由新场景调用。落地受伤是规则，却由画面的创建触发。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:73-80) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:246-248)
- 其余的粒子、声音、震屏、淡出、光芒都不等。

### 混在画面调用里的规则

- 种子能不能选、打开哪个包，写在背包窗口里。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:393-393,seedPouch)
- `GameScene.add` 把气体加进行动列表，把怪物加进关卡、行动列表和占格表。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459,add:480-485)
- `WandOfBlink.appear` 既放动画，又真的移动角色、触发格子。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear)
- 粒子个数用规则的随机数：闪电陷阱多取一次。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:66-66) 怪物掉下深坑时，旋转方向也取一次，写在精灵里。[MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#fall)
- 感知之井通过 `emitter.parent` 放特效，逻辑里没有这个字段。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:50-50)
- 图标编号来自界面的 `BuffIndicator`：`Marked`、`Health`、`Armor` 三个。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#icon) [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#icon) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#icon)

### 会引回父类的 import

- `WellWater` 用到三种井水，三种井水继承它。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell:131-131)
- `Level` 用到全部陷阱、大部分地形机关、`Alchemy`、`WellWater`；`Chasm` 用到 `RegularLevel`，`Sign` 用到 `DeadEndLevel`，两者都继承 `Level`。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:74-75) [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read:76-76)
- `Plant` 用到 `Hero`，`Hero` 用到 `Earthroot.Armor`，`Earthroot` 继承 `Plant`。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate:54-54) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:856-856)
- `Plant` 用到 `Generator`，`Generator` 的表里有八种种子，种子的文件里又有继承 `Plant` 的类。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:71-71) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L179-L188)
- `Mob` 间接用到 `Level`，`Level` 用到 `SummoningTrap`，后者在加载时就要造一个继承 `Mob` 的对象。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#DUMMY)
- `ToxicGas` 用到 `ParalyticGas`，两者没有继承关系，不构成问题。

### 加载时就读别的类的静态字段

- `SummoningTrap.DUMMY` 造一只怪物。[SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#DUMMY)
- `Blob` 的 `WIDTH`、`HEIGHT`、`LENGTH` 读 `Level`。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#WIDTH,HEIGHT,LENGTH)
- 各种抗性和免疫集合读 `ToxicGas` 和 `LightningTrap.Electricity`，名单见上文。
- `Generator` 的表读八种种子的类。

种子的植物类和药水类在构造时才读，不在加载时读。[Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#Seed)

### 在类以外按类判断或者造它

- 按类从关卡取气体对象：毒气、麻痹气、火、祭坛的火、三种井水、花园的光。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:54-57) [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:97-97) [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell:133-134) [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-52)
- 用 `instanceof ToxicGas` 判断来源：国王的亡灵。[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#damage:287-289)
- 按类找状态：英雄找地根草的护甲，祭坛的火找自己的标记。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:856-856) [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve:68-68)
- 按类找物品：魔杖匠找腐莓种子。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#checkItem:305-307)
- 旧存档的类名别名涉及生命之井、花园的光、梦草、腐莓和它们的种子。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:44-55,PixelDungeon:89-94,PixelDungeon:113-118) 网页版没有旧存档，用不到。

## 可以并行移植的小组

下面各组可以并行，前提有两个：`Blob`、`Plant`、`Buff`、`Level`、`Item` 这些基类已经移植；药水和 `Generator` 先用登记表或者类型占位。没有第二个前提时，各组之间有间接的依赖：悲伤苔、地根草的种子经过药水用到 `ToxicGas`、`ParalyticGas`，`HighGrass`、`WaterOfTransmutation` 经过 `Generator` 用到全部种子。[PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter) [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#shatter) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L179-L188) 「先要有」是指这一组直接用到、又不在组里的具体类。

| 组 | 文件 | 先要有 |
|---|---|---|
| 扩散和铺开的气体，6 个 | `ParalyticGas`、`ConfusionGas`、`ToxicGas`、`Regrowth`、`Web`、`Foliage` | `Paralysis`、`Vertigo`、`Roots`、`Shadows`、`Badges`、`Journal` |
| 单格的气体，2 个 | `Alchemy`、`SacrificialFire` | `Heap`、`ScrollOfWipeOut`、`Journal` |
| 井水，3 个 | `WaterOfHealth`、`WaterOfAwareness`、`WaterOfTransmutation` | `PotionOfHealing`、`Hunger`、`DewVial`、`Awareness`、`Journal`、`Badges`、`Generator`、十种近战武器、四种药水和卷轴 |
| 四种植物和冰冻，5 个 | `Firebloom`、`Sorrowmoss`、`Sungrass`、`Earthroot`、`Freezing` | `Fire`、`Poison`、`Frost`，各自种子对应的药水 |
| 五种陷阱，5 个 | `AlarmTrap`、`FireTrap`、`GrippingTrap`、`LightningTrap`、`PoisonTrap` | `Fire`、`Bleeding`、`Cripple`、`Poison` |
| 地形机关，5 个 | `AlchemyPot`、`Chasm`、`Door`、`HighGrass`、`Sign` | `Cripple`、`Barkskin`、`RegularLevel`、`DeadEndLevel`、`Generator`、`RingOfHerbalism`、`Dewdrop` |

剩下的要等上面某一组，或者等别的单元：

| 文件 | 等什么 |
|---|---|
| `Dreamweed`、`Rotberry`、`ToxicTrap`、`ParalyticTrap` | 扩散的气体那一组 |
| `Icecap` | `Freezing` |
| `Fadeleaf` | `ScrollOfTeleportation` |
| `SummoningTrap` | `Mob`、`Bestiary`、`WandOfBlink` |

种子的药水类和 `Seed` 写在同一个文件里，药水的文件又用到气体，所以药水和植物要么同时做，要么先用类型占位。
