# 精灵和特效的调研

本文覆盖原版游戏的 `sprites/` 和 `effects/` 两个包，以及气体的画法。`BadgeBanner`、`BannerSprites` 归界面，不在这里。`ShadowBox` 是九宫格阴影，只有界面用，网页版用 CSS，不移植。物品切图编号 `ItemSpriteSheet` 已经移植到 `src/content/ItemSpriteSheet.ts`。

别处写过、这里不重复的内容：发给画面的事件见[游戏逻辑怎样调用画面、界面和平台](logic-to-view-calls.md)；图层、事件由谁处理、什么时候交还等待编号见[地牢画面的调研](game-scene.md)；场景树、动画、发射器见[引擎的场景树调研](noosa-scene-graph.md)；各关卡的装饰粒子见[各层的粒子和装饰](levels-list.md#各层的粒子和装饰)。

本文里「取随机数」一律指画面自己的实例 `renderRandom`，次序只影响画出来的样子，不影响规则。时间单位是秒，长度单位是地牢像素，一格 16。

## 角色精灵的基类

### CharSprite

[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#CharSprite,State,JumpTweener,DEFAULT,POSITIVE,NEGATIVE,WARNING,NEUTRAL,MOVE_INTERVAL,FLASH_INTERVAL,idle,run,attack,operate,zap,die,animCallback,motion,burning,levitation,iceBlock,halo,emo,jumpTweener,jumpCallback,flashTime,sleeping,ch,isMoving,visual,start,end,height,link,worldToCamera,place,showStatus,move,interruptMotion,turnTo,jump,emitter,centerEmitter,bottomEmitter,burst,bloodBurstA,blood,flash,add,remove,update,showSleep,hideSleep,showAlert,hideAlert,kill,onComplete,updateValues,BURNING,LEVITATING,INVISIBLE,PARALYSED,FROZEN,ILLUMINATED)

- 五个飘字颜色、移动一格 0.1 秒、受击闪白 0.05 秒。
- 六种持续状态：
  - 燃烧：在自己身上建发射器，每 0.06 秒一个 `FlameParticle`，看得见时放声音。
  - 漂浮：发射器，每 0.02 秒一个 `Speck.JET`。
  - 隐身：透明度渐变到 0.4（用时 0.4 秒，没有父节点时直接设成 0.4），去掉时设回 1。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#melt)
  - 麻痹：暂停动画。
  - 冰冻：加 `IceBlock` 并暂停动画。
  - 照明：在特效层加 `TorchHalo`。
- 每种效果的字段只记最后一次建的对象，同一状态重复 `add` 会留下旧的发射器一直喷，原版如此。
- `link` 时放到角色的格子上，朝向一个随机格子（取一次随机数），再按角色身上的状态开效果。
- 位置：格子水平居中，底边对齐格子下边。
- 朝向只看目标列在左边还是右边，同一列不变；翻转要到下一次换帧才看得出来。
- `move`：放跑动动画，用 `PosTweener` 0.1 秒走到目标，转向；起点是水面、看得见、角色不飞时在起点放水波。原版在这里调用 `onMotionComplete`，网页版由逻辑自己调用。
- 移动途中又 `move` 时，旧的补间还在父节点里跑完，它的通知被忽略。
- `jump`：抛物线，高度是格子距离 × 4，用时是距离 × 0.1；落在水面放水波，然后执行回调。
- `update`：暂停时每帧都通知一次「当前动画放完」，所以麻痹、冰冻的角色出手立刻结算；闪白到时间后把颜色全部还原（会把冰冻、隐身的颜色一起还原）；发射器、冰块、头顶标记跟着自己的可见性；睡着就显示睡觉标记，否则去掉。
- 放完动画：有回调就执行回调并清掉；否则攻击和操作动画换成待机并通知角色。不循环的动画放完以后不再更新，也不再通知（[动画](noosa-scene-graph.md)）。只有两种情况会通知多次：一次更新的时间跨过了好几帧，或者精灵处于暂停、由 `update` 每帧补发。
- `die` 清掉睡觉标记、放死亡动画；`kill` 去掉头顶标记。燃烧和漂浮的发射器不在这里关。

事件：`charAdded` 建出来；`charRemoved`、`move`、`jump`、`slide`、`act`、`place`、`turn`、`idle`、`alert`、`state`、`flash`、`text`、`bleed` 调用它。`place` 要先结束并移除正在走的移动补间（包括被新的移动顶掉、还没走完的），否则闪现、传送以后会被补间拖回去。

`showStatus`、`burst`、`bloodBurstA` 只在精灵可见时放。三种发射器：`emitter` 在整个精灵的范围里发射并跟着精灵；`centerEmitter` 是调用那一刻的中心点；`bottomEmitter` 是调用那一刻的底边。后两个不跟着走。

#### 等待编号存在哪里、什么时候交还

逻辑发出带 `wait` 的事件，画面必须调用一次 `GameScene.finish(wait)`，漏掉会让游戏卡住。

| 动作 | 编号存在哪里 | 什么时候交还 |
|---|---|---|
| `move` | 角色精灵的移动字段 | 补间走完；被新的移动顶掉；`place` 打断 |
| `jump` | 角色精灵的跳跃字段 | 跳完；被新的跳跃顶掉 |
| `slide` | 角色精灵的滑动字段 | 滑完；被新的滑动顶掉 |
| 近战、操作、阅读 | 角色精灵里和动画记在一起的字段 | 这个动画放完；被新的动作顶掉 |
| 远程攻击（`BurningFist`、`Scorpio`、`Tengu` 的攻击，`Warlock`、`Shaman` 的 `zap`） | 飞弹、飞镖、手里剑、闪电的回调里；`Scorpio`、`BurningFist` 在飞出去之前存在子类自己的字段里 | 飞到、闪电放完。换动画不交还 |

- 角色移除：`die` 时马上交还上表里存在角色精灵上的全部编号（动画换成死亡动画了）；`vanish` 和淡出完的移除走 `kill`，同样全部交还。已经飞出去的东西照常飞到再交还。
- 看不见：`visible` 只影响绘制，动画和补间照常更新，编号照常交还。
- 暂停：动画类的动作由 `update` 补发的通知马上交还；补间和飞行物不受暂停影响。
- 精灵没有要放的那个动画时马上交还。
- 离开这一层时没交还的全部作废（[什么时候交还等待编号](game-scene.md#什么时候交还等待编号)）。

### MobSprite

[MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#MobSprite,FADE_TIME,FALL_TIME,update,onComplete,fall,updateValues)

- 每帧按怪物是不是在睡觉设睡觉标记。
- 死亡动画放完，加一个 3 秒淡出的补间，淡完移除自己。一次更新跨过几帧或者暂停时会收到多次通知，每次都加一个补间，原版如此。
- `fall`（事件 `charRemoved` 的 `fall`）：绕底部中心以 720 度每秒旋转（方向随机，取一次随机数），1 秒内缩到 0 并淡出，然后移除。

### HeroSprite

[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#HeroSprite,FRAME_WIDTH,FRAME_HEIGHT,RUN_FRAMERATE,tiers,fly,read,updateArmor,place,move,jump,update,sprint,avatar)

图是职业对应的那张，帧 12×15，按护甲等级取第几行（`tiers` 用盗贼的图按整行切，所有职业共用同一张切图表）。动画：待机 1 帧每秒循环 0 0 0 1 0 0 1 1；跑 20 循环 2–7；死 20 帧率 8 9 10 11 12 11；攻击和施法 15：13 14 15 0；操作 8：16 17 16 17；飞 1 循环 18；阅读 20：19、8 个 20、19。阅读放完换待机并通知操作完成。`place`、`move` 让主镜头跟着自己；飞行时 `move` 换成飞的动画，`jump` 总是用飞的动画。疾跑把跑动每帧时长改成 0.625/20。睡觉标记按 `restoreHealth`。`avatar` 只给界面用。事件：另有 `armor`、`sprint`、`shown`。

## 物品、飞行物、植物

### ItemSprite

[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#ItemSprite,Glowing,SIZE,DROP_INTERVAL,film,heap,glowing,phase,glowUp,dropInterval,WHITE,color,red,green,blue,period,originToCenter,link,revive,worldToCamera,place,drop,view,update,pick)

- 图是物品表，格子 16×16，按切图编号取。默认显示 `SMTH`。
- 放在格子正中。掉落：0.4 秒内向上抛再落回，初速度 -100，加速度是初速度的两倍除以时长；看得见且顶上是金币时在格子中心喷 5 个 `Speck.COIN` 并放声音（音调取一次随机数 0.9–1.1）。从别的格子掉过来时再叠加一个匀速水平偏移。
- 落地：放回格子，看得见时水面放水波；不是金币时放水声（水面、井、炼药锅）或脚步声。
- 只在格子可见时显示；不属于任何堆时总是可见。
- 发光：相位在 0 和周期之间来回，强度是相位 ÷ 周期 × 0.6，颜色的乘是 1 − 强度，加是光的颜色 × 强度。换成不发光的图时还原颜色。
- `revive` 清掉速度、加速度、掉落时间和所属的堆。
- `pick` 从图里取一个像素颜色，药水溅开时用。它按「图宽 ÷ 16」当行数又当列数，图是正方形时才对。
- 事件：`heapAdded`、`heapChanged`、`heapDropped`、`heapFadeIn`、`heapRemoved`、`itemFell`、`pickedUp`（界面）。

### MissileSprite

[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#MissileSprite,SPEED,callback,reset,onComplete)

从起点格子左上角匀速飞到终点格子左上角，速度 240。飞镖类（编号 31、108、109、110）不转，角度朝飞行方向；编号 15、106 每秒转 1440 度，其余 720 度。到达后 `kill` 自己再执行回调。物品为空时用编号 0。事件 `missile`（带 `wait` 时到达后交还），还有 `ScorpioSprite`、`TenguSprite` 的远程攻击。

### DiscardedItemSprite

[DiscardedItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/DiscardedItemSprite.java#DiscardedItemSprite,drop,update)

物品掉进深坑：每秒转 720 度，每帧缩放乘 0.9（和帧率有关，原版如此），1 秒淡出后移除。`drop` 只把缩放和透明度设回 1。事件 `itemFell`。

### PlantSprite

[PlantSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PlantSprite.java#PlantSprite,State,DELAY,state,time,frames,pos,reset,update,kill,GROWING,NORMAL,WITHERING)

植物图 16×16，缩放中心在 (8, 12)。长出：0.2 秒从 0 长到 1；枯萎：`kill` 后 0.2 秒淡出再真正移除。只在格子可见时显示。事件 `plantAdded`、`plantRemoved`。

## 各种怪物的精灵

事件都是 `charAdded`，按事件里的 `look.kind`（就是 Java 的类名）建。下表由 Java 源码生成：切图是「图 帧宽×帧高」（只写一个数时高是整张图的高），动画是「名字 帧率（循＝循环）：帧号」，`×n` 表示同一帧连写 n 次。

| 类 | 切图 | 动画 |
|---|---|---|
| `AcidicSprite` | `SCORPIO` 18×17 | idle 12循：14×8 15 16 15 16 15 16；run 4循：19 20；attack 15：14 17 18；die 12：14 21 22 23 24；zap＝attack |
| `AlbinoSprite` | `RAT` 16×15 | idle 2循：16×3 17；run 10循：22 23 24 25 26；attack 15：18 19 20 21；die 10：27 28 29 30 |
| `BanditSprite` | `THIEF` 12×13 | idle 1循：21×3 22 21×4 22；run 15循：21 21 23 24 24 25；attack 12：31 32 33；die 10：25 27 28 29 30 |
| `BatSprite` | `BAT` 15×15 | idle 8循：0 1；run 12循：0 1；attack 12：2 3 0 1；die 12：4 5 6 |
| `BeeSprite` | `BEE` 16×16 | idle 12循：0 1 1 0 2 2；run 15循：0 1 1 0 2 2；attack 20：3 4 5 6；die 20：7 8 9 10 |
| `BlacksmithSprite` | `TROLL` 13×16 | idle 15循：0×7 1 2×3 3；run 20循：0；die 20：0 |
| `BruteSprite` | `BRUTE` 12×16 | idle 2循：0×3 1 0 0 1 1；run 12循：4 5 6 7；attack 12：2 3 0；die 12：8 9 10 |
| `BurningFistSprite` | `BURNING` 24×17 | idle 2循：0 0 1；run 3循：0 1；attack 8：0 5 6；die 10：0 2 3 4 |
| `CrabSprite` | `CRAB` 16 | idle 5循：0 1 0 2；run 15循：3 4 5 6；attack 12：7 8 9；die 12：10 11 12 13 |
| `CursePersonificationSprite` | 继承/见正文 | 同 WraithSprite |
| `DM300Sprite` | `DM300` 22×20 | idle 10循：0 1；run 10循：2 3；attack 15：4 5 6；die 20：0 7 0 7 0 7 0 7 0 7 0 7 8 |
| `ElementalSprite` | `ELEMENTAL` 12×14 | idle 10循：0 1 2；run 12循：0 1 3；attack 15：4 5 6；die 15：7 8 9 10 11 12 13 12 |
| `EyeSprite` | `EYE` 16×18 | idle 8循：0 1 2；run 12循：5 6；attack 8：4 3；die 8：7 8 9 |
| `FetidRatSprite` | 继承/见正文 | 同 RatSprite |
| `GhostSprite` | `GHOST` 14×15 | idle 5循：0 1；run 10循：0 1；die 20：0 |
| `GnollSprite` | `GNOLL` 12×15 | idle 2循：0×3 1 0 0 1 1；run 12循：4 5 6 7；attack 12：2 3 0；die 12：8 9 10 |
| `GolemSprite` | `GOLEM` 16×16 | idle 4循：0 1；run 12循：2 3 4 5；attack 10：6 7 8；die 15：9 10 11 12 13 |
| `GooSprite` | `GOO` 20×14 | idle 10循：0 1；run 10循：0 1；attack 10：5 0 6；die 10：2 3 4；pump 20循：0 1；jump 1循：6 |
| `ImpSprite` | `IMP` 12×14 | idle 10循：0 1 2 3 0 1 2 3 0×3 4×10 0 1 2 3 0 1 2 3 0 1 3 0×3 4×8 0×3 4×8；run 20循：0；die 10：0 3 2 1 0 3 2 1 0 |
| `KingSprite` | `KING` 16×16 | idle 12循：0×12 1 2；run 15循：3 4 5 6 7 8；attack 15：9 10 11；die 8：12 13 14 15 |
| `LarvaSprite` | `LARVA` 12×8 | idle 5循：4×5 5 5；run 12循：0 1 2 3；attack 15：6 5 7；die 10：8 |
| `MimicSprite` | `MIMIC` 16×16 | idle 5循：0×3 1 1；run 10循：0 1 2 3 3 2 1；attack 10：0 4 5 6；die 5：7 8 9 |
| `MirrorSprite` | 继承/见正文 | idle 1循：0×3 1 0 0 1 1；run 20循：2 3 4 5 6 7；attack 15：13 14 15 0；die 20：0 |
| `MonkSprite` | `MONK` 15×14 | idle 6循：1 0 1 2；run 15循：11 12 13 14 15 16；attack 12：3 4 3 4；die 15：1 7 8 8 9 10；kick 10：5 6 5 |
| `PiranhaSprite` | `PIRANHA` 12×16 | idle 8循：0 1 2 1；run 20循：0 1 2 1；attack 20：3 4 5 6 7 8 9 10 11；die 4：12 13 14 |
| `RatKingSprite` | `RATKING` 16×16 | idle 2循：0×3 1；run 10循：2 3 4 5 6；attack 15：0；die 10：0 |
| `RatSprite` | `RAT` 16×15 | idle 2循：0×3 1；run 10循：6 7 8 9 10；attack 15：2 3 4 5 0；die 10：11 12 13 14 |
| `RottingFistSprite` | `ROTTING` 24×17 | idle 2循：0 0 1；run 3循：0 1；attack 2：0；die 10：0 2 3 4 |
| `ScorpioSprite` | `SCORPIO` 18×17 | idle 12循：0×8 1 2 1 2 1 2；run 8循：5 5 6 6；attack 15：0 3 4；die 12：0 7 8 9 10；zap＝attack |
| `SeniorSprite` | `MONK` 15×14 | idle 6循：18 17 18 19；run 15循：28 29 30 31 32 33；attack 12：20 21 20 21；die 15：18 24 25 25 26 27；kick 10：22 23 22 |
| `ShamanSprite` | `SHAMAN` 12×15 | idle 2循：0×3 1 0 0 1 1；run 12循：4 5 6 7；attack 12：2 3 0；die 12：8 9 10；zap＝attack |
| `SheepSprite` | `SHEEP` 16×15 | idle 8循：0×12 1 2 3 0；die 20：0；run＝idle；attack＝idle |
| `ShieldedSprite` | `BRUTE` 12×16 | idle 2循：21×3 22 21 21 22 22；run 12循：25 26 27 28；attack 12：23 24；die 12：29 30 31 |
| `ShopkeeperSprite` | `KEEPER` 14×14 | idle 10循：1×5 0×4；die 20：0；run＝idle；attack＝idle |
| `SkeletonSprite` | `SKELETON` 12×15 | idle 12循：0×13 1 2 3；run 15循：4 5 6 7 8 9；attack 15：14 15 16；die 12：10 11 12 13 |
| `SpinnerSprite` | `SPINNER` 16×16 | idle 10循：0×5 1 0 1；run 15循：0 2 0 3；attack 12：0 4 5 0；die 12：6 7 8 9 |
| `StatueSprite` | `STATUE` 12×15 | idle 2循：0×5 1 1；run 15循：2 3 4 5 6 7；attack 12：8 9 10；die 5：11 12 13 14 15 15 |
| `SuccubusSprite` | `SUCCUBUS` 12×15 | idle 8循：0×14 1 2×4 1；run 15循：3 4 5 6 7 8；attack 12：9 10 11；die 10：12 |
| `SwarmSprite` | `SWARM` 16×16 | idle 15循：0 1 2 3 4 5；run 15循：0 1 2 3 4 5；attack 20：6 7 8 9；die 15：10 11 12 13 14 |
| `TenguSprite` | `TENGU` 14×16 | idle 2循：0×3 1；run 15：2 3 4 5 0；attack 15：6 7 7 0；die 8：8 9 10×6；cast＝attack |
| `ThiefSprite` | `THIEF` 12×13 | idle 1循：0×3 1 0×4 1；run 15循：0 0 2 3 3 4；attack 12：10 11 12 0；die 10：5 6 7 8 9 |
| `UndeadSprite` | `UNDEAD` 12×16 | idle 12循：0×13 1 2 3；run 15循：4 5 6 7 8 9；attack 15：14 15 16；die 12：10 11 12 13 |
| `WandmakerSprite` | `MAKER` 12×14 | idle 10循：0×14 1 2 3×6 2 1；run 20循：0；die 20：0 |
| `WarlockSprite` | `WARLOCK` 12×15 | idle 2循：0×3 1 0 0 1 1；run 15循：0 2 3 4；attack 12：0 5 6；die 15：0 7 8 8 9 10；zap＝attack |
| `WraithSprite` | `WRAITH` 14×15 | idle 5循：0 1；run 10循：0 1；attack 10：0 2 3；die 8：0 4 5 6 7 |
| `YogSprite` | `YOG` 20×19 | idle 10循：0 1 2 2 1 0 3 4 4 3 0 5 6 6 5；run 12循：0；attack 12：0；die 10：0 7 8 9 |

表里没写 `run`、`attack` 的类没有这个动画。成员链接按类列在下面，只写和基类不同的行为；没有说明的类除了上表没有别的行为。

- [AcidicSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/AcidicSprite.java#AcidicSprite,blood)：血色 `0xFF66FF22`。
- [AlbinoSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/AlbinoSprite.java#AlbinoSprite)、[BanditSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BanditSprite.java#BanditSprite)、[BatSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BatSprite.java#BatSprite)、[BruteSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BruteSprite.java#BruteSprite)、[GnollSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GnollSprite.java#GnollSprite)、[KingSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/KingSprite.java#KingSprite)、[RatKingSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/RatKingSprite.java#RatKingSprite)、[RatSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/RatSprite.java#RatSprite)、[ShieldedSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShieldedSprite.java#ShieldedSprite)、[ThiefSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ThiefSprite.java#ThiefSprite)
- [BeeSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BeeSprite.java#BeeSprite,blood)：血色 `0xffd500`。[CrabSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CrabSprite.java#CrabSprite,blood)：`0xFFFFEA80`。[MimicSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MimicSprite.java#MimicSprite,blood)：`0xFFcb9700`。[SpinnerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SpinnerSprite.java#SpinnerSprite,blood)：`0xFFBFE5B8`。[StatueSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/StatueSprite.java#StatueSprite,blood)：`0xFFcdcdb7`。[SwarmSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SwarmSprite.java#SwarmSprite,blood)：`0xFF8BA077`。[WraithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WraithSprite.java#WraithSprite,blood)：`0x88000000`。
- [BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java#BlacksmithSprite,emitter,link,update,onComplete)：`link` 时建一个不自动销毁的发射器；待机每播完一轮，看得见时喷 3 个 `Speck.FORGE` 并放 `SND_EVOKE`，音量 0.2÷与英雄的距离，音调 0.8。
- [BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#BurningFistSprite,posToShoot,attack,onComplete)：攻击动画放完放 `SND_ZAP`、射出暗影飞弹，到达后才通知攻击完成。
- [CursePersonificationSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CursePersonificationSprite.java#CursePersonificationSprite,cloud,link,update,kill)：身上每 0.1 秒一个 `ShadowParticle.UP`，`kill` 时停。
- [DM300Sprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/DM300Sprite.java#DM300Sprite,onComplete,blood)：死亡动画放完喷 15 个 `Speck.WOOL`；血色 `0xFFFFFF88`。
- [ElementalSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ElementalSprite.java#ElementalSprite,link,die,blood)：`link` 时加燃烧，`die` 时去掉；血色 `0xFFFF7D13`。
- [EyeSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/EyeSprite.java#EyeSprite,attackPos,attack,onComplete)：攻击动画放完，起点或终点看得见时加 `DeathRay`。
- [FetidRatSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/FetidRatSprite.java#FetidRatSprite,cloud,link,update,die)：每 0.7 秒一个 `Speck.PARALYSIS`，`die` 时停。
- [GhostSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GhostSprite.java#GhostSprite,draw,die,blood)：加法混合画；`die` 时喷 `ShaftParticle`（间隔 0.3，4 个）和 `Speck.LIGHT`（0.2，3 个）；血色白。
- [GolemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GolemSprite.java#GolemSprite,blood,onComplete)：死亡动画放完（通知基类之前）喷 4 个 `ElmoParticle`；血色 `0xFF80706c`。
- [GooSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GooSprite.java#GooSprite,GooParticle,pump,jump,spray,FACTORY,pumpUp,play,blood,emit,reset,update)：`pumpUp` 放 `pump` 动画（事件 `act` 的 `pumpUp`）；换动画时，是 `pump` 就在中心建发射器每 0.04 秒一个自带的黑色粒子（寿命 0.3，初速 32–48 朝上半圈，重力 50，取两次随机数），换成别的就停。血色黑。
- [ImpSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ImpSprite.java#ImpSprite,link,onComplete)：小恶魔本人（不是店里的）透明度 0.4；死亡动画放完喷 15 个 `Speck.WOOL` 后直接移除，不淡出。
- [LarvaSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/LarvaSprite.java#LarvaSprite,blood,die)：血色 `0xbbcc66`；`die` 时溅 10 滴。
- [MirrorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MirrorSprite.java#MirrorSprite,FRAME_WIDTH,FRAME_HEIGHT,link,updateArmor)：用英雄职业的图，`link` 后按镜像的护甲等级换行。
- [MonkSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MonkSprite.java#MonkSprite,kick,attack,onComplete)、[SeniorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SeniorSprite.java#SeniorSprite,kick,attack,onComplete)：出手时按概率（0.5、0.3，取一次随机数）改放踢的动画，踢放完当作攻击放完。
- [PiranhaSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PiranhaSprite.java#PiranhaSprite,onComplete)：攻击放完在所在格子放水波。
- [RottingFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/RottingFistSprite.java#RottingFistSprite,FALL_SPEED,attack,onComplete)：攻击时向上跳（速度 -64，加速度 256），放完归位并震动镜头（4，0.2 秒）。
- [ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#ScorpioSprite,cellToAttack,blood,attack,onComplete)：目标不相邻时放 `zap`，放完换待机、射出飞镖，到达后通知攻击完成。血色 `0xFF44FF22`。
- [TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#TenguSprite,cast,move,attack,onComplete)：出场放的是 `run` 的副本，放完停在最后一帧。移动是直接放到目标格再放不循环的 `run`，放完才算停下并换待机；目标格是水面时放水波，不判断可见和飞行。目标不相邻时射手里剑并放 `cast`，`cast` 放完不回待机。
- [ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java#ShamanSprite,points,zap)：`zap` 时加一道 `Lightning`，回调是萨满本身，闪电放完才交还编号。`zap` 动画放完不回待机。
- [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#WarlockSprite,zap,onComplete)：`zap` 时射暗影飞弹并放 `SND_ZAP`，到达后交还编号；`zap` 动画放完换待机。
- [SheepSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite)：建出来时从随机一帧开始。
- [ShopkeeperSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShopkeeperSprite.java#ShopkeeperSprite,coin,onComplete)：待机每播完一轮、看得见时从手边抛一枚黄色像素（寿命 0.5，初速 -40，重力 160）。
- [SkeletonSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SkeletonSprite.java#SkeletonSprite,die,blood)、[UndeadSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/UndeadSprite.java#UndeadSprite,die,blood)：`die` 时看得见就喷 `Speck.BONE`（6、3 个）；血色 `0xFFcccccc`。
- [SuccubusSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SuccubusSprite.java#SuccubusSprite,die)：`die` 时喷 6 个 `Speck.HEART` 和 8 个 `ShadowParticle.UP`。
- [WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java#WandmakerSprite,Shield,shield,phase,link,die,update,draw,putOut)：`link` 时加一个护罩（半径 14、`0xBBAACC` 的光晕，加法混合，`am=-1`、`aa=+1`，跟着自己）。`die` 时护罩在 1 秒里放大并淡出：缩放是 (2−phase)×半径÷64，`am` 和 `aa` 乘 phase，phase 从 1 到 0；同时喷 60 个 `ElmoParticle`（间隔 0.03），看得见时放 `SND_BURNING`。
- [YogSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/YogSprite.java#YogSprite,die)：`die` 时溅 12 滴。

血色有的带透明度字节、有的不带，画的时候只用低 24 位。基类血色是 `0xFFBB0000`。

## 通用特效

「层」指[地牢画面](game-scene.md#图层的次序)里加进哪一层。

| 类 | 做什么、寿命和颜色 | 取随机数 | 要等吗 | 层 | 事件 |
|---|---|---|---|---|---|
| [BlobEmitter](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#BlobEmitter,WIDTH,LENGTH,blob,emit) | 气体的发射器：每次发射时对每个有浓度且看得见的格子在格内随机一点放一个粒子；浓度总量不大于 0 时不放 | 每个格子两次 | 否 | 气体 | `blobAdded` |
| [CellEmitter](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CellEmitter.java#CellEmitter,get,center,bottom) | 从粒子层取发射器，范围是整格、格子中心或格子底边 | 无 | 否 | 发射器 | `particles` |
| [CheckedCell](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CheckedCell.java#CheckedCell,alpha,update) | 蓝色方块 `0xFF55AAFF`，从 0.8 起按秒线性减透明度，边长 16×透明度 | 无 | 否 | 角色层最底（`addToBack`） | `searched` |
| [DeathRay](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay,A,DURATION,timeLeft,update,draw) | 从中心拉到目标的光束，0.5 秒淡出变细，加法混合，建时放声音 | 无 | 否 | 角色 | `deathRay`、`EyeSprite` |
| [Degradation](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Degradation.java#Degradation,Speck,WEAPON,ARMOR,RING,WAND,COLOR,SIZE,weapon,armor,ring,wand,update,draw) | 按武器、护甲、戒指、法杖的点阵，每点两颗红色 `0xFF4422` 像素从附近聚过来，寿命 2 秒，透明度是三角波（寿命中点最大）的平方，大小是它 × 3，加法混合，全灭后移除自己 | 每颗一次 | 否 | 角色 | `broken` |
| [Effects](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Effects.java#Effects,Type,get,RIPPLE,LIGHTNING,WOUND,RAY) | 从 `effects.png` 切水波 16×16、闪电 16×8、伤口 16×8、光束 16×8 | 无 | 否 | 无 | 无 |
| [EmoIcon](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/EmoIcon.java#EmoIcon,Sleep,Alert,maxSize,timeScale,growing,owner,update) | 头顶标记，在 1 和上限之间来回缩放；睡觉上限 1.2、速度 0.5，警觉上限 1.3、速度 2；图是 `icons.png` 里的两块 | 建时一次 | 否 | 头顶标记 | `alert`、睡觉状态 |
| [Enchanting](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Enchanting.java#Enchanting,Phase,SIZE,FADE_IN_TIME,STATIC_TIME,FADE_OUT_TIME,ALPHA,color,target,phase,duration,passed,update,show,FADE_IN,STATIC,FADE_OUT) | 目标头顶显示物品图：0.2 秒淡入放大、1 秒逐渐染上光的颜色（最深 0.8）、0.4 秒放大淡出，最高透明度 0.6；目标看不见时不放 | 无 | 否 | 角色 | `enchanting` |
| [Fireball](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Fireball.java#Fireball,Flame,BLIGHT,FLIGHT,FLAME1,FLAME2,COLOR,bLight,fLight,emitter,sparks,LIFESPAN,SPEED,ACC,timeLeft,createChildren,emit,layout,update,draw,reset) | 两层光晕反向旋转、每 0.1 秒一团火焰、偶尔一颗火星，加法混合。只有标题页用，归界面 | 多次 | 否 | 标题页 | 无 |
| [Flare](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#Flare,duration,lifespan,lightMode,texture,vertices,indices,nRays,color,show,update,draw,drawRays) | 一圈光芒，每秒转 180 度，起始角 45 度；透明度和缩放取同一个值：前四分之一时长升到 1，之后降到 0；默认加法混合；时长是 0 时大小不变、不会消失 | 无 | 否 | 见下 | `rays` |
| [FloatingText](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#FloatingText,LIFESPAN,DISTANCE,timeLeft,key,cameraZoom,stacks,update,kill,destroy,reset,show,push) | 飘字，1 秒，向上飘 16，后一半淡出；同一个格子的飘字往上顶开，键是格子 | 无 | 否 | 飘字 | `text` |
| [Halo](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#Halo,CACHE_KEY,RADIUS,radius,brightness,point) | 圆形光晕：半径 48 内不透明白、外圈到 64 半透明；按半径缩放 | 无 | 否 | 由使用者定 | 无 |
| [TorchHalo](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/TorchHalo.java#TorchHalo,target,phase,update,draw,putOut) | 照明状态的光晕，半径 24、`0xFFDDCC`、亮度 0.15，加法混合；1 秒放大亮起，`putOut` 后 1 秒放大淡出 | 无 | 否 | 特效 | `state` 的 `illuminated` |
| [IceBlock](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java#IceBlock,phase,target,update,melt,freeze) | 给目标染冰色，0.5 秒到最深 0.6；融化时还原颜色，看得见就溅 5 滴 `0xFFB2D6FF` 并放声音 | 无 | 否 | 角色 | `state` 的 `frozen` |
| [Identification](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Identification.java#Identification,Speck,DOTS,COLOR,SIZE,update,draw) | 按问号点阵，和 `Degradation` 同样的粒子，蓝色 `0x4488CC` | 每颗一次 | 否 | 见下 | `identified` |
| [Lightning](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning,DURATION,life,length,cx,cy,arcsS,arcsE,callback,A,update,draw) | 相邻两格之间两段折线，中点每帧随机偏 ±4，0.3 秒淡出，加法混合，建时放声音；放完移除自己再执行回调 | 每帧每段两次 | 有回调时等 | 角色 | `lightning`、`ShamanSprite` |
| [Pushing](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing,Effect,sprite,from,to,effect,DELAY,end,delay,act,update) | 规则部分已移植到 `src/logic/effects/Pushing.ts`；画面部分 0.15 秒匀减速滑到目标 | 无 | 是 | 角色 | `slide` |
| [Swap](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap,Effect,ch1,ch2,eff1,eff2,delay,sprite,end,passed,act,finish,update) | 规则部分在 `src/logic/effects/Swap.ts`；画面部分两个精灵同时滑，时长是格子距离 × 0.1 | 无 | 是 | 角色 | `slide` |
| [Ripple](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Ripple.java#Ripple,TIME_TO_FADE,time,reset,update) | 水波图 0.5 秒从 0 放大到 1 并淡出 | 无 | 否 | 地形里的水波层 | `ripple`，及精灵落水 |
| [ShadowBox](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/ShadowBox.java#ShadowBox,SIZE,size,boxRect) | 界面阴影，不移植 | 无 | 否 | 无 | 无 |
| [SpellSprite](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/SpellSprite.java#SpellSprite,Phase,FOOD,MAP,CHARGE,MASTERY,SIZE,FADE_IN_TIME,STATIC_TIME,FADE_OUT_TIME,film,target,phase,duration,passed,all,reset,update,kill,show,FADE_IN,STATIC,FADE_OUT) | 头顶法术图标（食物、地图、充能、精通），0.2 秒淡入放大、停 0.8 秒、0.4 秒淡出；同一角色只留一个；看不见时不放 | 无 | 否 | 法术图标 | `spellIcon` |
| [Splash](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Splash.java#Splash,SplashFactory,FACTORY,color,dir,cone,at,emit) | 一次喷 n 个收缩像素，大小 4、寿命 0.5–1、初速 40–80、重力 100；`at` 默认向上半圈（方向 −π/2、锥角 π）；`bloodBurstA` 方向背向攻击者、锥角 π/2；流血状态方向 −π/2、锥角 π/6。n 不大于 0 时什么也不做 | 发射器开始时一次；每粒先取位置 x、y，再取寿命、角度、速度 | 否 | 发射器层 | `splash`、`bleed` |
| [Wound](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Wound.java#Wound,TIME_TO_FADE,time,reset,update,hit) | 伤口图 0.8 秒淡出，横向从 2 倍缩到 1 倍；回收旧对象并提到最前 | 无 | 否 | 角色层最前（`bringToFront`） | `wound` |

加进层的次序有讲究的几处：

- `Flare.show(visual, …)` 用 `addToBack` 放在那个物体所在层的最底；`show(parent, pos, …)` 用 `add`。献祭火给奖励时先 `show(角色层, …)`，再交给 `GameScene.effect`，最后在特效层。
- `Identification`：鉴定卷轴加在角色层（角色中心上方 16）；感知之泉加在气体发射器的父节点，也就是气体层。

`CharSprite.bloodBurstA` 的滴数是 `min(9×√(伤害÷生命上限), 9)` 截断取整。

### Speck

[Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#Speck,HEALING,STAR,LIGHT,QUESTION,UP,SCREAM,BONE,WOOL,ROCK,NOTE,CHANGE,HEART,BUBBLE,STEAM,COIN,DISCOVER,EVOKE,MASTERY,KIT,RATTLE,JET,TOXIC,PARALYSIS,DUST,FORGE,CONFUSION,SIZE,type,lifespan,left,film,factories,reset,update,emit,lightMode)

7×7 的小图（`specks.png`），按类型选帧和运动。`STAR`、`FORGE` 等好几种类型共用同一帧。每种类型在 `reset` 里取随机数的次序照 Java 写；`update` 里按「已过比例」改透明度和缩放。`factory(类型, 是否加法混合)` 按类型缓存工厂，第一次给的混合方式生效。`QUESTION`、`CHANGE` 等类型没有对应事件名，只被气体和精灵直接使用。

各类型如下。取随机数一列按发生的次序写；寿命单位秒。`update` 里 p 是已过的比例，h 是 p 和 1−p 里小的那个。

| 类型 | 帧 | 速度、加速度、转动 | 寿命 | 取随机数的次序 | 每帧 |
|---|---|---|---|---|---|
| `HEALING` | 同名 | 向上 20 | 1 | 无 | 后一半淡出 |
| `STAR` | `STAR` | 任意方向 0–128，重力 128，角度和角速度随机 | 1 | 方向、速率、角度、角速度 | 缩到 0；前 0.2 淡入 |
| `FORGE` | `STAR` | 上半圈 0–64，重力 128 | 0.51 | 方向、速率、角度、角速度 | 同 `STAR` |
| `EVOKE` | `STAR` | 上半圈 50，重力 50，角速度 ±180 | 1 | 方向、角度、角速度 | 同 `HEALING` |
| `KIT` | `STAR` | 方向是序号 × π/5、速率 50，加速度是速度的相反数；角度是序号 × 36，角速度 360 | 1 | 无 | 透明度 1−p² |
| `MASTERY` | `STAR` | 水平 64–128，左右随机，加速度抵消速度 | 0.5 | 先用整数随机取左右，再取速率 | 透明度 1−p² |
| `LIGHT` | 同名 | 角度随机，角速度 90 | 1 | 角度 | 缩放和透明度相同，前 0.2 涨、之后降 |
| `DISCOVER` | `LIGHT` | 同 `LIGHT`，开始透明 | 0.5 | 角度 | 透明度 1−p，缩放 2h |
| `QUESTION` | 同名 | 不动 | 0.8 | 无 | 缩放 3√h，不改透明度 |
| `UP` | 同名 | 向上 20 | 1 | 无 | 缩放 2√h |
| `SCREAM` | 同名 | 不动 | 0.9 | 无 | 透明度 √(2h)，缩放 7p |
| `BONE` | 同名 | 任意方向 24÷寿命，重力 128，角速度 360 | 0.2 | 方向、角度 | 最后 0.1 淡出 |
| `RATTLE` | `BONE` | 向上 200 再落回，角速度 360 | 0.5 | 角度 | 同 `BONE` |
| `WOOL` | 同名 | 向上 50 | 0.5 | 角度、角速度 | 缩到 0 |
| `ROCK` | 同名 | 向下 64，起点上移 64×寿命，缩放 1–2 | 0.2 | 角度、角速度、缩放 | 前 0.2 淡入 |
| `NOTE` | 同名 | 速率 30，方向是角速度 −90 度 | 1 | 先取角速度（±30），方向由它算 | 透明度 1−p² |
| `CHANGE` | 同名 | 方向是角度 −90 度，速率 4–12 | 1.5 | 角度、速率 | 透明度 √(2h)；纵向 (1+p)/2，横向再乘余弦 |
| `HEART` | 同名 | 水平是 −10 到 10 的整数，向上 40，角速度 ±45 | 1 | 整数随机取水平速度、角速度 | 缩到 0，透明度 1−p² |
| `BUBBLE` | 同名 | 向上 15，缩放 0.8–1 | 0.8–1.5 | 缩放、寿命 | 前 0.2 淡入 |
| `STEAM` | 同名 | 向上 20–30，角速度 0–180 | 1 | 速度、角速度、角度 | 透明度 h，缩放 1+2p |
| `TOXIC` | `STEAM` | 角速度 30，`0x50FF60` | 1–3 | 角度、寿命 | 同 `STEAM` |
| `PARALYSIS` | `STEAM` | 角速度 −30，`0xFFFF66` | 1–3 | 角度、寿命 | 同 `STEAM` |
| `CONFUSION` | `STEAM` | 角速度 ±20，颜色随机且蓝分量至少 `0x80` | 1–3 | 颜色、角速度、角度、寿命 | 同 `STEAM` |
| `DUST` | `STEAM` | 任意方向 16–48，`0xFFFF66` | 0.5 | 角度、方向、速率 | 同 `STEAM` |
| `JET` | `STEAM` | 向下 32、加速度 −64，角速度 180–360 | 0.5 | 角速度、角度 | 透明度 2h，缩放 1.5p |
| `COIN` | 同名 | 斜向上 48–96（与水平成 0.3π–0.7π），重力 256 | 由纵向初速算：落回原高度的时间 | 角度、速率 | 横向缩放随余弦翻转并改亮度，最后 0.1 淡出 |

事件 `particles` 的名字对应：`healing`、`star`、`light`、`up`、`scream`、`wool`、`rock`、`note`、`heart`、`bubble`、`steam`、`coin`、`discover`、`evoke`、`mastery`、`kit`、`rattle`、`dust` 是同名类型。

### MagicMissile

[MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java#MagicMissile,MagicParticle,EarthParticle,WhiteParticle,SlowParticle,ForceParticle,ColdParticle,SPEED,callback,sx,sy,time,FACTORY,emitter,reset,size,blueLight,fire,earth,purpleLight,whiteLight,wool,poison,foliage,slowness,force,coldLight,shadow,update,emit,lightMode)

本身是一个发射器，匀速（200）从起点格子中心飞到终点中心，边飞边每 0.01 秒放一个粒子；时间到了停止发射并执行回调，剩下的粒子自己消亡。`size` 让发射范围变成以起点为中心的小方块。事件 `magic`，到达时交还编号；`shadow` 不对应事件，只由 `WarlockSprite`、`BurningFistSprite` 触发。

| 飞弹 | size | 粒子 |
|---|---|---|
| `blueLight` | 不设 | 自带 `MagicParticle` |
| `fire` | 4 | `FlameParticle` |
| `earth` | 2 | 自带 `EarthParticle` |
| `purpleLight` | 2 | `PurpleParticle.MISSILE` |
| `whiteLight` | 4 | 自带 `WhiteParticle` |
| `wool` | 3 | `WoolParticle` |
| `poison` | 3 | `PoisonParticle.MISSILE` |
| `foliage` | 4 | `LeafParticle.GENERAL` |
| `slowness` | 不设 | 自带 `SlowParticle` |
| `force` | 0 | 自带 `ForceParticle` |
| `coldLight` | 4 | 自带 `ColdParticle` |
| `shadow` | 4 | `ShadowParticle.MISSILE` |

| 自带粒子 | 颜色、寿命、运动 | 加亮 |
|---|---|---|
| `MagicParticle` | `0x88CCFF`，0.5，速度 ±10（建时取两次），大小 1 到 4、淡出 | 是 |
| `EarthParticle` | `0x555555` 到 `0x777766` 随机，0.5，大小 4 收缩，速度 ±10，重力 40。和 `effects/particles` 里的同名类不是同一个 | 否 |
| `WhiteParticle` | 白，0.4，透明度 0.5，大小 3 到 0 | 是 |
| `SlowParticle` | `0x664422`，0.6，大小 2，速度 ±20，朝发射器当前位置加速，淡出 | 是 |
| `ForceParticle` | 白，0.5，大小 8 收缩，按序号分八个方向往发射点收，越来越实（最深 0.5） | 否 |
| `ColdParticle` | `0x2244FF`，0.6，大小 8 收缩，越来越实 | 是 |

## 粒子

每个类一个静态工厂，从发射器回收对象。「亮」表示加法混合。

| 类 | 颜色、寿命、运动 | 取随机数 | 事件名 |
|---|---|---|---|
| [BlastParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BlastParticle.java#BlastParticle,FACTORY,emit,lightMode,reset,update) | 橙，寿命随机 0–1，大小 8 收缩，上半圈初速 32–64，重力 50，亮 | 寿命、角度、速度 | `blast` |
| [BloodParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/BloodParticle.java#BloodParticle,FACTORY,emit,reset,update) | 暗红，0.8，静止下落，重力 40；只有状态栏用 | 无 | 无 |
| [EarthParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/EarthParticle.java#EarthParticle,FACTORY,emit,reset,update) | 土色随机，0.5，不动，大小先增后减 | 建时颜色和角度 | `earth` |
| [ElmoParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/ElmoParticle.java#ElmoParticle,FACTORY,emit,lightMode,reset,update) | 绿 `0x22EE66`，0.6，上飘，亮 | 无 | `elmo` |
| [EnergyParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/EnergyParticle.java#EnergyParticle,FACTORY,emit,lightMode,reset,update) | 浅黄，1，从外向发射点收拢，大小每帧随机，亮 | 建时两次，每帧一次 | `energy` |
| [FlameParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/FlameParticle.java#FlameParticle,FACTORY,emit,lightMode,reset,update) | 橙，0.6，上飘，亮 | 无 | `flame` |
| [FlowParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/FlowParticle.java#FlowParticle,Flow,FACTORY,DELAY,pos,x,y,delay,emit,reset,update) | 白，0.6，下落变大；内嵌 `Flow` 每隔 0–0.1 秒在格子下边放一颗；`Level.addVisuals` 在深坑上方是水的那格建一个 | 建时角速度；`Flow` 的间隔和位置 | 无 |
| [LeafParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/LeafParticle.java#LeafParticle,color1,color2,GENERAL,LEVEL_SPECIFIC,emit,reset) | 绿色随机（通用）或关卡的两种颜色之间随机，1.2，上抛下落，大小 2–3 | 颜色、速度、大小 | `leaf`、`levelLeaf` |
| [PoisonParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/PoisonParticle.java#PoisonParticle,MISSILE,SPLASH,emit,lightMode,resetMissile,resetSplash,update) | 紫变绿，0.6，大小 1 到 4，重力 30；飞弹和溅开两种初速，亮 | 角度、速度 | `poisonSplash` |
| [PurpleParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/PurpleParticle.java#PurpleParticle,MISSILE,BURST,emit,lightMode,reset,resetBurst,update) | 红紫变深紫，0.5，大小 1 到 5；飞弹版不加亮，爆开版亮 | 速度两次 | `purpleBurst` |
| [SacrificialParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java#SacrificialParticle,FACTORY,emit,lightMode,reset,update) | 蓝，0.6，从高 4 处上飘，亮 | 无 | `sacrificial` |
| [ShadowParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/ShadowParticle.java#ShadowParticle,MISSILE,CURSE,UP,emit,reset,resetCurse,resetUp,update) | 暗紫到黑；飞弹 0.5、诅咒 0.5（向发射点收拢）、上升 1 | 速度两次 | `shadowCurse`、`shadowUp` |
| [ShaftParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/ShaftParticle.java#ShaftParticle,FACTORY,offs,emit,lightMode,reset,update) | 白光柱，1.2 加随机延后，向上 6，横向缩放 0–4、纵向 16–32，亮 | 延后一次 | `shaft` |
| [SmokeParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SmokeParticle.java#SmokeParticle,FACTORY,emit,reset,update) | 深灰，0.6–1，上飘，大小 8 到 16 | 寿命和速度 | `smoke` |
| [SnowParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SnowParticle.java#SnowParticle,FACTORY,emit,reset,update) | 白，1.2，从高处下落 | 建时速度 | `snow` |
| [SparkParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/SparkParticle.java#SparkParticle,FACTORY,emit,lightMode,reset,update) | 白，0.5–1，上半圈初速，重力 50，大小每帧随机，亮 | 寿命、角度、速度、每帧大小 | `spark` |
| [WebParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WebParticle.java#WebParticle,FACTORY,emit,reset,update) | 灰，2，一次放三条随机角度的线 | 角度 | 无（气体） |
| [WindParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WindParticle.java#WindParticle,Wind,FACTORY,angle,speed,size,pos,x,y,delay,emit,reset,update) | 白，1–2，整层共享一个缓慢变化的风向；内嵌 `Wind` 每隔 0–5 秒放一颗，每个深坑格子一个 | 风向是类静态字段，建时寿命和大小，每次放改风向 | 无 |
| [WoolParticle](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WoolParticle.java#WoolParticle,FACTORY,emit,reset) | 浅灰随机，0.6–1，大小 5 收缩，上飘 | 颜色、寿命、速度 | 无（飞弹） |

## 气体和持续区域的画法

`blobAdded` 时每种气体建一个 `BlobEmitter`，放在气体层，按下表开始发射。

| 气体 | 方式 | 粒子 | 间隔 |
|---|---|---|---|
| `Fire` | `start`，不限个数 | `FlameParticle` | 0.03 |
| `ToxicGas` | `pour` | `Speck.TOXIC` | 0.6 |
| `ParalyticGas` | `pour` | `Speck.PARALYSIS` | 0.6 |
| `ConfusionGas` | `pour` | `Speck.CONFUSION`，亮 | 0.6 |
| `Web` | `pour` | `WebParticle` | 0.4 |
| `Foliage` | `start` | `ShaftParticle` | 0.9 |
| `Regrowth` | `start` | `LeafParticle` 关卡色 | 0.2 |
| `SacrificialFire` | `pour` | `SacrificialParticle` | 0.04 |
| `Alchemy` | `start` | `Speck.BUBBLE` | 0.4 |
| `WaterOfAwareness` | `pour` | `Speck.QUESTION` | 0.3 |
| `WaterOfHealth` | `start` | `Speck.HEALING` | 0.5 |
| `WaterOfTransmutation` | `start` | `Speck.CHANGE` | 0.2 |

## 关卡装饰的参数

行为见[各层的粒子和装饰](levels-list.md#各层的粒子和装饰)，监狱的火把见[关卡和房间](levels-and-rooms.md)。

| 装饰 | 参数 |
|---|---|
| 出水口 `Sink` | 每 0.05 秒一颗水滴；每 0.2–0.3 秒在下面一格放水波，水波再上移 8 |
| 火把 `Torch` | 每 0.15 秒一个 `FlameParticle`；光晕半径 16、`0xFFFFCC`、亮度 0.2 |
| 城市的烟 `Smoke` | 每 0.2 秒一团，寿命 2 |
| 矿脉 `Vein` | 第一次等 0–2 秒，之后每次 0–1 秒 |
| 熔岩火星 `Stream` | 每次等 0–2 秒；火星寿命 1、重力 80 |

## 网页版放在哪里、怎么拆

- 角色精灵在 `src/render/sprites/`，特效和粒子在 `src/render/effects/`。
- 除了有自己行为的怪物，其余怪物精灵只有数据，用一张表加 `MobSprite` 建出来。
- 声音还没有平台服务，画面里要放声音的地方经过 `src/render/sound.ts`。
- 精灵的可见性和睡觉状态要读逻辑里的角色对象。

## 可以并行移植的小组

| 组 | 内容 | 依赖 |
|---|---|---|
| 1 粒子和基础 | `effects/particles/` 全部、`Speck`、`Splash`、`Effects`、`Ripple`、`CellEmitter` | 引擎 |
| 2 头顶和身上的特效 | `EmoIcon`、`IceBlock`、`Halo`、`TorchHalo`、`FloatingText`、`SpellSprite`、`Wound` | 组 1 |
| 3 基类精灵和滑动 | `CharSprite`、`MobSprite`、`Pushing` 和 `Swap` 的滑动（它们要交还编号） | 组 1、2 |
| 4 物品和植物 | `ItemSprite`、`DiscardedItemSprite`、`PlantSprite`、`Enchanting` | 组 1 |
| 5 飞弹 | `MagicMissile`、`Lightning`、`DeathRay`；`MissileSprite` 要等 `ItemSprite` | 组 1、4 |
| 6 怪物和英雄 | 各怪物精灵、`HeroSprite` | 组 3、5 |
| 7 零散 | `CheckedCell`、`Flare`、`Degradation`、`Identification`、`BlobEmitter` | 组 1 |

## 原版的行为问题

- 带回调的攻击如果在同一次更新里又多走过一帧的时间（卡顿），第二次通知没有回调，会按「攻击放完」再通知一次角色。镐挖矿用的就是这种写法，卡顿时会多走一次 `Hero.onAttackComplete`。
- `Lightning` 的两段弧都比格子中心低 4 像素：第一段摆位置时原点还是 (0, 0)，第二段的纵坐标减的是 `origin.x`。网页版照原版。
- 同一状态重复添加会丢掉旧发射器的引用。
- `DiscardedItemSprite` 的缩小速度和帧率有关。
- 闪白结束时把冰冻、隐身的颜色一起还原。

深坑的风和瀑布由 `Level.addVisuals` 建。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#addVisuals) 它归组 1。
