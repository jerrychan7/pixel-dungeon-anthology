# 逻辑公共文件对应的原版代码

本文写 `src/logic/` 下几个公共文件和原版的对应关系：推开和交换位置，地牢场景里给规则代码调用的方法，角色的 sprite。它们的总写法见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，事件见[建议的接口](logic-to-view-calls.md#建议的接口)，回合怎样停下和继续见[回合怎样停下，怎样继续](logic-to-view-calls.md#回合怎样停下怎样继续)。

## Pushing：推开一个角色

- `Pushing` 是行动者，不是角色。调用处先改好角色的位置，再用 −1 的延迟把它加进去，所以它排在别人前面，世界停到动画放完。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc:101-101) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#spawnFists,defenseProc:128-128) [CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#attackProc:76-76) [Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:47-47) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:140-140) [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:107-107)
- 构造时就取出角色的精灵存下来，以后不再读角色。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing,sprite,from,to)
- 轮到它时，有精灵就开始动画并返回 `false`；没有精灵就移走自己，返回 `true`。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act) 判断动画有没有开始看字段 `effect`，但是没有任何地方给它赋值，再次轮到它就会再放一次。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#effect,act:45-47) 实际不会再次轮到：返回 `false` 以后世界一直停着，直到动画放完。网页版用一个真假值记住已经开始，结果一样。
- 动画从起点滑到终点，先快后慢，时长固定。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Effect:57-57,DELAY,end,delay,Effect:65-77) 滑动途中每一帧改精灵的位置；到时间时把精灵放到终点，先移走自己，再调用 `next()`。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#update)
- 网页版：时长随 `slide` 事件交给画面，画面算每一帧的位置；移走自己和 `next()` 留在逻辑里。

## Swap：交换两个角色的位置

- 只有伸手法杖用它，延迟也是 −1。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:66-66)
- 构造时就开始两段动画并放声音，不等轮到自己。时长按两格的距离算，每格 0.1 秒。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap,ch1,ch2,eff1,eff2,delay) `act` 只返回 `false`，让世界停住。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#act)
- 每段动画放完时把精灵放到终点，再调用 `finish`。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Effect:96-96,sprite,end,passed,Effect:102-116,update) 两段都放完才往下做，先后是：移走自己，`next()`，交换两个角色的 `pos`，第一个角色踩格子，第二个角色踩格子，其中一个是英雄时更新视野。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish)
- 踩格子时，飞着的跳过；怪物用 `mobPress`，其余用 `press`。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:75-88)
- 交换 `pos` 时不调用 `Char.move`，所以离开门时不关门，也不受眩晕影响。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:71-73) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move)

## GameScene：规则代码调用的方法

`GameScene` 是地牢场景，大部分归画面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#GameScene:78-78) 静态字段 `scene` 是当前的场景，没有打开时是 `null`；网页版的逻辑里用 `GameScene.isOpen` 表示它是不是 `null`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#scene)

| 原版 | 场景没有打开时 | 网页版 |
|---|---|---|
| 加植物、加物品堆、放坠落的物品 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452,add:461-465,discard) | 什么也不做 | `addPlant`、`addHeap`、`discardHeap`，只发事件 |
| 加气体 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459) | 只加进行动者 | `addBlob`。原版每次都会调用，靠气体自己有没有粒子发射器来判断要不要再建；[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addBlobSprite) 网页版看它是不是已经在行动者里 |
| 加怪物 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478,add:480-485,addMobSprite) | 抛空指针，这时关卡和行动者已经改了 | `addMob`。不看 `isOpen`，总是做完规则再发事件 |
| 重画地图、发现一格 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#updateMap,discoverTile) | 什么也不做 | 同名 |
| 游戏结束、首领被击败 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#gameOver,bossSlain) | 抛空指针；首领那个在英雄死了时什么也不做 | 同名。各发两条事件，先横幅，后声音 |

其余静态方法不放进逻辑的 `GameScene`：水波、闪屏、捡起物品的动画，调用处直接发事件；头顶图标、特效、粒子发射器、飘字是画面自己用的；打开窗口和选格子由 `src/logic/questions.ts` 代替。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ripple,flash,pickUp,add:487-489,effect,spellSprite,emitter,status,show,selectCell,cancelCellSelector,selectItem,ready)

怨灵、蜜蜂淡入，由 `addMob` 的第三个参数写进事件；[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAt:116-119) [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:106-110) 幽灵变成怨灵时还要在这个参数里写明接替谁。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#replace) 矮人王不走这个参数：加进去以后，看得见时另发一条带淡入秒数的 `place` 事件。[CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:190-196)

## CharSprite 的方法

`src/logic/actors/CharSprite.ts` 的每个方法发一条事件，不画图。这里只列和原版不同、或者看名字不容易对上的，其余的同名方法逐个照原版。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#CharSprite:45-45,ch,isMoving,idle,turnTo,place,flash,add,remove,showAlert,hideAlert)

| 网页版 | 原版 | 不同之处 |
|---|---|---|
| `move` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move) | 不调用 `onMotionComplete`，由 `Char.startMove` 接着调用。原版在这里看水面放水波，归画面 |
| `interruptMotion` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#interruptMotion,motion,onComplete) | 只把移动的等待编号作废 |
| `attack` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#attack:160-163,attack:165-169,animCallback) | 两个重载合成一个。给了后续函数时只执行它，和原版一样 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:415-435) |
| `operate`、`operateWithoutWaiting` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#operate) | 主动搜索用后一个，原因见[不等的地方](logic-to-view-calls.md#不等的地方) |
| `zap` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#zap) [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap) [ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java#zap) | 后两种怪物给后续函数，击中以后执行 |
| `jump` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#jump,jumpCallback) | |
| `slide` | `Pushing`、`Swap` 的动画 | |
| `read`、`updateArmor`、`sprint` | [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#read,updateArmor,sprint) | 护甲等级由调用方传，原版自己去读 |
| `pumpUp` | [GooSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GooSprite.java#pumpUp) | |
| `show` | 直接给 `visible` 赋值 | 只有英雄用 |
| `die`、`vanish`、`fall` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#die) `killAndErase` [MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#fall) | |
| `showStatus` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#showStatus) | 颜色写成五种名字 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#DEFAULT,POSITIVE,NEGATIVE,WARNING,NEUTRAL) |
| `burst`、`start` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#emitter,centerEmitter) 后面接的 `burst`、`start` | 粒子用名字表示 |
| `splash` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#burst,blood) | 改了名字，因为 `burst` 给了粒子 |
| `rays` | [Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#Flare,color,show) | 原版各处自己造 `Flare` 挂到精灵上；事件传光线数、颜色和是否叠加发光；半径 32 和持续 2 秒各处相同，不传 |
| `spellIcon` | [SpellSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/SpellSprite.java#show) | 图标写成四种名字 |
| `enchanting` | [Enchanting.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Enchanting.java#show) | 传物品的外观 |
| `deathRay` | [DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay) | 只传终点格子，起点由画面取精灵的中心 |
| `bloodBurstA` | [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#bloodBurstA) | 传攻击者的 sprite，不传坐标；血量上限在发出时读 |

原版连接精灵和角色时，会放到角色的格子上、随机朝向、补上已有的持续效果。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#link) 网页版在 `charAdded` 事件里带上格子和持续效果，朝向由画面随机。
