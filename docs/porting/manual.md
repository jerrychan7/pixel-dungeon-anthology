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


  内置浏览器的两个标签页共用 IndexedDB，但各自拿得到同一把锁，不能用它验证两个标签页。还没有试过：浏览器的空间真的不够时会怎样，页面隐藏时的重试。
