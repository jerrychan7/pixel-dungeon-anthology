# 画图接口和它的实现

状态：已定。地牢画面用 WebGL2 画。

画布里的地牢怎样画到屏幕上，只由实现画图接口的那个模块知道。场景树、动画、镜头、粒子只依赖接口。这样以后换成 Canvas 2D 或 WebGPU，只要新写一个实现，改创建它的那一处。

## 接口的约定

接口是 [Renderer.ts](/src/render/Renderer.ts)，那里的注释是约定的全文：混合公式、颜色公式、坐标、各种贴图、每帧的次序、什么时候抛错。里面没有任何 WebGL 的类型。几条对实现影响最大的：

- 传进来的对象和数组由调用方反复使用。方法返回以后实现不能再读，要留下的内容自己复制。只有 `Texture` 和 `TileGrid` 对象本身可以当缓存的键。
- 图片文件由实现之外的代码载入和解码。创建实现时传一个 [ImageLookup](/src/render/Renderer.ts#ImageLookup)，实现按文件名取解码好的 `ImageBitmap`。解码时要给 `createImageBitmap` 传 `premultiplyAlpha: 'none'` 和 `colorSpaceConversion: 'none'`，否则浏览器会改掉半透明像素的颜色。
- 实现用完要调 `destroy`。

接口的使用者要做、实现不管的事：画布的内部尺寸用屏幕的物理像素，页面上的宽高由 CSS 定，并给画布设 `image-rendering: pixelated`。否则浏览器把整张画布再缩放一次，像素画会发虚。

## 模块边界

WebGL2 的实现全在 `src/render/webgl2/`。别处只能 import 它的入口文件 [index.ts](/src/render/webgl2/index.ts)，入口只导出 [createWebGL2Renderer](/src/render/webgl2/renderer.ts#createWebGL2Renderer)。WebGL 的类型、上下文和着色器不出现在这个目录以外。

这个目录只依赖 `Renderer.ts`，不引用场景树、场景、贴图登记表、游戏逻辑和界面。两个方向都由 [.oxlintrc.json](/.oxlintrc.json) 里的 import 限制检查。

## 换一种画法要做什么

1. 新建和 `webgl2/` 并列的目录 `src/render/<新画法>/`，实现 `Renderer`，入口文件只导出创建函数。这个浏览器用不了时，创建函数抛 `Renderer.ts` 里的 `RendererUnavailableError`，界面按类认出它。
2. 通过约定测试 [renderer-contract.ts](/src/render/renderer-contract.ts)。它是一串画图命令和画完以后某些像素应该是什么颜色，不依赖测试框架。要给它一个能新建画法、能读像素的 [ContractTarget](/src/render/renderer-contract.ts#ContractTarget)。Node 里拿 [参考画法](/src/render/reference-painter.ts) 跑它，保证测试本身和接口的公式一致。
3. 自己测约定测试测不到的：图片里透明像素的颜色当成 0，图片没有载入时抛错，画面资源丢失以后能恢复。
4. 改 [.oxlintrc.json](/.oxlintrc.json) 里的几处限制：
   - 加一段 `src/render/<新画法>/**` 的规则，照抄 `src/render/webgl2/**` 那一段。那是放行名单：目录以外只能 import `../Renderer`，所以两个实现不会互相引用。
   - 禁止 import `webgl2` 入口的每一处，加上新目录。一共四段：`src/render/**`、`src/render/**/*.test.ts`、`src/ui/**`、`src/ui/**/*.test.ts`。
   - 改 `src/ui/game-view.ts` 那一段，放行它 import 新目录的入口。不再用 WebGL2 的话，把对 `webgl2` 的放行去掉。
5. 改 `src/ui/game-view.ts` 里创建画图实现的地方。全项目只有这一处创建，场景树不用动。
6. 给新画法写核对页面，照着[在浏览器里核对](#在浏览器里核对)那一套。

## 在浏览器里核对

Node 里没有 WebGL。画出来对不对由 `scripts/renderer-check/` 下的页面查，它不进正式构建。改了 `webgl2/` 或约定测试以后要打开跑一遍。

运行 `pnpm run dev`，浏览器打开开发服务器地址下的 `/scripts/renderer-check/index.html`。页面从版本库里的大图切出 `items.png`，不需要 `pd.ignore/`。

跑完以后页面列出每一项，开头是 `ok` 或 `FAIL`，`info` 开头的是耗时和显卡名字。最后一行 `info 失败 0 项` 才算通过。页面一直停在「运行中…」也是失败，看浏览器控制台。

## WebGL2 怎样实现每种画面效果

下面说的是 `src/render/webgl2/` 现在的做法。每种游戏效果怎样用接口表达，见[画图接口怎么用](../research/original/noosa-scene-graph.md#画图接口怎么用)。

### 合批

每个四边形是缓冲里的一条记录：直接换算到画布像素的矩阵、贴图坐标、颜色的乘和加、是否加法混合。连续的记录用一次实例化绘制画完。[quad-data.ts](/src/render/webgl2/quad-data.ts#writeQuad)

下面这些情况结束当前这一批：换了贴图或它的取样方式，裁剪范围变了，要画地图或光芒，要改已经上传过的贴图内容，缓冲写满，一帧结束。换混合方式和换镜头矩阵不结束：矩阵在写记录时已经乘进去了。

纯色贴图不上传。它的颜色直接算进这条记录的「加」里，「乘」设成 0，所以纯色四边形能接在任何贴图的批次里。像素粒子因此不打断合批。[foldSolid](/src/render/webgl2/quad-data.ts#foldSolid)

不同的图片贴图各成一批。如果绘制调用次数成了瓶颈，在这个目录里面改（拼大图，或者一批绑几张贴图），接口不变。

### 颜色和混合

片元着色器先算「贴图颜色 × 乘 + 加」，截到 0 到 1，再预先乘上透明度输出。混合函数固定成 `ONE, ONE_MINUS_SRC_ALPHA`；加法混合的记录输出透明度 0，底色全部保留。截断要在乘透明度之前做，原版的截断发生在混合之前。[shaders.ts](/src/render/webgl2/shaders.ts)

画布用 `alpha: false` 创建，页面不会从画面后面透出来。

### 贴图

- 图片里透明度是 0 的像素，颜色在着色器里当成 0。图片都取最近的像素，插值不会把这些颜色混进邻居。
- `pixels` 贴图在画到它、并且 `version` 和上次上传的不一样时整张重传。重传以前先把攒着的四边形画掉，同一帧里改内容之前画的仍是旧内容。[uploadAction](/src/render/webgl2/cache.ts#uploadAction)
- 取样方式用取样器对象，和贴图内容分开。同一张贴图改了 `filter` 或 `wrap` 不用重传。
- 放大不发虚靠三件事：最近点取样，关掉抗锯齿，着色器用高精度。

### 水面

`repeat` 的贴图用硬件重复平铺。写记录之前把贴图坐标整体减去整数，偏移一直累加也不会丢精度。[wrapUv](/src/render/webgl2/quad-data.ts#wrapUv)

### 雾

一张 `pixels` 贴图加 `linear` 取样，放大以后的渐变由硬件做。插值在颜色变换之前，并且不预先乘透明度。

### 地图

每张地图一个缓冲，每格的数据就是 `uvs` 里的四个数，画在哪里由着色器按第几格算。第一次见到整张上传，之后只传 `changed` 里的行段。颜色和矩阵对整张地图相同，作为统一变量传。[tileBuffer](/src/render/webgl2/gpu.ts#tileBuffer)

### 镜头裁剪

用 `scissor`。WebGL 的矩形以左下角为原点，这里换算。

### 光芒

三角形网格，每个顶点带 `t`。单独一个片元着色器，颜色是 `t × 乘 + 加`。[rayVertices](/src/render/webgl2/quad-data.ts#rayVertices)

### 显存的回收

换层会换掉地图和一部分贴图对象。很久没有画到的贴图和地图从显存删掉，下次画到时重新上传。[ExpiringCache](/src/render/webgl2/cache.ts#ExpiringCache)

### 上下文丢失和恢复

丢失时取消浏览器的默认行为（不取消就不会恢复），把显存资源整个忘掉。取消默认行为的监听登记在画布上，`destroy` 不摘掉：界面离开页面后画布留着下次再用，这期间丢失了也要能恢复。丢失期间照常接受绘制命令、照常查次序，什么也不画。恢复以后的第一帧重建着色器和缓冲；贴图和地图在画到时重新上传，读的是那一刻的像素和 `uvs`。所以丢失期间的改动不会漏，实现也不用自己留一份内容。

### 打不开 WebGL2

`createWebGL2Renderer` 抛 `RendererUnavailableError`，界面按类认出它，显示当前语言的说明。不为此再维护一套画法。

### 销毁

`destroy` 删掉自己建的全部显卡资源，摘掉事件监听。画布和上下文留给调用方。
