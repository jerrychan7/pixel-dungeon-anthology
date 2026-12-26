# 游戏逻辑怎样调用画面、界面和平台

本文横着看原版的全部规则代码，回答三个问题：它们对画面、界面和平台做了哪几类调用；哪些调用要等画面放完才能继续；网页版用哪一组对外接口代替。规则代码的范围和「对外接口」的意思见[架构骨架](../../architecture/boundaries.md)。各个类自己的行为写在各自的调研文档里，这里只写跨类共用的约定。

本文用到两个固定说法：

- **等待编号**：一个数字。逻辑发出一条要等画面放完才能继续的事件时，把它写进事件；画面放完以后，把同一个数字交还给逻辑。
- **角色编号**：一个数字，指一个角色。每个角色出现在画面上时由逻辑用计数器发一个，同一次运行里不重复使用，不写进存档。

## 原版没有单独的行动线程

- 1.9.1 的规则代码和画图代码在同一个线程里轮流运行。每画一帧，引擎先更新，再画图。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:199-209) 更新时先处理攒下来的触摸和按键，再更新场景。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update:289-303) 地牢场景先更新全部精灵、特效和窗口，然后调用 `Actor.process()` 推进回合。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:348-352) 这是 `Actor.process()` 唯一的调用处。给行动单开线程是破碎的像素地牢（Shattered Pixel Dungeon）这类变体的做法，[GameScene.java](/pd.ignore/shattered-pixel-dungeon/core/src/main/java/com/shatteredpixel/shatteredpixeldungeon/scenes/GameScene.java#L881-L895) 移植原版时不要照搬那一套等待和唤醒。
- 安卓的界面线程做这几件和规则有关的事：把触摸和按键放进列表；[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onTouch:156-158,onKeyDown:171-173) 切到后台时存档；[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onPause:133-135) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 退出时保存徽章。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDestroy:147-147) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#destroy:327-327) 场景的 `pause` 和 `update` 都加了锁，[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause,update) 但处理触摸和按键在场景的 `update` 之外，不持有这把锁，[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update:292-302) 所以原版有可能在英雄正执行一次点击时存档。网页版只有一个线程，一段规则代码跑完之前不会插进别的代码，没有这个问题。
- 过场页另开一个线程读写存档、生成关卡，这时地牢场景已经销毁，没有回合在推进。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:110-160)

所以网页版的单线程和原版的结构本来就一样，不需要把规则代码改成异步函数。

## 回合怎样停下，怎样继续

### 停下和继续只靠一个变量

- `Actor.current` 是正在行动的那一个。它不是 `null` 时，`process()` 直接返回，整个世界停住。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#current,process:166-168)
- `act()` 返回 `true` 表示行动已经结束，循环接着选下一个；返回 `false` 时循环退出，`current` 仍然指着它，下一帧起世界一直停着。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:199-208)
- 继续的办法只有一个：对停住的那一个调用 `next()`，把 `current` 清空。对别的行动者调用没有作用。下一次 `process()` 再接着选。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#next)
- `act()` 返回 `false` 有四种情况，看有没有人调用过 `next()`：

  | 情况 | `current` | 怎样继续 |
  |---|---|---|
  | 等玩家，英雄的 `ready` 是 `true`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:397-398,ready:465-471) | 还是英雄 | 玩家给出行动 |
  | 等画面，`ready` 是 `false`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#busy) | 还是停住的那一个 | 画面放完，回调里调用 `next()` |
  | 这次行动已经做完，`act()` 里面调用过 `next()`：英雄麻痹、休息、捡到东西、和蜜蜂或镜像换位。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:375-381,act:391-393,actPickUp:575-602,actInteract:508-511) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp:112-112) | 已经是 `null` | 不用等，下一帧的 `process()` 照常选下一个 |
  | 等着换场景：上下楼、通关。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend:716-719,actAscend:755-759,actAscend:741-743) | 还是英雄 | 没有人调用 `next()`，换场景以后重新开始 |

- 回调发生在更新精灵和特效的时候，早于同一帧的 `process()`。因此一段动画放完的那一帧，后面的行动者就开始行动。

### 走路不停，下一次轮到自己时才停

- 走一步时，精灵的 `move` 开始位移动画，把 `isMoving` 设成 `true`，然后**马上**调用 `onMotionComplete()`，不等动画放完。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move:136-152) 这个方法名会误导人：它不是动画结束的通知，里面调用的 `next()` 让回合立刻继续，所以英雄和怪物的走路动画是同时放的。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onMotionComplete)
- 动画放完时只把 `isMoving` 改回 `false`。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:405-411) `process()` 选中一个精灵还在移动的角色时，把 `current` 清空并退出，下一帧重新选。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:192-197)
- 英雄的 `onMotionComplete()` 还会更新视野、顺带搜索暗门。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onMotionComplete) 它在 `spend` 之前运行，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:946-951) 移植时要在发出移动事件以后同步调用，不能放到动画结束时；这两步写在 `Char.startMove` 里，见[角色的 sprite](../../architecture/logic-core.md#角色的-sprite)。
- 有两类地方先调用精灵的 `move`、后调用角色的 `move`，先后不能调换，理由不同：
  - 英雄和蜜蜂、镜像换位：英雄的 `onMotionComplete()` 在他的位置改变之前运行，更新视野和搜索用的还是旧位置。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact:127-136) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact:127-136)
  - 天狗跳开：精灵的 `move` 要用旧位置决定朝向，随后的 `move` 才改位置、踩格子。[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump:159-160) 天狗不更新视野，和上一条无关。
- 天狗的精灵不做位移动画：直接放到终点，再放一次跑步动作，这个动作放完才清掉 `isMoving`。[TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#move,onComplete) 跑步动作放到一半被别的动作顶掉，例如被催眠时切回站立，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:400-402) `isMoving` 就一直是 `true`，下一次轮到天狗时世界停住。这是原版的问题；网页版规定被顶掉的动画也要交还编号，所以不会发生，这是有意的差别。

### 全部要等的地方

规则代码对画面的等待都在下表里。「放完以后做什么」一列是等待结束时才执行的规则。

| 等什么 | 原版位置 | 放完以后做什么 |
|---|---|---|
| 英雄近战 | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack:777-780) | 结算攻击、清空 `curAction`、解除隐身、`next()`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete) |
| 怪物攻击，怪物所在格看得见时 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:272-282) | 结算攻击、`next()`。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#onAttackComplete) |
| 邪眼的射线，射线经过的格子看得见时 | [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack:105-111) | 同上，但 `attack` 对射线上每个角色都结算。 |
| 豺狼人萨满的闪电 | [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:87-118) | 只有 `next()`；伤害在放闪电之前就算完了。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#call) 不相邻时总会放动画并等待，[原因见后面](#容易写错的地方)。 |
| 术士的暗影弹 | [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#doAttack:86-93) | 花时间、结算、`next()`。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#onZapComplete) 不相邻时也总会等，原因相同。 |
| 软泥怪跳跃 | [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-138) | 移动到落点，再发起一次普通攻击，通常会接着等攻击动画。落点会被踩两次：`move` 里一次，后面又直接调用一次。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#move) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:128-129) |
| 战士护甲的跳跃 | [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper) | 移动、踩格子、更新视野、麻痹周围、花时间并 `next()`。 |
| 开锁、开箱 | [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock:683-686,actOpenChest:645-646) | 用掉钥匙、改地形或打开箱子、`next()`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) |
| 喝药水、吃东西、用露珠瓶、种种子、点火把、配重石、护甲工具包、精通之书、法师护甲、设信标 | [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#drink:185-191) [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute:82-87) [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute:103-107) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute:133-137) [Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#execute:56-59) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply:98-102) [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade:86-104) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:131-136) [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial:70-72) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:122-125) [PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#execute:57-65) | 效果在放动画之前已经生效，放完只清空 `curAction` 并 `next()`。 |
| 读卷轴 | [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#readAnimation) [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:112-114) | 同上一行。阅读动作自带回调。[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#read) |
| 用镐子挖矿 | [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:97-126) | 改地形、拿黑金、扣饱食度，最后调用 `onOperateComplete()`。背包装得下时，拿黑金会先 `spendAndNext`，再花一份捡东西的时间。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:111-116) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp:107-113) |
| 投掷物飞行 | [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577) | 从背包取出一个、执行落地效果、花时间并 `next()`。 |
| 法杖的光弹 | [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#zapper:435-441) | 执行法杖效果、扣充能、花时间并 `next()`。 |
| 闪电法杖 | [WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#fx) | 同上；伤害在放闪电之前就算完了。 |
| 女猎手护甲的一圈飞刀 | [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:58-87) | 每把飞到就结算一次攻击；最后一把飞到时才花时间并 `next()`。 |
| 推开一个角色 | [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act) | 移走自己、`next()`。位置在推之前已经改好。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#update) |
| 交换位置 | [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap:42-52,act) | 两个精灵都到位以后才交换位置、踩格子、更新视野。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish) |

分解法杖看起来在等，其实不等：它放出射线后自己马上调用回调。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#fx)

### 不等的地方

- 飘字、粒子、声音、震屏、闪光、死亡动画、淡入淡出、横幅都不等。放的同时规则继续往下算。
- 回旋镖飞回来不等，物品在动画开始时就已经回到手里，传进去的回调是 `null`。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:87-96)
- 投掷和用法杖时英雄的抬手动作不等，等的是飞行物。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:546-547) 摔碎蜂蜜罐也只放动作不等。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#execute:58-62)
- 主动搜索放了操作动作，但随即花时间并 `next()`，不等它放完。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1372-1381) 摔蜂蜜罐的抬手动作一样。没有别人的动画占着回合时，同一帧里就会再次轮到英雄，切回站立，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:466-466) 所以这个动作往往一帧也看不到。网页版的画面照事件的先后执行，后来的动作顶掉前面的，不为了让它看得见而延长。
- 有别人的动画占着回合时，搜索的动作能放完，这时原版仍会触发 `onOperateComplete()`，清空 `curAction`，或者把当时的 `curAction` 当成开锁、开箱来完成。平时 `curAction` 这时是 `null`，看不出影响；期间点过继续按钮，它就不是 `null` 了。网页版放完不通知逻辑，没有这个影响。

### 回调里读的是当时的状态

等待期间玩家还能做这几件影响规则的事：

- **点画面。** 英雄没有准备好时，点击变成取消，`curAction` 和休息状态被清掉。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select:56-67) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel) 由此有一个看得见的结果：开锁或开箱的动画放到一半时点一下画面，放完以后门没开、钥匙还在，时间已经花掉，因为 `onOperateComplete()` 要看 `curAction` 才知道做什么。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete:1264-1290)
- **点继续按钮。** 它只看有没有上次被打断的事，不看英雄有没有准备好，直接调用 `act()`。[ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#update:55-55,onClick) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resume) 英雄因此能在别人的回合里多动一次。这是原版的问题；网页版在英雄没准备好时忽略它，是有意的差别。
- **在开着的交易窗口里再卖一件。** 每卖一件都会让英雄再花一次时间。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell)

移植时回调要在运行的那一刻读 `curAction`，不能在开始等待时先存下来。

### 世界停住的几个例外

- **弹窗自己不会让世界停住。** 弹窗时世界不动，只是因为英雄正等着输入，`current` 还是英雄。卖东西时，成交会让英雄花掉一回合，同时又打开选物品的窗口，[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell:206-206,hide) 这时窗口开着，怪物照样行动。
- **英雄死后世界不停。** 死亡时英雄已经从行动者里移走，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy) 循环每次只让一个行动者行动就退出，并清空 `current`，下一帧再来一个。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:199-203) 所以死后怪物继续活动，每帧最多一个。
- **切换场景不是马上发生的。** `switchScene` 只记下请求，下一帧开头才换。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#switchScene:247-250,step:256-269) 英雄掉进深坑时，这一次 `process()` 剩下的循环照常跑完，别的怪物可能还会行动。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:71-80) 换过去以后旧场景的回调不会再来，`current` 由 `Actor.init()` 清空。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init:147-147)

### 存档时正在等的动作会丢

切到后台可能发生在任何两帧之间。原版不等动画放完，直接存，也不保存「正在等什么」。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:432-438) 结果由等待前后各做了什么决定：近战已经花了时间，但伤害没有结算；投掷物还在背包里，时间也没花；卷轴和药水已经生效；换位的两个角色还在原位。网页版照样处理，等待编号和它对应的后续规则都不写进存档。

## 网页版怎样停下和继续

推荐的做法：**保留 `current`、`act()` 的返回值和 `next()`，后续规则存在逻辑自己手里，用等待编号和画面对上。**

1. 逻辑要等画面时，把「放完以后做什么」存进自己的一张表，键是新发的等待编号；再发出带这个编号的事件；然后让 `act()` 返回 `false`。
2. 画面放完动画，调用逻辑的 `finish(编号)`。逻辑从表里取出对应的后续规则，删掉这一条，执行它。编号不在表里时什么也不做，所以交还两次不会出错。
3. 每一帧的先后和原版相同：先处理输入，再更新动画并交还编号，最后调用一次 `process()`。
4. 移动也带等待编号，但逻辑不停，对应的后续规则是空的。逻辑记住每个角色最近一次移动的编号，不记「是否在移动」。`process()` 要判断时，看这个编号还在不在等待表里，代替读 `isMoving`。英雄换层以后还是同一个对象，要是给他记一个真假值，换层时动画没放完，这个值就永远不会改回来，回合会一直停住；按表查，表清空了就等于没有在移动。被新移动顶掉的旧编号交还时，不影响新的那个，和原版一样。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:405-411)
5. 离开一层时，等待表和问题表一起清空，里面的后续规则不执行。等待编号和问题编号在同一次页面运行里只增不减，清表也不从头数，所以旧画面晚到的编号不会碰上新的。完整步骤见[离开和进入一层](#离开和进入一层)。

理由：

- 规则执行的先后和原版逐条相同，对照 Java 时能一行一行对上。
- 函数留在逻辑内部，跨出边界的只有数字，符合架构骨架「不传函数」的规定。
- 不用 `async`/`await`。`act()` 改成异步以后，所有怪物、物品、陷阱的方法都要跟着改；后续规则会在动画更新之后的某个微任务（microtask，浏览器在当前代码跑完后立刻执行的小段任务）里执行，和 `process()` 的先后不再由代码顺序决定；忘写一个 `await` 时程序不报错，只是次序错了。
- 不采用「先把结果全部算完，再让画面补放」。那样画面读到的是未来的状态，而且上一节说的「等待期间可以取消开锁」做不出来。

画面和测试用的假画面都要遵守：

- 什么时候能调用 `GameInput`、编号最早什么时候交还、必须交还一次，这三条规则写在[要等画面放完的地方](../../architecture/logic-core.md#要等画面放完的地方)，下面只补充原因和细节。
- **编号不能提前交还。** 在 `process()` 里发出的，等这一次 `process()` 返回以后；在别处发出的，例如在 `finish`、`answer`、`tapCell` 里，等下一次 `process()` 返回以后。原因有两个：
  - 交换位置的动画在构造时就开始，而它要等到下一次被选中才成为 `current`。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap:42-52) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:66-67) 提前交还，两个角色会在法杖的回合还没结束时换位，`next()` 也落空。
  - 怪物攻击时先发动作、后花时间，结算在这之后。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:274-280) 当场交还，结算会跑到花时间前面。
- **每个编号最终都要交还一次。** 角色看不见、动画被别的动画顶掉、角色已经移除，都要交还。原版在动画被顶掉时回调不会来，世界可能永远停住；网页版不保留这一点。
- **角色麻痹或冰冻时，正在等的攻击、操作、阅读动作马上算放完。** 原版精灵暂停时，每帧都当作当前这段帧动画已放完。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#update:321-323) 只有帧动画这样；移动、跳跃、推开、换位和飞行物由另外的对象推动，照常放完。[Tweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Tweener.java#update) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#update) [MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#onComplete) 蝎子、燃烧之拳的远程攻击只有抬手部分马上结束，随后的飞镖和暗影弹照常飞，击中才交还。[ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#onComplete) [BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#onComplete) 天狗的移动是例外：它是一段帧动画，暂停时马上算放完。[TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#move,onComplete)

## 每一类调用

下面按意图分类。「看得见才放」指这个判断在画面里做：飘字、溅血、头顶图标都由精灵自己看 `visible`，规则代码不判断。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#showStatus:120-120,burst:230-230,bloodBurstA:236-236) [SpellSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/SpellSprite.java#show:120-122) 规则代码自己写了 `Dungeon.visible` 判断的地方，判断留在逻辑里。

画面怎样判断怪物看不看得见：要用的时候现读。读逻辑里这个角色现在的格子，再查 `Dungeon.visible`；不另外存一份，也不用事件里的格子去推。英雄除外，他除了被 `shown` 事件藏起来以外总是可见。两个容易出错的情况：

- 软泥怪跳跃落地时，逻辑直接改位置，没有新的位置事件。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-132) 画面要是记着起跳的格子，落地以后的飘字和溅血就判断错了。
- 镜像卷轴先把镜像加进场景，再放到目标格，加进去的时候格子还是默认的 0。[ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:56-59) 收到「角色出现」时算出来是看不见，不能就此定下来，紧接着的 `place` 以后要重新判断。

### 角色的动作

- 要等的动作见[上表](#全部要等的地方)。攻击有两种写法：放完触发 `onAttackComplete()`，或者另给回调，后者只有挖矿一处。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#attack:160-163,attack:165-169) 给了回调时只执行回调，不再触发默认的那个。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:417-434)
- 「攻击放完」由各个精灵自己定：蝎子和天狗远程攻击时，飞镖飞到才算；燃烧之拳放完动作以后还要等暗影弹。[ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#attack,onComplete) [TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#attack) [BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#onComplete) 逻辑只说「攻击某一格」，飞行物由画面决定，画面在真正击中时交还编号。萨满、术士的 `zap` 同理。[ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java#zap) [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap)
- 回到站立：英雄准备好时、睡着时、软泥怪放弃蓄力时。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:466-466) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:400-402) [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:147-147)
- 转身只改朝向：和 NPC（Non-Player Character，非玩家角色）说话、店主每回合面向英雄、宝箱怪现身。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract:509-509) [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act:43-43) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:162-162)
- 直接放到某一格：看不见的怪物走路、传送。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite:191-191) [WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#onZap:63-65) [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#L64-L65) 出现在某一格时先中断移动动画。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:62-73)
- 消失有三种：放死亡动画、立刻消失、掉进深坑。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#die:295-295) [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee:68-68) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)
- 特殊的动作：软泥怪蓄力；怪物头上的警觉标记；英雄换护甲后换图；自由奔跑者走路变快。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:164-164) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#notice,act:139-139) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#L106-L106) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#L129-L129) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#speed:339-339) 最后一处写在 `return` 里，但 `sprint` 只是把参数原样返回，[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#sprint) 速度由规则自己算，不依赖画面。
- 只有英雄会被直接藏起来：闪现法杖飞行途中，掉下深坑摔死时。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#fx,onZap:48-48) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:82-82)

### 角色身上持续的状态

燃烧、漂浮、隐身、麻痹、冰冻、发光六种，在增益加上和去掉时开关。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#State) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:374-415,remove:424-434) 发光只有英雄用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1112-1114,remove:1124-1126) 角色出现在画面上时，按身上已有的增益补开一遍。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#updateSpriteState) 隐身的画面效果写在药水类里，由精灵反过来调用，归画面。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#melt) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add:265-267)

### 飘字

- 写法是颜色加文字，文字可以带格式参数。颜色只有五种。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#DEFAULT,POSITIVE,NEGATIVE,WARNING,NEUTRAL) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#showStatus)
- 代表：伤害数字，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:276-281) 闪避，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:197-198) 获得增益，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:356-416) 经验，[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:347-347) 回血，[Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#L55-L56) 金币。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#L68-L72)
- 逻辑先填好格式再发。`"+5"` 这类直接拼好的文字没有参数，不经过格式化。

### 粒子和特效

位置有这几种写法：

- 一格的范围、中心、下边缘。[CellEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CellEmitter.java#get,center,bottom)
- 角色的范围或中心。范围跟着精灵走，中心在发出时就定死。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#emitter,centerEmitter) [Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#pos:70-72,emit:117-129)
- 角色头顶，写成中心再上移 16 个像素。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:312-322) [ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#L37-L37)

发射方式有两种：`burst` 一次放出若干个，`start` 按间隔放够若干个。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#burst,start) 不停放的 `pour` 只用在气体上。粒子用名字表示，长什么样、往哪飞由画面查表。

特殊的几种单独一类事件：

- 溅开的液滴：颜色和个数，方向默认朝上。[Splash.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Splash.java#at:29-31,at:33-46,at:48-61) 流血时方向更窄，颜色是角色血的颜色。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act:70-73) 药水的颜色从图片里取一个像素，[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#splash) [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#pick) 事件里只写物品图编号，由画面取色。
- 挨打溅血：方向是从攻击者指向挨打者，个数由伤害和生命上限算出，在画面里算。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:164-165) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#bloodBurstA)
- 伤口：角色所在的格或指定的格。[Wound.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Wound.java#hit:61-63,hit:72-74) [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#L36-L38)
- 光芒：光线条数、颜色、是否叠加变亮；半径和时长在全部调用处都一样。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1147-1147) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon:184-184) [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#L44-L44) 有一处放在格子上，其余都在角色上。[SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#sacrifice:118-118)
- 头顶图标、附魔、鉴定、损坏、搜索过的格子。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:139-139) [ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#L56-L57) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:50-50) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:314-322) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1341-1343)
- 闪电：一串格子。规则代码反复使用同一个数组，[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:86-86,points) 发事件时要复制有效的那一段。陷阱一次放两道交叉的，第一道的数组随后被改写。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:55-63) 原版靠构造时复制坐标避开了这个问题。[Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning:59-67)
- 射线：从角色中心到一格。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#fx:103-104)

闪电、射线、着火、金币落地的声音写在画面的类里，逻辑不再另发。[Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning:87-87) [DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay:51-51) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add:257-259) [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop:124-127)

### 飞行物

- 物品飞行：起点、终点、物品的图和发光。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577) 飞刀用一个临时造的物品只为取图，改成直接从内容数据取。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:56-56)
- 魔法光弹：起点、终点、种类。规则代码每根法杖用一种。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#fx) [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#L76-L77) [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#L97-L98)

### 淡入、替换和位移

- 新角色淡入：幽灵、蜜蜂、矮人王。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAt:116-119) [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:106-110) [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#press:190-196) 写成「角色出现」事件的一个字段。
- 幽灵变成怨灵：旧角色淡出，新角色淡入并沿用旧角色的朝向。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#replace)
- 隐藏的物品堆被发现时淡入。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:133-136)
- 推开和交换位置见[搬到逻辑里的规则](#混在画面和界面里的规则要搬进逻辑)。

### 地图

- 重画一格、重画整张、旧地形渐隐、水波。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#updateMap:523-527,updateMap:529-533,discoverTile,ripple) 旧地形渐隐要带旧编号，因为发现暗门时先放渐隐、后改地图。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1347-1353) 别处先改地图、后放渐隐。[ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead:59-63)
- 视野变了。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:608-613) 画面随之更新迷雾和每个怪物是否可见。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve)
- 开场时关卡放哪些水流、火把、烟雾，由每种关卡的 `addVisuals` 决定。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#addVisuals) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#addVisuals:152-155,addVisuals:157-163) 它只读地图，不影响规则，连同关卡类里嵌套的粒子类一起归画面，按关卡种类查。

### 物品堆、植物、气体

- 物品堆：出现、换图、弹一下、消失。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:569-591) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp:153-158,open:140-144,destroy:355-362) 弹一下可以带来源格，表示从那里飞过来。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop:113-128,drop:130-144) 掉进深坑的物品不进物品堆列表，只放坠落动画。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-576) 原版先通知画面、再把物品放进堆里，放的时候再换一次图；[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:577-591) 新建的堆在通知时还是空的，取不到图。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#image:81-84) 网页版改成先放物品，再发 `heapAdded` 或 `itemFell`，然后才踩格子，一条事件就带着正确的图，规则结果不变。
- 弹一下之前物品堆可能已经空了，例如种子落进炼金锅被煮掉。原版在精灵里判断并忽略，[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop:115-117) 网页版在发事件之前判断。
- 植物：出现、消失。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:609-609) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:62-67)
- 气体：每种一份，出现一次以后由画面每帧读浓度。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addBlobSprite) [BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit) 各种气体用什么粒子写在规则类的 `use` 里，[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#use) [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#use) 归画面，按气体种类查表。

### 屏幕和声音

- 震屏：强度和时长。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:159-161) [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#L52-L68) 后一次覆盖前一次，不叠加。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#shake) 雪崩法杖在遍历全图的循环里反复调用，[WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:101-101) 只有最后一次起作用；网页版在循环结束后发一次，强度和时长取最后一次的值。
- 闪屏、首领被击败的横幅、游戏结束的横幅、徽章。[ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:40-40) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#bossSlain,gameOver) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#displayBadge:877-877,validateSupporter:826-826) 首领横幅只在英雄活着时放，这个判断留在逻辑里。
- 声音有三种写法：只给名字，加音量，加左右音量和速度。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#play:113-115,play:117-119,play:121-127) 规则代码里左右音量总是相同，只传一个。速度有时是随机的。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:153-155) 幽灵的构造函数会预先加载声音，[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost:67-71) 归画面启动时统一加载。

### 告诉界面更新

- 快捷栏内容变了、英雄的增益变了、捡起物品时的动画。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#updateQuickslot) [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#L98-L98) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp:110-111)
- 当前目标：投掷和用法杖时可能是 `null`，[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:551-552) 近战击中时是攻击对象。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete:1251-1251)
- 英雄回合开始时，攻击按钮重新挑目标。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#act:383-384) 挑的时候用到随机数，[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#checkEnemies:96-103) 归界面，用界面自己的随机数。
- 文字日志用 `GLog.update`，见[文字日志调研](log-and-text.md)，不再走别的接口。

### 请玩家选

- 选一格：给出提示文字和回调。投掷、用法杖、盗贼护甲、战士护甲四处。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#thrower) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#zapper) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper) 取消时回调收到 `null`。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#cancel)
- 平时点格子也是同一套：没有别的请求时，点击交给英雄处理。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#defaultCellListener) 选完一次以后总是回到平时的状态。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select:59-60) 英雄准备好时也回到平时的状态，这时**直接换掉**正在进行的选格子，不通知它。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#ready:470-470) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ready,selectCell) 用 `GameScene.show` 和 `GameScene.selectItem` 打开的窗口会先取消正在进行的选格子；[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#show,selectItem:597-597) 直接加进场景的窗口不会，例如换戒指的询问和章节开场。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:130-131) [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter) 网页版也照这个区分。
- 选一个物品：给出范围和标题。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem) 代表：卷轴、店主收购、炼金锅。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead:47-47) [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell) [AlchemyPot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/AlchemyPot.java#operate) 哪些物品能选写在窗口里，[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:381-395) 是规则，搬进逻辑。
- 几个选项里选一个：确认喝有害药水、确认跳坑、换下哪个戒指、装备投掷武器。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#execute:131-140,doThrow:165-174) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroJump) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:130-149) [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#doEquip)
- 任务和奖励、店铺交易、铁匠重铸、转职、配重、复活、告示牌。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#interact:124-126) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact:374-376) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:274-276) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actBuy:535-535) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:151-151) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#read) [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#itemSelector) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1161-1162) [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#L78-L85)
- **关掉窗口也是一种回答。** 按返回键或点窗口外面都走 `onBackPressed`。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#Window:56-66) 大多数窗口关掉就算了，下面几处不同：
  - 铁匠第一次说话的窗口没有按钮，关掉它才接下任务并拿到镐子。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:88-105)
  - 卷轴选物品时关掉：卷轴原本就认识，就放回背包；因为这次使用才认出来，就再问一次是否浪费掉，这次不能用返回键关。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#itemSelector,confirmCancelation)
  - 复活窗口不能关。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#onBackPressed)
  - 卖东西的交易窗口不管怎样关，成交、点「算了」还是返回键，都会重新打开选物品的窗口。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide)
- 接下幽灵的诅咒任务时，把幽灵换成怨灵以后调用英雄的 `next()`，但不花时间，这样回合重新选一次，英雄仍然排在原来的时间。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#curseQuest)

### 切换场景

- 换层的几种方式连同参数写进过场页的静态字段，再切换。上下楼、坠落、信标返回、复活。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend:716-717,actAscend:755-756) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:73-80) [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute:138-142) [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:67-73)
- 通关离开和看护身符。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:741-743) [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#L82-L83)

### 存文件、时钟、设置、震动

- 文件只有读整份、写整份、删除三种操作。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:412-414,loadLevel:544-546,deleteGame:553-560) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal:218-220) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:85-100) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:85-85) 删除返回有没有删掉，删关卡文件的循环靠它结束。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#deleteGame:556-559) 文件不存在时抛异常，徽章和遗骨把它当成「没有」。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal:224-226) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:94-96)
- 时钟：进关卡时看现在几点，决定是不是夜间；排行榜用时间给文件起名。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:256-256) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:60-60)
- 新开一局时读挑战设置和所选职业，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:101-101,init:142-142) 改成由界面当参数传入。版本号写进存档，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:367-367) 用常量。
- 出错时写安卓日志的只有两处，[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:207-210) [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#L85-L85) 按[技术选型](../../architecture/tech-stack.md)改成抛错。
- **规则代码不调用震动，也不碰背景音乐。** 引擎提供了震动的方法，只有按钮长按时用。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#vibrate) [Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#update)

## 逻辑反过来读画面

规则代码读画面状态的地方，以及网页版改成读什么：

| 读什么 | 原版位置 | 网页版 |
|---|---|---|
| 角色还在移动吗 | [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:192-192) | 角色最近一次移动的等待编号还没交还。 |
| 怪物的精灵看得见吗 | [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite:187-187) | 读 `Dungeon.visible`，取角色现在的格子。精灵的 `visible` 就是照它设的。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:493-495) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve:550-552) |
| 流血的角色看得见吗 | [Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act:70-70) | 逻辑不判断，总是发事件，由画面判断。英雄的精灵除了被藏起来时一直是可见的，不能改成读 `Dungeon.visible`。 |
| 角色有没有精灵 | [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:356-356) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1080-1080) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add:200-200) | 逻辑自己记「上过画面没有」，第一次上画面时设为真，以后不再改回。 |
| 物品堆有没有精灵 | [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#pickUp:156-156,drop:189-189) | 同上；没有时不发事件。 |
| 有没有地牢场景 | [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:461-465,updateMap:529-533) | 生成关卡时逻辑不发事件；进入关卡后画面按关卡现状一次建好。 |
| 旧角色的朝向 | [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#replace:146-146) | 「角色出现」事件写明接替谁，由画面复制朝向。 |
| 物品图上的一个像素 | [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#splash) | 事件写物品图编号。 |
| 复活窗口开着吗 | [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-443) | 逻辑自己记这个问题的编号和死因。存档时如果还没回答，先 `withdraw` 这个问题，再当作真的死了；这一步以后会去掉，见[离开和进入一层](#离开和进入一层)。 |
| 快捷栏放的是什么 | [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#updateQuickslot) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue) | 搬进逻辑，见下一节。 |

「上过画面没有」影响规则：恢复存档时增益逐个加回英雄，这时没有精灵，所以不打日志，也不打断行动；换层以后英雄还留着旧精灵，条件仍然成立。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1080-1115) 不能简化成「现在在不在画面上」。

现读可见性和原版有一处细小差别：角色被推开或被交换以后，原版要等下一次更新视野才刷新精灵是否可见，网页版马上按新格子算。受影响的只是放走路动画还是直接到位、飘字和溅血放不放，规则结果不变。

逻辑拿精灵的位置来计算的地方，都只是为了摆放特效，改成在事件里写格子或角色编号，由画面换算坐标。

## 混在画面和界面里的规则要搬进逻辑

这些代码不能只换成发事件，规则那一半要搬走，漏掉就会改变玩法：

- `GameScene.add` 加怪物时，除了加精灵，还把怪物放进关卡、加进行动者、占住格子；加气体时把气体加进行动者。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459,add:473-478,add:480-485) 逻辑里对应 `src/logic/GameScene.ts` 的 `addMob` 和 `addBlob`；掉进深坑的物品堆用 `discardHeap`，见[GameScene 的规则部分](../../architecture/logic-core.md#gamescene-的规则部分)。
- `Pushing` 和 `Swap` 放在特效包里，但它们是行动者，用负的延迟插到最前面，让世界停住；`Swap` 还改位置、踩格子。[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing:27-27,act) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish) 放进 `src/logic/effects/`，位移动画用 `slide` 事件表示，见[Pushing 和 Swap](../../architecture/logic-core.md#pushing-和-swap)。
- 快捷栏的两个值会写进存档，职业初始化时也会设置。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:258-272,save:274-281,compress) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#L139-L175) 点快捷栏时自动找目标，用到视野和弹道，也是规则。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting)
- 窗口按钮里的规则：领奖、买卖、转职、复活、重铸。[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#sell,sellOne,buy) [WndSadGhost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSadGhost.java#onSelect) [WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#onSelect)
- 过场页里换层、读档、复活的过程，[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,fall,ascend,returnTo,restore,resurrect) 以及地牢场景创建时的坠落伤害、掉下来的物品、层数提示。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:238-316)

反过来，关卡类里的粒子、气体类的 `use`、`Weightstone` 里嵌套的窗口归画面或界面。[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#WndBalance) 增益的图标编号、物品的图编号和发光、怪物用哪个精灵、关卡的贴图名是内容数据，逻辑直接读，不经过对外接口。

## 建议的接口

放在 `src/logic/` 下的一个文件里，由逻辑声明。名字在第一个用到它的单元移植时可以调整，规则不变：只有普通数据，全部只读。

### 事件里用到的数据

```ts
export type WaitId = number;
export type CharRef = number;
export type QuestionId = number;
export type ItemRef = number;

/** 一个数，或者一个范围；范围由画面用自己的随机数取值。count 取两端都含的整数。 */
export type Amount = number | { readonly min: number; readonly max: number };

export type Place =
  | { readonly cell: number; readonly part: 'area' | 'center' | 'bottom' }
  // area 跟着角色走；center、above 取发出事件那一刻的位置
  | { readonly char: CharRef; readonly part: 'area' | 'center' | 'above' };

export interface ItemLook {
  readonly image: number;
  readonly glowing: { readonly color: number; readonly period: number } | null;
}

/** kind 是内容数据里的编号，画面用它查精灵；armorTier 只有英雄和镜像有。 */
export interface CharLook {
  readonly kind: string;
  readonly armorTier?: number;
}

export type CharState =
  | 'burning' | 'levitating' | 'invisible' | 'paralysed' | 'frozen' | 'illuminated';

export type Tone = 'default' | 'positive' | 'negative' | 'warning' | 'neutral';

export type ParticleName =
  // 对应 Speck 的各种类型
  | 'healing' | 'star' | 'light' | 'up' | 'scream' | 'wool' | 'rock' | 'note' | 'heart'
  | 'bubble' | 'steam' | 'coin' | 'discover' | 'evoke' | 'mastery' | 'kit' | 'rattle' | 'dust'
  // 对应 effects.particles 下的各个类
  | 'blast' | 'earth' | 'elmo' | 'energy' | 'flame' | 'leaf' | 'levelLeaf' | 'poisonSplash'
  | 'purpleBurst' | 'sacrificial' | 'shadowCurse' | 'shadowUp' | 'shaft' | 'smoke' | 'snow' | 'spark';

export type MagicName =
  | 'blueLight' | 'coldLight' | 'whiteLight' | 'purpleLight' | 'fire' | 'earth'
  | 'wool' | 'poison' | 'foliage' | 'slowness' | 'force';
```

一次特效用四项描述：放在哪（`Place`）、哪一种（`ParticleName`）、多少个（`count`）、每隔几秒放一个（`interval`，0 表示一次放完）。颜色、速度、寿命、叠加方式都由画面按名字查表，因为原版也是每种粒子写死的。只有溅开的液滴由调用方给颜色，单独一种事件。

### 逻辑发出的事件

```ts
export type GameEvent =
  // 角色出现、消失
  | { readonly kind: 'charAdded'; readonly char: CharRef; readonly look: CharLook; readonly cell: number;
      readonly states: readonly CharState[]; readonly fadeIn?: number; readonly replaces?: CharRef }
  | { readonly kind: 'charRemoved'; readonly char: CharRef; readonly how: 'die' | 'vanish' | 'fall' }
  // 动作。有 wait 的，画面放完以后交还这个编号
  | { readonly kind: 'move'; readonly char: CharRef; readonly from: number; readonly to: number; readonly wait: WaitId }
  | { readonly kind: 'jump'; readonly char: CharRef; readonly from: number; readonly to: number; readonly wait: WaitId }
  | { readonly kind: 'slide'; readonly char: CharRef; readonly from: number; readonly to: number;
      readonly seconds: number; readonly wait: WaitId }
  | { readonly kind: 'act'; readonly char: CharRef; readonly pose: 'attack' | 'zap' | 'operate' | 'read' | 'pumpUp';
      readonly cell: number; readonly wait?: WaitId }
  | { readonly kind: 'place'; readonly char: CharRef; readonly cell: number; readonly fadeIn?: number }
  | { readonly kind: 'turn'; readonly char: CharRef; readonly from: number; readonly to: number }
  | { readonly kind: 'idle'; readonly char: CharRef }
  | { readonly kind: 'shown'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'alert'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'armor'; readonly char: CharRef; readonly tier: number }
  | { readonly kind: 'sprint'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'texture'; readonly char: CharRef; readonly sheet: string }
  | { readonly kind: 'state'; readonly char: CharRef; readonly state: CharState; readonly on: boolean }
  | { readonly kind: 'flash'; readonly char: CharRef }
  | { readonly kind: 'text'; readonly char: CharRef; readonly text: string; readonly tone: Tone }
  // 特效
  | { readonly kind: 'particles'; readonly at: Place; readonly name: ParticleName; readonly count: Amount; readonly interval: number }
  | { readonly kind: 'splash'; readonly at: Place; readonly count: number; readonly narrow?: boolean;
      readonly color: number | { readonly bloodOf: CharRef } | { readonly itemImage: number } }
  | { readonly kind: 'bleed'; readonly char: CharRef; readonly from: CharRef; readonly damage: number; readonly maxHp: number }
  | { readonly kind: 'wound'; readonly cell: number }
  | { readonly kind: 'rays'; readonly at: Place; readonly count: number; readonly color: number; readonly additive: boolean }
  | { readonly kind: 'spellIcon'; readonly char: CharRef; readonly icon: 'food' | 'map' | 'charge' | 'mastery' }
  | { readonly kind: 'enchanting'; readonly char: CharRef; readonly look: ItemLook }
  | { readonly kind: 'identified'; readonly at: Place }
  | { readonly kind: 'broken'; readonly at: Place; readonly shape: 'weapon' | 'armor' | 'ring' | 'wand' }
  | { readonly kind: 'searched'; readonly cell: number }
  | { readonly kind: 'lightning'; readonly cells: readonly number[]; readonly wait?: WaitId }
  | { readonly kind: 'deathRay'; readonly char: CharRef; readonly to: number }
  | { readonly kind: 'missile'; readonly from: number; readonly to: number; readonly look: ItemLook; readonly wait?: WaitId }
  | { readonly kind: 'magic'; readonly name: MagicName; readonly from: number; readonly to: number; readonly wait: WaitId }
  // 地图。cell 不写表示整张
  | { readonly kind: 'mapChanged'; readonly cell?: number }
  | { readonly kind: 'tileDiscovered'; readonly cell: number; readonly oldTile: number }
  | { readonly kind: 'ripple'; readonly cell: number }
  | { readonly kind: 'observed' }
  // 物品堆、植物、气体
  | { readonly kind: 'heapAdded' | 'heapChanged' | 'itemFell'; readonly cell: number; readonly look: ItemLook }
  | { readonly kind: 'heapDropped'; readonly cell: number; readonly from: number; readonly gold: boolean }
  | { readonly kind: 'heapFadeIn'; readonly cell: number; readonly seconds: number }
  | { readonly kind: 'heapRemoved'; readonly cell: number }
  | { readonly kind: 'plantAdded'; readonly cell: number; readonly image: number }
  | { readonly kind: 'plantRemoved'; readonly cell: number }
  /** blob 是气体类的编号，和存档里用的相同 */
  | { readonly kind: 'blobAdded'; readonly blob: string }
  // 屏幕、声音
  | { readonly kind: 'shake'; readonly strength: number; readonly seconds: number }
  | { readonly kind: 'screenFlash'; readonly color: number }
  | { readonly kind: 'bossSlain' }
  | { readonly kind: 'gameOver' }
  | { readonly kind: 'badge'; readonly badge: string }
  // 章节的开场文字；看过没有由逻辑记
  | { readonly kind: 'story'; readonly chapter: number }
  | { readonly kind: 'sound'; readonly name: string; readonly volume?: number; readonly rate?: Amount }
  // 界面
  | { readonly kind: 'pickedUp'; readonly look: ItemLook }
  | { readonly kind: 'quickslotChanged' }
  /** 快捷栏瞄准了谁：在这一格快捷栏和目标身上画准星；null 表示取消瞄准 */
  | { readonly kind: 'aim'; readonly slot: 1 | 2; readonly char: CharRef | null }
  | { readonly kind: 'heroBuffsChanged' }
  | { readonly kind: 'heroTurn' }
  | { readonly kind: 'target'; readonly char: CharRef | null; readonly by: 'attack' | 'item' }
  // 离开地牢场景；换层的参数由逻辑自己保存
  | { readonly kind: 'leave'; readonly to: 'descend' | 'ascend' | 'fall' | 'return' | 'resurrect' | 'surface' }
  /** noText 是真时，护身符页不显示长篇文字 */
  | { readonly kind: 'leave'; readonly to: 'amulet'; readonly noText: boolean };
```

### 请玩家选的问题和回答

```ts
export type BagMode =
  | 'all' | 'unidentified' | 'upgradeable' | 'forSale' | 'weapon' | 'armor' | 'enchantable' | 'wand' | 'seed'
  // 只由界面自己打开的窗口使用，逻辑不拿它提问
  | 'quickslot';

export type Question =
  | { readonly kind: 'cell'; readonly id: QuestionId; readonly prompt: string }
  | { readonly kind: 'item'; readonly id: QuestionId; readonly mode: BagMode; readonly title: string }
  | { readonly kind: 'dialog'; readonly id: QuestionId;
      readonly icon: { readonly char: CharLook } | { readonly item: ItemLook } | null;
      readonly title: string;
      /** 不写是普通标题；交易窗口按物品的等级和损坏情况变色 */
      readonly titleTone?: 'degraded' | 'upgraded' | 'broken';
      readonly text: string;
      readonly options: readonly { readonly label: string; readonly enabled: boolean }[];
      /** 能不能不选就关掉 */
      readonly closable: boolean }
  | { readonly kind: 'reforge'; readonly id: QuestionId; readonly char: CharLook };

/** null 表示没有选就关掉了 */
export type Answer =
  | { readonly cell: number }
  | { readonly option: number }
  | { readonly item: ItemRef }
  | { readonly items: readonly [ItemRef, ItemRef] }
  | null;
```

除了选格子、选物品、铁匠选两件物品，其余窗口都是图标、标题、正文和几个按钮，合用 `dialog`。告示牌和只说话的 NPC 是没有按钮的 `dialog`。图标用外观数据，不用编号：窗口开着时那个角色或物品可能已经没了，而且任务窗口原版也是新造一个精灵来显示。[WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WndQuest:41-41) 标题的三种颜色见交易窗口。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#createDescription:177-183)

先打开哪个背包由界面决定。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem:599-601) 重铸窗口里选物品也是界面自己打开背包，[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith:73-79) 不再向逻辑提问。

### 两边各实现什么

```ts
/** 由画面和界面实现，启动时交给逻辑。 */
export interface GameOutput {
  notify(event: GameEvent): void;
  ask(question: Question): void;
  /** 问题作废：界面收起它，不要再回答 */
  withdraw(question: QuestionId): void;
}

/** 逻辑对外公开的方法，由画面和界面调用。 */
export interface GameInput {
  /** 每帧在动画更新以后调用一次 */
  process(): void;
  finish(wait: WaitId): void;
  answer(question: QuestionId, answer: Answer): void;

  // 玩家的操作。英雄没准备好时，tapCell 等于 cancel；cancel 和 showSecondQuickslot 照常；其余都不做事
  tapCell(cell: number): void;
  cancel(): boolean;
  useItem(item: ItemRef, action: string): void;
  rest(tillHealthy: boolean): void;
  search(): void;
  /** 接着做上次被打断的事 */
  resume(): void;
  setQuickslot(slot: 1 | 2, item: ItemRef): void;
  /** 点一下快捷栏：第一次使用物品并自动找目标，已经瞄准时向目标使用 */
  tapQuickslot(slot: 1 | 2): void;
  /** 显示或收起第二格快捷栏。只改设置，英雄没准备好时也起作用 */
  showSecondQuickslot(shown: boolean): void;

  // 离开和进入一层
  /** 收到 leave 以后，下一帧开头调用 */
  closeLevel(): void;
  /** 按逻辑记下的方式换层；读写存档、生成关卡都在里面，出错时抛错 */
  changeLevel(): void;
  /** 新开一局，代替 changeLevel。challenges 是挑战的标志位；死后马上重来时跳过第一章的故事 */
  startGame(heroClass: HeroClass, challenges: number, skipFirstStory: boolean): void;
  /** 读档，代替 changeLevel；没有存档或者内容坏了时抛错 */
  loadGame(heroClass: HeroClass): void;
  /** 在护身符页选择结束：算通关，删掉存档 */
  endWithAmulet(): void;
  /** 画面按新的一层建好以后调用 */
  enterLevel(): void;
  /** 切到后台时调用。正在问要不要复活时问题留着，不写存档 */
  save(): void;
  /** 从菜单退出时调用，代替 save。正在问要不要复活时当作放弃 */
  saveBeforeQuit(): void;
  /** 走到地面。收到去向是 surface 的 leave 以后，在 closeLevel 之前调用，否则徽章的事件发不出去 */
  reachSurface(): void;
  /** 从排行榜打开一局。会盖掉当前这一局的数据；读不出来时抛错 */
  openRanking(fileName: string): RankingView;
}

/** 给界面查询用，不改变任何东西，什么时候都可以调用。 */
export interface GameQueries {
  /** 这件物品在选物品的窗口里能不能选；编号已经失效时返回 false */
  isSelectable(item: ItemRef, mode: BagMode): boolean;
  /** 两件物品能不能重铸：不能时返回原因，能时返回 null */
  verifyReforge(first: ItemRef, second: ItemRef): string | null;
}
```

约定：

- `notify`、`ask`、`withdraw` 是同步调用。画面收到事件时，逻辑的状态就是原版调用精灵那一刻的状态，画面可以当场读地图和气体浓度。攒起来以后再处理，读到的会是后来的状态。
- 问题和等待编号一样，后续规则存在逻辑的表里，回答过一次就删掉；编号不在表里的回答不起作用。`dialog` 的 `closable` 是 `false` 时，界面不能回答 `null`。
- **同时可以有几个问题。** 界面按收到的先后叠放，每个单独回答，`withdraw` 按编号收起。卖东西时，原版的交易窗口叠在选物品的窗口上面：选中一件以后，先重新打开选物品的窗口，再打开交易窗口。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#itemSelector) 网页版照这个次序提两个问题；交易结束时，逻辑先 `withdraw` 下面那个，再重新问一次。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide)
- **选格子的问题最多一个。** 界面一旦用 `answer` 回答，就自己收起提示。不是界面回答而结束的，逻辑一律发 `withdraw`。各种结束方式如下：

  | 怎样结束 | 后续规则 | 取消瞄准 | `withdraw` |
  |---|---|---|---|
  | 界面回答一格或 `null` | 执行 | 是 | 不发 |
  | 已经瞄准时再点快捷栏，用目标那一格回答。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#handleCell) | 执行 | 是 | 发 |
  | `cancel()`，或者英雄没准备好时的 `tapCell`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel) | 用 `null` 执行 | 是 | 发 |
  | 逻辑要打开原版用 `show`、`selectItem` 打开的窗口。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#show,selectItem:597-597) | 用 `null` 执行 | 是 | 发，然后再 `ask` |
  | 英雄准备好了。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ready) | 不执行 | 是 | 发 |
  | 逻辑又问一次选格子，例如又点了另一格快捷栏。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectCell) | 不执行 | 否 | 发，然后再 `ask` |
- **工具栏的「查看」也是选格子，但由界面自己发起**，逻辑不知道。[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer) 开始查看之前、打开界面自己的窗口之前，界面先用 `null` 回答逻辑正在问的格子。反过来，收到任何 `ask`，或者英雄准备好时的 `idle`，界面就放弃查看。
- **英雄没准备好时怎样处理回答。** 窗口的回答照常处理，因为连着卖东西时英雄本来就没准备好。选格子的回答按取消处理：清掉 `curAction` 和休息状态，再用 `null` 执行后续规则。原版在有东西可清时不取消选格子，提示会留到英雄准备好再消失；网页版界面回答以后已经收起了提示，所以直接结束，对规则没有影响。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select:56-67) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cancel)
- `tapCell` 表示平时点一格，不回答问题。攻击按钮和捡东西的按钮也用它，格子分别是目标的和英雄自己的。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#onClick) [LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#L43-L47)
- 工具栏的按钮在原版也是没准备好就不能点，[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update) 只有继续按钮例外。网页版忽略没准备好时的 `resume()`，是对原版行为的改动，要按 [AGENTS.md](../../../AGENTS.md) 的规定单独提交。
- 能叠放的物品放进快捷栏时存种类，其他的存那一件，由 `setQuickslot` 判断。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onSelect)
- `tapQuickslot` 照原版分两种情况：[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#createChildren:83-89)
  - 这一格还没有瞄准：先找目标，再执行物品的默认动作。上次的目标还活着、看得见、弹道能打到，就用它；否则在看得见的敌人里找第一个弹道能打到的。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting) 找到时发 `aim`。
  - 这一格已经瞄准：相当于点了目标那一格。逻辑正在问格子时，用那一格回答；没有在问时，按平时点格子处理。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#handleCell)
  - 什么时候取消瞄准见上面的表，取消时发 `char` 是 `null` 的 `aim`。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#cancel)
  - 找到的目标不在行动者里时，原版清掉目标，却留着「正在瞄准」，再点一下会抛空指针。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting:214-221,createChildren:83-89) `QuickSlot` 照原版移植，也抛错；`closeLevel()` 清掉目标和瞄准状态，所以不会从上一层带过来。
  - 物品用完了，或者不在英雄身上，不做事。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#enableSlot) 快捷栏是空的时候，由界面打开选物品的窗口，范围是 `quickslot`，选好以后调用 `setQuickslot`。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#onClick)
- 第二格显不显示会影响存档：没有显示时，它的内容不写进存档。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:266-271,save:278-280) 每次建好地牢画面时，第二格里有东西就显示，没有就收起，[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#createChildren:122-123) 网页版在 `enterLevel()` 里照样设一次。逻辑把它存在 `QuickSlot.secondShown`，见[物品基类的调研](items-base.md)；玩家改设置时，界面调用 `showSecondQuickslot`。
- 重铸的回答到了以后，逻辑用同一个方法再检查一次。不合格就不执行，问题保留，等界面重新回答。原版只靠按钮能不能点来保证。[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#itemSelector) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#verify)
- 提问不会让世界停住，理由见[世界停住的几个例外](#世界停住的几个例外)。
- 存取文件的接口 `SaveFiles` 见 [Dungeon 与徽章的调研](dungeon-and-badges.md#存取文件)，这里不另外定。它的方法是同步的，因为规则代码存完就接着做下一件事，切到后台时也来不及等。
- 规则代码照原版写 `ch.sprite.showStatus(…)`，`sprite` 是逻辑自己的 `CharSprite` 类，每个方法发一条事件，见[角色的 sprite](../../architecture/logic-core.md#角色的-sprite)。提问和等待用的函数见[通知画面](../../architecture/logic-core.md#通知画面)。

### 离开和进入一层

三步都写在 `src/logic/LevelChange.ts`，换层的方式和参数也存在那里，`GameInput.ts` 只转调。

1. 逻辑记下换层的方式和参数，发 `leave`。界面收到时**只记下来**，不能当场拆掉地牢画面：这一次 `process()` 剩下的部分照常跑完，还会给旧画面发事件。从这时起玩家的操作和回答都不起作用；第 2 步之前仍然可以存档，存的是离开之前的状态。
2. 下一帧开头，在处理输入和更新动画之前，界面调用 `closeLevel()`，然后拆掉地牢画面，显示过场页。`closeLevel()` 做这些事：
   - 清空等待表和问题表，不执行里面的后续规则；复活问题的编号和死因一起清掉。
   - 清掉快捷栏的目标和瞄准状态。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#destroy)
   - 调用一次 `Badges.saveGlobal`，和原版销毁地牢场景时一样。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#destroy)
   - 停止发事件，并把 `DungeonSaves.playing` 设成假，这以后转到后台不再存档，见[什么时候调用 saveAll](dungeon-and-badges.md#什么时候调用-saveall)。
3. 界面调用 `changeLevel()`、`startGame()`、`loadGame()` 中的一个。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:116-138,descend,fall,ascend,returnTo,restore,resurrect) 抛错时界面显示错误，关掉以后回到选职业的页面。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#update:193-202)
   - 三个方法开头都先调用 `Generator.reset` 和 `Actor.fixTime`，中间各做各的，最后都给英雄和关卡里已有的怪物补上 `CharSprite`，角色编号也在这时发，见[角色的 sprite](../../architecture/logic-core.md#角色的-sprite)。
   - 新开一局按下楼处理。跳过第一章故事，就是先把它记成看过。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:210-216) 读档按「继续」处理。
   - 文字日志存在界面里。新开一局和读档时要清空，[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:216-216,restore:269-269) 由界面在调用这两个方法时自己清。
4. 画面按逻辑的现状一次建好：地图、植物、物品堆、怪物、气体、迷雾、英雄。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:129-204)
5. 界面调用 `enterLevel()`。没有等着结算的换层时抛错。逻辑恢复发事件，再按下面的次序做落地结算。原版把这些写在地牢场景的创建里：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:168-174,create:238-316)
   1. 已经拿到护身符时，每个怪物都朝英雄来。
   2. 按换层的方式处理，上楼和读档没有这一步：
      - 复活：英雄在入口出现，身上放光芒。
      - 信标返回：英雄在原来的格子出现，没有光芒。
      - 坠落：流血、震屏、变残废、受伤，可能当场摔死。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand)
      - 下楼：到了每一章的第一层，而且没看过，就放章节开场。[WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter) 英雄活着，并且不是第 22 层时，检查不杀生的徽章。
   3. 从上一层掉下来的物品逐个落地，药水会摔碎，种子会种下。
   4. 层数和环境的日志。所在层不浅于到过的最深层时，日志写「欢迎」，并放下楼的声音；否则写「欢迎回来」，不放声音。这和是不是第一次到无关：在最深那一层读档、复活、用信标返回也会放。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:291-297)
   5. 清掉记下的换层方式。英雄活着时，把 `DungeonSaves.playing` 设成真，再调用一次 `saveAll`。原版没有这次存档，是有意加的，原因见上面的链接。
      - 英雄这时已经死了，就两件事都不做。坠落摔死时游戏文件已经删掉，不能被这次存档写回来。
      - 标志等到这时才设成真，所以第 3 步到这里之间转到后台，不会存下没有结算的状态。
6. 恢复每帧调用 `process()`。第一次 `process()` 返回之前，玩家的操作仍然不起作用：原版的选格子一开始是关着的，第一次更新以后才按英雄有没有准备好来开关。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#enabled) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:358-358) 这由 `GameInput` 里的一个标志控制，不改 `hero.ready`。窗口的回答从第 5 步起就照常处理，因为落地时就可能问要不要复活。

- **同一次离开可能被要求两次，只换一层。** 战士跳跃、盗贼闪现落进深渊时，如果不在漂浮，`Hero.move` 踩一次格子，技能自己又踩一次，坠落就触发两次。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627) 原版的坠落只是写下换层方式和切换场景的请求，写两次和写一次一样，[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:71-80) 真正加深一层在过场页里，只做一次。网页版照样做：
  - 逻辑只保留一份换层的方式和参数，后写的覆盖先写的；发 `leave` 时不改层数，也不清表。`leave` 会收到两次，坠落的声音也响两次，和原版一样。
  - 界面以最后一次 `leave` 为准，下一帧开头只调用一次 `closeLevel()` 和一次 `changeLevel()`。
  - `closeLevel()` 重复调用没有影响。`changeLevel()` 把记下的换层方式标成「已经换过、等着结算」，留到 `enterLevel()` 用完才清掉；没有记下，或者已经换过，再调用就抛错，不会再掉一层。
- `leave` 的去向是 `surface` 或 `amulet` 时，只做第 1、2 步，不调用 `changeLevel()`。到地面时，算通关和删存档在发 `leave` 之前已经做完。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:741-743) 在护身符页：
  - 选择留下，等于重新读档，调用 `loadGame()`，不是回到原来的画面。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#onBackPressed)
  - 选择结束，调用 `endWithAmulet()`，然后 `noText` 是真时去主菜单，是假时去排行榜。[AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#create:67-74)
- 不是逻辑要求的离开，也要调用 `closeLevel()`。从菜单回主菜单：先 `saveBeforeQuit()`，再 `closeLevel()`，次序不能反，因为 `closeLevel()` 以后不再存档。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:95-105) 死后重新开始，或者去排行榜：直接 `closeLevel()`，重新开始时接着调用 `startGame()`，跳过第一章故事。[WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:71-92)
- `save()` 先调用 `DungeonSaves.saveAll`，再调用 `Badges.saveGlobal`，和原版转到后台时一样。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) `saveAll` 只在英雄活着时存档。`save()` 不清等待表，存完可以接着玩。
- `saveBeforeQuit()` 在正在问要不要复活时作废那个问题，按真的死了处理，然后做 `save()` 做的事。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll) 原版转到后台也这样放弃复活，网页版有意只在从菜单退出时放弃，见[有意和原版不同的地方](dungeon-and-badges.md#有意和原版不同的地方)。

### 不容易只传普通数据的地方

- **回调**：函数留在逻辑的表里，只传编号。
- **指一个角色**：不能借用 `Actor.id()`。它第一次被调用时才分配编号，值取决于当时有哪些角色，还会写进存档；在加入行动者之前分配与否，也决定 `findById` 能不能找到。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#id,add:225-227) 画面多问一次就会改变规则，所以角色编号另外发。
- **指一件物品**：原版直接传对象，物品没有编号。编号怎么发、怎么找回物品，见[物品编号](../../architecture/logic-core.md#物品编号)。`ItemRef` 只用来表示玩家能选的物品，窗口的图标用外观数据。编号失效时，例如卷轴已经烧掉，`useItem` 和 `setQuickslot` 不做事，选物品的回答按 `null` 处理，重铸的回答算不合格。
- **指一堆物品、一株植物**：用格子，因为一格最多一个。气体用种类，因为每种只有一份。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:569-579) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:197-201)
- **能不能选这件物品**：窗口要对每件物品判断。事件只传范围的名字，逻辑公开一个判断方法给界面调用。
- **数组**：事件里的数组要复制，不能把规则还要改的数组传出去。
- **已经移除的角色**：店主逃走以后，攻击的后半段仍然对它溅血。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee:66-68) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:151-165) 画面把移除的角色最后的位置和可见性保留到离开这一层；溅血、飘字照旧放在那里，针对本体的事件忽略。
- **随机**：声音速度和少数粒子个数在规则代码里抽随机数。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:79-79) 改传范围，由画面抽。画面用自己的随机数实例，这样固定逻辑的种子以后，规则结果不随画面变化。

## 用四个流程验证

下面的事件都符合上面的类型，日志不列。角色编号 1 是英雄，2 是对手。

### 近战攻击，打中没打死，怪物还手

1. 玩家点怪物。`tapCell` 走到 `Hero.handle`，定下攻击动作并立刻调用 `act()`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:967-980,handle:1016-1016)
2. 英雄先花时间，再发攻击动作并返回 `false`，世界停住。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack:775-780)
3. 画面放完，`finish(10)`。逻辑结算，`current` 清空。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete)
4. 同一帧的 `process()` 选中怪物。它看得见，也发攻击动作并停住。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack)
5. `finish(11)` 以后怪物结算，下一次 `process()` 轮到英雄，英雄准备好。

```ts
export const meleeAttack: readonly GameEvent[] = [
  { kind: 'heroTurn' },
  { kind: 'act', char: 1, pose: 'attack', cell: 105, wait: 10 },
  // finish(10)
  { kind: 'target', char: 2, by: 'attack' },
  { kind: 'text', char: 2, text: '4', tone: 'negative' },
  { kind: 'sound', name: 'snd_hit.mp3', rate: { min: 0.8, max: 1.25 } },
  { kind: 'bleed', char: 2, from: 1, damage: 4, maxHp: 8 },
  { kind: 'flash', char: 2 },
  // process()
  { kind: 'alert', char: 2, on: false },
  { kind: 'act', char: 2, pose: 'attack', cell: 104, wait: 11 },
  // finish(11)，怪物没打中
  { kind: 'text', char: 1, text: 'dodged', tone: 'neutral' },
  { kind: 'sound', name: 'snd_miss.mp3' },
  // process()，英雄准备好
  { kind: 'heroTurn' },
  { kind: 'idle', char: 1 },
];
```

验证到的点：伤害数字的颜色在扣血以后才判断，生命上限 8、剩 4，不大于一半，所以是 `negative`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:275-280) 打死时，经验飘字、死亡、掉落都发生在命中声和溅血之前，因为它们在 `damage` 里面。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:151-165) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:360-364,destroy:345-349) 对手已经移除，溅血仍要放得出来。

### 投掷一瓶已经认识的毒气药水

1. 界面调用 `useItem(药水, 'THROW')`。有害药水不用确认，直接问一格。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#doThrow) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doThrow)
2. 玩家点一格，`answer(1, { cell: 130 })`。逻辑算出实际落点，抬手、停住、记目标、发飞行物。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:545-577)
3. `finish(20)`。先从背包取出，再摔碎，再放气体，最后花时间。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:573-576) [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter)
4. 药水是落地才扣的，所以飞行途中存档不会丢药水。

```ts
export const throwPotionQuestion: Question = { kind: 'cell', id: 1, prompt: 'Choose direction of throw' };

export const throwPotion: readonly GameEvent[] = [
  { kind: 'act', char: 1, pose: 'zap', cell: 130 },
  { kind: 'sound', name: 'snd_miss.mp3', volume: 0.6, rate: 1.5 },
  { kind: 'target', char: null, by: 'item' },
  { kind: 'missile', from: 104, to: 130, look: { image: 60, glowing: null }, wait: 20 },
  // finish(20)
  { kind: 'quickslotChanged' },
  { kind: 'splash', at: { cell: 130, part: 'center' }, count: 5, color: { itemImage: 60 } },
  { kind: 'sound', name: 'snd_shatter.mp3' },
  { kind: 'blobAdded', blob: 'actors.blobs.ToxicGas' },
];
```

验证到的点：抬手动作没有等待编号，飞行物有。投掷有益药水时先多一个 `dialog`，选「是」以后才问格子。玩家在选格子时取消，回答是 `null`，什么也不发生，也不花时间。

### 使用传送卷轴

1. `useItem(卷轴, 'READ')`。先从背包取出，再执行效果。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute:114-116)
2. 效果全部在动画之前完成：放声音、解除隐身、传送、踩格子、更新视野、写日志、认出卷轴。[ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#doRead,teleportHero:69-73)
3. 花时间、停住、放阅读动作。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#readAnimation) `finish(30)` 只清空 `curAction` 并 `next()`。

```ts
export const readTeleportation: readonly GameEvent[] = [
  { kind: 'quickslotChanged' },
  { kind: 'sound', name: 'snd_read.mp3' },
  // 出现在新位置
  { kind: 'sound', name: 'snd_step.mp3' },
  { kind: 'place', char: 1, cell: 700, fadeIn: 0.4 },
  { kind: 'particles', at: { char: 1, part: 'area' }, name: 'light', count: 3, interval: 0.2 },
  { kind: 'sound', name: 'snd_teleport.mp3' },
  { kind: 'observed' },
  { kind: 'act', char: 1, pose: 'read', cell: 700, wait: 30 },
  // finish(30)
];
```

验证到的点：

- 出现时角色的 `move` 在前、精灵的 `place` 在后，英雄的 `move` 会踩一次格子，传送以后又踩一次。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:62-65) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1237) [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#teleportHero:69-71) 落在门上时开门声会响两次，照原样保留。
- `place` 要中断还没放完的移动。在这里，逻辑同时把这个角色的移动编号从等待表里删掉；画面以后再交还也没有作用。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:62-62) [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#interruptMotion)
- 隐身时不淡入。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:67-70)

### 小恶魔商店关门

店主挨打或者被加上增益时关门。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#damage,add) 点店主是对话，近战打不到，所以用投掷武器触发。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:976-978)

1. 飞镖飞到，`finish(40)`，走到 `Hero.shoot`，再到 `Char.attack`。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#onThrow:58-64)
2. 命中以后 `enemy.damage` 直接变成逃走。逐个物品堆放粒子并销毁，再移除自己，放烟，消失。[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#flee)
3. 回到 `Char.attack` 的后半段，仍然放命中声、溅血、闪白，并写打败的日志。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:153-189)

```ts
export const impShopCloses: readonly GameEvent[] = [
  // finish(40)，先从背包取出飞镖
  { kind: 'quickslotChanged' },
  { kind: 'particles', at: { cell: 300, part: 'area' }, name: 'elmo', count: 4, interval: 0 },
  { kind: 'heapRemoved', cell: 300 },
  { kind: 'particles', at: { cell: 302, part: 'area' }, name: 'elmo', count: 4, interval: 0 },
  { kind: 'heapRemoved', cell: 302 },
  { kind: 'particles', at: { char: 2, part: 'area' }, name: 'wool', count: 15, interval: 0 },
  { kind: 'charRemoved', char: 2, how: 'vanish' },
  { kind: 'sound', name: 'snd_hit.mp3', rate: { min: 0.8, max: 1.25 } },
  { kind: 'bleed', char: 2, from: 1, damage: 3, maxHp: 1 },
  { kind: 'flash', char: 2 },
];
```

验证到的点：

- 溅血发生在移除以后，要靠「画面保留移除的角色最后的位置」才放得出来；闪白没有对象，忽略。
- 普通店主逃走时在自己那一格放粒子，小恶魔在自己身上放烟，两处不能合成一段。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee:68-69)
- 物品堆不看是否可见，总是放粒子；看不见的格子被迷雾盖住，因为粒子层在迷雾下面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:176-189)
- 遍历的同时在删除物品堆，原版遍历的是复制出来的列表。[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#values)

## 容易写错的地方

- 走路动画结束时不要触发 `onMotionComplete()`，它在动画开始时就调用。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#move:151-151)
- 萨满和闪电法杖先算伤害再放闪电，术士和其他法杖先放再算。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:94-116) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#onZapComplete)
- 怪物的普通攻击只看自己的格子，英雄看不见时不等，直接结算并返回 `true`；邪眼看射线经过的格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:272-282) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack:97-111) 萨满和术士的远程攻击读的是 `Level.fieldOfView`，这时它是怪物自己的视野，[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#act) 自己那一格总在里面，所以条件总是成立，**远程攻击总要等**，英雄看不见也一样；写在另一个分支里的「不等」走不到。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:87-87) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#doAttack:86-91)
- 怪物攻击时 `spend` 在发动作之后、等待结束之前；术士在等待结束之后；燃烧之拳远程攻击花两次时间，发动作时一次，结算时又一次。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attack:327-330)[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:274-280) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap:97-98)
- 一次可以有几个等待编号同时没交还，例如一圈飞刀和交换位置，要等最后一个。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:65-68) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:67-69)
- 软泥怪跳跃后的攻击，返回值原版没有用。落点看不见时攻击直接结算，但没有人调用 `next()`，世界会一直停住。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack:125-137) 照原样移植也会停住，修正按 [AGENTS.md](../../../AGENTS.md) 的规定单独提交。
- 换位时先移走自己、`next()`，再交换位置和踩格子。[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:67-93)
