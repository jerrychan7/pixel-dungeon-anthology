# 简单发芽：色块、粒子和地牢地图怎样画到屏幕上

地牢不是逐格调用图片绘制。场景先放水面，再叠一张按需更新顶点的地图；地图只提交一段连续的四边形，所以两端之间即使有屏幕外的格子，也可能一起提交。[场景顺序](G/scenes/GameScene.java#create:134-158) [地图范围](N/Tilemap.java#draw:215-247)

## 一张图片怎样变成色块或粒子

[ColorBlock](N/ColorBlock.java#L6-L6) 既是图片又可改尺寸。[构造](N/ColorBlock.java#ColorBlock:8-12)把颜色交给[纯色纹理缓存](W/gltextures/TextureCache.java#createSolid)：键包含整个颜色整数，未命中才创建包含透明度的单像素位图；原点在左上，宽高写入缩放。[调整和取尺寸](N/ColorBlock.java#size,width,height)都直接访问两轴缩放，不修改[图片帧的宽高](N/Image.java#frame:54-58)。下一次[绘制](N/Visual.java#draw,updateMatrix)比较位置、尺寸、角度、缩放和原点，有变化才重建模型矩阵。

- [滑杆](G/ui/OptionSlider.java#L51-L54,L128-L135)为包含两端的取值各建一个刻度，底条改宽后用读回的宽度算间距，刻度位置转整数；[拖动范围](G/ui/OptionSlider.java#L90-L109)也读这个宽度，若返回纹理宽，滑块就到不了右端。
- [生命条](G/ui/HealthBar.java#createChildren,layout,level:58-62,level:64-70)叠三块，按生命与护盾之和、生命上限中的较大者归一化，按相机缩放后的像素宽向上取整再换回生命条宽度；护盾调整尺寸那行被注释，不能照生命条再算一遍。[语言窗口](G/windows/WndLangs.java#L83-L86)用窄条分隔，[排行](G/windows/WndRanking.java#L240-L243,L275-L287,L323-L329,L352-L354,L368-L374)用方块作底，能叠加颜色、按下提亮再复原；[背包](G/windows/WndBag.java#L333-L343,L377-L385,L419-L431)还会隐藏背景、换纯色纹理或调用着色方法，不能都当作改同一个颜色值。
- [夜景星星](G/scenes/SurfaceScene.java#create:82-90)依次抽边长、横纵位置，边长与高度共同决定透明度，不能把小数边长截成零。[转场](G/scenes/PixelScene.java#fadeIn:268-274,fadeIn:276-278,Fader:288-297)默认可跳过一次，否则用界面相机大小的色块；[更新与绘制](G/scenes/PixelScene.java#L299-L325)逐帧扣时间，到期透明并从父组移除，亮场临时用加法混合再还原，只有普通分支吞掉绘制异常。

[PseudoPixel](N/PseudoPixel.java#L6-L6)的[无参构造](N/PseudoPixel.java#PseudoPixel:8-10)固定取白色纹理，[三参构造](N/PseudoPixel.java#PseudoPixel:12-19)再设坐标与颜色。[着色](N/Visual.java#color:193-198,color:200-202)只取红绿蓝，令三路乘数为零、加数为归一化颜色，不从整数高位取透明度。[双参](N/PseudoPixel.java#size:21-23)分别改两轴，[单参](N/PseudoPixel.java#size:25-27)等比缩放，均不主动钳制。

实际继承入口是[像素粒子](N/particles/PixelParticle.java#L7-L17,reset)：无参创建后原点移至中心，重置复活、定位、着色，把初始边长另存并立刻应用，再重置剩余时间。[收缩子类](N/particles/PixelParticle.java#update:32-39,update:42-46)先做父更新，扣帧时长至非正就杀死，但这一帧仍按剩余比例设边长；[水流粒子](G/effects/particles/FlowParticle.java#L31-L51)甚至从零开始，[魔法弹粒子](G/effects/MagicMissile.java#L184-L191,L218-L222)回收后按寿命同时改变透明度与大小。

## 一帧内怎样切换绘图程序

[主循环](N/Game.java#onDrawFrame)宽或高为零时直接返回，否则计时、推进一帧，然后依次取得两种程序并各自[清除相机记录](N/NoosaScript.java#resetCamera,lastCamera)，关闭剪裁、清屏、[绘制场景](N/Game.java#draw)。[暂停](N/Game.java#onPause)会[删除程序并清缓存](W/glscripts/Script.java#reset)，[绘图表面重建](N/Game.java#onSurfaceCreated)设置混合、重载纹理和文字、[刷新已有顶点缓冲](W/glwrap/Vertexbuffer.java#refreshAllBuffers,updateGLData2)。

[普通程序](N/NoosaScript.java#L15-L15,get)和[无光照程序](N/NoosaScriptNoLighting.java#NoosaScriptNoLighting,get)按不同类取得。[Script.use](W/glscripts/Script.java#use:18-43,unuse)在类不变时直接返回当前实例；切换时查缓存，缺失才反射创建，先停用旧实例再启用新实例。创建抛出 Exception 时只打印，后面仍会尝试在空实例上调用 use，不会退回旧程序。

[构造](N/NoosaScript.java#NoosaScript:27-43)调用可覆盖的 shader，[编译](W/glscripts/Script.java#compile)按分隔符拆成顶点与片元两段并链接，再查找[程序参数和顶点属性](N/NoosaScript.java#uCamera,uModel,uTex,uColorM,uColorA,aXY,aUV)，准备并绑定[共享三角形索引](W/glwrap/Quad.java#setupIndices,bindIndices,VALUES,SIZE)。[启用](N/NoosaScript.java#use)先调父实现，再启用位置与纹理坐标两组属性；aXY 对应着色器中的 aXYZW。[普通着色器](N/NoosaScript.java#shader,SHADER)用相机矩阵乘模型矩阵再乘位置，传递纹理坐标，片元从 uTex 采样，四通道逐项先乘再加；[lighting](N/NoosaScript.java#lighting)前四项是乘数，后四项是加数。[另一版本](N/NoosaScriptNoLighting.java#shader,SHADER,lighting)保留相同顶点变换，只输出纹理采样，调用 lighting 什么也不做。

[相机设置](N/NoosaScript.java#camera)收到空值改用主相机，只有对象引用变化且矩阵存在才记住相机并上传矩阵；全屏关闭剪裁，否则启用剪裁，左边取相机横坐标，底边取游戏高度减相机屏幕高度再减纵坐标，宽高用屏幕尺寸。同一对象在帧内改矩阵不会自动重传；各程序各记一个相机，但剪裁是全局状态，[切换程序](W/glscripts/Script.java#use:32-42)本身不重置它。

### 提交哪些顶点

每个顶点依次是横纵位置和两维纹理坐标，步长四个浮点数，后者从偏移二开始；[属性包装](W/glwrap/Attribute.java#vertexPointer,vertexBuffer)负责把步长和缓冲偏移换成字节。共享索引把四角拆成两个三角形，[每组递增四个顶点](W/glwrap/Quad.java#getIndices)。

- [天空渐变](G/scenes/SurfaceScene.java#L184-L200,L223-L232)走[单块浮点缓冲](N/NoosaScript.java#drawQuad:69-79)，分别把读取位置设为零和二，从共享索引头开始画。[普通图片](N/Image.java#draw,script)没有纹理或既无变化也无缓冲就返回；有变化才建或更新顶点缓冲，然后取程序、绑定纹理、设置相机、模型、颜色，用[单块顶点缓冲](N/NoosaScript.java#drawQuad:81-93)先上传待更新数据，绑定并设置属性，解绑顶点缓冲后绘制。
- [位图文字](N/BitmapText.java#draw,updateVertices:96-134)按写入字形数走[浮点缓冲批绘](N/NoosaScript.java#drawQuadSet:95-109)；[九宫格](N/NinePatch.java#draw)从零开始画九块，[地图](N/Tilemap.java#draw:240-247)则指定起始块和长度，二者走[顶点缓冲批绘](N/NoosaScript.java#drawQuadSet:111-127)。两种批绘遇到零块都提前返回；否则索引数是块数乘六，后一种还要把起始块乘六再乘每个无符号短整数的字节数，不能把块号直接传给绘制命令。
- [光芒](G/effects/Flare.java#L47-L82,drawRays:135-143)每束共用中心、另有两端，传的是三倍光束数而非四边形数。[自定义索引入口](N/NoosaScript.java#drawElements)设好浮点属性，暂时解绑共享索引，按传入的短整数索引画三角形，之后重新绑定，否则下一张图片会用错索引。
- [水面](G/scenes/GameScene.java#create:137-152)和[拱门的两层](G/ui/Archs.java#createChildren:27-53)通过[图片子类](N/SkinnedBlock.java#SkinnedBlock)改选无光照程序；水面与拱门背景还临时改成直接覆盖，再恢复透明混合。[迷雾](G/FogOfWar.java#script,draw)有待更新区域时先按可见、到过和已映射信息更新纹理再走无光照图片绘制，不能把不调色理解成不使用纹理透明度。

## 地形改变后哪一帧看得见

[Tilemap](N/Tilemap.java#Tilemap:14-14,texture,tileset,cellW,cellH,vertices,updated)继承可视对象。[初始化](N/Tilemap.java#Tilemap:39-53)查纹理缓存，保留图集，以第零帧的[纹理坐标跨度乘纹理尺寸](N/TextureFilm.java#get,width,height)确定格宽高，备好一格顶点及空矩形。[地牢子类](G/DungeonTilemap.java#DungeonTilemap:18-24,SIZE)传当前层纹理和等宽高格图集，交入地形数组与当前列数并记下实例；[发现地形](G/DungeonTilemap.java#discover,tile,tileToWorld)另从该实例取旧帧，按当前列数定位，复制亮度相关颜色，叠图淡出后连同动画一起移除，不是延迟改地图。

1. [装入地图](N/Tilemap.java#map,data,mapWidth,mapHeight,size,bufferPositions,bufferLength,quads)直接保留数组，整除列数得行数，只算完整行，按格尺寸设显示宽高，逐格记录的缓冲位置初为负一，块数清零，分配[整张图的浮点空间](W/glwrap/Quad.java#createSet)。随即[要求全图更新](N/Tilemap.java#updateMap,fullUpdate)：矩形覆盖整图，置全量标志并清空缓存的相机横坐标；单独调用它不重建位置表。
2. [游戏场景](G/scenes/GameScene.java#updateMap:658-662,updateMap:664-668,discoverTile)不存在就忽略通知；存在时可整图更新，也可只传一个格号。例如[种植](G/levels/Level.java#L1037-L1043)先写地形再通知，[连续三个位置](G/levels/Level.java#L762-L765)可在绘制前合并。[单格更新](N/Tilemap.java#updateMapCell)取余得到列、整除得到行，[并入最小包围矩形](W/utils/Rect.java#union:82-98)，右、下不包含。下一次[绘制](N/Tilemap.java#draw:173-181)先更新模型矩阵，区域非空才处理；[同步取走副本并清空待办](N/Tilemap.java#moveToUpdating,updating)与两个同步通知方法互斥，之后新来的格子留在待办，不跟本次副本一起清掉。
3. [逐行扫描](N/Tilemap.java#updateVertices:93-126)时，[基类](N/Tilemap.java#needsRender)默认全画，[地牢](G/DungeonTilemap.java#needsRender)要求可发现或恰为深渊，且不是 WATER；比较具体地形编号，并非排除[拼接后的所有水格](G/levels/Level.java#L892-L902)。已分配位置的格子即使现在不满足条件也照写；首次需要才在末尾追加位置，跨过未画格也要推进坐标。[写入](N/Tilemap.java#updateVertices:126-164)按位置乘十六定位，以当前地形编号查帧，依次写左上、右上、右下、左下的位置与对应纹理坐标。
4. [记录改动范围](N/Tilemap.java#topLeftUpdating,bottomRightUpdating,updateVertices:121-124)用零表示还没记起点，终点每次改为当前块号加一。[绘制中的缓冲处理](N/Tilemap.java#draw:180-195,buffer)先把浮点缓冲上限缩至已分配块数的十六倍；首次[创建顶点缓冲](W/glwrap/Vertexbuffer.java#Vertexbuffer:17-29)登记整段但不清全量标志，所以下一次有更新时仍会登记整段并清标志。以后局部更新把两端乘十六传入；登记后只清起点和本次矩形，不清终点。[缓冲实现](W/glwrap/Vertexbuffer.java#updateVertices:37-39,updateVertices:42-54,updateGLData)合并未上传区间，真正绘制时才按整段或子段上传，字节数按浮点数换算，再把两端置为负一。[销毁](N/Tilemap.java#destroy)先调父实现，有缓冲才[删除并注销](W/glwrap/Vertexbuffer.java#delete)。

### 为什么不是严格按可见格绘制

[缓存](N/Tilemap.java#camX,camY,camW,camH,topLeft,bottomRight,length)以主相机为准。[计算](N/Tilemap.java#draw:197-213)先把滚动坐标转整数再整除十六，视野宽高则分别除格宽高向上取整；四项缺失或变化才重算。右边或下边越过地图起点的判断实际是左上列、行不小于地图宽、高；另两项检查的是宽加宽、高加高非正，并不检查横坐标加宽、纵坐标加高。

[起点](N/Tilemap.java#draw:217-230)把列和行偏移分别限制为至少零，再沿一维数组向前找已分配位置；终点用相机起点加视野格数，分别限制在最后一列、行，再向回跳过未分配格。起点越过数组或终点不大于零就设长度为零，否则是两端缓冲位置之差加一。[提交前](N/Tilemap.java#draw:233-247)再次检查越界条件和长度，非正就不画；通过才取无光照程序、绑纹理、传模型矩阵，传入对象自身的相机字段而非强制主相机，最后从起点对应的缓冲位置画连续一段。

## 网页版怎么拆、怎么验证

以下是移植建议，不是现有实现。五类均放 `src/render/noosa/`，不把显卡资源、相机或动画放进规则和存档。

- `ColorBlock.ts` 和 `PseudoPixel.ts` 分开保留图片子类，各自依赖画面纹理缓存、模型变换和图片绘制。前者接收宽高与完整颜色，提供 `size(w,h): void` 以及尺寸查询；后者提供无参和位置颜色两种初始化，`size(value)` 与 `size(w,h)` 只改缩放。界面侧自行适配滑杆等页面控件，画面不导入界面；星空随机数由场景按原顺序取，帧时长由画面循环传给粒子与转场，色块本身不取随机数、不计时。[星空](G/scenes/SurfaceScene.java#create:82-90) [粒子](N/particles/PixelParticle.java#update:32-39)
- `NoosaScript.ts` 合并两种程序的共同提交代码，保留两份着色器、独立实例和相机记录；按是否调色取得当前程序，调用方依次绑定纹理、提交矩阵和必要的颜色、按上文各重载绘制，绘制方法无返回值。画面从平台取得绘图上下文与重建通知；浏览器图形接口不直接接收客户端顶点指针时，用临时缓冲上传浮点数组和光芒索引，绘后恢复共享绑定。[光芒后立即画图](N/NoosaScript.java#drawElements,drawQuad:81-93)验证索引恢复；在同一帧依次用普通局部相机、无光照全屏相机、原普通相机，第三次因缓存命中不会恢复局部剪裁，不能擅加一次重设。[相机](N/NoosaScript.java#camera)
- `Tilemap.ts` 单列，保留 `map(data, cols)`、`updateMap()`、`updateMapCell(cell)`、`draw()`、`destroy()` 的无返回值接口和可覆盖的 `needsRender(pos): boolean`。地牢子类由画面实现，场景通过逻辑公开查询取得当前层尺寸、地形和可发现状态，维护画面数组；收到逻辑的普通数据通知先同步改动再标记，换层重新装图，不能让规则持有顶点缓冲，也不能每次通知都换数组而不重新绑定。[装图](N/Tilemap.java#map) [地形写入](G/levels/Level.java#L1037-L1043)

验证时除截图外，还应记录提交范围、异常和绘制顺序：

- 输入五格两列只装两行，零列要保留整数除零失败；无效格号不得静默扩容，缺帧不能用默认图替代。[装图](N/Tilemap.java#map) [读取帧](N/Tilemap.java#updateVertices:114-136) 令相机横坐标为负一，按向零截断仍是第零列；只有第零格的一格图即使已分配也因终点为零不画。[裁剪](N/Tilemap.java#draw:199-230)
- 全量标志已清、上次上传已完成后，同时更新缓冲位置零和一，第二块会把起点从零改为一，最终只登记后一块；若本轮没有一块写入，还可能保留上轮终点。[起点与终点](N/Tilemap.java#updateVertices:114-124,draw:183-195) 另测一格初始不画、后来需要画：追加顺序不再保证与地图顺序一致，单格通知也不清相机缓存；更早可能在旧浮点上限处写入就溢出，不能假定自动扩容后一定能画。[追加和写入](N/Tilemap.java#updateVertices:107-127,updateVertices:153-153,draw:178-181,updateMapCell)
- 位置表和块数按有符号短整数处理，不能只用无限增长的数；即使尚未达到块数溢出，索引按无符号十六位读取时，第 16385 块的首顶点已从 65536 回绕到零。用合成数组验证，勿以为预制索引数量就是安全上限。[块号](N/Tilemap.java#bufferPositions,bufferLength,updateVertices:115-119) [生成索引](W/glwrap/Quad.java#setupIndices,getIndices) [读取索引](N/NoosaScript.java#drawQuadSet:111-127)
