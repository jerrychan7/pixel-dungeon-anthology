# Dungeon 和 Badges 调研

本文覆盖根包的 `Dungeon` 和 `Badges`。`Dungeon` 记录当前这一局：英雄、关卡、层数、金币、哪些格子看得见，以及开局、换层、寻路、胜负、存档。`Badges` 记录获得过哪些徽章。两个类全是静态成员，没有子类，也没有实例。

近两百个文件直接读写 `Dungeon` 的静态字段，所以[「对外提供的接口」](#对外提供的接口)一节是写给定接口的人用的。

## Dungeon 记住哪些东西

| 字段 | 内容 | 存进存档吗 |
|---|---|---|
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#hero,level) | 当前的英雄和关卡，都可能是 `null` | 英雄存在游戏文件里，关卡每层一个文件 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#depth,gold) | 层数和金币 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#challenges) | 开局时选的挑战，每一位代表一项 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#potionOfStrength,scrollsOfUpgrade,scrollsOfEnchantment) | 已经安排生成的力量药水、升级卷轴、附魔卷轴的个数 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#dewVial) | 露水瓶还能不能生成 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#chapters) | 已经看过哪几章的开场故事 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#droppedItems) | 掉进坑里、还没落到下面那层的物品，键是目标层数 | 存 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#visible) | 英雄现在看得见哪些格子 | 不存，换层和读档后重算 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#nightMode) | 现在是不是夜里 | 不存，换层和读档时按钟表重算 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resultDescription) | 死因或者胜利的文字 | 不存，由排行榜写进自己的记录 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#passable) | 寻路用的临时数组，只在类里用 | 不存 |

`Dungeon` 类本身只是这些静态成员的容器。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#Dungeon)

## 开新局

过场页的下楼流程发现 `Dungeon.hero` 是 `null` 时开新局。它先调用 `Actor.fixTime`，再调用 `Dungeon.init`，然后造第一层、切换过去。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend) 选职业页和游戏菜单里的「重新开始」都是先把 `Dungeon.hero` 设成 `null`，再进过场页。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#startNewGame) [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:71-83)

过场页在这之前还调用了 `Generator.reset`，它不在 `init` 里。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:110-138)

`init` 按下面的次序做，后面的步骤依赖前面的：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init)

1. 从设置里读挑战。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:101-101)
2. 清空 `Actor` 的行动列表，给寻路设定地图大小。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:103-105)
3. 随机分配卷轴、药水、法杖、戒指的外观。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:107-110) 必须在造任何物品之前：这几类物品的构造函数要查外观。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#Scroll) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#Potion)
4. 统计和日志清零。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:112-113)
5. 层数、金币、掉落物品、三个计数、露水瓶、章节恢复初值。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:115-125)
6. 四个任务清零。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:127-130)
7. 打乱特殊房间的次序。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:132-132) 它在上一局留下的次序上继续打乱，不是从固定的次序开始。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#shuffleTypes)
8. 清空快捷栏。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:134-135)
9. 造英雄，先赋给 `Dungeon.hero`，再挂上回血和饥饿。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:137-138) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#live)
10. 重置徽章。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:140-140) 必须在下一步之前：发初始物品时要查有没有解锁精通之书，鉴定初始药水、卷轴时会判定徽章。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero:106-108) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#setKnown)
11. 按选职业页选中的职业发初始物品。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:142-142) 物品通过 `Dungeon.hero` 找到背包，所以第 9 步要先赋值。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:201-203)

`init` 不重置 `level`、`visible`、`nightMode`、`resultDescription`。前两个由随后的 `newLevel` 处理，`nightMode` 由 `switchLevel` 重算，`resultDescription` 留着上一局的值。别的类里还有不清掉的，见[「开新局不会重置的静态状态」](#开新局不会重置的静态状态)。

## 换层

### 造新的一层

`newLevel` 先把 `Dungeon.level` 设成 `null`，清空行动列表，再把层数加一。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:149-154) 之后：

- 到了从没到过的深度时，更新最深层数，并把「上一层没有杀怪」的资格记成「不杀怪走完一层」。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:155-163)
- 清空 `visible`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:165-165)
- 按层数选关卡的类，造出对象。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:167-222) 超出最后一层时造死胡同关卡，并把最深层数减回去。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:219-221)
- 调用关卡的 `create` 生成地图、怪物、物品。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:224-224)
- 生成完再重设「不杀怪」的资格：头目层没有资格，其他层有。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:226-226)

生成期间 `Dungeon.level` 一直是 `null`，方法里的局部变量 `level` 只在最后返回。关卡代码靠这一点判断是不是正在生成，例如往地上放物品时不触发踩踏。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-595)

### 切换到一层

`switchLevel` 的次序：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel)

1. 当地时间早于 7 点算夜里。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:256-256) 夜里怪物重生更快，杀怪数计入夜间徽章，出去时的画面也不同。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#respawner) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:337-342) [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create:93-93)
2. 设置 `Dungeon.level`，再调用 `Actor.init` 把英雄、怪物、气体加进行动列表。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:258-259) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init)
3. 这一层需要重生怪物时，加进负责重生的行动者。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:261-264) `respawner` 被调用两次，每次造一个新对象，加进去的是第二个。
4. 设置英雄的位置。传进来的位置是 -1 时用出口。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:266-266)
5. 按有没有照明效果算视野距离。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:268-269)
6. 更新视野。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:271-271)

第 2 步把英雄登记到格子上时，用的是英雄在上一层的位置；第 4 步改位置时没有重新登记。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:233-240) 要等下一次 `Actor.process` 才会重新登记所有角色。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:176-188) 这中间用 `Actor.findChar` 查到的英雄位置是旧的，而游戏画面创建时正好在这期间挑空格子放掉下来的物品。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287)

### 重置一层

`resetLevel` 只用在非头目层复活：清空行动列表和 `visible`，让关卡重置怪物，再切换到同一层的入口。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#resetLevel) 头目层复活是先把层数减一，再造一个新的。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect)

### 各种换层怎么调用

都在过场页的后台线程里做：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:110-160)

| 情况 | 做法 |
|---|---|
| 下楼 | 存当前层，然后造新层或者读旧层，落在入口。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend) |
| 掉进坑里 | 同上，落在随机格子或者坑底房间。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#fall) |
| 上楼 | 存当前层，读上一层，落在出口。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#ascend) |
| 信标返回 | 存当前层，读目标层，落在记下的格子。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#returnTo) |
| 继续游戏 | 读游戏文件，再读那一层，落在存档里的位置。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore) |

开新局、读档、换层都先调用 `Generator.reset` 和 `Actor.fixTime`，再做上表里的事。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:116-116) 网页版把这几种流程写在 `src/logic/LevelChange.ts`，开头这两步和最后补上角色的 `CharSprite` 由它们共用，见[离开和进入一层](logic-to-view-calls.md#离开和进入一层)。原版开新局和读档时还会清空文字日志，[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:216-216) [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#restore:269-269) 这件事由界面做，逻辑不提供入口。

换层只存关卡文件，不存游戏文件。游戏文件只在 `saveAll` 里写，见[「什么时候存」](#什么时候存)。

落点是在调用 `switchLevel` 之前算的。`loadLevel` 不清空 `visible`，所以掉进一个去过的层时，挑随机格子用的是上一层的视野。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#fall:236-243) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#randomRespawnCell)

## 和层数有关的规则

- `shopOnLevel` 判断这一层有没有商店，`bossLevel` 判断是不是头目层；后者不带参数时用当前层数，带参数时判断给定的层数，关卡生成常用它看下一层。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#shopOnLevel) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#bossLevel:245-247) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#bossLevel:249-251)
- `isChallenged` 判断某一项挑战有没有开。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#isChallenged)
- `posNeeded` 和 `souNeeded` 决定这一层要不要多放一瓶力量药水或者一张升级卷轴：每几层有一个定额，还差得越多、离这几层的末尾越近，概率越大；到了末尾那一层，只要还差，就一定放一个。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#posNeeded) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#souNeeded) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#chance) `soeNeeded` 决定附魔卷轴：已经放过的越少、层数越深，概率越大。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#soeNeeded) 三个都由关卡生成调用，返回真以后由关卡把对应的计数加一。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-174)
- `dropToChasm` 把物品记到下一层的掉落列表里。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#dropToChasm) 到了那一层，游戏画面创建时把它们放到随机格子上：药水摔碎，种子种下，其他的放在地上，然后删掉这个列表。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287)

## 视野

`observe` 让关卡算出英雄的视野，复制进 `visible`，把看得见的格子并进关卡的「去过」数组，再通知画面。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe) 没有关卡时什么也不做。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:604-606)

`Level.fieldOfView` 是所有角色共用的一个数组，每个角色行动时都把它改成自己的视野。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#act) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView) `Dungeon.visible` 是单独的一份，只有英雄的视野会写进去。两个不能合并。

移动、开关门、踩草、烧毁地形、得到或失去和视力有关的效果以后，规则代码都会调用 `observe`。

## 寻路

`findPath` 返回朝目标走的下一格，走不了返回 -1。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath)

- 目标就在旁边时不寻路：没有角色占着，并且能走或者属于「避开」的格子，就返回目标，否则返回 -1。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:620-622) 这里不看角色会不会飞。
- 不在旁边时，会飞的、狂乱的、暴怒的角色可以走「避开」的格子，其他角色只走调用方给的可走格子。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:624-628)
- 看得见的角色占着的格子都当成不能走，看不见的不管。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:630-637)
- 最后交给 `PathFinder.getStep`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:639-639) 起点和终点被标成不能走不影响结果。[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:134-174)

`flee` 返回远离某处的下一格。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#flee) 和 `findPath` 有三处不同：没有「就在旁边」的特例；只有会飞的角色能走「避开」的格子；自己所在的格子恢复成能走。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#flee:645-661)

调用方有三个：一般的怪物传全图可走的格子，食人鱼传水面，英雄传自己去过或者画出来的可走格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getCloser,getFurther) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getCloser,getFurther) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:930-942) 三处传的「看得见」都是 `Level.fieldOfView`，也就是行动者自己的视野，不是 `Dungeon.visible`。

## 死亡和胜利

`fail` 记下死因；英雄身上没有重生十字章时，向排行榜提交一次失败。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail) `win` 鉴定全部随身物品，开了挑战时发挑战徽章，记下文字，提交一次胜利。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#win) 提交时排行榜会调用 `Dungeon.saveGame` 存一份完整的游戏，供以后查看，再判定玩过多少局的徽章。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit)

`win` 有两个调用方：带着护身符走出第一层，和在护身符页选择结束。两处随后都自己删掉存档、切换页面。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:741-743) [AmuletScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/AmuletScene.java#create:67-74)

英雄死亡的次序：

1. `Hero.die` 先试着喝露水瓶；没活过来就看有没有重生十字章。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die)
2. 没有时直接进 `reallyDie`：翻开地图，留下遗骨，更新视野，鉴定物品，把物品撒在周围，显示游戏结束，然后调用死因的 `onDeath`，最后删掉全部存档。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie)
3. `fail` 在哪里调用，看死因有没有实现 `Hero.Doom`。毒、火、饥饿、毒气、摔死实现了，在 `onDeath` 里判定徽章、调用 `fail`，在 `reallyDie` 删掉存档之前。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#Doom) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#onDeath) [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#onDeath) 其余的没有实现，由造成伤害的代码在 `damage` 返回后、发现英雄死了时调用 `fail`，这时存档已经删掉了：出血、粘液、粘滞刻印、炸弹、闪电陷阱、误伤自己的法杖、骷髅爆炸、几种怪物的远程攻击。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act) [Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#act) [Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#act) [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow) [LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap) [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onZap) [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap) [WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#onZap) [Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die) [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attack) 普通攻击打死的也是这样，但还要求这场打斗看得见，并且英雄的 `killerGlyph` 是 `null`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-185)
4. 有十字章时，只删游戏文件、保留关卡文件，弹出窗口问要不要复活。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1159-1164) 选是就复活并回到过场页；选否就先提交失败，再 `reallyDie`。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:64-86)

## 存档

### 文件

每个职业有一套自己的文件：一个游戏文件，每层一个关卡文件。文件名由 `gameFile` 和 `depthFile` 按职业给出，盗贼走默认分支。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#gameFile) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#depthFile) 名字写在常量里，关卡文件的名字里有层数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#RG_GAME_FILE,RG_DEPTH_FILE,WR_GAME_FILE,WR_DEPTH_FILE,MG_GAME_FILE,MG_DEPTH_FILE,RN_GAME_FILE,RN_DEPTH_FILE)

### 写游戏文件

`saveGame` 把下面的东西依次写进一个容器，再写进文件：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame)

- 版本、挑战、英雄、金币、层数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:367-371) 键名见 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#VERSION,CHALLENGES,HERO,GOLD,DEPTH)。
- 每个目标层的掉落物品，键名里有层数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:373-375) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#DROPPED)
- 三个计数和露水瓶。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:377-380) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#POS,SOU,SOE,DV) 升级卷轴的键名写的是强化卷轴，是旧名字。
- 章节。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:382-387) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#CHAPTERS)
- 四个任务，放在一个子容器里。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:389-394) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#QUESTS)
- 特殊房间的次序、统计、日志、快捷栏，四类物品的外观，直接写在最外层。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:396-406)
- 本局的徽章，放在子容器里。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:408-410) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#BADGES)

容器全部填好以后才打开文件，所以中途出错时旧文件还在。任何异常都被吞掉，只把「进行中的游戏」里这个职业的摘要标成未知。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:412-419) 这只包括填容器和打开文件时的错误；写内容失败时 `Bundle.write` 只返回假，没有人检查，摘要也不会标成未知。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#write) 因此方法虽然声明了会抛读写异常，实际上不会抛，排行榜捕获异常的分支走不到。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:61-66)

`saveLevel` 把当前关卡写进当前职业、当前层数的文件，异常往外抛。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveLevel) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#LEVEL)

### 什么时候存

`saveAll` 有两种情况：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll)

- 英雄活着：先 `Actor.fixTime` 把所有行动者的时间减到从零开始，再写游戏文件和关卡文件，更新摘要。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:432-438)
- 英雄死了、复活窗口还开着：关掉窗口，直接当作放弃复活。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445)

调用方有三个：应用转到后台、从游戏菜单回标题页、打开护身符页。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:95-105) [Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#showAmuletScene)

### 读游戏文件

`loadGame` 有三个重载。按职业读时完整读取，用来继续游戏；按文件名读时不完整读取，用来看排行榜里的旧记录。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:448-450) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:452-454) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking:68-79) 不完整读取跳过寻路的地图大小、章节、任务、特殊房间，其余的照样覆盖：挑战、英雄、金币、层数、三个计数、露水瓶、掉落物品、统计、日志、外观、快捷栏、本局徽章，并且把关卡设成 `null`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:456-537)

次序和原因：

1. 先读文件。读不到时抛错，这时还没有改动任何状态。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:458-458) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#gameBundle)
2. 恢复挑战。关卡对象的视野距离在构造时按挑战决定，所以要早于读关卡。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:460-460) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#viewDistance)
3. 关卡设成 `null`，层数设成 -1。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:462-463) 恢复英雄身上的照明效果时，靠关卡是 `null` 跳过更新视野；恢复铁钥匙时，靠层数对不上跳过数钥匙。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo) [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#collect)
4. 恢复四类物品的外观，要早于恢复英雄，因为物品的构造函数要查外观。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:469-472)
5. 恢复计数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:474-477) 完整读取时恢复章节、任务、特殊房间；没有任务数据时清零。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:479-502)
6. 恢复本局徽章，没有时重置。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:504-509) 必须早于恢复英雄：恢复袋子时会无条件判定「买全袋子」。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#collect:80-80) 这时 `local` 要已经是存档里的内容，否则会按上一局的内容判定，记下的也会被后来的恢复盖掉。
7. 恢复快捷栏里按类记录的那种，要早于恢复英雄：恢复每件物品时，物品会把自己填进快捷栏。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:511-511) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:283-302) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#restore:304-311) 英雄恢复完再整理。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:519-519)
8. 把 `Dungeon.hero` 设成 `null`，再恢复英雄。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:516-517) 恢复背包会走「收进背包」的代码，英雄是 `null` 时它跳过物品等级的徽章。[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#restoreFromBundle) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:184-186) 袋子的徽章不看英雄在不在，照样判定，见第 6 步。
9. 金币、层数、统计、日志。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:521-525)
10. 掉落物品，从第二层查到最深层的下一层，所以要晚于统计。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:527-536)

版本读出来不用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:513-514)

`loadLevel` 把关卡设成 `null`，清空行动列表，按给定的职业和当前层数读文件，返回关卡，不赋给 `Dungeon.level`。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadLevel) 所以要先设好层数再调用。

### 摘要和删除

- `preview` 从游戏文件里取出层数、有没有开挑战和英雄等级，供选职业页显示。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#preview) [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check)
- `deleteGame` 删掉游戏文件；要求删关卡时，从第一层开始一个个删，直到某一层删不掉（文件不存在）为止；最后把摘要改成「没有存档」。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#deleteGame)

## 徽章

### 徽章表

每个徽章有文字、图标编号和一个标记。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#Badge,meta,description,image) 三个构造函数分别对应：写了标记的、没写标记的、什么都没写的。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#Badge:153-155,Badge:157-161,Badge:163-165) 全部徽章见 [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#L54-L146)。

- 标记为真的是跨局累计的徽章，例如四个职业都打过头目。它们不出现在一局的列表里，重复达成时不发消息。
- 什么都没写的没有文字，图标编号是 -1，任何列表里都不显示，只用来记录条件，例如某个职业打过第一个头目。

### 两个集合

`Badges` 类里有两个集合。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#Badges) `global` 是所有局一共获得过的，存在单独的文件里；`local` 是这一局获得的，跟着游戏文件走。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#global,local) `saveNeeded` 表示 `global` 改过、还没写进文件。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#saveNeeded)

- `reset` 清空 `local`，并确保 `global` 已经读过。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#reset)
- `loadGlobal` 只在 `global` 是 `null` 时读文件，文件不存在时得到空集合；文件损坏时抛空指针，因为解析失败得到的是 `null`，而这里只捕获读写异常。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#BADGES_FILE)
- `saveGlobal` 只在需要时写。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#saveGlobal) 打不开文件时保留 `saveNeeded`，下次再试；打开以后写内容失败时，`Bundle.write` 自己吞掉异常、返回假，这里不检查，照样清掉 `saveNeeded`，不会再试。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#write) 离开选职业页、徽章页、游戏页、结局页，和应用转到后台时调用。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#destroy) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#destroy) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#destroy,pause) [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#destroy)
- `loadLocal` 和 `saveLocal` 由 `Dungeon` 读档、存档时调用。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadLocal,saveLocal)
- 两个集合都存成徽章名字的数组。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#store,restore,BADGES) 读的时候跳过不认识的名字；没有这个数组时抛空指针。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#restore:186-192)

### 判定

大多数判定是同一个形式：`local` 里没有、并且条件成立，就加进 `local`，再交给 `displayBadge`。

`displayBadge` 看 `global`：已经有的，普通徽章发一条「再次获得」的消息，累计徽章什么也不做；没有的，加进 `global`，标记要保存，发消息，弹出徽章图。传 `null` 时什么也不做。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#displayBadge)

- **分级的徽章**：杀怪、金币、等级、力量、吃东西、炼药、物品等级，各有四级。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateMonstersSlain,validateGoldCollected,validateLevelReached,validateStrengthAttained,validateFoodEaten,validatePotionsCooked,validateItemLevelAquired) 一次跨过几级时，每一级都进 `local`，但只有最高的一级交给 `displayBadge`，所以低的几级不进 `global`。物品等级只看等级已知的物品。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateItemLevelAquired:405-407) 玩过多少局也分四级，但只看 `global`，不进 `local`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateGamesPlayed)
- **单项的徽章**：食人鱼、连击、两种戒指、不杀怪过层、死神武器、夜间猎人。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validatePiranhasKilled,validateMasteryCombo,validateRingOfHaggler,validateRingOfThorns,validateNoKilling,validateGrimWeapon,validateNightHunter) 两种戒指的判定各造一个新的戒指对象，问它的种类是否已知。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRingOfHaggler:717-717,validateRingOfThorns:725-725) 连击只在次数正好等于 7 时判定。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateMasteryCombo:709-709)
- **认全一类物品**：药水、卷轴、戒指、法杖各一个，英雄要存在并且活着。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateAllPotionsIdentified,validateAllScrollsIdentified,validateAllRingsIdentified,validateAllWandsIdentified) 只有这一类在这一局里刚刚达成时，才接着看四类是否都在 `global` 里，都在就给累计徽章，它不进 `local`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateAllItemsIdentified)
- **背包**：把一种袋子收进背包时，只把那种袋子记进 `local`，不显示；读档恢复背包也会走到这里；三种都在 `local` 里时才给「买全」。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateAllBagsBought)
- **死法**：六种，不检查 `local`，每次都记录并交给 `displayBadge`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateDeathFromFire,validateDeathFromPoison,validateDeathFromGas,validateDeathFromHunger,validateDeathFromGlyph,validateDeathFromFalling) 前四种再看这四种是否都在 `global` 里，都在就给累计徽章；它也进 `local`，同样不检查有没有给过。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateYASD)
- **头目**：按当前层数判断是第几个头目，只认前四个头目的层数（5、10、15、20），其他层什么也不做。最后一个头目那层没有对应的徽章，所以不能用 `bossLevel()` 判断。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateBossSlain:575-593) 第一个头目另外记录职业，四个职业都有了给累计徽章；第三个头目另外记录专精，没有专精时直接返回，八个专精都有了给累计徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateBossSlain:595-627,validateBossSlain:629-680)
- **精通**：从地上捡精通之书时，按职业记进 `global`，不显示，也不进 `local`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateMastery) 判定在收进背包之前，背包满了没捡起来也算。[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#doPickUp) 开局送的书直接收进背包，不经过捡起，所以不触发。 以后同职业开局会多一本精通之书。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero:106-108)
- **稀有怪物**：五种怪物各记一项，进 `global`、不显示；五种都有了给累计徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRare)
- **胜利**：拿到护身符时显示胜利徽章，再按职业记录，四个职业都有了给累计徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateVictory) 胜利徽章自己没有进 `local`。走出地牢、完成挑战各有一个，也不进 `local`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateHappyEnd,validateChampion)
- **没有调用方的**：`validateSupporter` 直接记进 `global` 并弹出徽章图，不发消息；`disown` 删掉一个徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateSupporter,disown) 用 codegraph 查，两个都没有调用方。`loadingListener` 有两个页面设置，但没有任何地方调用它。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadingListener) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create:232-239) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#create:100-107)

### 查询和列表

`isUnlocked` 查 `global`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#isUnlocked) 选职业页用它决定女猎手和挑战是否开放，开局和第二个头目用它决定给不给精通之书。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#create:205-205) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#die)

`filtered` 给出要显示的徽章：复制一份集合，去掉图标编号是 -1 的，一局的列表再去掉累计徽章，然后对每一组同类徽章只留最好的，最后按枚举的次序排列。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#filtered) `leaveBest` 从一组的最后一个往前找，找到第一个有的，就把它前面的都去掉。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#leaveBest)

## 谁在读写 Dungeon 的字段

这一节是用文本搜索核对过的；`Dungeon` 没有被静态导入过，外面的写法都带 `Dungeon.`。

写：

| 字段 | `Dungeon` 以外谁写 |
|---|---|
| `hero` | 只写成 `null`，开新局之前：选职业页、游戏菜单。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#startNewGame) [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame:77-77) |
| `level` | 没有 |
| `depth` | 只有过场页。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,fall,ascend,returnTo,restore,resurrect) |
| `gold` | 捡金币、买东西、宝箱怪偷走、自动修复护甲、复活清零。[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp) [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#buy) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#attackProc) [AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#proc) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resurrect) |
| 三个计数 | 关卡生成。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:163-174) |
| `dewVial` | 下水道关卡生成。[SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#createItems) |
| `chapters` | 过场页和故事窗口，都是往里加。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:212-215) [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter) |
| `droppedItems` | 游戏画面删掉已经落地的。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:286-286) |
| `visible` | 没有，外面只读 |

读：

- `hero`、`level`、`visible`、`depth` 几乎每个包都读，包括画面和界面的包。
- `gold` 另有金币显示、背包窗口、遗骨。[GoldIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/GoldIndicator.java#update) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave)
- 力量药水的计数另有物品生成器，用来估计英雄现在的力量。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L238-L268)
- `resultDescription` 只有排行榜读。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit:54-54)

检查 `hero` 或 `level` 是不是 `null` 的地方很少，下面是全部：

- `hero`：[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#fixTime)、[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#collect:184-184)、[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#collect)、[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#L49-L49)、[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:344-346)、[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend:210-210)，和 `Badges` 的四个「认全」判定。
- `level`：[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:574-574,drop:593-593)、[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo)、[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect)，和 `Dungeon.observe`。

其他地方都直接用，为 `null` 时原版抛空指针。

按类查找或者造对象的地方：`switchLevel` 按类查照明效果，`findPath` 按类查狂乱和暴怒，`fail` 按类查十字章，`newLevel` 直接造各种关卡，读档靠容器按类名造英雄、物品和关卡。`Badges` 用 `instanceof` 认三种袋子和五种怪物，并直接造两种戒指。

## 对外提供的接口

### Dungeon

```ts
// src/logic/Dungeon.ts
export declare class Dungeon {
  // 读到 null 时抛错。要判断有没有，或者要设成 null，用带 OrNull 的。
  static get hero(): Hero;
  static set hero(value: Hero);
  static heroOrNull: Hero | null;
  static get level(): Level;
  static set level(value: Level);
  static levelOrNull: Level | null;

  static depth: number;
  static gold: number;
  static challenges: number;
  static potionOfStrength: number;
  static scrollsOfUpgrade: number;
  static scrollsOfEnchantment: number;
  static dewVial: boolean;
  static resultDescription: string | null;
  static chapters: Set<number>;
  static droppedItems: SparseArray<Item[]>;
  static nightMode: boolean;
  // 永远是同一个数组，只改里面的值。
  static readonly visible: boolean[];

  static isChallenged(mask: number): boolean;
  static shopOnLevel(): boolean;
  static bossLevel(depth?: number): boolean;
  static posNeeded(): boolean;
  static souNeeded(): boolean;
  static soeNeeded(): boolean;
  static dropToChasm(item: Item): void;

  static observe(): void;
  static findPath(
    ch: Char,
    from: number,
    to: number,
    pass: readonly boolean[],
    visible: readonly boolean[],
  ): number;
  static flee(
    ch: Char,
    cur: number,
    from: number,
    pass: readonly boolean[],
    visible: readonly boolean[],
  ): number;

  static fail(desc: string): void;
  static win(desc: string): void;
}

// src/logic/DungeonSetup.ts
export declare class DungeonSetup {
  static init(heroClass: HeroClass, challenges: number): void;
  static newLevel(): Level;
  static resetLevel(): void;
  static switchLevel(level: Level, pos: number): void;
}

// src/logic/DungeonSaves.ts
export declare class DungeonSaves {
  // 有没有正在进行的一局。是假时 saveAll 不存档。英雄死了时 saveAll 什么也不做。
  static playing: boolean;

  static gameFile(cl: HeroClass): string;
  static saveGame(fileName: string): void;
  static saveLevel(): void;
  static saveAll(): void;
  static loadGame(cl: HeroClass): void;
  // fullLoad 不传时是 false。
  static loadGameFile(fileName: string, fullLoad?: boolean): void;
  static loadLevel(cl: HeroClass): Level;
  static deleteGame(cl: HeroClass, deleteLevels: boolean): void;
  static gameBundle(fileName: string): Bundle;
  static preview(info: Info, bundle: Bundle): void;
}
```

- `Dungeon` 几乎被所有父类 import，所以 `Dungeon.ts` 不能 import 会引到它们的类，要拆成三个文件，规则见[循环 import](../../architecture/logic-core.md#循环-import)。规则代码不调用 `DungeonSetup` 的四个方法，只有换层的流程调用。
- 上面列出的检查 `null` 的地方改用 `heroOrNull`、`levelOrNull`。原版 `x == Dungeon.hero` 这种比较在英雄是 `null` 时不会抛错；如果某处在读档或者开局途中会执行到，也要用 `heroOrNull`。
- 原版 `init` 直接读选职业页选中的职业和设置里的挑战，这里改成参数。
- `LevelGrid` 的数组可以直接传给 `findPath`，它不改传进来的数组。
- `loadGame` 的两个单参数重载拆成两个名字：职业和文件名在 TypeScript 里都是字符串，运行时分不开。

### Badges

```ts
// src/logic/Badges.ts
export declare class Badges {
  static reset(): void;
  static loadGlobal(): void;
  static saveGlobal(): void;
  static loadLocal(bundle: Bundle): void;
  static saveLocal(bundle: Bundle): void;

  static isUnlocked(badge: Badge): boolean;
  static filtered(global: boolean): Badge[];

  static validateMonstersSlain(): void;
  static validateGoldCollected(): void;
  static validateLevelReached(): void;
  static validateStrengthAttained(): void;
  static validateFoodEaten(): void;
  static validatePotionsCooked(): void;
  static validatePiranhasKilled(): void;
  static validateItemLevelAquired(item: Item): void;
  static validateAllPotionsIdentified(): void;
  static validateAllScrollsIdentified(): void;
  static validateAllRingsIdentified(): void;
  static validateAllWandsIdentified(): void;
  static validateAllBagsBought(bag: Item): void;
  static validateDeathFromFire(): void;
  static validateDeathFromPoison(): void;
  static validateDeathFromGas(): void;
  static validateDeathFromHunger(): void;
  static validateDeathFromGlyph(): void;
  static validateDeathFromFalling(): void;
  static validateBossSlain(): void;
  static validateMastery(): void;
  static validateMasteryCombo(n: number): void;
  static validateRingOfHaggler(): void;
  static validateRingOfThorns(): void;
  static validateRare(mob: Mob): void;
  static validateVictory(): void;
  static validateNoKilling(): void;
  static validateGrimWeapon(): void;
  static validateNightHunter(): void;
  static validateGamesPlayed(): void;
  static validateHappyEnd(): void;
  static validateChampion(): void;
}
```

`Badge` 是枚举，放在内容数据里，写法见[枚举怎么写](terrain-statistics-subclass.md#枚举怎么写)：值就是名字，也就是存进存档的内容；文字、图标编号、标记写成 `Badge.description(badge)`、`Badge.image(badge)`、`Badge.meta(badge)`。`filtered` 排序要用 `Badge.values.indexOf` 比较。

`Badges.ts` 判断和造具体的类都用 `classOf`，不 import 那些类。

`validateAllItemsIdentified` 只有类里的四个判定调用。方法名里拼错的 `Aquired` 照原样保留，方便对照。

### 反过来依赖别的类的哪些成员

签名以各自的调研文档为准，这里只列用到了什么。标着 `classOf` 的要从登记表取，见[逻辑的代码怎么写](../../architecture/logic-core.md#登记表)。

| 哪个文件用 | 用到什么 |
|---|---|
| `Dungeon.ts` | `LevelGrid` 的尺寸、`adjacent`、`avoid`、`fieldOfView`；`Actor.all`、`Actor.findChar`；`actor.isChar()`；角色的 `pos`、`flying`、`buff`；英雄的 `belongings.getItem`、`belongings.identify`；关卡的 `updateFieldOfView`、`visited`；`PathFinder.getStep`、`getStepBack`；`Badges.validateChampion`；`classOf` 取 `Amok`、`Rage`、`Ankh`、`Rankings` |
| `DungeonSetup.ts` | `Actor.clear`、`Actor.init`、`Actor.add`；`PathFinder.setMapSize`；四类物品分配外观的方法，名字各不相同：`Scroll.initLabels`、`Potion.initColors`、`Wand.initWoods`、`Ring.initGems`；四个任务和 `Statistics`、`Journal`、`Badges` 的 `reset`；`Room.shuffleTypes`；快捷栏的两个值；`Hero` 的构造和 `live`；`init-hero.ts`；各种关卡的构造；关卡的 `create`、`reset`、`respawner`、`entrance`、`exit`、`viewDistance`；`Light`；`clock` |
| `DungeonSaves.ts` | 四类物品的 `save`、`restore`；四个任务和 `Statistics`、`Journal` 的 `storeInBundle`、`restoreFromBundle`；`Room` 的两个存取方法；`Badges.saveLocal`、`loadLocal`、`reset`；快捷栏的 `save`、`restore`、`compress`；`Actor.fixTime`、`clear`；`GamesInProgress` 的 `set`、`setUnknown`、`delete`；`Hero` 的等级摘要；`files` |
| `Badges.ts` | `Statistics` 的各个字段；英雄的 `lvl`、`heroClass`、`subClass`、`isAlive` 和 `STRValue`（不是会算上虚弱的 `STR()` 方法）；物品的 `level`、`levelKnown`；`GLog.h`；`files`；`classOf` 取四类物品（用 `allKnown`）、三种袋子、五种稀有怪物、两种戒指（造一个，再问 `isKnown`）、`Rankings`（读 `totalNumber`） |

快捷栏里装了什么也要存档，所以 `primaryValue`、`secondaryValue` 和 `save`、`restore`、`compress` 归逻辑的 `QuickSlot`，按钮留在界面。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue,save,compress) 其中存第二格时要看设置里有没有开第二个快捷栏，这个设置要由外面传入。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#save:266-271)

### 开新局不会重置的静态状态

一局的状态照原版用静态字段，一个页面同一时间只有一局，原因见[全局状态](../../architecture/logic-core.md#全局状态)。

`init` 不会清掉所有东西，下面这些会留到下一局。游戏里照原版留着；测试的重置函数 `resetLogic` 要把它们全部设回初值，见[测试](../../architecture/logic-core.md#测试)。

- `Dungeon` 的 `level`、`visible`、`nightMode`、`resultDescription`。
- 特殊房间的次序。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS) 影响最大：同一个种子，前面跑过别的用例，生成的关卡就不同。
- 各种地形标志数组和 `fieldOfView`，以及 `weakFloorCreated`、`pitRoomNeeded`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#weakFloorCreated,pitRoomNeeded)
- `Actor` 的 `current`：`clear` 不清它，要到 `init` 才清。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#clear,init) 它不是 `null` 时，`process` 什么也不做。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:166-168)
- `Generator` 的概率、`Statistics.completedWithNoKilling`、`Badges` 的 `global` 和 `saveNeeded`。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#categoryProbs)
- 遗骨、排行榜、进行中的游戏的摘要，它们读过文件以后就留在内存里。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#depth,item) [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#records,lastRecord,totalNumber,wonNumber) [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#state)
- 几个和具体玩法有关的：头目召唤物的个数、当前层的铁钥匙个数、跳坑的确认、当前使用者和当前物品。[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#fistsCount) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#count) [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#curDepthQuantity) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#jumpConfirmed) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#curUser,curItem)

## 画面和界面的调用

都只是通知或者取值，规则不等画面的结果，只有复活窗口是问玩家。

| 位置 | 原版做什么 | 改成什么 | 等结果吗 |
|---|---|---|---|
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:613-613) | 让游戏画面重画迷雾，更新怪物是否显示。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve) | 事件 `observed`，画面自己读 `visible`、`visited`、`mapped` | 不等 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445) | 查复活窗口在不在，关掉它，取出窗口里记的死因。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#instance,causeOfDeath) | 只在 `GameInput.saveBeforeQuit()`（从菜单退出）里调用 `HeroDeath.ts` 的 `abandonResurrect()`，由它判断是不是正在问、收回问题、取出死因；切到后台不调用，见[「有意和原版不同的地方」](#有意和原版不同的地方) | 不等 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1162-1162) | 弹出复活窗口 | 用 `ask` 提一个不能直接关掉的 `dialog`；`HeroDeath.ts` 记住问题的编号和死因，回答以后调用同一个文件里的 `acceptResurrect` 或者 `declineResurrect`。`reallyDie` 也是那里的函数，不是 `Hero` 的静态方法，见[英雄的调研](hero.md) | 等玩家；这期间英雄已经死了，行动不再继续 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:101-101,init:142-142) | 读设置里的挑战、选职业页选中的职业 | `init` 的参数 | 不适用 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:367-367) | 读应用版本号 | 启动时传入 | 不适用 |
| [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:256-256) | 读钟表的小时 | 从 `outside.ts` 的 `clock` 取 | 立即得到 |
| [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#displayBadge:864-875) | 发三种消息 | `GLog.h`，已经移植 | 不等 |
| [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#displayBadge:877-877,validateSupporter:826-826) | 在当前页面上弹出徽章图，并播放声音。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#showBadge) | 事件 `badge`，带徽章的名字 | 不等 |

`Badges` 的弹图不限于游戏页：结局页也会触发。[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create:169-169) 所以接收通知的是整个界面，不是某一页。

事件都用 `notify` 发出，见[通知画面](../../architecture/logic-core.md#通知画面)；字段见[建议的接口](logic-to-view-calls.md#建议的接口)。

`loadingListener`、`validateSupporter`、`disown` 不移植，所以上面的接口里没有它们，见 [exclude.json](../../porting/exclude.json)：原版没有调用它们。网页版在启动时就读好徽章，进入页面时已经可用，也不需要读完再通知。

## 存取文件

### 交给谁

读写文件的地方有 `Dungeon` 的五个方法和 `Badges` 的两个方法。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:412-414,saveLevel:426-428,loadLevel:544-546,deleteGame:553-560,gameBundle:567-569) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal:218-220,saveGlobal:240-243) `Rankings` 和 `Bones` 也各自读写文件，应该用同一个接口。

逻辑声明接口，平台服务实现，规则代码从 `outside.ts` 的 `files` 取，见[随机数、时钟和存档](../../architecture/logic-core.md#随机数时钟和存档)：

```ts
export interface SaveFiles {
  // 新建空容器。逻辑不能导入平台服务的 Bundle。
  newBundle(): Bundle;
  // 只有文件不存在时返回 null。内容坏了，也就是 Bundle.read 返回 null 时，抛错。
  read(name: string): Bundle | null;
  // 调用时就把容器转成文本，之后再改容器不影响已经写的内容。
  // 返回只表示内存里已经更新，不表示已经存进浏览器；写失败由实现重试。
  write(name: string, bundle: Bundle): void;
  // 返回文件原来在不在。
  delete(name: string): boolean;
  // 把读不出来的文件原样另存一份，名字不和已有的重复，再删掉原来的。
  setAside(name: string): void;
}
```

### 格式版本号

`SaveStorage.write` 给每个存档文件的最外层加一项 `saveFormat`，值是整数常量 `SAVE_FORMAT_VERSION`，现在是 1，见 [SaveStorage.ts](/src/platform/SaveStorage.ts)。游戏、关卡、徽章、排行榜、遗骨文件都有。它记在每个文件里，不是整套存档记一个：各个文件写入的时间不同，一个很久以前写的关卡文件可以和刚写的游戏文件放在一起。`setAside` 另存的坏文件和离开页面时的备份照抄原文本，版本号是被抄内容原来的。

它和游戏文件里的 `version` 不是一回事。`version` 这一项移植自原版，值是本项目的应用版本号，只在游戏文件里，每次发布都可能变，存档格式不一定跟着变。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#VERSION,saveGame)

新代码不能再正确读出旧文件时，把 `SAVE_FORMAT_VERSION` 加一，并在读文件的地方（`SaveStorage.read`）写把旧内容改成新格式的步骤。没有 `saveFormat` 的文件是加这一项以前写的，内容格式和 1 相同。

`saveFormat` 比 `SAVE_FORMAT_VERSION` 大的文件，是比正在运行的代码新的版本写的。网站退回旧版，或者 service worker 给出缓存里的旧页面时会遇到。旧代码照旧格式读它会读错，再存就把存档写坏了。这时页面只显示一个要玩家刷新的窗口（[NewerSave.tsx](/src/ui/NewerSave.tsx)），数据库和 localStorage 备份一个字节也不改。没有这一项、值不是整数、内容不是完整 JSON 的都不算新版本，后两种照原来[读坏文件的办法](#文件坏了)处理。判断写在 [SaveStorage.ts](/src/platform/SaveStorage.ts) 的 `isNewerSave`；写文件时这一项放在最后，所以正常的文件看结尾就能判断，不用多解析一遍。

检查在两处，都在 [IndexedDbBackend.ts](/src/platform/IndexedDbBackend.ts)：

- 打开存档时，先读数据库里的全部文件和 localStorage 里的全部备份，查过以后才并备份、清理读不出来的备份、把内容交给游戏。另存的坏文件（文件名以 `.damaged-数字` 结尾）不查：游戏不读也不改它们，旧内容也不会盖掉它们，为它们拦住玩家没有用处。
- 页面开着时，每个写事务先读数据库里记着的编号。不是本页面读入时的、也不是本页面写的，说明别处写过，在同一个事务里查一遍全部文件，有新版本的就作废整个事务。独占锁让别的标签页写不了数据库，这一步防的是数据库被删掉后重建、或者新版本的代码不再用同一个锁。页面离开时的最后一次写入、页面隐藏着时的写入不做这个检查：那时要当场发出全部请求，不能等回调，切到后台或正在离开的页面里回调可能一直轮不到。连接没断过时独占锁一直在本页面手里，别的标签页写不了数据库；代价是绕过了这把锁的写入在这两种写入里发现不了。连接断过、还没写成功过时，离开时只留 localStorage 备份、不写数据库，隐藏时的写入照样先检查。

两处发现以后，这个页面都不再写数据库和备份，离开页面时也不写，并且放掉独占锁，别的标签页里的新版本可以照常打开。

新版本改过数据库的版本号时，浏览器用 `VersionError` 拒绝打开，同样当作新版本处理。

以后改存档时要保住上面的判断：新格式的文件仍然是最外层带整数 `saveFormat` 的 JSON 对象，或者同时把数据库的版本号加大。否则旧代码认不出来，会当成坏文件处理。localStorage 备份换写法时要仍然是完整的 JSON：旧代码把完整而认不出写法的备份当作新版本的，一个字节也不改；只删不完整的。

弹出这个窗口时停掉背景音乐。

窗口里的刷新按钮先让 service worker 查新版本，等新的装好（最多 30 秒），再等它启用（最多 40 秒），然后刷新页面，见 [refresh.ts](/src/platform/refresh.ts)。两段分开计时的原因：审核时直接启动 Chrome 159 测出，新版本刚装好的那一刻旧的 service worker 只要收到一个事件（页面的请求、`postMessage`、`sendBeacon` 都算），Chrome 就要等它空闲大约 30 秒才启用新版本。弹出窗口时不注册 service worker，少发消息。等的时候按钮下面显示忙碌图标。在 Playwright 控制的 Chrome 里见过新版本一直不启用、刷新出来的页面打不开，直接启动的 Chrome 里没有出现过。只刷新的话，服务器应答超过 4 秒时拿到的还是缓存里的旧页面。断网或查不到时照样刷新，不删缓存，页面仍然打得开，窗口再出现一次，等玩家以后再点；页面不会自己反复刷新。

### 浏览器存储是异步的，影响哪些地方

浏览器里能放较多数据的存储（IndexedDB）只有异步接口。如果读写方法都返回 `Promise`，下面这些原版同步的地方都要改成异步：

- 战斗结算途中：`fail` 提交排行榜，排行榜读自己的文件、存一份游戏、删掉被挤掉的旧记录。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#submit) 调用它的是攻击、毒、陷阱等二十来个文件，都要跟着变成异步，行动的先后也要重新保证。
- 开局途中：重置徽章要读徽章文件，紧接着发初始物品就要查徽章。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:140-142)
- 生成关卡途中：遗骨要读文件。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get)
- 界面显示途中：选职业页要立即知道每个职业有没有存档、哪些徽章已解锁。[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#updateClass)
- 删除关卡文件的循环，靠每次删除的返回值决定要不要继续。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#deleteGame:555-560)

**采用的做法：平台服务在启动时把全部存档文件读进内存，之后读、写、删都先在内存里同步完成，再写进浏览器存储。** 这样上面的接口是同步的，规则代码的调用处和原版一样，只有启动时要等一次。平台服务另外给界面两个方法：

```ts
// 只有平台服务和界面用，逻辑看不到。
export interface SaveStorage extends SaveFiles {
  // 把全部文件读进内存。失败时抛错。
  loadAll(): Promise<void>;
  // 等所有还没写成功的文件写完。仍然写不进去时抛错。
  flush(): Promise<void>;
}
```

### 启动

浏览器没有 `navigator.locks` 或 `indexedDB` 时，打开存档抛单独的错误，界面告诉玩家要换浏览器或换网址，重试没有用。局域网里的 `http` 地址也会缺这两个接口。

1. 用 `navigator.locks` 拿一把独占的锁，一直拿到页面离开。拿不到说明游戏已经在另一个标签页里打开，提示玩家，不进游戏。两个标签页各有一份内存里的内容，同时玩会互相覆盖。
2. 调用 `loadAll`。它先把上次离开页面时留的备份并进数据库，再读，见[离开和回到页面](#离开和回到页面)。失败时不进游戏，提示玩家重试。不能当成没有存档继续：那样再写一次，就把原来的存档盖掉了。浏览器可能一直不回事件，所以启动时打开数据库和读全部文件各有时限，超时算失败：第一次 10 秒，超时一次多等一倍，最多 40 秒，读成功以后回到 10 秒。迟到的连接关掉，迟到的内容丢掉。
3. 立即调用一次 `Badges.loadGlobal()`。之后任何页面都可以直接查徽章，原版各个页面自己调用的地方保留也没有影响。
4. 建议再调用 `navigator.storage.persist()`，请浏览器不要在空间紧张时清掉存档。拿不到许可也照常进游戏。

### 写进浏览器存储

- 平台服务记住哪些文件改过、还没写成功，删除也算。每次写的时候，把这些文件的最新内容和删除放进同一个事务，全部成功才从名单里去掉；失败就留着。下一次写入、`flush`、页面变成隐藏或重新可见时重试。
- 放进同一个事务，是为了让游戏文件和关卡文件要么都是新的，要么都是旧的。一次只写其中一个，读档后同一件物品可能既在背包里又在地上，或者两边都没有。
- 下楼、坠落、上楼、用信标返回时，换层开头写当前层的关卡文件，同时写游戏文件，层数和英雄的位置都是离开之前的。这一处有意和原版不同：原版这时只写关卡文件。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,fall,ascend,returnTo) 网页在换层途中可能被刷新，只写关卡文件的话，读档得到离开时的关卡和进这一层时的英雄：丢在地上的物品多出一份，刚捡的物品没有了。两个文件都写以后，刷新再读档回到离开之前的那一刻；坠落途中刷新，英雄站在深渊的格子上，没有掉下去。英雄已经死了时不写游戏文件，那时它已经删掉了。开新局时没有上一层，两个文件都不写。
- 别的页面或脚本要删掉数据库时连接收到 `versionchange`，立刻关掉，不然删除和排在它后面的打开都一直等着。关掉以后按下一条断开的情况处理。玩的途中重新打开数据库不限时：等到了就接着写，算失败的话要等下一次写入，这期间页面崩溃会丢进度。
- 浏览器可能中途断开数据库连接。开事务时发现断开了，重新打开，再试一次。重新打开时发现数据库是新建的，说明存档在玩的途中被清掉了，这一次把内存里的全部文件写进去。
- 一个事务很久没有结果时提示玩家，但不另开事务：两个事务同时写，先后会乱。
- 写失败，例如空间不够，要过一会儿才知道，不会从 `write` 抛出来。所以 `write` 返回只表示内存里已经是新内容，不表示已经存好。`saveGame` 照常更新摘要，`saveGlobal` 照常清掉 `saveNeeded`，重试由平台服务负责，界面要提示玩家。原版写失败时没有提示。

### 离开和回到页面

只靠「变成隐藏时存档」不够，在 Chrome 159 和 Playwright 带的 WebKit 上试过（不是 Safari 本身）：

- WebKit 里离开页面时发起的 IndexedDB 写入会丢，从地牢里后退会丢掉这一层的进度；同时写的 `localStorage` 留得住。
- 浏览器可能把离开的页面整个留在内存里，用来支持后退（bfcache）。回到它时，它内存里的存档可能比别的页面后来写的旧；离开时没写成的和排着队的内容会接着写，盖掉新存档。
- 离开时依次发生 `pagehide`、`visibilitychange`（变成隐藏），回来时依次发生 `visibilitychange`（变成可见）、`pageshow`。所以要在 `pagehide` 里动手，不能等后一个。

每次 `pagehide`（不看 `persisted`）依次做，见 [leave-page.ts](/src/platform/leave-page.ts) 和 [SaveOpener.ts](/src/platform/SaveOpener.ts) 的 `leave`：

1. 让正在运行的地牢画面做和切到后台时一样的存档（`GameScene.pause` 调用 `GameInput.save()`）。不在地牢里，或者画面出错停下了，这一步什么都不做：出错后的状态可能是坏的。见 [game-host.ts](/src/platform/game-host.ts) 的 `pauseRunningGames`。
2. 把没写成功的和正在写的文件合在一起（删除也算），同步写进 `localStorage` 留一份备份，再用一个事务写进数据库。什么都没剩下时两样都不做。
3. 在开写事务的那一层禁止以后再写。排着队的、正在重新打开数据库的写入也在这里拦下。
4. 放掉独占锁。

回到离开过的页面时整页刷新，重新拿锁、重新读存档：`pageshow` 的 `persisted` 为真，或者离开过以后又收到 `pageshow`、又变成可见（页面其实没有离开）。刷新以前发生的事只改内存，写不进任何地方。离开过以后这两个事件都没来、页面却还看得见时，下一帧或玩家的第一次点击、按键发现这一点，也刷新；刷新本身发出的 `pagehide` 之后不再做这项检查，不会反复刷新。

**备份。** 键是 `pixel-dungeon-anthology:<游戏编号>:backup:<这次页面运行的编号>`，内容有文件、这次写入的编号（哪一次页面运行的第几次写入）和一个之前的编号。每个写事务都把自己的编号和内容一起记进数据库。备份里还记着它是不是离开时内存里的全部文件。连接被浏览器断开、别处要删数据库、数据库是新建的，或者开不出事务时，备份里放全部文件（连同还没写成的删除）；放不下时退回只放改过的。之前的编号，在放了全部文件的备份里是这个页面读入时数据库里记着的那个；只放改过的文件时，是最后一次确认写成的编号（还没写成过时就是读入时的），这些文件只能叠在那时的内容上。

下次拿到锁以后、读存档以前并备份（见 [leftovers.ts](/src/platform/leftovers.ts) 的 `verdict`）。数据库没有编号、一个文件也没有时（第一次玩，或者库单独被删过），全部文件的备份并进去；只有一部分的不并也不删，并进去会是残缺的一局。其余情况只在下面两种里并进数据库，并完或判断不用并以后删掉：

- 数据库里记着的编号还是备份里那个之前的编号。
- 记着的是那个页面自己更早的一次写入。

其他情况是离开时的写入已经成功、这份备份已经并过只是没删掉，或者别的页面后来写过。这时只删不并，不然旧内容会盖掉新存档，删掉的存档和已经结束的一局会回来。内容不全的备份直接删掉。

并进数据库的事务失败时（例如空间不够）照常进游戏：按同样的规则把备份并进内存，这些文件记成没写成功，马上写一次，写不进就显示写入失败的提示。备份留着。按数据库里的编号就用不上的备份当场删掉；只因为前面并了另一份才用不上的留着。以后某一次写成功，并进内存的旧备份这时已经在数据库里，删掉它们；不删的话，数据库单独丢失以后会并进旧内容，删掉的一局会回来。这个页面离开时它们还没删掉的话，新的备份写在旧备份的键上，内容包含旧的。备份删不掉（例如并完还没删页面就崩溃）、随后数据库又单独丢失时，只放改过文件的备份因为编号对不上不会叠上去；两份全部文件的备份仍可能先后并进去，读到的内容可能混着旧文件。

写入失败是因为空间不够时，提示里说明原因，并提醒玩家不要清除本网站的数据：存档和备份都在里面。

`localStorage` 满了或者被浏览器禁止时留不下备份，只剩离开时的那个事务，WebKit 里这时仍会丢进度。

**关标签页。** 只在有内容没写成时监听 `beforeunload`。手机上关标签页不保证触发它。

**退出按钮以前。** [save-wait.ts](/src/ui/save-wait.ts) 的 `savesWritten()` 最多等 10 秒，写不成返回假，由玩家选留下还是仍然离开。页面离开过以后它一律返回假。窗口开着时收到「没有要写的了」，要再调用一次 `savesWritten()`，为真才回首页：页面离开时也发这个信号，内容不一定写成了。换语言也用这里的等待。

浏览器里存东西的名字见 [storage-names.ts](/src/shared/storage-names.ts)：数据库、锁、备份和游戏自己的设置带游戏编号 `original`，语言全站共用。

### 什么时候调用 saveAll

- 页面变成隐藏时（`visibilitychange`），画面的 `GameScene.pause` 调用 `GameInput.save()`，由它调用 `saveAll` 和 `saveGlobal`；从菜单退出时由界面调用 `GameInput.saveBeforeQuit()`。页面离开时（`pagehide`）`GameScene.pause` 再被调用一次，写法见[离开和回到页面](#离开和回到页面)。
- 每次进入地牢页，坠落伤害、落地物品这些处理都做完以后，也就是 `GameInput.enterLevel()` 的末尾，英雄活着时调用一次 `saveAll`。坠落摔死时不存：游戏文件已经删掉，身上有十字章、正在问要不要复活时也不能写回来。原版换层只存关卡文件，靠转到后台时补上游戏文件；网页可能直接崩溃或者被关掉。换层开头的那次写入见[写进浏览器存储](#写进浏览器存储)。
- 十字章复活的换层里，英雄和关卡恢复好以后马上把关卡文件和游戏文件一起写：死的时候游戏文件已经删掉了，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1161-1161) 只等到进层结算时才写的话，过场里刷新页面，整局都没有了。进层结算做完以后照样走上面这一步。

**`saveAll` 要先看有没有正在进行的一局。** 原版只有地牢页会在转到后台时存档，[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 网页上任何时候都可能变成隐藏，`Dungeon.hero` 不是 `null` 不表示正在玩：

- 在排行榜里看一条旧记录时，`Dungeon` 的内容被换成那条记录的，[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking:68-79) 这时存档，会盖掉同职业正在玩的存档。
- 胜利以后英雄还活着，存档已经删掉，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAscend:741-743) 这时存档，又把它写了回来。

所以逻辑记一个标志 `DungeonSaves.playing`，表示有正在进行的一局：

| 时候 | 标志 |
|---|---|
| `GameInput.enterLevel()` 里，落地结算做完以后、存档之前，英雄活着时 | 真 |
| `deleteGame` | 假 |
| 离开地牢页，在 `GameInput.closeLevel()` 里 | 假 |
| 不完整读档，也就是看排行榜的记录 | 假 |

设成真的时机不能动：

- 不能在 `switchLevel` 做完时就设：坠落以后、受伤之前切到后台，会存下没有受伤的状态，再读档就逃过了坠落伤害。
- 英雄摔死时不能设：`deleteGame` 刚把它设成假，改回真以后再存档，就把删掉的存档写回来了。

标志是假，或者英雄已经死了，`saveAll` 就什么也不做。原版 `saveAll` 里放弃复活的那个分支不放在这里，放在 `GameInput.saveBeforeQuit()` 里：只有从菜单退出才算放弃，切到后台和进入一层时的那次存档都不算。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445) `GameInput.closeLevel()` 另外调用一次 `Badges.saveGlobal`，原版离开地牢页时也保存徽章。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#destroy)

只有 `saveAll` 看这个标志，换层时的 `saveLevel` 和 `saveGame`、提交排行榜时的 `saveGame` 不看。从游戏菜单回标题页、打开护身符页时，原版先存档再切换页面，次序要保持，否则离开时标志已经是假的。

### 文件坏了

`Bundle.read` 遇到坏的内容返回 `null`，`SaveFiles.read` 要把它变成抛错，`null` 只表示文件不存在。各处的处理：

- 游戏文件和关卡文件：读档时错误往外抛，过场页提示玩家，和原版一样。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create:144-152) 选职业页当作没有存档。[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#check)
- 游戏文件读不出摘要时，选职业页当作没有存档，另外显示一句提示。在这个职业上开新局之前，先把坏的游戏文件另存一份，新局才不会把它盖掉。读得出摘要的文件不动。原版没有提示，新局直接盖掉坏文件。
- 徽章文件和排行榜文件：先把坏的内容另存一份，再从空的开始。排行榜文件能读出来、只是其中某些记录坏了时，也先把原文件另存一份，再跳过坏记录、写回其余的，见[记录的读和写](belongings-and-records.md#读和写)。

### 放在哪里、怎么拆

| 目标 | 内容 |
|---|---|
| `src/logic/Dungeon.ts` | 静态字段、和层数有关的规则、视野、寻路、胜负 |
| `src/logic/DungeonSetup.ts` | `init`、`newLevel`、`resetLevel`、`switchLevel` |
| `src/logic/DungeonSaves.ts` | `gameFile`、`depthFile`、`saveGame`、`saveLevel`、`saveAll`、`loadGame`、`loadLevel`、`deleteGame`、`gameBundle`、`preview`，以及文件名和键名的常量 |
| `src/logic/Badges.ts` | 两个集合、判定、列表 |
| `src/content/Badge.ts` | 徽章表：名字、文字、图标编号、标记，次序和原版的枚举一致 |

前三个文件都对应 `Dungeon.java`，文件头要各写各的方法。

`saveGame` 吞掉异常时要把错误记下来，否则漏登记编号的类只表现为存不了档，见[存档容器调研](bundle.md#网页版放在哪里怎么拆)。

## 容易写错的地方

- `visible` 只改内容，不换成新数组。原版就是这样写的，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:165-165,observe:609-609) 但没有代码依赖它：画面每次都重新把它传给迷雾。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve) 网页版把它定为约定，接口里写成只读字段，别处不能误换。
- 生成新层期间 `Dungeon.level` 必须是 `null`，不能提前赋值。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:151-151)
- `newLevel` 里「不杀怪」的两步分在生成关卡的前后，不能合并。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:158-162,newLevel:226-226)
- `switchLevel` 先登记英雄、后改位置，照原版的次序写，不要顺手补一次登记。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:258-266)
- `chance` 里的除法是小数除法，不要截断；层数超过最后一档时返回假，并且不取随机数。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#chance:299-307)
- `soeNeeded` 每次都取随机数，`posNeeded` 和 `souNeeded` 在最后一档以内也是，哪怕结果已经确定。跳过会让后面的随机数错位。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:161-174)
- `findPath` 在目标就在旁边时，不看会不会飞，也不看狂乱。`flee` 不看狂乱和暴怒。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:620-628,flee:645-649)
- `findPath` 和 `flee` 排除的是「行动者看得见的角色」，包括行动者自己和目标。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:630-637)
- 初始化和读档的次序不能调整，原因见上面两节。
- 掉落物品的键名里有层数，读的时候按最深层数查，不是遍历键。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:528-536)
- `loadGame` 完整读取时，`chapters` 的数组可能不存在，要当成空的。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:480-486)
- 读徽章时名字不认识就跳过。用普通对象当表查名字时，`toString` 这类继承来的名字也会查到，要用 `Object.hasOwn`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#restore:187-192)
- 分级徽章只显示最高的一级，低的不进 `global`；改成「逐级显示」就错了。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateMonstersSlain)
- 徽章的消息先发，再弹图。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#displayBadge:872-877)
- `filtered` 要先复制集合，再删。排序按枚举的次序，不按获得的先后，也不按图标编号。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#filtered:893-893,filtered:927-928)
- `leaveBest` 找到最好的一个就停下，几次调用的先后也照抄。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#leaveBest,filtered:905-925)
- `validateVictory` 里胜利徽章不进 `local`，只有按职业的那个进。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateVictory:764-785)
- 力量徽章看的是 `STR` 字段，不是 `STR()` 方法。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateStrengthAttained) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#STR)
- `global` 还没读时，`isUnlocked` 和所有判定在原版里抛空指针，网页版也要抛错，不能当成空集合：那样再保存就会丢掉以前的徽章。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#isUnlocked)
- 死因可能是 `null`：排行榜把它写进存档时，原版删掉这个键，而网页版的容器不接受 `null` 字符串，调用处要自己跳过。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#storeInBundle)

## 原版行为的问题

移植时照原样写，要改的话放到单独的提交里。

- 有重生十字章、死于毒或火这类死因、选择不复活时，先提交排行榜、后记下死因，所以排行榜里写的是以前的死因，或者没有。[WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WndResurrect:80-85) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1218-1220)
- 被 `Multiplicity` 或者 `Potential` 刻印害死、又没有重生十字章时，不进排行榜。这两种刻印的伤害没有实现 `Hero.Doom`，打完以后只记下 `killerGlyph`、判定死于刻印的徽章，[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc) [Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner) 而攻击的代码看到 `killerGlyph` 不是 `null` 就不调用 `fail`，那几行被注释掉了。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:170-176)
- `killerGlyph` 从来不清空，也不存档。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#killerGlyph) 被刻印害死后用十字章复活，没有重新读档就再被普通攻击打死，也不进排行榜。
- 徽章文件损坏时，读取抛空指针，选职业页和徽章页都打不开。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal) 网页版的处理见下一节。
- 复活窗口开着时应用转到后台，直接算放弃复活，而且不提交排行榜。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445) 网页版的处理见下一节。
- 「不杀怪」的资格不存档，重新打开游戏再继续时，这一层就拿不到这个徽章。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#storeInBundle)
- `Statistics.completedWithNoKilling` 开新局时不清零。[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#reset) 到新的一层时会重新赋值，所以平时看不出来。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:155-163)
- 胜利徽章不进 `local`，查看排行榜里胜利的那一局时，徽章页里没有它。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateVictory:764-765)
- 存游戏文件失败时，`saveAll` 随后又把摘要写上，选职业页会以为存好了。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:435-438)
- 网页版里，正在问要不要用十字章复活时离开页面（后退、刷新、关标签页），这一局没了，也不进排行榜：死的时候游戏文件已经删掉，离开时的存档见英雄死了就不写，回来是整页刷新，窗口不会再出现。原版这时存档会当作放弃复活、记进排行榜，[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445) 网页版只在从菜单退出时这样做。

## 有意和原版不同的地方

这几处是定下来要改的，提交时和移植分开，各作一笔。

- **转到后台不算放弃复活。** 原版在复活窗口开着时转到后台，就当作玩家放弃。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveAll:440-445) 网页上切换标签页就会触发，太容易误触。网页版切到后台时调用的 `GameInput.save()` 不放弃复活，窗口留着等玩家回答，也不写存档。从菜单退出调用 `GameInput.saveBeforeQuit()`，仍然算放弃。这时游戏文件已经删掉，在选「是」以前关掉页面仍然等于这一局结束。
- **复活的过场里就写存档。** 原版死的时候删掉游戏文件，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#die:1161-1161) 复活换层只重建关卡，不写游戏文件。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect) 网页版在这一步末尾把两个文件一起写，读档得到活着的英雄，在复活后的位置。没选「是」以前不写；复活途中抛错时也不写。
- **护身符页选结束时保存徽章。** 网页版在 `endWithAmulet` 末尾调用 `Badges.saveGlobal`，否则带挑战通关的徽章要等下次离开地牢才写，中间刷新页面就没了。
- **护身符页选结束时得到的徽章。** `endWithAmulet` 执行时这一层已经关掉、事件停发，网页版在胜利结算期间打开事件。界面收到 `badge` 事件只放徽章声，不显示横幅，和原版看到的一样。
- **多存几次。** 每次进入地牢页都存一次，见[「什么时候调用 saveAll」](#什么时候调用-saveall)。
- **坏掉的徽章文件和排行榜文件先另存一份，再新建。** 原版徽章文件坏了时抛空指针；[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadGlobal) 排行榜文件坏了时直接当成空的，下次提交就把它盖掉。[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#load:131-156)
- **排行榜里的坏记录跳过。** 原版有一条记录读不出来时整个榜打不开。网页版跳过那一条，另存原文件，其余照常显示，死亡和通关时写排行榜也不因此出错。
- **写失败会重试，并且提示玩家。** 原版两样都没有。
