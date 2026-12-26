# 原版移植的手工补充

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
  - [Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#invW2,invH2)：把屏幕像素换算成 OpenGL 的坐标，`Camera` 和 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#updateMatrix) 的镜头都用。网页版的镜头矩阵用屏幕像素，换算由 [Renderer.ts](/src/render/Renderer.ts) 的实现做，见[引擎的场景树调研](../research/original/noosa-scene-graph.md)。
  - [SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#bitmap,reload)、[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#reload)：把图片上传到显存，和安卓重建画布以后重新上传。由 [Renderer.ts](/src/render/Renderer.ts) 的实现代替；原版从 `bitmap` 字段读像素的地方，改用 [Bitmap.ts](/src/render/textures/Bitmap.ts)。
  - [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#context,bitmapOptions,getBitmap)：从安卓的资源里读图片并解码。图片由浏览器载入和解码，在进场景之前做完，[TextureCache.ts](/src/render/textures/TextureCache.ts) 只登记载入好的贴图。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#instance)：安卓的应用对象，原版靠它读写文件、取资源、换场景、退出。网页版读写文件和取资源由平台服务代替，换场景由 [scene-loop.ts](/src/render/scene-loop.ts) 代替，打开链接和退出归界面。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#version)：标题页显示它，存档时写进去。网页版由应用入口在启动时传入。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#view,onCreate,onDestroy)：安卓的画布，和启动、退出时的通知。画布、尺寸和屏幕密度由 [game-host.ts](/src/platform/game-host.ts) 代替；退出时，由它返回的函数停下每帧的循环，由 `scene-loop.ts` 的 `destroy` 销毁场景。
  - [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onSurfaceCreated)：打开混合和裁剪，重新上传全部贴图。由 [Renderer.ts](/src/render/Renderer.ts) 的实现代替。
- 引擎里整个文件不移植的，理由见[引擎的场景树调研](../research/original/noosa-scene-graph.md#不移植的类)：
  - [NinePatch.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NinePatch.java)、[BitmapTextMultiline.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapTextMultiline.java)：只用在界面里，换成 HTML 和 CSS。
  - [BitmaskEmitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/BitmaskEmitter.java)：按图片里不透明的像素出粒子，只用在界面里。状态栏头像的滴血在 [status-particles.tsx](/src/ui/hud/status-particles.tsx) 用 CSS 做，起点是固定的几个点；选职业页的光点在 [StartScene.tsx](/src/ui/pages/StartScene.tsx)。
  - [CameraScrollTweener.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/CameraScrollTweener.java)、[Delayer.java](/pd.ignore/original/PD-classes/com/watabou/noosa/tweeners/Delayer.java)、[BitmapFilm.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapFilm.java)、[Atlas.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/Atlas.java)：原版游戏代码没有使用处。
  - [Resizable.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Resizable.java)：没有代码把它当类型用。
- 画图的底层代码，网页版由 [Renderer.ts](/src/render/Renderer.ts) 的接口和 [webgl2/](/src/render/webgl2/) 的实现代替：
  - [Script.java](/pd.ignore/original/PD-classes/com/watabou/glscripts/Script.java)、[Attribute.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Attribute.java)、[Framebuffer.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Framebuffer.java)、[Program.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Program.java)、[Quad.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Quad.java)、[Renderbuffer.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Renderbuffer.java)、[Shader.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Shader.java)、[Texture.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Texture.java)、[Uniform.java](/pd.ignore/original/PD-classes/com/watabou/glwrap/Uniform.java)、[NoosaScript.java](/pd.ignore/original/PD-classes/com/watabou/noosa/NoosaScript.java)。
  - [FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#reload)：显存丢失以后重新填图。
- 界面部件和读图，网页版由 HTML、CSS 和浏览器代替：
  - [Component.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Component.java)：部件的排版基类。[Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#hotArea,createChildren,layout)：点击区域和排版，由 `<button>` 元素代替。
  - [CheckBox.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/CheckBox.java)：没有使用处，游戏用自己的 `ui/CheckBox`。
  - [BitmapCache.java](/pd.ignore/original/PD-classes/com/watabou/utils/BitmapCache.java)：只用来读字体图和退出时释放，由浏览器和 [ImageStore.ts](/src/render/textures/ImageStore.ts) 代替。
  - [Highlighter.java](/pd.ignore/original/PD-classes/com/watabou/utils/Highlighter.java#mask,inverted)：按字的强调遮罩，[highlight.ts](/src/ui/widgets/highlight.ts) 只切开文字。
  - [ShadowBox.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/ShadowBox.java)：窗口四周 16 像素的影子，用外框的 `box-shadow` 代替。
- 声音：[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#pool,loadingQueue,unload,onLoadComplete)：`pool` 是安卓的 `SoundPool`，由 [audio-output.ts](/src/platform/audio-output.ts) 的实现代替；`loadingQueue` 让文件逐个载入，网页版同时载入；`unload` 没有调用处；`onLoadComplete` 是空方法。
- 安卓的窗口、系统设置和日志：
  - [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onWindowFocusChanged,immersiveModeChanged,immerse,onSurfaceChanged,updateImmersiveMode,immersed)：沉浸模式，设置窗口里改成浏览器的全屏，不保存。
  - [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#switchNoFade,landscape:211-216,donated,reportException)：依次是换场景时不淡入（网页版换页由界面做）、强制横竖屏（网页版按窗口形状排版）、没有调用处、写安卓日志。
  - [Preferences.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Preferences.java#KEY_LANDSCAPE,KEY_IMMERSIVE,KEY_GOOGLE_PLAY,KEY_DONATED)：对应上面几项，`KEY_GOOGLE_PLAY` 没有读写处。
- 游戏代码里没有用处、或由别处代替的几个成员：
  - [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#WIDTH,HEIGHT,LENGTH)：直接用 [LevelGrid.ts](/src/logic/levels/LevelGrid.ts) 的尺寸。
  - [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#remove)、[Bag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Bag.java#remove)：遍历器的 `remove`，没有调用处。
  - [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#next)：只调用父类。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#item)：没有代码读写。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#call)：没有调用处。
  - [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#superClass)：由各物品自己的 `category` 方法代替。
  - [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#instance)：网页版的 `tile` 是实例方法。
  - [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#sprite)、[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#sprite)：逻辑不持有画面对象，画面按格子记精灵。
- 界面部分（`windows`、`scenes`、`ui` 三个包），按理由分组：
  - 离开时保存徽章、摘掉载入回调；网页版这一页不产生新徽章，也没有载入回调：
    - [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#destroy)
    - [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#destroy)
  - 换层在网页版是同步调用，没有另开线程：
    - [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#thread)
  - 清掉全部触摸监听；网页版谁登记谁取消：
    - [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#destroy)
  - 只用来造界面里的位图文字，界面换成 HTML 文字：
    - [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#chooseFont,createText,createMultiline)
  - 把控件坐标对齐到整数像素；界面由 CSS 排版：
    - [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#align)
  - 只用于排版的尺寸和变量，界面由 CSS 排版代替：
    - [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#HEIGHT_P,HEIGHT_L,buttonX,buttonY)
    - [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#TAB_WIDTH,TITLE_HEIGHT,nRows,count,col,row,tabHeight)
    - [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#BTN_SIZE,GAP,WIDTH)
    - [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#WIDTH_P,HEIGHT_P,WIDTH_L,HEIGHT_L,ITEM_HEIGHT,TAB_WIDTH)
    - [WndChallenges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChallenges.java#WIDTH,TTL_HEIGHT,BTN_HEIGHT,GAP)
    - [WndChooseWay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndChooseWay.java#WIDTH,BTN_HEIGHT,GAP)
    - [WndClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndClass.java#WIDTH,TAB_WIDTH,MARGIN,height,width)
    - [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#WIDTH,TAB_WIDTH,GAP,pos,height)
    - [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WIDTH,BTN_HEIGHT,GAP)
    - [WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#GAP,WIDTH)
    - [WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#GAP,WIDTH)
    - [WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#GAP)
    - [WndInfoPlant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoPlant.java#GAP,WIDTH)
    - [WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WIDTH,HEIGHT_P,HEIGHT_L,ITEM_HEIGHT)
    - [WndMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndMessage.java#WIDTH_P,WIDTH_L,MARGIN)
    - [WndOptions.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndOptions.java#WIDTH,MARGIN,BUTTON_HEIGHT)
    - [WndQuest.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndQuest.java#WIDTH_P,WIDTH_L,BTN_HEIGHT,GAP)
    - [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#WIDTH,BTN_HEIGHT,GAP)
    - [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#WIDTH,BTN_HEIGHT,GAP)
    - [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#WIDTH,MARGIN)
    - [WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#resize,tabHeight)：`resize` 里按两页最大的宽高定大小这一点照做了，在 [TabPages.tsx](/src/ui/widgets/TabPages.tsx)。
    - [WndTitledMessage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTitledMessage.java#WIDTH_P,WIDTH_L,GAP)
    - [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#GAP,WIDTH,BTN_HEIGHT)
  - 天空原版自己传顶点来画；网页版用引擎的 Image 画同一张渐变：
    - [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#verticesBuffer,draw)
  - 原版给静态方法用的单例引用；网页版由创建出来的对象和组件参数代替：
    - [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#instance)
    - [HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#instance)
    - [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#heroInstance,destroy)
    - [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#instance)
  - 按文字算按钮大小；CSS 按内容自动定大小：
    - [RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#reqWidth,reqHeight)
  - 拖动、滑块和区分点击由浏览器的原生滚动代替：
    - [ScrollPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ScrollPane.java#controller,minX,minY,maxX,maxY,destroy,createChildren,layout,onClick,TouchController,dragThreshold,dragging,lastPos,onDrag)
  - 标题字号在 widgets.css 里定：
    - [IconTitle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/IconTitle.java#FONT_SIZE)
  - 「Exit Game」按钮：网页不能关自己的标签页：
    - [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#TXT_EXIT)
  - 只用于排版的尺寸和变量，界面由 CSS 排版代替：
    - [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WIDTH,BTN_HEIGHT,GAP,pos,addButtons)
  - 读存档时转的圈；网页版读写是同步的：
    - [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#busy)
  - 清掉静态单例；网页版没有单例，复活的问题由逻辑保留：
    - [WndResurrect.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndResurrect.java#destroy)
  - 横竖屏切换按钮：网页版按窗口形状自动排版：
    - [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#TXT_SWITCH_PORT,TXT_SWITCH_LAND,orientationText)
  - 给位图字体染色用；网页版的文字颜色写在 windows.css：
    - [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#bgR,bgG,bgB)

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
