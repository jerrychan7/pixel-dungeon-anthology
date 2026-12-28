
## 场景和格子说明怎样选择

地图取 `tilesTex()` 建图集，游戏场景取 `waterTex()` 铺水并调用 `addVisuals(scene)`；查格窗口按水和坑标志把变体地形归到水或深渊，再用地形编号而非格号查名和说明，并追加覆盖此格的气体说明。下述未列出的名称或说明都转父类。[地图](DungeonTilemap#L18-L22) [场景](scenes/GameScene#L135-L161) [查格](windows/WndInfoCell#L27-L60)

- 墓穴取下水道地砖和水，要塞取城市地砖和水；两者都从城市取水、高草名与入口、出口、两种装饰共用的说明和特殊地面说明。都先跑父类的坑风和水流，再分别在装饰墙加水槽、烟。[墓穴](levels/CatacombLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals) [要塞](levels/FortressLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals) [父类](levels/Level#addVisuals) [下水道](levels/SewerLevel#L121-L127) [城市](levels/CityLevel#L139-L145)
- 蟹王用海滩、骷髅王用骷髅地砖，水都取监狱；只调用城市静态效果。蟹王用本层水和高草名、两种装饰、两种雕像及书架说明，入口出口查城市，特殊地面直接返回英文厚地毯文字。骷髅王的水名和书架说明查下水道，高草名、说明及装饰空地说明查自身。[蟹王](levels/CrabBossLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals) [骷髅王](levels/SkeletonBossLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals)
- 感染层用洞穴地砖和水，Zot 用大厅的，两者都只调用洞穴静态效果，在装饰墙加矿脉；草、高草、水名以及高草、装饰墙说明都查洞穴。感染层入口和出口说明返回空字符串，Zot 则连同书架一起查洞穴。[感染](levels/InfestBossLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals) [Zot](levels/ZotBossLevel#tilesTex,waterTex,tileName,tileDesc,addVisuals) [矿脉](levels/CavesLevel#L149-L155)

## 网页版怎样拆分

以下是移植建议，不改变流程，也不决定其他变体是否共用。

- `src/logic/levels/` 下保留六个同名 `.ts` 文件。`CatacombLevel`、`FortressLevel` 各自提供房间列表、布局器、绘制器、怪数和落物；只给前者覆盖构图，以保留重试、清暗门和未赋房间字段的差别。父类只调用虚方法，不反向导入子类；传送工厂通过 `classOf` 取登记类型。逻辑负责格号、地图、怪物和堆，不让绘制器访问画布。
- `CrabBossLevel`、`SkeletonBossLevel` 分别保留装饰、首领和随从加入顺序、掉钥匙回调；两者只抽出大厅矩形填写及行号计算。`InfestBossLevel`、`ZotBossLevel` 共用外部矩形与中央房填写函数，分两步以便前者插入暗陷阱，后者在装饰结束置锁。感染层的匿名行动者放在该层文件内，由每次 `respawner()` 新建并捕获本层；Zot 仍继承父类。辅助函数只收所需尺寸、可写格图和逻辑随机源，不引用具体子类。
- `press(cell, ch)` 是同步逻辑，允许空角色；`drop(item, cell)` 返回实际堆而非仅发掉落消息。把原来场景加怪中的集合变更、向行动时间表登记、观察更新留在逻辑，按顺序发精灵、淡入、震屏、声音、地图和提示事件；不等淡入结束再观察。`src/render/levels/` 根据层类型选图集、水和特效，`src/content/` 提供素材标识和文案，`src/ui/` 处理查格显示和日志选择，平台声音由外层调 `src/platform/` 播放。逻辑不从这些界面、画面或平台目录导入。
- `src/logic/` 的换层过程接收已选目的地和局内随机源，行动耗时由逻辑时钟推进，换场景等待与动画时长由外层控制。局内对象只负责存档字段的序列化和恢复，`src/ui/` 驱动 `src/platform/` 读写，在换层前保存完成后才继续构图或加载，切层观察完成再保存；遗物在对应取用步骤取得结果，未取前不要提前消费。加载失败、运行异常和等待过久分别回传，不把异常当作布局返回假。不要用浏览器帧数驱动刷怪。

## 容易写错的地方

1. 固定随机输入使墓穴权重结果紧贴总和。Java `Float(sum)` 经单精度舍入可能等于总和，这时 `chances` 返回 -1，不是最后一项；按单精度模拟乘积再严格比较，并对照实际房数、后续抽样次序。要塞在最后一个普通房类型抽完前不得提前抽特殊房数。[抽样](~Random#L17-L35,L41-L60) [墓穴](levels/CatacombLevel#standardRooms) [要塞](levels/FortressLevel#initRooms)
2. 用门左邻格压蟹王层：格号虽小于门格，仍属同一行，应不出王。TypeScript 用 `Math.trunc(cell / width)` 比行，再分别测不可通行、二十个合格可见格和第二十一个合格可见格，验证短路时不增加计数；中央两层不能套用这个退让条件。[门行](levels/CrabBossLevel#outsideEntraceRoom,press) [中央](levels/ZotBossLevel#press)
3. 在感染层只留下一个不可见外部通行格，十只首领可重合；若一个也没有，循环无法结束。用受限的测试随机源记录请求并在测试端中断，不在游戏规则里加保底位置。再把怪物集合从二十减到十九，确认补怪时先选格再判英雄存活，已有护符时只花十时间；同样条件换 Zot，仍花父类间隔的一半而不补怪。[感染](levels/InfestBossLevel#press,respawner) [Zot](levels/ZotBossLevel#nMobs) [父类](levels/Level#TIME_TO_RESPAWN,respawner)
4. 先以空角色压外格，再让英雄压同格，存档重开后再压：只应生成一批；另在骷髅王层先掉一把其他深度的骷髅钥匙，再读档掉第二把，不应再触发开门刷新。拼错存档键或把 `entered` 从门地形反推都会重复触发。[骷髅王](levels/SkeletonBossLevel#press,drop,storeInBundle,restoreFromBundle,DROPPED)
