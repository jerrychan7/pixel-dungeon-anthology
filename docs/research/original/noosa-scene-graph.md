# 引擎的场景树调研

本文覆盖引擎 `com.watabou.noosa` 和它的子包 `particles`、`tweeners` 里跟「用什么技术画」无关的类：场景树、镜头、图片、动画、地图、文字、粒子发射器、补间动画、点击区域。另外包含它们离不开的矩阵运算、贴图的尺寸和登记表、主循环、触摸。

画布里的地牢用 WebGL2 还是 Canvas 2D 画还没有定。这里的代码只调用 [Renderer.ts](/src/render/Renderer.ts) 里的画图接口，两种画法都适用。

读法：要实现画图接口的，看[画图接口怎么用](#画图接口怎么用)；要移植某一组类的，看[网页版放在哪里、怎么拆](#网页版放在哪里怎么拆)、[所有人都要遵守的约定](#所有人都要遵守的约定)，再看自己那几个类的小节。

## 范围

### 不移植的类

| 类 | 理由 |
|---|---|
| [NinePatch.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NinePatch.java) | 只画窗口边框、阴影和状态栏底图，这些都在界面里，用 CSS 做。[Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java#get) [ShadowBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/ShadowBox.java#ShadowBox) [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren) |
| [BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java) | 只由 `PixelScene.createMultiline` 创建，用在窗口和界面页面，换成 HTML 文字。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#createMultiline) |
| [BitmaskEmitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/BitmaskEmitter.java) | 只用在状态栏头像和选人页，都在界面里。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#createChildren) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java) |
| [CameraScrollTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/CameraScrollTweener.java)、[Delayer.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Delayer.java) | 原版游戏代码没有使用处。 |
| [Resizable.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Resizable.java) | 只有 `ColorBlock` 实现它，没有代码把它当类型用。`ColorBlock.size` 照样保留。[ColorBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ColorBlock.java#size) |
| [BitmapFilm.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapFilm.java)、[Atlas.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Atlas.java) | 原版游戏代码没有使用处。`SmartTexture.atlas` 字段也因此不移植。[SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#atlas) |

### 和画法有关、不在本文里的部分

- `glwrap` 里除了 `Matrix` 以外的类、`glscripts` 整个包、`gltextures.Gradient`：由画图接口的实现代替，怎么代替写在实现的调研里。
- `NoosaScript` 的全部内容由画图接口代替，见[画图接口代替了什么](#画图接口代替了什么)。
- `noosa.ui`、`noosa.audio`、`input.Keys` 属于界面和平台服务，不在这里。

## 每一帧的次序

1. `onDrawFrame` 在宽或高是 0 时直接返回。否则更新时钟，算出距上一帧的毫秒数 `step`；`now` 是 0 表示这是第一帧或者刚恢复，这时 `step` 是 0。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:195-202,now) [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#step:73-73)
2. `step()` 先处理换场景的请求，再调用 `update`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#step:256-269,requestedReset,sceneClass,requestedScene)
3. `update` 先算 `elapsed`，也就是 `timeScale × step`，单位换成秒；然后依次处理触摸、按键、`scene.update()`、`Camera.updateAll()`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update,timeScale,elapsed)
4. 忘掉上一帧的镜头，清屏，再从场景开始画。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:206-209,draw,scene)

由此得到几条必须保持的先后：

- 镜头最后更新，所以它跟随的是目标在这一帧移动以后的位置，画的时候用的也是这一帧的位置。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#updateAll)
- 触摸和按键在换场景之后、场景更新之前处理。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update:292-302) 没有换场景时，用的是上一帧的镜头；刚换过场景时，动作交给新场景。网页版由 `scene-loop.ts` 在这个位置调用 `processInput()`，见 [input-queue.ts](/src/platform/input-queue.ts)。
- 地牢场景在子节点都更新以后才移动水面，再推进回合。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:348-352)
- 一个物体的矩阵在画的时候才算，不在更新时算。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#draw,updateMatrix)

`elapsed` 没有上限：一帧隔了很久，动画和粒子就一次走很远。切到后台再回来时，`onResume` 把 `now` 清零，第一帧的 `step` 因此是 0。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onResume) 网页版在页面重新可见时要做同样的事。

换场景的次序：先用无参构造造出新场景，再重设镜头，销毁旧场景，调用新场景的 `create`，最后把 `elapsed` 设成 0、`timeScale` 设成 1。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#step:260-262,switchScene:275-287) 所以新场景的构造里拿到的还是旧镜头，要用镜头的代码放在 `create` 里。请求换场景的那一帧，剩下的更新和绘制照常做完，下一帧开头才换。

把 `elapsed` 设成 0 没有效果：紧接着的 `update` 马上用这一帧开头算好的 `step` 重算。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#step:268-268,update:290-290) `now` 也是在换场景之前记下的，创建场景花的时间全部算进下一帧的 `elapsed`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:199-204) 网页版照原版做，不另外清零。图片载入、生成关卡这类要等的事，在请求换场景之前做完，不放进 `create`；等待期间旧场景照常一帧一帧地跑，这段时间就不会算进新场景的第一帧。

## 场景树的节点：Gizmo

- 四个开关：`exists`、`alive`、`active`、`visible`，新建时都是真。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#Gizmo,exists,alive,active,visible) 更新看 `exists` 和 `active`，绘制看 `exists` 和 `visible`，两者都由父节点检查，节点自己的 `update`、`draw` 不查。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#update,draw) [Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#update,draw) 看不见的物体照样更新。
- `kill` 把 `alive` 和 `exists` 都设成假，`revive` 都设成真。两者不完全相反：组的 `kill` 会连子节点一起，`revive` 不会。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#kill,revive) [Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#kill)
- `parent` 是父节点。`destroy` 只把它清空，不会从父节点里移除自己。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#parent,destroy)
- `camera` 字段是自己指定的镜头，可以是空；`camera()` 方法先看自己的，没有就向上问父节点，到顶还没有就返回空。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#camera)
- `isActive` 要求自己和全部上级都是 `active`；`isVisible` 同理。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#isActive,isVisible)
- `killAndErase` 先 `kill`，再让父节点把自己的位置变成空。`remove` 让父节点真正删掉自己。没有父节点时都不报错。[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#killAndErase,remove)

## 组：Group

`members` 是子节点的列表，里面可以有空位；`length` 是列表长度，空位也算。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#Group,members,length) 原版没有任何代码在外面改 `length`，读的有。

### 加入和移除

| 方法 | 做什么 |
|---|---|
| `add` | 已经在这个组里就原样返回，位置不变。否则先从旧的父节点里 `remove`，然后放进**第一个空位**，没有空位才加在最后。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#add) |
| `addToBack` | 已经在这个组里就移到最前。否则第 0 位是空位就放进去，不是就插到最前。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#addToBack) 组里一个成员都没有时，原版读第 0 位会抛错；网页版也抛错。 |
| `erase` | 把位置变成空，长度不变。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#erase) |
| `remove` | 真正删掉，后面的往前移，长度减一。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#remove) |
| `replace` | 在原位置换成另一个。不会把新的从它原来的父节点里移除。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#replace) 原版游戏代码没有对组调用它。 |
| `bringToFront`、`sendToBack` | 删掉再加到最后或最前，长度不变。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#bringToFront,sendToBack) |
| `clear` | 清空，把每个子节点的 `parent` 清空，不销毁它们。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#clear) |

`erase`、`remove`、`replace`、`bringToFront`、`sendToBack` 找不到对象时返回空，不报错。`indexOf` 返回位置，找不到是 −1。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#indexOf)

绘制的先后就是列表的先后，后画的盖在上面。因为 `add` 先填空位，新加的物体可能排在旧物体下面。

### 更新时列表会变

更新和绘制都用下标循环，每一步重新读 `length`。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#update:51-56,draw:61-66) 更新途中子节点经常把自己移走，或者往父节点里加东西，结果是：

- 新加的排在当前下标后面的，同一帧就会更新到，不管是加在最后还是填进后面的空位；填进当前下标或更前面的空位的，要等下一帧。
- 用 `erase` 移走的留下空位，后面的不受影响。
- 用 `remove` 移走的会让后面的前移一位，紧跟着的那个这一帧就不更新了。淡入淡出的幕布就是这样移走自己的。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#update:296-298)

移植时照样写下标循环，不能用 `for…of`，也不能先复制一份。

### 回收再用

- `recycle( c )` 找第一个 `exists` 是假、并且类**正好是** `c` 的子节点；子类不算。找不到就用无参构造新建一个并 `add`。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#recycle,getFirstAvailable)
- 找到旧的时，它还留在原来的位置，`exists` 仍然是假。`recycle` 不调用 `revive`，由调用方调用，一般放在 `reset` 里。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#emitter,ripple) [PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#reset)
- 旧对象上一次留下的字段全都还在。`reset` 没有重设的字段会带到下一次，例如发射器的 `autoKill`、`visible` 和里面已经死掉的粒子。新写的 `reset` 要逐个字段对照原版，多重设一个也是行为变化。
- 原版 `recycle` 新建失败时打印错误、返回空。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#recycle:148-155) 网页版让错误直接抛出。
- 传空时 `recycle` 和 `getFirstAvailable` 不限类。原版没有这样调用，网页版不提供。

回收只靠 `exists`。`kill` 以后留在组里的对象可以再用；`killAndErase` 以后的不会再用，由垃圾回收处理。

### 其他

- `kill` 先 `kill` 每个还存在的子节点，再 `kill` 自己；子节点仍留在组里。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#kill)
- `destroy` 销毁每个子节点，然后把列表设成空。它不调用父类的 `destroy`，所以自己的 `parent` 没有清空。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#destroy) 销毁以后再往里加东西，原版抛空指针，网页版也要抛错。
- `countLiving` 数存在并且活着的，`countDead` 数 `alive` 是假的。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#countLiving,countDead)
- `random` 随机取一个位置，可能取到空位；它直接用 `Math.random()`。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#random) 原版没有调用处，移植时改用画面的随机数实例。

## 场景：Scene

- `create` 登记返回键和菜单键的监听，`destroy` 取消登记，`onBackPressed` 默认退出程序，`onMenuPressed` 默认什么也不做。[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#create,destroy,keyListener,onBackPressed,onMenuPressed) 按键和换页面归界面，这几个不移植成画面的代码。
- `pause`、`resume` 是空的。`GameScene` 改写 `pause` 来存档；`resume` 没有任何地方调用，不移植。[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#pause,resume) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause)
- `camera()` 总是返回主镜头，所以没有指定镜头的物体最后都用主镜头。[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#Scene,camera) `update` 只调用父类。[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#update)

## 有位置和颜色的物体：Visual

- `x`、`y` 是左上角，`width`、`height` 是没有缩放的宽高，`scale` 是缩放，`origin` 是旋转和缩放的中心，相对左上角。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#Visual,x,y,width,height,scale,origin) `width()` 和 `height()` 是乘过缩放的宽高，和同名字段不是一回事。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#width:118-120,height:122-124)
- `point`、`center` 各有读和写两种；`center` 用没有缩放的宽高。写 `point` 时原样返回参数。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#point,center) `DeathRay`、`Lightning` 之类的效果直接改 `x`、`y`。
- 运动：`speed`、`acc`、`angularSpeed`、`angle`，角度的单位是度。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#speed,acc,angle,angularSpeed) `updateMotion` 先加一半速度变化，再移动，再加另一半，所以位移用的是这一帧的平均速度。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#update,updateMotion) 照原版的先后写，不能换成先加速再移动。
- 矩阵的次序是平移到 `x, y`，平移到 `origin`，旋转，缩放，再从 `origin` 平移回来。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#updateMatrix,matrix)
- `overlapsPoint` 判断左闭右开，用乘过缩放的宽高，不考虑旋转和 `origin`。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#overlapsPoint) `overlapsScreenPoint` 先用镜头换算；没有镜头时返回假。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#overlapsScreenPoint) 地图把这两个都改成总是真。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#overlapsPoint,overlapsScreenPoint)
- `isVisible` 被改成「外框和镜头的范围有没有相交」，**不再看 `visible` 字段**，也不看父节点。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#isVisible) 怪物移动时用它决定要不要播放动画，这是规则代码在读画面。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#moveSprite) 绘制时不用它，原版不跳过镜头外的物体。

### 颜色

八个数：`rm gm bm am` 是乘的，`ra ga ba aa` 是加的，最后的颜色是「贴图 × 乘 + 加」。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#rm,gm,bm,am,ra,ga,ba,aa) 各方法只改其中几个：

| 方法 | 改哪几个 |
|---|---|
| `resetColor` | 八个全部：乘是 1，加是 0。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#resetColor) |
| `alpha( v )` | `am = v`，并且 `aa = 0`。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#alpha:143-146) |
| `alpha()` | 返回 `am + aa`。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#alpha:148-150) |
| `brightness` | 只改三个颜色的乘，不动加。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#brightness) |
| `hardlight` | 颜色的乘设成参数，加清零。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#hardlight) |
| `color` | 颜色的乘清零，加设成参数，变成纯色。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#color) |
| `tint` | 按强度在原色和参数之间混合。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#tint) |
| `lightness` | 小于 0.5 时变暗，否则变白。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#lightness) |
| `invert` | 三个颜色取反，透明度不动。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#invert) 原版没有调用处。 |

- 除了 `resetColor`，颜色方法不动透明度，透明度方法不动颜色。
- `hardlight( int )` 的红色分量没有去掉高 8 位，`color( int )` 和 `tint( int )` 去掉了。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#hardlight:203-205) [Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#color:192-194) 参数带透明度时，`hardlight` 的红色会超过 1，或者是负数。照原版写。
- `CharSprite.flash` 只把三个加设成 1，乘仍是原值，相加以后截到 1，所以是全白。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#flash) 闪完时调用 `resetColor`，会把透明度也改回 1。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#update:325-327)

## 矩阵：Matrix

原版用 16 个数的数组，实际只用到 6 个：下标 0、1、4、5、12、13。`setIdentity`、`translate`、`rotate`、`scale` 都原地修改，`G2RAD` 把度换成弧度。[Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#Matrix,G2RAD,setIdentity,rotate,scale,translate) 网页版只存这 6 个，按同样的先后排成 `[a, b, c, d, e, f]`，正好是画图接口的 `AffineMatrix`。

`skewX` 只有结局页用，`clone`、`copy`、`skewY`、`multiply` 没有调用处，都不移植。[Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#skewX,clone,copy,skewY,multiply) [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#updateMatrix)

## 镜头：Camera

- `all` 是全部镜头的列表，`main` 是主镜头。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#Camera,all,main) `reset` 销毁并清空全部镜头，再把新的设成主镜头；`add`、`remove` 只动列表。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#reset,add,remove) 不在列表里的镜头不会更新，矩阵一直是单位矩阵。
- 地牢里有两个镜头：主镜头会缩放和滚动，界面镜头 `uiCamera` 不动。进场淡入和全屏闪光用界面镜头，它们留在画布里，所以多镜头的列表要保留。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:97-101) [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader:280-289)
- `x`、`y` 是镜头在画布上的左上角，`zoom` 是倍数，`width`、`height` 是能看到多少地牢像素，`screenWidth`、`screenHeight` 是在画布上占多大。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#x,y,width,height,zoom:36-36,screenWidth:43-43,screenHeight:44-44)
- `createFullscreen` 把宽高向上取整，所以镜头可能比画布大，`x`、`y` 可能是负数。先转成整数、再做整数除法，两次都向零截断。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#createFullscreen) 游戏里的 `PixelCamera` 用同样的算法。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelCamera:318-324)
- `zoom( value )` 保持画面中心，改倍数以后重算 `width`、`height`，但**不改** `screenWidth`、`screenHeight`。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#zoom:129-133,zoom:135-142) `resize` 相反，按新的宽高重算在画布上的大小。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#resize)
- 同名的 `screenWidth()`、`screenHeight()` 方法返回 `width × zoom`，因为 `width` 截断过，和字段可以不相等。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#screenWidth:203-205,screenHeight:207-209) 裁剪用的是字段。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera:128-132)
- `focusOn` 和 `center` 里的 `width / 2` 是整数除法。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#focusOn,center) `zoom( value )` 里也是。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#zoom:129-133)
- `scroll` 是左上角对着的地牢坐标；`target` 不为空时每帧对准它的中心。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#scroll,target,update:155-157) 目标的中心用没有缩放的宽高。
- 震动：`shake` 记下幅度和时长，每次更新取两个随机数，乘以剩余时间的比例；时间到了偏移归零。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#shake,shakeMagX,shakeMagY,shakeTime,shakeDuration,shakeX,shakeY,update:159-166) `shakeTime` 不震动时也一直减，没有影响。
- `screenToCamera` 把画布坐标换成地牢坐标，`cameraToScreen` 反过来并截断成整数。两者都不算震动。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#screenToCamera,cameraToScreen) `hitTest` 没有调用处。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#hitTest)
- `destroy` 清空 `target` 和 `matrix`。网页版只清空 `target`：`matrix` 一直保留，类型里就不用写可能是空。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#destroy)

`updateMatrix` 算的是显卡坐标，范围 −1 到 1，纵轴向上，用到 `invW2`、`invH2`。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#updateMatrix,matrix,invW2,invH2) 画图接口用画布像素，纵轴向下，换算以后只剩：

```text
a = zoom    d = zoom    b = c = 0
e = x − (scroll.x + shakeX) × zoom
f = y − (scroll.y + shakeY) × zoom
```

所以 `invW2`、`invH2` 不移植。裁剪矩形原版从下往上算，换成从上往下以后就是 `x, y, screenWidth, screenHeight`。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera:128-132)

`PixelCamera` 只改 `updateMatrix`：先把「滚动加震动」乘以倍数、向零截断、再除回去，让画面对齐到画布像素。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#updateMatrix,align:236-238) 滚动可以是负数，所以必须用 `Math.trunc`。

## 图片：Image

- 四种构造：空的、复制另一个、整张贴图、贴图的一块。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#Image) `texture( tx )` 接受贴图对象或者登记表的键，并把取图范围设成整张。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#texture)
- `frame( rect )` 把取图范围记在同名的字段里，把 `width`、`height` 改成这一块的像素尺寸，再重算顶点。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#frame:31-31,frame:68-76,updateFrame,updateVertices) 它留着传进来的那个矩形对象，切图表和动画也共用同一个，不能改它的内容。无参的 `frame()` 返回副本。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#frame:82-84) 给四个整数的 `frame` 以像素为单位，先换算再调用前一个。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#frame:78-80)
- `flipHorizontal`、`flipVertical` 只在 `updateFrame` 里读。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#flipHorizontal,flipVertical,updateFrame:99-121) 改了翻转以后，要等下一次换帧才看得出来。角色转身就靠这个时机，不能在画的时候现读。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#turnTo) `flipVertical` 没有人设成真。
- 画的宽高也在 `updateVertices` 里记下，之后直接改 `width` 字段不影响画出来的大小，只影响 `center` 等计算。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#updateVertices)
- `copy` 复制贴图、取图范围、宽高，**不**复制颜色、缩放、`origin`、翻转。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#copy) `Lightning` 用复制出来的图时，另外设 `origin`。[Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning:73-82)
- `draw` 依次算矩阵、换镜头、画一个四边形，镜头用会向上查找的 `camera()`。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#draw) `vertices`、`verticesBuffer`、`dirty` 是显卡缓冲的写法，换成一个反复使用的 `QuadDraw`。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#vertices,verticesBuffer,dirty)

三个小子类：

- `PseudoPixel` 是 1×1 的白点，两个 `size` 直接设缩放，颜色靠 `color`。[PseudoPixel.java](/pd.ignore/original/PD-classes/com/watabou/noosa/PseudoPixel.java#PseudoPixel,size) 像素粒子 `PixelParticle` 和它的子类都从它来；`Speck` 这种带图案的粒子直接继承 `Image`。[Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#Speck)
- `ColorBlock` 是 1×1 的指定颜色，构造参数里的宽高就是缩放；`width()`、`height()` 返回缩放。[ColorBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ColorBlock.java#ColorBlock,size,width,height)
- `SkinnedBlock` 用重复平铺的贴图填满一块，见下一节。

### 平铺的一块：SkinnedBlock

- 构造时把贴图设成重复平铺，再设大小。[SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#SkinnedBlock) 改的是登记表里那张共用的贴图。
- `frame` 忽略参数，把偏移和缩放重置，取图范围总是整张。它只改写了收矩形的那个重载；读取图范围的无参 `frame()` 没有改写，读的时候不会重置。[SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#frame)
- 偏移 `offsetX`、`offsetY` 以贴图像素计；`scaleX`、`scaleY` 是贴图放大的倍数，2 表示图案画成两倍大；`offsetTo`、`offset`、`scale`、`size` 改完都立刻重算。[SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#offsetX,offsetY,scaleX,scaleY,offsetTo,offset,scale,size,updateFrame)
- `autoAdjust` 是真时把偏移收回到一张贴图以内。[SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#autoAdjust,updateFrame:56-69) 地牢的水没有打开它，偏移一直往负方向累加。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update:350-350) 所以画图接口允许贴图坐标远远超出 0 到 1，由实现取余。

## 动画：MovieClip

- 动画由每帧的秒数 `delay`、取图范围的列表 `frames`、是否循环 `looped` 组成。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#Animation,delay,frames,looped) `delay` 可以在外面改，英雄冲刺时就改它。[HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#sprint)
- `clone` 用 `Math.round( 1 / delay )` 算回帧率，两份共用同一个 `frames` 数组。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#clone) 这里都是正数，`Math.round` 两种语言结果相同。
- `play( anim )` 遇到正在播放的同一个动画、并且它是循环的或者还没播完时，什么也不做；否则从第 0 帧开始，把已经攒的时间 `frameTimer` 清零，立刻换图。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#MovieClip,play) 比较的是不是同一个对象。一个参数的 `play` 只是调用两个参数的那个，软泥怪改写的是两个参数的。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#play:82-84) [GooSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GooSprite.java#play) 网页版合成一个 `play(anim, force = false)`，子类改写它，效果一样。
- `play` 可以传空，表示停止：时间同样清零，图停在当前这一帧。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#play:92-100) 子类没有设某个动画时就会这样。

每帧更新：[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#update,updateAnimation,curAnim,curFrame,frameTimer,finished,paused)

- 攒的时间**超过**一帧的时长就前进一帧，正好相等时不前进；一次更新可以前进好几帧。
- 到了最后一帧再前进时：循环的回到第 0 帧，不循环的停在最后；两种都把 `finished` 设成真，并通知 `listener`。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#updateAnimation:57-68,listener,Listener,onComplete) 循环动画每播完一轮都会通知一次。
- 通知以后 `while` 会不会继续，看回调有没有换动画。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#updateAnimation:55-73,play:92-96)
  - 回调里 `play` 了别的动画，或者重放了已经播完的这一个：攒的时间已经清零，`while` 立刻结束，剩下的时间丢掉，不会带进新动画。攻击动画播完换成待机就是这样。
  - 没有换：`while` 用剩下的时间接着走。不循环的动画停在最后一帧，剩下的时间每超过一帧的时长就再通知一次，所以**同一次更新里可能通知好几次**。
  - 死亡动画属于后一种：怪物每收到一次通知就加一个淡出的 `AlphaTweener`，一帧隔得久时会加好几个。[MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#onComplete:40-52) 它们同时走完，看不出差别。照原版写，不要改成只通知一次。
- 回调里可能把动画设成空，原版为此检查一次。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#updateAnimation:64-67)
- 帧号变了才换图。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#updateAnimation:75-77) 回调里调用 `play` 已经换过图，帧号是 0；这里再换一次也是同一张，结果一样。

回调会推进游戏规则，例如攻击动画播完时结算攻击。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete:415-435) 所以场景树的更新不能依赖画布，没有画图接口也要能跑。

## 切图表：TextureFilm

- `TextureFilm` 按宽高把贴图切成格子，从左到右、从上到下编号，键是编号，值是 0 到 1 的矩形；除不尽的边角丢掉。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#L27,TextureFilm:50-68,frames,texWidth,texHeight) 省略高度时用整张贴图的高。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm:46-48)
- 只传贴图时只登记一项：键是空，值是整张。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm:36-44,FULL)
- 从另一张切图表的一格里再切：先用护甲等级取出一行，再切成帧。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm:70-89) [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateArmor:58-58)
- `add` 登记，`get` 取，没有登记过返回空；`width`、`height` 把矩形换成像素尺寸。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#add,get,width,height)
- 原版用到的贴图宽高都是 2 的整数次幂，所以这些除法和减法没有舍入误差，用双精度算出来的格数和原版一样。以后换成别的尺寸时，`cols`、`rows` 可能因为差一点点而少算一格。[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm:77-80)
- `get` 返回空时，后面的 `frame` 在原版会抛空指针。网页版在 `setFrames` 和 `frame` 里检查并抛错，不能让 `undefined` 混进去。

## 地图：Tilemap

- `map( data, cols )` 记下地形数组和列数，算出大小，把 `updated` 设成整张。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#Tilemap,map,data,mapWidth,mapHeight,size,cellW,cellH) 它留着数组本身，不是副本。[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap:38-38)
- `updated` 是需要重画的格子范围。画的时候如果不为空，就按数组**这时**的值重算这些格子，再清空。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#updated,updateVertices,draw:148-150) 所以数组改了、但没有登记进 `updated` 的格子，画面上还是旧的样子，登记相邻的格子时可能一起刷新出来。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#updateMap)
- `updated` 只能有一个矩形，登记两个相隔很远的格子时，中间的全部重算，见 [Rect.java](/pd.ignore/original/PD-classes/com/watabou/utils/Rect.java#union)。
- 画的时候用的是自己的 `camera` 字段，不向上查找，是空就用主镜头。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#draw:152-152) [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera:121-123) `Flare` 也是这样。[Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#drawRays:175-175) 两处在地牢里都没有设过这个字段，所以都用主镜头。
- 数组里的值在切图表里找不到时，原版抛空指针。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#updateVertices:94-94) 网页版也抛错。
- `texture`、`tileset` 给揭开暗门的效果用；`vertices`、`quads` 换成 `TileGrid.uvs`。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#texture,tileset,vertices,quads) [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#tile)

## 文字：BitmapText 和 Font

原版到处用它：飘字、状态栏、物品格、窗口和各个页面。除了飘字，其余都改成 HTML 文字，所以画布里只剩飘字。[FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#FloatingText) [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#createText)

- `text`、`font` 各有读和写。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#BitmapText,text,font) 改文字会把 `dirty` 设成真，改字体不会，所以要先改字体再改文字。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#text:204-207,font:196-198,dirty) [FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset:81-91)
- 画的时候如果 `dirty`，重新排字：从左到右，每个字的位置加上字宽和 `tracking`，最后减掉多加的一个 `tracking`；高度取最高的字。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#draw,updateVertices,vertices,quads,realLength) 空字符串的宽高都是 0。
- `measure` 用同样的规则只算宽高。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#measure) 改了文字以后，要调用 `measure` 或者画过一次，`width`、`height` 才是新的。
- 文字是空时当作空字符串。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#updateVertices:103-105,measure:166-168) 遇到字体里没有的字，原版抛空指针；网页版也抛错，消息里写明是哪个字。
- `updateMatrix` 忽略 `origin`，并且先缩放、后旋转，和 `Visual` 相反。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#updateMatrix)
- `baseLine` 返回基线乘缩放。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#baseLine:188-190) `destroy` 清空字段。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#destroy)

字体 `Font` 是一张切图表，键是字符：[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#Font,texture,tracking,baseLine:220-220,lineHeight,autoUppercase,LATIN_UPPER,LATIN_FULL)

- `colorMarked` 按分隔色量出每个字的宽度：从左往右，一整列都是分隔色就是字的边界。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#colorMarked,splitBy) 空格的宽度是图左边第一段分隔色的宽度。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#splitBy:275-283) 原版传的分隔色是全 0，所以图里透明像素的颜色必须当成 0 读。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134)
- `lineHeight` 和 `baseLine` 默认取第一个字的高；游戏创建字体以后会改 `baseLine` 和 `tracking`。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#splitBy:313-313)
- 按固定宽度切的公开构造没有调用处，不移植。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#Font:232-263)
- `get( char )` 在 `autoUppercase` 时先转大写；只有字符表正好是 `LATIN_UPPER` 时才打开，游戏里的字体都不是。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#get)

## 粒子

### 发射器：Emitter

- 发射的范围是一个矩形 `x, y, width, height`，或者一个物体 `target`。`pos` 给坐标时会清掉 `target`；给物体时，不清坐标。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#Emitter,x,y,width,height,target,pos) 以物体为范围时，每次发射都读它当时的位置和没有缩放的宽高。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#emit:116-130)
- `start( factory, interval, quantity )`：`quantity` 是 0 表示一直发。`burst` 是间隔 0，`pour` 是数量 0。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#start,burst,pour,interval,quantity,factory) 开始时计时器取 0 到一个间隔之间的随机数，所以同时开始的发射器会错开。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#start:90-91,time,count)
- 更新时先发射，再更新子节点，所以新粒子当帧就更新一次。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#update) 攒的时间每超过一个间隔就发一个，正好相等时不发；发满数量就把 `on` 设成假。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#update:99-108,on)
- 间隔是 0 时，`time` 要大于 0 才发，所以 `elapsed` 是 0 的那一帧不发。间隔和数量都是 0 会死循环，原版没有这样调用。
- 停了以后，`autoKill` 是真并且没有活着的粒子时 `kill` 自己；这一帧仍然接着更新子节点。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#update:109-113,autoKill) 铁匠的火花发射器关掉它，好反复使用。[BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java#link)
- `lightMode` 在 `start` 时从 `Factory` 读一次。是真时，先换成加法混合，画全部子节点，再换回普通混合。[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#lightMode,draw,Factory,emit:145-145)

子类会改 `emit` 和 `update`：

- 气体发射器每次在每个浓度大于 0 并且看得见的格子各发一个；气体的总量小于等于 0 时什么也不发。[BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit)
- 火把、烟囱、下水道口这几个装饰，所在的格子看不见时把自己设成看不见，并且**完全不更新**，计时器和已有的粒子都停住，看见以后接着走。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#update) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#update) [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#update)
- 法术弹在父类更新之后移动自己的 `x`、`y`，只在 `on` 是真时移动；飞到以后把 `on` 设成假并调用回调，剩下的粒子消失以后才自动结束。[MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java#update:159-171)

`Speck.factory` 按种类缓存工厂，不看 `lightMode` 参数：同一种类第一次用什么参数，以后就一直是那个。[Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#factory)

### 像素粒子：PixelParticle

- `size` 字段是初始大小，`lifespan` 是寿命，`left` 是剩余时间；`reset` 复活并重设位置、颜色、大小、寿命，不重设速度和透明度。[PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#PixelParticle,size,lifespan,left,reset) 构造时把 `origin` 设成 0.5，所以从中心缩放。[PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#PixelParticle:30-34)
- 时间到了 `kill`，不从发射器里移除，等着再用。[PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#update:48-55)
- `Shrinking` 随剩余时间变小。它在父类更新之后算，死掉的那一帧 `left` 小于等于 0，缩放也是 0 或负数，但已经不存在，不会画。[PixelParticle.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/PixelParticle.java#Shrinking,update:58-62)

## 补间动画

- `Tweener` 是场景树的一个节点，要加进组里才会走。[Tweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Tweener.java#Tweener,target,interval,elapsed) 时间没到时按进度更新值；到了就用进度 1 更新一次，通知完成，再 `kill`。[Tweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Tweener.java#update,updateValues,onComplete,listener,Listener)
- 通知在 `kill` 之前。回调里把自己从组里移走是常见做法；没有移走的，`kill` 以后一直留在组里占着位置，投掷物的位移动画就是这样。[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#reset:70-72,onComplete)
- `AlphaTweener` 的起点是 `am + aa`，更新时用 `alpha`，会把 `aa` 清成 0。[AlphaTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/AlphaTweener.java#AlphaTweener,image,start,delta,updateValues)
- `PosTweener` 的起点是副本，终点是传进来的对象本身。[PosTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/PosTweener.java#PosTweener,visual,start,end,updateValues)
- `ScaleTweener` 的起点是物体的 `scale` 对象**本身**，每次更新给物体换一个新的 `scale` 对象。[ScaleTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/ScaleTweener.java#ScaleTweener,visual,start,end,updateValues) 不能为了省事改成原地修改 `scale`，那样起点会跟着变。

## 点击区域：TouchArea 和 Touchscreen

地牢里只有选格子的 `CellSelector` 用它。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#CellSelector)

- `Touchscreen` 记着按下的每根手指，把动作逐个发给 `event` 的监听者，后登记的先收到。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#Touchscreen,event,pointers,processTouchEvents) 按下和抬起时传这根手指，移动时先更新全部手指，再传空。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:48-77) `touched`、`x`、`y` 没有读取处，不移植。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#x:34-34,y:35-35,touched)
- `Touch` 有按下的位置 `start`、现在的位置 `current`、是否按着 `down`。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#Touch,start,current,down,update,up) 抬起时不更新 `current`，它停在最后一次移动的位置。
- `TouchArea` 构造时登记监听，`destroy` 时取消。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#TouchArea,destroy) 给一个物体当范围，或者自己就是范围；后一种把 `visible` 设成假。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#TouchArea:38-45,target)
- 收到通知时，自己或上级不是 `active` 就忽略。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:50-52) 用按下的位置判断有没有点中，点中就不再传给后面的监听者。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:54-58)
- `touch` 是第一根手指，只有它抬起才算点击，而且先调用 `onTouchUp` 再调用 `onClick`；第二根手指只触发按下和抬起。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#touch,onSignal:60-76,onTouchDown,onTouchUp,onClick)
- 移动时，有手指按着就调用 `onDrag`，传的总是第一根手指。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:80-82,onDrag) 没点中范围的手指抬起时，如果 `touch` 不是空，就调用 `onTouchUp` 并把 `touch` 设成空，不算点击；`touch` 是空就什么也不做。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:84-87) 这里不检查抬起的是不是 `touch` 记着的那一根，所以第二根手指在范围外抬起，也会让还按着的第一根被忘掉，之后不再收到拖动和点击。照原版写。`reset` 忘掉手指。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#reset)
- 双指缩放在 `onTouchUp` 里把 `touch` 换成另一根手指，并故意把 `dragging` 设成真，好让接下来的 `onClick` 不算点格子。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchUp,onClick) 所以 `touch` 要让子类能改，`onTouchUp` 之后要重新读它。

浏览器还会发出「取消」，例如系统手势打断触摸。原版对安卓的取消什么也不做，手指会留在 `pointers` 里。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:46-79) 网页版的 [Touchscreen.ts](/src/platform/Touchscreen.ts) 照抬起处理，另外把那根手指的 `canceled` 设成真；`TouchArea` 看到它是真就不调用 `onClick`，其余照做。

## 贴图的登记表

- `SmartTexture` 在画面里只当成「一张多大的图」：`width`、`height` 和 `uvRect`，后者把像素矩形换成 0 到 1。[SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#SmartTexture,width,height,uvRect)
- 过滤和平铺方式默认是取最近像素、不平铺。[SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#SmartTexture:40-52,filter,wrap,fModeMin,fModeMax,wModeH,wModeV) 原版两个方向总是设成一样，网页版各合成一个字段。
- `TextureCache` 用键找贴图：键是文件名，或者类这样的唯一标记。[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#TextureCache,all,add,contains,get) `createSolid` 按颜色缓存 1×1 的纯色图。[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#createSolid) `get` 也接受贴图对象本身，原样返回。[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#get:98-100)
- 原版第一次 `get` 时才载入，是同步的。[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#get:104-106,getBitmap,context,bitmapOptions) 浏览器只能异步载入，所以网页版在进场景之前载入全部图片，把名字和宽高登记好；`get` 遇到没登记的名字抛错。
- `bitmap`、`reload`、`delete`、`clear` 管显存里的内容，归画图接口的实现；`createGradient`、`clear` 没有调用处。[SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#bitmap,reload,delete) [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#reload,clear,createGradient)

雾是例外：它直接给像素。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#updateVisibility:104-104) 整数按 `0xAARRGGBB` 写，却没有经过别的贴图都要走的红蓝换位，屏幕上红蓝是反的，见[两份方案里说法不同的事实](#两份方案里说法不同的事实)。

## 主循环：Game

`Game` 是安卓的应用类，网页版只留下画面要读的几个量和主循环：

- `width`、`height` 是画布像素尺寸，`density` 是屏幕密度，`elapsed` 是这一帧的秒数，`timeScale` 是时间倍数。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#Game,width,height,density,elapsed,timeScale) 原版没有代码在外面改 `timeScale`，只有换场景时设回 1。
- 时钟和次序见[每一帧的次序](#每一帧的次序)。尺寸变了只改这两个量，镜头不会跟着变。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onSurfaceChanged) 窗口可以随时改变大小，网页版要在尺寸变化时重建镜头，这是新写的行为，归移植 `GameScene` 的人。
- 触摸和按键先攒着，到更新时一起处理。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onTouch,motionEvents,onKeyDown,onKeyUp,keysEvents) 网页版的触摸也这样做，不能在浏览器的事件里直接改场景。
- 其余由平台服务或界面代替：应用的启动和暂停 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onCreate,onPause,onDestroy,destroyGame,onSurfaceCreated)，安卓的画布 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#view,holder)，版本号、振动和全局实例 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#version,vibrate,instance)，换场景 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#resetScene,switchScene:247-250,scene:252-254)。

## 画图接口怎么用

### 画图接口代替了什么

`NoosaScript` 是原版唯一的着色器，每个物体都通过它画。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#NoosaScript,get,use,shader,SHADER,uCamera,uModel,uTex,uColorM,uColorA,aXY,aUV) 颜色公式只有一行：「贴图颜色 × 乘 + 加」。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#SHADER:164-166)

| 原版 | 画图接口 |
|---|---|
| 清屏、忘掉镜头 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#resetCamera,lastCamera) | `beginFrame` |
| 换镜头、设裁剪范围 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera) | `setCamera`，直接传 `Camera` |
| `glBlendFunc` [Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#draw) | `setBlend` |
| 画一个四边形 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#drawQuad,lighting) | `drawQuad` |
| 画一批四边形：地图 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#drawQuadSet) | `drawTiles` |
| 画一批四边形：文字 [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#draw:94-94) | 每个字一次 `drawQuad`，共用矩阵和颜色，用 `x` 排开 |
| 画三角形 [NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#drawElements) | `drawRays`，只有光芒用到 |

混合方式和镜头是「设了以后一直有效」，不放在每次绘制的数据里：原版的发射器只设一次混合方式，里面的子节点各画各的，不知道自己是不是在加法混合里。火把就是这样，它里面的光晕也按加法画。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#Torch:169-180) 原版画完一律改回普通混合，不是恢复成之前的；移植时照写 `setBlend('add')`、画、`setBlend('normal')`。没有发现地牢里有两层加法混合套在一起的情况。

测试时用 [recording-renderer.ts](/src/render/recording-renderer.ts)，它把当时的镜头和混合方式附在每条绘制记录上，还会在这些时候抛错：混合方式已经是 `add` 又设一次 `add`，一帧结束时没有改回 `normal`，数字是 `NaN` 或无穷大，地图有格子变了却不在 `changed` 里。

### 每种画面效果怎么表达

| 效果 | 怎么用接口表达 | WebGL2 怎么实现 | Canvas 2D 怎么实现 |
|---|---|---|---|
| 雾 [FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#FogOfWar) | 一次 `drawQuad`：`pixels` 贴图，`filter` 是 `linear`，一个贴图像素对一格，`scale` 是 16，左上角偏移半格。看得见的范围变了就改像素、`version` 加一 | 重传贴图，画一个四边形 | 自己插值成放大的图再贴，只在 `version` 或颜色变换变了时重算 |
| 高亮模式的雾 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#brightness:379-385) | 同上，`am = 2, aa = -1` | 着色器里先算再截断 | 插值以后套公式，算进同一张图 |
| 水面滚动 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:132-136) | 一次 `drawQuad`：`wrap` 是 `repeat`，`uv` 随偏移平移，可以是很大的负数 | 偏移取余，平铺采样 | 由 `uv` 算出图案的平移和缩放，填一个矩形 |
| 地形 [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap) | `drawTiles`：`grid` 一直是同一个对象，`changed` 是这次改了的格子 | 改对应的顶点，一次画完 | 在离屏画布上重画这些格子，整张贴一次 |
| 揭开暗门 [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#discover) | 旧地砖是一个 `Image`，用 `AlphaTweener` 淡出，普通的 `drawQuad` | 进批次 | 贴图 |
| 发光物品 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#update:182-201) | `drawQuad`，三个乘相同，加是附魔颜色乘强度 | 直接用 | 方案里的三步相加 |
| 受击闪白 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#flash) | `drawQuad`，`ra = ga = ba = 1` | 直接用 | 贴白色剪影 |
| 冰冻 [IceBlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java#update) | `drawQuad`，`tint` 的结果，分量可以超过 1 | 直接用 | 三步相加，半透明像素有少量色差 |
| 加法混合粒子 [Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#draw) | `setBlend('add')`，每个粒子一次 `drawQuad`，再 `setBlend('normal')`。多数粒子是 `solid` 贴图；混乱气体是图片贴图，带旋转，每个粒子颜色随机 [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#use) | 同一批里带一个加法标记 | 换成 `lighter`，纯色用填矩形，混乱气体用方案里的分通道相加 |
| 幽灵 [GhostSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GhostSprite.java#draw) | 整个精灵按加法画：`setBlend('add')`，一次 `drawQuad`，图片贴图，`setBlend('normal')` | 同一批里带一个加法标记 | 换成 `lighter` 贴图；受击闪白时贴白色剪影，同样用 `lighter` |
| 闪电 [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#draw) | 加法混合里的若干 `drawQuad`，矩阵带旋转和拉伸 | 进批次 | 旋转后贴图 |
| 死亡射线 [DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#draw) | 同上，一次 | 同上 | 同上 |
| 光晕 [Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#Halo) [TorchHalo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/TorchHalo.java#draw) | `drawQuad`，`pixels` 贴图。`TorchHalo` 自己设加法混合；直接用的 `Halo` 不设，跟着外面，火把里的就是加法 | 直接用 | 贴变色后的图 |
| 法杖匠的护罩 [WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java#Shield,draw) | 加法混合里一次 `drawQuad`，同一张贴图，`am = -1, aa = 1`。圆外的像素透明度变成 1、颜色是黑，只有加法混合才看不见；用普通混合会画出一个黑方块 | 直接用 | 另存一张透明度取反的图，圆外留空 |
| 光芒 [Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#draw) | `drawRays`，旋转和缩放在矩阵里；`King` 的黑色光芒用普通混合 [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L184) | 小着色器或三角形 | 预先画成图再旋转 |
| 飘字 [FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset) | 每个字一次 `drawQuad`，`hardlight` 上色 | 进批次 | 贴变色后的字体图 |
| 角色头上的血条 [HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#update) | 画在画布里。两次 `drawQuad`，`solid` 贴图 | 进批次 | 填矩形 |
| 全屏闪光、进场淡入 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader:304-313) | 换成界面镜头，一次 `drawQuad`，`solid` 贴图；闪光用加法混合 | 直接用 | 填矩形 |
| 镜头缩放、滚动、裁剪 | `setCamera( camera )`，矩阵里有缩放、滚动和震动，另外四个数是裁剪矩形 | 传矩阵，设 `scissor` | 设变换；镜头盖满画布时不用裁剪 |

全屏闪光这个例子说明，换镜头以后要能换回来：每个物体画之前都调用 `setCamera`，和原版一样。实现自己判断镜头是不是没有变，要比较数值，不能只比较对象，因为同一个镜头每帧的矩阵不同。

不在接口里的：斜切只用于结局页，矩阵本身能表示；自定义着色器、全屏滤镜、把画面读回来，原版的地牢都没有用到，不留位置。

### 光芒的颜色

光芒的贴图只有两个像素：不透明的白 `0xFFFFFFFF` 和透明的白 `0x00FFFFFF`，线性过滤，中心取第一个像素，外侧取第二个。[Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#Flare:58-59,Flare:76-85) [Gradient.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Gradient.java#Gradient)

第二个像素写进位图以后，再读出来是全 0，不是透明的白：安卓的位图存的是预先乘过透明度的颜色。[Gradient.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Gradient.java#Gradient:28-31) [Texture.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Texture.java#handMade:130-136) 所以从中心到外侧，颜色和透明度同时从 1 降到 0，乘在一起以后，加法混合的亮度按平方下降，比只有透明度下降要暗。接口按这个写。这是按安卓位图的通常行为推出来的，没有在真机上核对。

### 两份方案里说法不同的事实

| 问题 | 源码里是怎样 |
|---|---|
| 雾的颜色：WebGL2 方案说红蓝是反的，Canvas 2D 方案没有提 | 反的。`updateVisibility` 直接调用 `pixels`，没有经过 `handMade` 的换位；小端机器上 `0xcc442211` 的四个字节依次是 `11 22 44 cc`，被当成红、绿、蓝、透明度读。[FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#MAPPED,updateVisibility:104-104) [Texture.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Texture.java#pixels:81-102,handMade:138-149) 接口的 `pixels` 按红、绿、蓝、透明度排，照原版屏幕上的样子就写成这四个字节 |
| 镜头列表：Canvas 2D 方案要去掉，WebGL2 方案照搬 | 要保留。两份方案都把闪光和淡入留在画布里，它们用界面镜头；主镜头缩放以后，用主镜头画不满屏幕。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader:280-289) |
| `Resizable`：Canvas 2D 方案照搬，WebGL2 方案不移植 | 没有代码把它当类型用，不移植 |
| 光芒的渐变：两份都写成两色之间的直线渐变 | 颜色也跟着降到 0，见[光芒的颜色](#光芒的颜色) |
| 字体的字宽：WebGL2 方案提前量好存成表，Canvas 2D 方案载入后读像素 | 两种都可以。`splitBy` 只要一个能读像素的对象，脚本里和浏览器里都能调用 |
| `Tilemap`、`Flare` 用哪个镜头：只有 Canvas 2D 方案提到 | 用自己的 `camera` 字段，不向上查找，见[地图](#地图tilemap) |
| 发射器里的光晕：WebGL2 方案说也按加法画，Canvas 2D 方案说内层画完会变回普通混合 | 两句都对，不矛盾：`Halo` 自己不设混合方式；它的两个子类 `TorchHalo` 和 `WandmakerSprite.Shield` 都设成加法。[WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java#draw)[Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#Halo) [TorchHalo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/TorchHalo.java#draw) |

## 网页版放在哪里、怎么拆

场景树属于游戏画面，放 `src/render/noosa/`，除了下表写明的，和 Java 文件一对一。依据是[架构骨架](../../architecture/boundaries.md#五个部分各管什么)。

| 文件 | 内容 |
|---|---|
| `src/platform/Game.ts` | `Game` 的静态字段 `width`、`height`、`density`、`elapsed`、`timeScale`，时钟，一帧里先后做什么。平台服务不能 import 画面，所以每帧的更新和绘制由外面传函数进来 |
| `src/platform/game-host.ts` | 把 `Game` 接到浏览器上：画布尺寸和屏幕密度、`requestAnimationFrame` 循环、页面可见性。代替安卓的画布和暂停、恢复的通知 |
| `src/platform/Touchscreen.ts` | 手指的记录和通知。同目录的 `input-queue.ts` 攒着触摸和按键，`browser-input.ts` 接收浏览器的事件 |
| `src/shared/RectF.ts` | 代替安卓的 `RectF`：四条边、复制、`width`、`height`、`offset`。它是表示矩形的小工具，所以放公共目录 |
| `src/render/render-random.ts` | 画面共用的随机数实例，写成 `new Random(() => Math.random())`，测试才能替换 `Math.random`。逻辑有自己的实例，两边不能共用，否则粒子会消耗逻辑的随机数 |
| `src/render/scene-loop.ts` | `Game` 里 `update`、`draw`、`switchScene` 和画面有关的部分，次序是：换场景、`processInput()`、场景更新、镜头更新、开始一帧、画、结束一帧 |
| `src/render/textures/SmartTexture.ts`、`TextureCache.ts` | [贴图的登记表](#贴图的登记表)，`SmartTexture` 实现接口的 `Texture`。不含任何画法 |
| `src/render/noosa/Matrix.ts` | `glwrap.Matrix` 里移植的四个方法和常量 |
| `src/render/noosa/Gizmo.ts`、`Group.ts`、`Visual.ts`、`Camera.ts`、`Scene.ts` | 场景树的骨架。`Scene` 只有 `camera`、`create`、`destroy`、`pause` |
| `src/render/noosa/TextureFilm.ts`、`Font.ts` | 切图表和字体。`Font` 从 `BitmapText` 里拆出来，好让它不依赖场景树 |
| `src/render/noosa/Image.ts`、`PseudoPixel.ts`、`ColorBlock.ts`、`SkinnedBlock.ts`、`MovieClip.ts` | 图片和动画 |
| `src/render/noosa/Tilemap.ts`、`BitmapText.ts` | 地图和文字 |
| `src/render/noosa/tweeners/` | `Tweener`、`AlphaTweener`、`PosTweener`、`ScaleTweener` |
| `src/render/noosa/particles/` | `Emitter`、`PixelParticle` |
| `src/render/noosa/TouchArea.ts` | 点击区域 |

`PixelCamera`、`chooseFont`、`align`、`Fader` 在游戏的 `PixelScene` 里，归移植 `GameScene` 的单元。

血条 `HealthIndicator` 在原版的界面包里，网页版归画面，也由那个单元移植。它改成继承 `Group`，在自己的构造里建好底色和血量两个子节点，不搬 `Component` 和 `createChildren`；用到的只有 `update` 和 `target`。[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#HealthIndicator,createChildren,update,target)

### 分成几组，谁等谁

| 组 | 内容 | 要等 |
|---|---|---|
| 1 骨架 | `Game.ts`、`render-random.ts`、`Matrix`、`Gizmo`、`Group`、`Visual`、`Camera`、`Scene`、`scene-loop.ts` | 不用等 |
| 2 贴图和切图 | `RectF`、`SmartTexture`、`TextureCache`、`TextureFilm`、`Font` | 不用等 |
| 3 触摸 | `Touchscreen.ts`，然后 `TouchArea` | 前一半不用等，后一半等 1 |
| 4 图片和动画 | `Image`、`PseudoPixel`、`ColorBlock`、`SkinnedBlock`、`MovieClip` | 1、2 |
| 5 地图和文字 | `Tilemap`、`BitmapText` | 1、2 |
| 6 补间动画 | 四个 `Tweener` | 1 |
| 7 粒子 | `Emitter`，然后 `PixelParticle` | 前一半等 1，后一半等 4 |

- 1、2 和 3 的前一半可以同时开始。1 做完以后 6、`Emitter`、`TouchArea` 就能开始；1、2 都做完以后 4、5 同时开始。
- `Gizmo`、`Group`、`Visual`、`Camera` 互相用到对方的类型，必须一个人写。为了让别人早点开始，先写好字段和方法的签名并通过类型检查，再填内容。
- 画图接口的实现不依赖这里的任何一组，可以同时做。

### 所有人都要遵守的约定

**画的时候传接口。** `draw()` 改成 `draw(renderer: Renderer)`，由 `Group.draw` 一路往下传。原版靠全局的 `NoosaScript.get()`，改成参数以后测试不用换全局对象。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#get) `update()` 不加参数，时间仍然读 `Game.elapsed`，传给 `GameMath.speed`。

**镜头是空时用主镜头。** `Camera` 提供静态方法 `Camera.orMain(camera)`，主镜头也没有时抛错。[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java#camera:121-123) `Image`、`BitmapText` 传 `this.getCamera()`，`Tilemap`、`Flare` 传 `this.camera`。

**字段、方法、重载的名字。** Java 允许字段和方法同名，允许子类的字段遮住父类的同名字段，按参数类型选重载；TypeScript 前两样都不行，第三样只在一个类里能勉强做到。所有人按下面几条规则起名，表里已经定了的照表写，移植调用处时也照表换。

1. 一个类里字段和方法不同名。子类的字段不和任何上级的字段或方法同名，子类的方法也不和任何上级的字段同名。
2. 子类的私有字段遮住上级同名字段的，是两个不同的变量，必须另起名，不能合并成一个。
3. 子类的方法和上级同名、但参数不同的，在 Java 里是重载，在 TypeScript 里会变成改写，要改名，不靠参数个数区分。上级有几个重载、子类只改写其中一个的，上级的几个重载要拆成不同的名字。
4. 同一个类里的几个重载，子类都不改写时，可以保留一个名字，按参数个数或类型区分。
5. Java 的 `private static` 字段写成文件里的常量或变量，不写成类的静态字段。这样不会和上级的字段相撞。

引擎的类：

| 类 | 原名 | 网页版 |
|---|---|---|
| `Gizmo` | 方法 `camera()` | `getCamera()`；字段 `camera` 不变 |
| `Gizmo` | 方法 `remove()` | `removeSelf()`；`Group.remove(g)` 不变 |
| `Visual` | 方法 `width()`、`height()` | `scaledWidth()`、`scaledHeight()`；字段不变。`ColorBlock` 改写的也是这两个 |
| `Camera` | 方法 `zoom(…)` | `setZoom(…)`；字段 `zoom` 不变 |
| `Camera` | 方法 `screenWidth()`、`screenHeight()` | `scaledWidth()`、`scaledHeight()`；字段不变 |
| `Image` | 方法 `texture( tx )` | `setTexture(tx)`；`texture` 照样直接读写，但写成一对读写属性（`get`、`set`），还没设贴图时读它会抛错 |
| `Image` | 字段 `frame` | `frameRect` |
| `Image` | 方法 `frame( rect )` | `frame(rect)`，不变，`SkinnedBlock` 只改写它 |
| `Image` | 方法 `frame()` | `getFrame()` |
| `Image` | 方法 `frame( left, top, width, height )` | `framePixels(left, top, width, height)`。只收整数，收到小数抛错；原版的参数是 `int`，调用处的除法要写 `Math.trunc` |
| `SkinnedBlock` | 方法 `offsetX()`、`offsetY()` | 去掉，字段 `offsetX`、`offsetY` 改成公开，直接读 |
| `SkinnedBlock` | 方法 `scale( x, y )` | `setTextureScale(x, y)`；`scale` 是继承来的字段 |
| `MovieClip` | 内部类 `Animation`、内部接口 `Listener` | 从 `MovieClip.ts` 单独导出，叫 `Animation`、`AnimationListener` |
| `Animation` | 方法 `frames(…)` | `setFrames(film, ...keys)` 按键从切图表里取，`setFrames(frames)` 直接用传进来的数组、不复制；字段 `frames` 不变 |
| `AnimationListener` | `onComplete( anim )` | `onAnimComplete(anim)` |
| `Tweener.Listener` | `onComplete( tweener )` | `onTweenComplete(tweener)`；`Tweener` 自己的无参 `onComplete()` 不变 |
| `BitmapText` | 字段 `text`、`font` | `currentText`、`currentFont`；方法 `text(…)`、`font(…)` 不变。子类直接给 `font` 赋值的，改成调用 `font(value)` [FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset:84-84) |
| `Tweener.Listener` | 嵌套的接口 | `TweenerListener`，和 `Tweener` 同一个文件 |
| `Emitter.Factory` | 嵌套的类 | `EmitterFactory`，和 `Emitter` 同一个文件 |
| `PixelParticle.Shrinking` | 嵌套的类 | `ShrinkingParticle`，和 `PixelParticle` 同一个文件 |
| `PixelParticle` | 字段 `size` | `initialSize`；方法 `size(…)` 不变。粒子子类里写 `size = 4` 的地方跟着改 |
| `PixelParticle` | 方法 `reset( x, y, color, size, lifespan )` | `resetPixel(x, y, color, size, lifespan)`。二十多个粒子子类各有自己的 `reset( x, y )`、`reset( x, y, emitter )`、`reset( index, x, y )`，都保留 `reset`。改名后要换的调用处只有溅射、店主的金币、标题页火球的火星，和 `ForceParticle` 里的 `super.reset` [Splash.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Splash.java#emit) [ShopkeeperSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShopkeeperSprite.java#onComplete) [MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java#reset:337-338) |

浏览器自带同名的全局类 `Animation` 和 `Image`。用到引擎的这两个类时漏写 `import`，拿到的是浏览器的那个，不一定报错。

`onComplete` 分成两个名字，是因为 `CharSprite` 同时实现两种监听，它的十几个子类只改写动画那一个；不分开，子类就会把补间动画的通知也接过去。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete) [MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#onComplete)

游戏的类：

| 类 | 原名 | 网页版 |
|---|---|---|
| `CharSprite` | 动画字段 `idle`、`run`、`attack`、`operate`、`zap`、`die` | `idleAnim`、`runAnim`、`attackAnim`、`operateAnim`、`zapAnim`、`dieAnim`；方法 `idle()`、`attack( cell )` 等不变 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#idle,run,attack,operate,zap,die) |
| `CharSprite` 的子类 | 自己的动画字段 | 一律加 `Anim`：`HeroSprite` 的 `flyAnim`、`readAnim`，`GooSprite` 的 `pumpAnim`、`jumpAnim`，`TenguSprite` 的 `castAnim`，`MonkSprite` 和 `SeniorSprite` 的 `kickAnim` [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#fly,read) [GooSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GooSprite.java#pump,jump) |
| `CharSprite` | 方法 `attack( cell, callback )` | `attackWithCallback(cell, callback)`；`attack(cell)` 不变，子类只改写它 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#attack:165-169) [ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#attack) |
| `CharSprite` | 方法 `add( state )`、`remove( state )` | 不变。`Gizmo.remove()` 改名以后就不相撞了 |
| `HeroSprite` | 静态字段 `tiers` | 文件里的变量 `tiersFilm`；方法 `tiers()` 不变 |
| `BlacksmithSprite` | 字段 `emitter` | `forgeEmitter`；`emitter()` 是继承来的方法 [BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java#emitter) |
| `ItemSprite` | 方法 `drop( from )` | `dropFrom(from)`；无参的 `drop()` 不变，`DiscardedItemSprite` 只改写它 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop) [DiscardedItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/DiscardedItemSprite.java#drop) |
| `Halo` | 字段 `brightness` | `haloBrightness` [Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#brightness) |
| `Halo` | 方法 `radius( value )` | `setRadius(value)`；字段 `radius` 不变 [Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#radius) |
| `Halo` | 方法 `point( x, y )` | `centerAt(x, y)`。它设的是圆心，和继承来的 `point` 意思不同 [Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java#point) |
| `Flare` | 方法 `color( color, lightMode )` | `rayColor(color, lightMode)` [Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#color) |
| `CheckedCell` | 字段 `alpha` | `currentAlpha` [CheckedCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CheckedCell.java#alpha) |
| `Enchanting` | 字段 `color`、`phase` | `glowColor`、`stage`。`ItemSprite` 的 `phase` 是发光的进度，是另一个变量 [Enchanting.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Enchanting.java#color,phase) |
| `Lightning` | 字段 `length` | `pointCount`。`Group` 的 `length` 是子节点列表的长度 [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#length) |
| `MagicMissile` | 字段 `time` | `timeLeft`。`Emitter` 的 `time` 是发射的计时器 [MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java#time) |
| `Torch`、`Smoke`、`Sink` | 字段 `pos` | `cell`；`pos(…)` 是继承来的方法 [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#pos) [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#pos) [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#pos) |
| `Smoke`、`Sink` | 静态字段 `factory` | 文件里的常量。`Emitter` 的 `factory` 是当前用的工厂 |
| `WindParticle` | 字段 `size` | `windSize`。它遮住了 `PixelParticle` 的 `size` [WindParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WindParticle.java#size) |
| `WindParticle` | 静态字段 `angle`、`speed` | 文件里的变量 `windAngle`、`windSpeed`，全部风粒子共用；写 `super.speed` 的地方是粒子自己的 `speed` [WindParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WindParticle.java#angle,speed,reset) |
| `HealthIndicator` | 字段 `target` | `currentTarget`；方法 `target(…)` 不变 |

这张表按原版画面里全部继承 `Gizmo` 的类查过，只差归界面、不画在画布里的类。

**父类构造时会调用子类的方法，字段声明要小心。** `Image` 的构造会调用 `frame`，`SkinnedBlock` 改写了它，在里面给 `scaleX` 等字段赋值。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#Image:53-56,texture:63-66) [SkinnedBlock.java](/pd.ignore/original/PD-classes/com/watabou/noosa/SkinnedBlock.java#frame) TypeScript 的字段声明在父类构造**之后**执行，连没有初始值的声明也会把字段改回 `undefined`。这种字段要写成 `declare protected scaleX: number;`。写成 `protected scaleX = 0;`、`protected scaleX!: number;` 都不行，后一种只是让类型检查不报错，运行时照样变回 `undefined`。原版会中招的有两个类：`SkinnedBlock` 的 `scaleX`、`scaleY`、`offsetX`、`offsetY`；`HealthIndicator` 的 `bg`、`level`，它们由 `Component` 的构造调用 `createChildren` 赋值，网页版改成在自己的构造里建，就没有这个问题。以后新写的子类如果改写了 `frame`、`updateFrame`、`updateVertices`，也要检查。Java 里写了初始值的字段同样在父类构造之后才赋值，那种照写就行。

**类的比较。** `recycle` 收一个无参构造的类，比较写成 `g.constructor === c`。

**接口的数据对象反复使用。** 每个物体留一个 `QuadDraw` 对象，矩阵原地改，颜色直接传物体自己，因为 `Visual` 的八个字段和 `ColorTransform` 对得上。`Camera` 也一样直接当 `CameraView` 传。粒子多的时候，每次新建会给垃圾回收添很多负担。

## 容易写错的地方

- `Group` 的更新、绘制用下标循环并每步重读长度；`add` 先填空位；`recycle` 只认完全相同的类，并且不复活。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#update,add,recycle)
- 翻转在换帧时生效，不在画的时候生效。[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#updateFrame)
- 看不见的物体也更新；`Visual.isVisible` 不看 `visible` 字段。[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#update:53-55) [Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#isVisible)
- 镜头的宽高、一半宽高都是整数，除法要截断；缩放以后裁剪范围不变。[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#zoom:135-142,focusOn:179-181)
- `MovieClip` 的回调没有换动画时，一次更新里可能通知好几次；换了动画，剩下的时间就丢掉；循环动画每轮都通知。[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#updateAnimation:55-73)
- 暂停的角色每帧都通知一次动画播完，这在 `CharSprite` 里，不在 `MovieClip` 里。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#update:321-323)
- `ScaleTweener` 要换新的 `scale` 对象，不能原地改。[ScaleTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/ScaleTweener.java#updateValues)
- `BitmapText` 的矩阵先缩放后旋转、忽略 `origin`。[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#updateMatrix)
- 颜色的八个数都不截断，画图接口的实现相加以后才截断。`hardlight( int )` 的红色分量不去掉高位。[Visual.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Visual.java#hardlight:203-205)
- `Tilemap` 在画的时候才读地形数组，而且只读 `updated` 里的格子；画完要清空 `updated`，传给接口的 `changed` 要在清空之前记下。[Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#draw:148-150)
- 子类字段的声明会盖掉父类构造期间赋的值，见[所有人都要遵守的约定](#所有人都要遵守的约定)。
- `Lightning` 的整条闪电比两端格子的中心低 4 个地牢像素，也就是图高的一半。前半段在设 `origin` 之前就算好了位置，那时 `origin` 还是 0，没有减掉半高；后半段每帧重算时写成了 `arc.y = y2 - arc.origin.x`，`origin.x` 是 0，也没有减。[Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning:73-82) [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#update:130-131) 两段都偏同样多，所以彼此是接上的。先照搬。以后要修，两段要一起减去 `origin.y`；只把 `origin.x` 改成 `origin.y`，后半段会上移，闪电从中间断开。
