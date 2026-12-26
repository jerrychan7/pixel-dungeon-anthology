# 地牢画面的调研

本文讲画布里的地牢怎样搭起来、怎样接上逻辑：`PixelScene`、`GameScene` 的画面部分、`CellSelector`、`DungeonTilemap`、`FogOfWar`、`HealthIndicator`。

- 夹在 `GameScene` 里的规则见[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)，不重复。
- 场景树、镜头、触摸的原理见[引擎的场景树调研](noosa-scene-graph.md)和[触摸和按键调研](input.md)。
- 事件和 `GameInput` 的签名见[逻辑怎样调用画面、界面和平台](logic-to-view-calls.md#建议的接口)。

和相邻两份调研的分界：

| 归谁 | 内容 |
|---|---|
| 本文，画布 | 图层、镜头、缩放、地砖、雾、水面、血条、目标身上的准星、点格子、全屏闪光、进场淡入；每条事件转给哪个对象；按现状建一层；什么时候交还等待编号 |
| 精灵和特效的调研 | 每种精灵的动画，动作什么时候算放完；粒子、飘字、水波、头顶图标；气体用什么粒子；关卡的装饰 |
| HTML 界面的调研 | 状态栏、指南针、工具栏、日志、忙碌标记、选格子的提示、横幅、返回键和菜单键，以及它们在屏幕上的位置 |

## 画布有多大、放大几倍：PixelScene

`PixelScene` 是全部页面的父类。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelScene) 网页版别的页面用 HTML，只有地牢用到它。

### 默认倍数

`create` 按屏幕算出默认倍数 `defaultZoom`，一个地牢像素等于这么多画布像素：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:68-95)

1. 横屏和竖屏各有一组最小宽高，宽大于高算横屏。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#MIN_WIDTH_P,MIN_HEIGHT_P,MIN_WIDTH_L,MIN_HEIGHT_L) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#landscape:218-220)
2. 先取屏幕密度乘 2.5，向上取整。
3. 画布除以倍数以后，宽或高不到最小值，就减一，最少到 1。
4. 设置里打开了「放大」时，只要加一以后宽高仍够，就一直加。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#scaleUp:281-283)

最小倍数固定是 1，最大是默认的两倍。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#defaultZoom,minZoom,maxZoom) 这里的除法都是小数除法。

存下来的不是倍数，而是和默认倍数的差。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#zoom:285-287,zoom:289-291) 进地牢时把差加回去，**不检查上下限**。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:125-125) 屏幕变小或者关掉「放大」以后，默认倍数变小，加回去可能小于 1，甚至是 0 或负数。

### 两个镜头

- 主镜头是 `PixelCamera`，会滚动和缩放；`uiCamera` 盖满画布，不动。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:97-101,uiCamera)
- `PixelCamera` 的构造和 `createFullscreen` 算法相同；只改写了 `updateMatrix`，让画面对齐到画布像素。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelCamera,updateMatrix) 算法见[镜头：Camera](noosa-scene-graph.md#镜头camera)。

### 字体

- 五种字体在第一次建页面时造好，各自改了基线和字距，以后一直用。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134,font1x,font15x,font2x,font25x,font3x)
- `chooseFont` 按「字号乘倍数」选字体，结果放在两个静态字段里。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#chooseFont:146-148,chooseFont:150-206,font,scale) 先按 19、14、12、10 分档，得到放大的倍数，截断成整数，最后除以镜头倍数，这样字的每个像素正好是整数个画布像素。
- 每一档里还有一个「差一点就到两倍时，改用小一号的字体放大」的分支。只有最大一档走得到：别的几档，字号的上限除以这一档的基数都小于分支的下限。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#chooseFont:154-203) 照原样写。
- 画布里只有飘字用它，而且传的是主镜头当时的倍数，双指缩放途中可能是小数。[FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset:81-86)
- `createText`、`createMultiline` 只给 HTML 代替的页面用，不移植。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#createText:208-210,createText:212-220,createMultiline:222-224,createMultiline:226-234)

### 对齐

`align` 把坐标乘倍数、向零截断、再除回去。有三个：按给定的镜头，按默认倍数，或者对一个物体用它自己的镜头。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#align:236-238,align:241-243,align:245-249) 画布里用到前两个：`PixelCamera` 用第一个，飘字的横坐标用第二个。[FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset:92-92) 飘字用的是默认倍数，不是镜头当时的倍数，两者不同时对不齐，照原样写。第三个只有 HTML 代替的界面件用，不移植。

### 淡入和闪光：Fader

- `Fader` 是一块盖满 `uiCamera` 的颜色，一秒里从不透明变成透明，然后移走自己。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader,Fader:280-289,FADE_TIME,light,time,update) 它用 `remove` 移走，会让列表里紧跟着的那个这一帧不更新，见[更新时列表会变](noosa-scene-graph.md#更新时列表会变)。
- 进场淡入是黑色，普通混合；全屏闪光用给定的颜色，加法混合。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#fadeIn:252-258,fadeIn:260-262,draw) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#flash)
- `noFade` 让下一次淡入跳过一回，只在主菜单、选职业这类页面之间切换时设，不移植。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#noFade) [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#switchNoFade)
- 原版的淡入和闪光盖住整个屏幕，包括工具栏。网页版只盖住画布。

`showBadge` 归 HTML 界面。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#showBadge) `destroy` 清掉全部触摸监听。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#destroy) 网页版里只有 `CellSelector` 登记过，它销毁时自己取消。

## 地牢里有哪些层：GameScene

`GameScene` 是地牢页面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#GameScene) 同一时刻最多一个，存在静态字段里；建新页面时先清空，销毁时也清空。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#scene,destroy) [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:66-66)

### 图层的次序

从下到上，后加的盖住先加的：

| 层 | 内容 | 往里加东西的方法 |
|---|---|---|
| `terrain` | 依次是水面、水波 `ripples`、地砖。旧地砖渐隐也加在这里，盖在地砖上面 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#terrain,water,ripples,tiles,create:129-142) | `ripple` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#ripple) |
| 装饰 | 不是单独一层：各种装饰直接加在页面上 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:144-144) | 只在建页面时加 |
| `plants` | 植物 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#plants) | `add` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452,addPlantSprite) |
| `heaps` | 物品堆，和掉进深坑的物品 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#heaps) | `add`、`discard` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:461-465,addHeapSprite,discard,addDiscardedSprite) |
| `mobs` | 怪物和英雄。飞行物、光芒、伤口、闪电、准星也加在这里，因为它们加进「精灵的父节点」 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#mobs,hero) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-570) [Wound.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Wound.java#hit:65-70) | `add` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478,add:480-485,addMobSprite) |
| `emitters` | 粒子发射器 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#emitters) | `emitter` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#emitter) |
| `effects` | 英雄的光晕、献祭成功的光芒 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#effects) | `effect` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#effect) |
| `gases` | 每种气体一个发射器 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#gases) | `add` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459,addBlobSprite) |
| 雾 | [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#fog) | |
| `spells` | 头顶的法术图标 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#spells) | `spellSprite` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#spellSprite) |
| `statuses` | 飘字 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#statuses) | `status` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#status) |
| `emoicons` | 睡觉、警觉的标记 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#emoicons) | `add` [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:487-489) |
| 血条 | [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:206-206) | |
| 选格子 | 没有图，只接触摸 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#cellSelector,create:208-208) | |

- `mobs` 层最底下还有两样东西，用 `addToBack` 加进去，盖在怪物和英雄下面：搜索时扫过的方块，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search) 和绕着某个图像放的光芒 `Flare`。[Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#show:114-121)
- 鉴定的图标分两处：鉴定卷轴的加在 `mobs` 层，[ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#onItemSelected) 觉醒之水的加在气体发射器的父节点，也就是 `gases` 层。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero,affectItem)
- 雾盖住它下面的全部东西，所以看不见的地方放了粒子也没有关系；雾上面的法术图标、飘字、标记要自己判断看不看得见。
- 英雄是建页面时最后加进 `mobs` 的，所以盖在原有的怪物上面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:201-204) 后来出现的怪物先填空位，没有空位才加在最后，所以可能在英雄下面，也可能在上面。
- 再往上是 HTML 代替的部分：日志、忙碌标记、工具栏和提示。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#log,busy,toolbar,prompt:115-115,prompt:419-437,pickUp,create:210-236) 横幅也是。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#showBanner,gameOver,bossSlain)

`emitter`、`ripple`、`spellSprite`、`status` 都从自己那一层回收旧对象。`emitter` 自己复活对象，`ripple` 在 `reset` 里复活，另外两个由调用方复活。`emitter`、`status` 在没有页面时返回空，另外几个会抛空指针。

### 按现状建一层

`create` 的画面部分按下面的次序做。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:119-206) 有几处先后不能换：

1. 放背景音乐。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:119-120)
2. 建两个镜头，主镜头加上存下来的倍数差。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:124-125)
3. 水面，大小是整张地图；水波；地砖；装饰。
4. 植物。每株都从头放一遍长出来的动画，不管是不是早就长好了。[PlantSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PlantSprite.java#reset:58-71)
5. 物品堆。
6. 先造好 `emitters`、`effects`、`emoicons` 三个空层，但还不加进页面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:162-164) 因为下一步造怪物时，身上的燃烧、漂浮会马上要发射器，警觉的标记会马上要 `emoicons`。
7. 怪物：设好看不看得见，加进层里，再连到角色上。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addMobSprite) 连接时按身上的状态开特效；燃烧会放声音，只在看得见时放，所以可见性要先设。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#link,add:252-260)
8. 把 `emitters`、`effects` 加进页面，再加气体层，然后每种气体一个发射器。原版先把气体记着的旧发射器清掉，否则不会建新的。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:176-185)
9. 雾，按现在的视野填好。
10. 高亮模式。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:191-191)
11. `spells`、`statuses`、`emoicons`。
12. 英雄。他在加进层之前就连好了角色，所以身上的隐身直接变成半透明，不是慢慢变淡。[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#HeroSprite:45-54) [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#melt)
13. 血条、选格子。
14. 落地结算：网页版在这里调用 `GameInput.enterLevel()`。原版的代码也在这个位置。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:238-318) 里面的几句提示文字归逻辑。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#TXT_WELCOME,TXT_WELCOME_BACK,TXT_NIGHT_MODE,TXT_CHASM,TXT_WATER,TXT_GRASS,TXT_SECRETS)
15. 镜头跟随英雄，[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:289-289) 然后淡入。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:320-320)

原版第 15 步的「跟随英雄」夹在结算中间，在掉落的物品之后、日志之前；日志不影响镜头，所以挪到结算之后结果相同。

读逻辑的地方有：`Dungeon.level` 的地形、贴图名、植物、物品堆、怪物、气体、已看过和已知的格子，`Dungeon.visible`，`Dungeon.hero`，和每个角色的 `spriteStates()`。这时不靠事件，因为逻辑从 `closeLevel()` 起就不发事件了。

### 每一帧

`update` 的次序：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)

1. `Dungeon.hero` 是空时整帧跳过。
2. 更新全部子节点。动画在这里放完，所以等待编号在这里交还。
3. 水面的图案按每秒 5 个贴图像素移动。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:350-350)
4. 推进回合。
5. 日志换行、更新能不能点格子。网页版前一件归 HTML 界面，后一件由 `GameInput` 判断。

高亮模式把水和地砖的三个颜色乘 1.5；雾的透明度改成「乘 2、减 1」，半透明的地方因此变淡，全黑的地方不变。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#brightness) 它可以在玩的途中切换。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#brightness:311-316)

地图、视野的几个入口：`updateMap` 只登记哪些格子要重画，真正重画在绘制时；[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#updateMap:523-527,updateMap:529-533) `discoverTile` 转给地砖；[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#discoverTile) `afterObserve` 更新雾和每个怪物看不看得见。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve)

不在画面这边的方法：存档 `pause` 只负责转给 `GameInput.save()`；[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 选格子和取消、打开窗口、返回键和菜单键已经归逻辑和 HTML 界面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#show,handleCell,selectCell,cancelCellSelector,selectItem,cancel,ready,defaultCellListener,onSelect,prompt:634-636,onBackPressed,onMenuPressed)

## 地砖：DungeonTilemap

- 每格 16 个地牢像素。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap,SIZE) 构造时拿本层的地砖图和地形数组；数组是同一个，不是副本。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap:34-41)
- 换算：格子到左上角坐标，格子到中心坐标。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#tileToWorld,tileCenterToWorld) 两个都是静态方法，精灵和特效到处用。取行号是整数除法。
- `screenToTile` 把画布坐标换成格子，在地图外返回 -1。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#screenToTile) 先用镜头换算，再减去地图自己的位置，除以格子大小，向零截断（`PointF.floor` 是 `(int)` 强转，[PointF.java](/pd.ignore/original/PD-classes/com/watabou/utils/PointF.java#floor)），所以地图左边和上边外面不到一格的地方算成第 0 列、第 0 行。镜头的换算不含震动，所以震动时点的格子按没有震动算。
- `discover` 在地砖上面放一张旧地砖，0.6 秒里淡出。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#discover) 颜色照抄地砖当时的，高亮模式下才不会变暗。加进的是 `terrain`，不是页面。
- 两个「点中没有」的方法总是返回真，所以画布上任何位置都算点中地图。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#overlapsPoint,overlapsScreenPoint)
- `tile` 和 `instance` 给 `discover` 和查看格子的窗口用。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#tile,instance) [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell:55-55) 窗口改成 HTML 以后自己取图，所以网页版不要静态的 `instance`，`tile` 改成实例方法。

## 雾：FogOfWar

- 雾是一张小图，一个像素对应地图上四格相交的那个角，放大 16 倍，用线性过滤，左上角偏移半格，边缘因此是渐变的。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#FogOfWar:45-73,FogTexture,FogTexture:109-113)
- 图的宽高比地图各多 1，再取到不小于它的 2 的幂。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#pWidth,pHeight,width2,height2) 构造里先给 `width`、`height` 赋的值没有用，设贴图时会被改成图的宽高。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#frame:68-75)
- `updateVisibility` 逐个像素看相邻的四格：四格都看得见就透明，否则四格都看过就是深灰，否则四格都从地图上知道就是另一种颜色，否则全黑。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#updateVisibility,VISIBLE,VISITED,MAPPED,INVISIBLE) 「四格都」是逐种判断的：三格看得见、一格只是看过时，要看得见的格子也都标成看过才算第二种；更新视野时总会这样标。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe:608-613)
- 循环从 1 到倒数第二个，最外面一圈总是全黑。像素数组只在第一次建，以后每次整张重算。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#pixels)
- 颜色要按红、绿、蓝、透明度四个字节写，和源码里的整数次序不同，见[两份方案里说法不同的事实](noosa-scene-graph.md#两份方案里说法不同的事实)。
- `reload` 在安卓丢掉显存以后重新填图，不移植；画图接口的实现自己管这件事。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#reload)

## 选格子和拖动：CellSelector

它是盖住整个画布的点击区域，管三件事：点格子、拖动、双指缩放。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#CellSelector,CellSelector:35-40) 镜头在构造时记下，是主镜头。

| 动作 | 怎样处理 |
|---|---|
| 第一根手指按下 | 什么也不做 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchDown) |
| 第二根按下 | 开始双指缩放：记下两指的距离和当时的倍数，`dragging` 清掉。再多的手指忽略 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchDown:77-92,pinching,another,startSpan,startZoom) |
| 双指移动 | 倍数等于开始时的倍数乘距离之比，限制在上下限之间。保持画面中心不动，不是两指的中间 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag:122-128) |
| 抬起其中一根 | 倍数取整，存下和默认倍数的差；剩下的那根接着当拖动 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchUp) |
| 单指移动 | 超过门槛才算拖动，门槛是默认倍数下的半格；之后每次按移动的距离滚动镜头 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag:130-141,dragThreshold,dragging,lastPos) |
| 抬起 | 刚拖动过就只清掉标记，否则算点了一格。取的是手指最后的位置 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onClick) |

- **手指只要动一下，镜头就不再跟随英雄**，不用等到超过拖动的门槛。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag:120-120) 英雄下次走动或者被放到别处时重新跟随。[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#place,move:91-97)
- 抬起一根以后 `dragging` 设成真，所以最后一根抬起时不会误点一格。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchUp:99-111)
- 超过门槛的那一次移动只记下位置，不滚动；从下一次移动起才滚动，所以画面不会跳一下。
- 倍数取整用四舍五入，数是正的，`Math.round` 结果相同。
- `listener`、`enabled`、`select`、`cancel` 和 `Listener` 接口是规则，归逻辑。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#listener,enabled,select,cancel,Listener,onSelect,prompt) 画布这边只算出格子。

**浏览器取消触摸时要多做一步。** 原版没有取消这回事。网页版的 `TouchArea` 在取消时照样调用 `onTouchUp`，但不再调用 `onClick`，而 `dragging` 是在 `onClick` 里清掉的，于是拖动途中被取消以后，下一次点击会被当成拖动的结尾，没有反应。所以在 `onTouchUp` 里，同时满足「没有在双指缩放」「抬起的就是 `touch` 记着的那根」「`canceled` 是真」时，把 `dragging` 设成假。双指缩放途中取消一根不用管，剩下的那根抬起时照常清掉。见[触摸和按键调研](input.md#浏览器取消触摸)。

## 血条：HealthIndicator

- 画在目标头上：一条红底，上面盖一条绿色，绿色的长度是「精灵宽 × 生命 ÷ 上限」，不取整。[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#HealthIndicator,HealthIndicator:37-41,createChildren,bg,level,HEIGHT)
- 每帧更新：目标活着，并且精灵看得见，就摆到精灵上方一个像素处；否则藏起来。[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#update) 目标死了只是藏起来，不清掉。
- 设目标时，死的和空的都当成没有目标。[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#target:71-77,target:79-81,target:32-32)
- 改目标的有三处：英雄近战打中，投掷或用法杖，点危险提示。[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#target) [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#target) [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#onClick) 前两处网页版走 `target` 事件，第三处由 HTML 界面调用。
- `instance` 换成由 `GameScene` 拿着。[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#instance) 写法上的改动见[网页版放在哪里、怎么拆](noosa-scene-graph.md#网页版放在哪里怎么拆)。

## 镜头跟着谁

主镜头的 `target` 不是空时，每次更新都对准它的中心，没有过渡。

| 什么时候 | 怎样变 |
|---|---|
| 建好页面 | 跟随英雄 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:289-289) |
| 英雄被放到一格、走一步 | 跟随英雄 [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#place,move:91-97) |
| 英雄跳跃、被推开、交换位置 | 不变。原来跟着就继续跟着，动画途中也跟着动 [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#jump) |
| 手指移动 | 不再跟随 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag:120-120) |
| 点危险提示 | 不再跟随，对准那个怪物一次 [DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#onClick:101-102) |
| 点头像，英雄不在画面里 | 对准英雄一次，`target` 不变 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren:77-80) |
| 改倍数 | 保持画面中心；有目标时，下次更新又对准目标 [Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#zoom:129-133) |

「英雄不在画面里」用的是 `Visual.isVisible`，看外框和镜头有没有相交，不看 `visible` 字段。

目标是精灵对象本身。英雄的精灵每次建页面都换新的，所以第一行不能省。

## 接上逻辑

### 找到事件说的那个对象

画面留四张表，都在离开这一层时清空：

| 键 | 值 | 什么时候加 | 什么时候去掉 |
|---|---|---|---|
| 角色编号 | 精灵和角色对象 | 建一层时；收到 `charAdded` 时 | 不去掉。收到 `charRemoved` 只标成已移除，记下当时的可见性，位置留在精灵上 |
| 物品堆的格子 | 精灵 | 建一层时；`heapAdded` | `heapRemoved` |
| 植物的格子 | 精灵 | 建一层时；`plantAdded` | `plantRemoved` |
| 气体的种类 | 发射器 | 建一层时；第一次 `blobAdded` | 不去掉。再收到同一种就忽略，原版也只建一次 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addBlobSprite) |

- `charAdded` 只有编号和外观。画面还要读角色的格子、生命和状态，所以收到时在 `Dungeon.level.mobs` 里按 `sprite.ref` 找到角色对象，一起存下。逻辑先把怪物放进关卡再发事件，这时一定找得到；找不到就抛错。
- 事件里的编号不在表里也抛错：那说明建一层时漏了，或者事件的次序错了。
- 「怪物看不看得见」由这张表提供：没移除的，读角色现在的格子查 `Dungeon.visible`；已移除的，用记下的值；英雄看 `shown` 事件。
- 怪物走动以后没有事件告诉画面重新判断看不看得见。原版只在更新视野以后设一遍，[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#afterObserve) 走动的途中由角色自己设。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move) 网页版在每次 `process()` 返回以后，按这张表把全部没移除的怪物的精灵重设一遍 `visible`；交还编号的回调改了位置的，也在这一次一起刷新到。英雄的精灵只看 `shown` 事件。

### 每种事件由谁处理

| 事件 | 画布里谁处理 |
|---|---|
| `charAdded` | `GameScene` 建精灵、登记；`replaces` 和 `fadeIn` 交给精灵 |
| `charRemoved`、`move`、`jump`、`slide`、`act`、`place`、`turn`、`idle`、`alert`、`armor`、`sprint`、`state`、`flash` | 按编号转给精灵 |
| `shown` | 登记表记下，再设精灵的 `visible` |
| `text`、`spellIcon`、`enchanting`、`bleed`、`deathRay` | 特效的代码，位置和可见性从精灵取 |
| `particles`、`splash`、`wound`、`rays`、`identified`、`broken`、`searched`、`lightning`、`missile`、`magic`、`ripple` | 特效的代码，写格子的直接换算坐标 |
| `mapChanged` | 地砖登记要重画的格子 |
| `tileDiscovered` | 地砖的 `discover` |
| `observed` | 雾重算，再刷新每个精灵的 `visible` |
| `heapAdded`、`heapChanged`、`heapDropped`、`heapFadeIn`、`heapRemoved` | 按格子转给物品堆的精灵 |
| `itemFell` | 放一个下坠的物品，不登记 |
| `plantAdded`、`plantRemoved` | 植物的精灵；移除时先放枯萎的动画 [PlantSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PlantSprite.java#kill) |
| `blobAdded` | 建发射器 |
| `shake` | 主镜头的 `shake` |
| `screenFlash` | 加一个 `Fader`。事件里的颜色没有透明度，画面先做 `0xFF000000 \| color` |
| `aim` | 在目标那一格画准星，加在 `mobs` 层；`null` 时去掉。两格快捷栏各有一个 [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting:214-222,cancel:241-252) 准星停在发事件时目标所在的格子，不跟着走 |
| `target` | 血条换目标。`by` 是什么都一样 |
| `sound` | 平台服务的声音，不经过场景树 |
| `badge`、`bossSlain`、`gameOver`、`story`、`pickedUp`、`bagOpened`、`quickslotChanged`、`heroBuffsChanged`、`heroTurn`、`leave` | 画布不处理，归 HTML 界面 |

`aim`、`target`、`idle` 画布和 HTML 界面都要听。启动时交给逻辑的 `notify` 把每条事件先给画布、再给界面，各取自己要的。处理事件要写成覆盖全部种类的 `switch`，漏掉一种类型检查就报错。

### 什么时候交还等待编号

规则见[要等画面放完的地方](../../architecture/logic-core.md#要等画面放完的地方)。精灵和特效放完、被顶掉或者根本不用放时，都只调用画面的 `finish(wait)`，由它决定马上交还还是推迟，这样各个精灵不用各自判断：

- 收到带 `wait` 的事件时，把编号记成「新的」。`process()` 返回以后，新的都变成旧的。
- 调用 `finish(wait)` 时，如果编号是旧的，并且不是正在处理事件，就马上调用 `GameInput.finish`。这和原版一样，回调发生在更新子节点的途中。
- 编号还是新的，或者正在处理事件，就先排队。后一种情况例如：收到 `place`，要顶掉还没放完的移动。
- 排队的在下一帧更新子节点之前，按先后逐个交还。

网页版每一帧因此是：交还排队的编号，更新子节点，移动水面，调用 `process()`，把新的编号变成旧的，刷新怪物看不看得见。

处理事件时抛错要停掉整个游戏。每帧里抛的错由 [game-host.ts](/src/platform/game-host.ts) 停掉循环；HTML 界面的回调也会调用 `GameInput`，事件是在那次调用里发出的，这时抛错不经过每帧的循环。界面要自己接住、停掉循环再抛出去，否则画面停在半路的动画上，编号一直不交还，逻辑一直等下去。

- 页面销毁时，排队的和没放完的都丢掉，不交还。逻辑那边的表已经由 `closeLevel()` 清空。
- 编号由谁保管、放完的判断写在哪里，由精灵和特效的调研定；这里只保证 `finish` 调用几次都行，多出来的忽略。

### 离开和进入时画面做什么

步骤见[离开和进入一层](logic-to-view-calls.md#离开和进入一层)。画面这边：

1. 收到 `leave` 不做事。这一次 `process()` 剩下的事件照常处理。
2. 下一帧开头，HTML 界面先调用 `closeLevel()`，再停掉每帧的循环并销毁场景。要在处理触摸之前，否则旧场景还会收到点击。
3. 换层做完，HTML 界面先载入这一层要用的图片，再建新的场景。图片没有登记就建场景会抛错，见[贴图的登记表](noosa-scene-graph.md#贴图的登记表)。
4. 场景的 `create` 按现状建好，最后调用 `enterLevel()`。它会马上发事件、可能提问，所以在建场景之前，`notify` 和 `ask` 要已经接到新的场景和界面上；而且四张表要先填好。

`SceneLoop` 只认没有参数的构造。要传给场景的回调，用一个小的子类包一层，在它的构造里传进去。

### 给 HTML 界面用的入口

都是画面这边 `GameScene` 的实例方法：

```ts
export interface DungeonViewOptions {
  /** 点了一格；-1 表示点在地图外 */
  readonly onCell: (cell: number) => void;
  /** 双指缩放停下以后，和默认倍数的差，用来存设置 */
  readonly onZoomChanged: (offset: number) => void;
  /** 设置里存着的倍数差、是否放大、是否高亮 */
  readonly zoomOffset: number;
  readonly scaleUp: boolean;
  readonly brightness: boolean;
  /** 按名字取已经载入的图的像素，打碎药水时从物品图里取颜色 */
  readonly bitmap: (name: string) => Bitmap;
}

export interface DungeonView {
  handleEvent(event: GameEvent): void;

  readonly zoom: number;
  readonly minZoom: number;
  readonly maxZoom: number;
  readonly defaultZoom: number;
  setZoom(value: number): void;
  setBrightness(on: boolean): void;

  /** 镜头中心对着的地牢坐标，指南针用 */
  cameraCenter(): PointF;
  /** 英雄不在画面里时，对准他一次 */
  focusHeroIfHidden(): void;
  /** 对准一个角色一次，并且不再跟随英雄 */
  focusOnChar(char: CharRef): void;

  /** 血条现在的目标 */
  readonly targetChar: CharRef | null;
  setTargetChar(char: CharRef | null): void;
}
```

点到的格子由界面决定用途：正在查看就给查看，逻辑正在问格子就用 `answer` 回答，否则调用 `tapCell`。点在地图外时传 -1：查看和问格子时回答 `null`，平时调用 `cancel()`，和原版的「算取消」一致。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#select:56-67)

原版切到后台时由地牢场景存档，[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause) 网页版也由这边的 `GameScene.pause` 调用 `GameInput.save()`，HTML 界面不再调用一次。

### 窗口大小变了怎么办

原版只会在旋转屏幕和切换全屏时改变大小，那时整个场景重建。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onSurfaceChanged:240-247) 浏览器窗口随时能变，重建场景会丢掉正在放的动画和它们的等待编号，逻辑就会一直等下去。所以不重建，只改镜头。[scene-loop.ts](/src/render/scene-loop.ts) 发现画布的宽、高或屏幕密度变了，就在处理这一帧的触摸和按键之前调用场景的 `fitCanvas`，让点到的格子按新的镜头算；宽或高是 0 时不调用：

1. 按新的大小重算默认倍数和上下限。
2. 两个镜头对象不换，原地改位置、宽高、在画布上占的大小和倍数。`CellSelector` 和正在放的 `Fader` 都记着镜头对象，换新的会让它们还用旧的。
3. 主镜头的新倍数是新的默认倍数加上玩家想要的差，限制在上下限之间。这个差单独存着，只在进地牢、玩家缩放或者调用 `setZoom` 时改；不能从主镜头现在的倍数反推，否则窗口变小时被上下限截过以后，再变大也回不去。有目标时下次更新自然对准；没有目标时保持原来的画面中心。
4. 正在放的 `Fader` 按新的界面镜头改大小。
5. 拖动的门槛用到默认倍数，要在用的时候现算，不能只在构造时算一次。

这是新写的行为，原版没有对应。进地牢时，存下来的倍数差也要这样限制，否则窗口变小以后可能得到 0 倍；原版不限制，见[原版的行为问题](#原版的行为问题)。

## 网页版放在哪里、怎么拆

都归画面，放 `src/render/`。

| 文件 | 对应 |
|---|---|
| `src/render/scenes/PixelCamera.ts` | `PixelScene.PixelCamera`，加上原地改大小的方法 |
| `src/render/scenes/PixelScene.ts` | `PixelScene` 的倍数、两个镜头、两个 `align`、淡入。横竖屏只看宽高，设置由外面传入 |
| `src/render/scenes/Fader.ts` | `PixelScene.Fader` |
| `src/render/scenes/fonts.ts` | 五种字体和 `chooseFont`。`chooseFont` 改成返回字体和倍数，不写静态字段 |
| `src/render/scenes/CellSelector.ts` | `CellSelector` 的触摸部分 |
| `src/render/DungeonTilemap.ts`、`src/render/FogOfWar.ts` | 一对一 |
| `src/render/HealthIndicator.ts` | `ui/HealthIndicator`，原版在界面的包里 |
| `src/render/scenes/GameScene.ts` | 图层、建一层、每一帧、给特效用的静态方法、给 HTML 界面用的入口 |
| `src/render/scenes/sprite-registry.ts` | 新写：四张表和可见性 |
| `src/render/scenes/handle-event.ts` | 新写：按事件种类转交 |
| `src/render/scenes/wait-returns.ts` | 新写：等待编号的排队和交还 |

- `src/logic/` 里也有一个 `GameScene.ts`，收着规则那一半。两边互不替代，画面这边不 import 它。
- 特效照原版调用 `GameScene.emitter()` 这类静态方法，所以画面这边的 `GameScene` 保留静态的「现在的场景」。没有场景时原版有的返回空、有的抛空指针；网页版没有场景时不会有人调用，一律抛错。
- `GameScene.ts` 会 import 精灵和特效，它们又 import `GameScene.ts` 的静态方法，形成循环。静态方法只在运行时调用，加载时不碰，不会出错；但精灵和特效不能在加载时读 `GameScene` 的字段。
- `DungeonTilemap` 的三个静态成员（格子大小和两个换算）被几十个文件用到，最先写。

## 可以并行移植的小组

| 组 | 文件 | 要等 |
|---|---|---|
| 1 换算和地砖 | `DungeonTilemap.ts` | 引擎的 `Tilemap`、`AlphaTweener` |
| 2 雾 | `FogOfWar.ts` | 引擎的 `Image`；第 1 组的格子大小 |
| 3 镜头和字体 | `PixelCamera.ts`、`PixelScene.ts`、`Fader.ts`、`fonts.ts` | 引擎的 `Camera`、`ColorBlock`、`Font` |
| 4 选格子 | `CellSelector.ts` | 1、3 的签名；引擎的 `TouchArea` |
| 5 等待编号 | `wait-returns.ts` | 不用等 |
| 6 血条 | `HealthIndicator.ts` | 精灵 `CharSprite` 的签名 |
| 7 场景 | `GameScene.ts`、`sprite-registry.ts`、`handle-event.ts` | 前面全部，和精灵、特效的签名 |

1、3、5 可以马上同时开始。第 7 组先把静态方法和入口的签名写出来，精灵和特效的作者就能对着写。

测试：第 2、3、4、5 组都能不开浏览器测，画图用 `recording-renderer.ts`。图层次序、淡入、拖动和缩放的手感记进手工核对。

## 容易写错的地方

- 三个空层要在造怪物之前造好，在造怪物之后才加进页面。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:162-177)
- 装饰直接加在页面上，不是加进 `terrain`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:144-144)
- 旧地砖渐隐加进 `terrain`，而且要抄地砖当时的颜色。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#discover:61-64)
- 雾的外圈总是全黑；像素对应的是格子的角，不是格子。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#updateVisibility:82-102)
- 高亮模式改的是雾的 `am` 和 `aa` 两个数，关掉时要还原成 1 和 0。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#brightness)
- 手指一动就停止跟随，和是不是拖动无关。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag:120-120)
- 缩放保持画面中心，不是手指的中间；取整和存设置只在抬起时做。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchUp:101-103)
- 抬起一根手指以后 `dragging` 要设成真；浏览器取消触摸时要清掉它。
- 点格子用手指最后的位置，不是按下的位置。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onClick:50-52)
- 镜头、`align` 和 `screenToTile` 都是向零截断，数是负数时不能换成向下取整。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#align:236-238) [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#screenToTile:44-48)
- 交还编号不能在处理事件的途中做，也不能早于发出它的那次 `process()` 返回。
- `screenFlash` 事件的颜色没有透明度，直接拿去建 `Fader` 会是全透明的。原版也是先补上透明度。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#flash)
- 水面在子节点更新之后、推进回合之前移动。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:348-352)

## 原版的行为问题

- 进地牢时不检查存下来的倍数差，屏幕变小以后可能得到 0 倍或负数。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:125-125) 网页版一开始就限制，因为窗口大小随时会变；这是有意的差别。
- 双指按在同一个位置时，开始的距离是 0。之后移动时距离大于 0，倍数直接变成上限；距离仍是 0，倍数不是数，画面消失。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchDown:88-89,onDrag:124-128) 在触摸屏上几乎碰不到。先照原样，修正单独提交。
- 飘字的横坐标按默认倍数对齐，镜头缩放过以后对不齐画布像素，字可能发虚。[FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset:92-92)
