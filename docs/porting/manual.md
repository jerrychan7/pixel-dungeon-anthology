# 移植的手工补充

[移植清单](README.md)和覆盖率只统计一个条目有没有被「对应」或「覆盖：」声明过。数字说不清的东西记在这里，边移植边补。四节固定不变；还没有内容的那一节写着「还没有记录」。

## 排除理由

[exclude.json](exclude.json) 里每排除一个条目，在这里写明是哪个条目、为什么不移植。

- [GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#TAG)：`TAG` 是写安卓系统日志时用的标签。网页版没有安卓系统日志，`GLog` 只把消息发给监听者。
- [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#loadingListener,validateSupporter,disown)：`validateSupporter` 和 `disown` 没有调用处。`loadingListener` 有两个页面设置，但没有任何地方调用它；网页版在启动时就读好徽章，不需要读完再通知。
- [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#resizingNeeded,loadedMapSize,adjustMapSize,adjustPos)：1.6.3 以前的地图更小，这四个成员用来把那时的存档换算成现在的尺寸。网页版没有这样的存档，读到尺寸不对的关卡时抛错。
- 引擎里没有用处的几个成员：
  - [Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#x,y,touched)：`x`、`y` 没有任何地方读写，`touched` 只赋值，没有读取处。
  - [SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#atlas)：`atlas` 只由不移植的 `Atlas` 赋值，没有读取处。
  - [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#createGradient,clear)、[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#resume)：没有调用处。
  - [SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#delete)：只由没有调用处的 `TextureCache.clear` 调用。
  - [Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#clone,copy,skewY,multiply)：没有调用处。
  - [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#Font:232-234,Font:236-263)：按固定宽度切字的两个公开构造，没有调用处。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#holder)：声明以后没有任何地方读写。
- 引擎里有用处、网页版由别处代替的几个成员：
  - [Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#keyListener,onBackPressed,onMenuPressed)：场景收到返回键和菜单键时调用，各个场景会覆盖。网页版由界面处理这两个键，决定关窗口、换页面还是打开菜单。
  - [Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#VOLUME_UP,VOLUME_DOWN)：`Game` 用它们放过音量键，让系统处理。浏览器不把音量键交给页面处理。
  - [Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#invW2,invH2)：把屏幕像素换算成 OpenGL 的坐标，`Camera` 和 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#updateMatrix) 的镜头都用。网页版的镜头矩阵用屏幕像素，换算由 [Renderer.ts](/src/render/Renderer.ts) 的实现做，见[引擎的场景树调研](../research/noosa-scene-graph.md)。
  - [Matrix.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Matrix.java#skewX)：只有结局页 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#updateMatrix) 用，这一页由界面重写。
  - [SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#bitmap,reload)、[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#reload)：把图片上传到显存，和安卓重建画布以后重新上传。由 [Renderer.ts](/src/render/Renderer.ts) 的实现代替；原版从 `bitmap` 字段读像素的地方，改用 [Bitmap.ts](/src/render/textures/Bitmap.ts)。
  - [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#context,bitmapOptions,getBitmap)：从安卓的资源里读图片并解码。图片由浏览器载入和解码，在进场景之前做完，[TextureCache.ts](/src/render/textures/TextureCache.ts) 只登记载入好的贴图。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#instance)：安卓的应用对象，原版靠它读写文件、取资源、换场景、退出。网页版读写文件和取资源由平台服务代替，换场景由 [scene-loop.ts](/src/render/scene-loop.ts) 代替，打开链接和退出归界面。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#version)：标题页显示它，存档时写进去。网页版由应用入口在启动时传入。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#view,onCreate,onDestroy)：安卓的画布，和启动、退出时的通知。画布、尺寸和屏幕密度由 [game-host.ts](/src/platform/game-host.ts) 代替；退出时，由它返回的函数停下每帧的循环，由 `scene-loop.ts` 的 `destroy` 销毁场景。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onSurfaceCreated)：打开混合和裁剪，重新上传全部贴图。由 [Renderer.ts](/src/render/Renderer.ts) 的实现代替。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#vibrate)：只有 [Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#update) 长按时用。按钮由界面重写，要不要振动由界面决定。
- 引擎里整个文件不移植的，理由见[引擎的场景树调研](../research/noosa-scene-graph.md#不移植的类)：
  - [NinePatch.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NinePatch.java)、[BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java)、[BitmaskEmitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/BitmaskEmitter.java)：只用在界面里，换成 HTML 和 CSS。
  - [CameraScrollTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/CameraScrollTweener.java)、[Delayer.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Delayer.java)、[BitmapFilm.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapFilm.java)、[Atlas.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Atlas.java)：原版游戏代码没有使用处。
  - [Resizable.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Resizable.java)：没有代码把它当类型用。

## 数据表 diff 记录

还没有记录。

原版的数据表（道具的属性、怪物的属性、各层的生成规则这类表）和我们的实现逐项对照以后，把不一样的地方记在这里：哪张表、哪一项、原版是什么、我们是什么、为什么不一样。

## 交互与流程核对

还没有记录。

操作方式、界面的流转、关卡的流程逐项对照原版核对以后，把核对过什么、结论是什么记在这里。

## 行为验证说明

测试覆盖不到、靠手工操作或别的办法验证过的行为，在这里写明验证了什么、怎么验证的、结果是什么。

- **存档在浏览器里的读写**，文件是 [browser-saves.ts](/src/platform/browser-saves.ts)。它只能在浏览器里跑，所以用一个临时页面在浏览器里手工验证，下面几项都符合预期。前四项用 Claude 应用的内置浏览器，后两项用无界面模式的 Chrome：
  - 同一个页面同时调用两次 `openBrowserSaves`，再调用第三次，得到的都是同一个对象，只开了一个数据库连接。写入的文件直接读数据库能读到。
  - 对连接调用 `close()`（这样不会有 `close` 事件）以后再写，自动重新打开，写成功。
  - 服务器返回 `Clear-Site-Data: "storage"`，浏览器清掉本源的存储并强行断开连接，连接收到 `close` 事件。下一次写入以后，新的数据库里有内存里的全部文件，包括这次没改的。
  - 以上过程中 `failure` 没有发出错误。`navigator.storage.persisted()` 返回 `false`。
  - 两个标签页：第一个打开着时，第二个得到 `null`；关掉第一个以后，第二个再调用一次就打开了。
  - 数据库里放一项不是文本的内容时，读入失败。这时在游标的回调里抛错，调用方只会得到 `Uncaught exception in event handler`，所以代码不在回调里抛错。

  内置浏览器的两个标签页共用 IndexedDB，但各自拿得到同一把锁，不能用它验证两个标签页。还没有试过：浏览器的空间真的不够时会怎样，页面隐藏时的重试。
- **画布、每帧循环和指针键盘事件**，文件是 [game-host.ts](/src/platform/game-host.ts) 和 [browser-input.ts](/src/platform/browser-input.ts)。用一个临时页面在 Claude 应用的内置浏览器（macOS，屏幕密度 1；模拟手机屏幕时密度 2）里手工验证，画图用临时写的 2D 画布实现。下面几项都符合预期：
  - 启动后画布的像素尺寸、`Game.width`、`Game.height` 一致，右下角的方块贴着画布角；改画布大小、模拟手机屏幕后跟着变。
  - 画布用 `display: none` 藏起来时宽高变成 0，不更新场景；重新显示后恢复。
  - 停止时销毁场景，之后不再有帧；重新启动后照常画和点击。
  - 点击、拖动的位置换算正确。在方块上按下、拖到画布外面松开，收得到抬起，并且和原版 `TouchArea` 一样算点击。
  - 右键、Ctrl 加左键不算触摸。按 Esc 收到按下和松开；焦点在输入框里时收不到。

  下面两项是用脚本模拟的，没有经过真实操作：一直按着 Esc（发出带 `repeat` 的 `keydown`，只收到一次）；页面切到后台再回来（改写 `document.visibilityState` 再发事件，调用了暂停，后台时不更新，回来后第一帧的 `elapsed` 是 0）。内置浏览器里切换标签页不会让页面变成 `hidden`。

  还没有试过：真实的触摸屏和多根手指、几个鼠标键交错按下、抬起事件丢失、Windows 和 Linux、Safari 和 Firefox、屏幕密度不是整数。

- **WebGL2 画图实现**，目录是 [webgl2/](/src/render/webgl2/)。Node 里只测不碰显卡的部分，画出来对不对用[核对页面](/scripts/renderer-check/main.ts)在浏览器里验证，打开方法见[画图接口和它的实现](../architecture/renderer.md#在浏览器里核对)。用的是桌面 Chromium 和苹果 M2 显卡，下面几项都符合预期：
  - [约定测试](/src/render/renderer-contract.ts)的每一项。
  - 图片贴图：透明像素里藏着的颜色不出现，半透明像素只乘一次透明度；原版的 `items.png` 画到画布上，不透明和全透明的像素逐个对上。
  - 非整数倍放大以后只有纯色，没有插值出来的中间色。
  - 同一张贴图和纯色交替画时合成一批。
  - 很久没用的贴图删掉以后，再画时重新上传，画面不变。
  - 用 `WEBGL_lose_context` 丢失和恢复上下文：丢失期间画图不抛错，丢失期间改的地图和像素在恢复以后画出来，改回去以后和丢失前逐字节相同。
  - 销毁后着色器程序已删除；拿不到 WebGL2 时抛出看得懂的错误。

  还没有试过：手机和别的浏览器，别的显卡，接上整个游戏以后的画面和速度。
- **应用入口里没有自动测试的部分**，文件是 [App.tsx](/src/ui/App.tsx) 和 [game-view.ts](/src/ui/game-view.ts)。测试在 Node 里跑，没有页面和画布。在 Claude 应用的内置浏览器里打开开发服务，验证过：能启动到占位场景，控制台没有错误。
  下面几项没有自动测试，也没有在浏览器里走到过，改这两个文件以后要手工看：另一个标签页占着锁、浏览器不支持、读入失败和图片载入失败时页面上的文字和重试按钮；启动很久没有结果时的提示；运行中某一帧抛错时的「画面出错，请刷新页面」；启动画面到一半抛错时撤掉已经做的几步；写存档失败时底部的提示。
