# tree-d786b6d5fe7665da / near, verify, review / task-32、task-63

基线 `e50de942`。仅开发，不提交、不另派审核。改动在 `src/render/scenes/` 的 `DungeonView.ts`、`GameScene.ts`、`visible-cells.ts`、`visible-cells.test.ts`。

`GameScene` 导出类型 `VisibleCell`，查询 `visibleCells(radius = 3)` 按方形距离、同圈从上到下再从左到右返回。英雄自己为 `(0,0)`，供界面检查遮挡。`cell`、画布物理像素 `x,y,width,height` 仅内部使用。界面逐项检查画面、窗口和控件遮挡，只发 `dx,dy,shown`，普通邻格不含英雄自己。

按实际传给画图接口的地砖贴图坐标、精灵当前帧、透明度、图层、雾、镜头和画布裁切处理。不是逐格查说明。词表：`hero`, `figure`, `chest`, `item`, `plant`, `statue`, `wall`, `floor`, `door`, `open_door`, `stairs`, `water`, `grass`, `trap`, `pit`, `well`, `sign`, `barricade`, `bookshelf`, `pedestal`, `alchemy`。省略不是安全保证。跨格、半透明、被特效覆盖或读图失败时可能省略。气体不报类型。未显示英雄、过渡、缩放或位置不符时返回空列表。

设置回调 `observeCells()` 返回 false 的帧不收集。更新、暂停、销毁和下一次绘制前丢弃旧格。界面在成功 `endFrame` 后使用；界面负责失焦/恢复和改设置之后只接收新一帧，不依赖画面层判断浏览器焦点。

## 初审后修订

`before.log` 保存修订前的失败对照。雾后光芒分别以英雄右侧第 4、6 格为光心，原算法会误删相邻和第 3 圈可见地面；改为按真实变换的光束三角形逐行核对像素中心，三角形间隙不作遮挡。火把只对已知 `TorchHalo` 低强度加法混合例外，不跳过闪屏等其他效果。透明精灵先认图再判断是否跨格。大精灵只有底边对齐、静止且不超出边缘 4 像素、中心能看到像素时才允许显示为 `figure`，英雄格也验证中央像素。不依赖格外、可能被控件挡住的部分。场景绘制后立即复核 `canDraw`，不保存画图实现。随机数验证覆盖 `RandomSource` 全部 10 个方法和 `Math.random`。

## 验证

使用离线 Modern Web Guidance，未解锁受限能力，也未使用 canvas-html。采用当前画图接口，查询不触发重绘，采用不改变源数据的排序方式。

`PD_TEST_MAX_WORKERS=6`。`pnpm run test:node` 仅跑 `visible-cells`、`GameScene`、`CellSelector`、`PixelCamera`、`FogOfWar`、`DungeonTilemap` 六个文件，91/91 通过。新增的 22 个测试包含不改生成地形与视野的开局、实际场景绘制命令、画面和逻辑不同步、成对隐藏信息、远处术士、透明或叠加图层、雾、截边、跨行、读图失败、重复读取和初审复现。Node 测试使用 RecordingRenderer 和测试位图，不代替浏览器实机验证。

`pnpm test src/render/scenes/visible-cells.test.ts --coverage --coverage.include=src/render/scenes/visible-cells.ts --coverage.include=src/render/scenes/GameScene.ts --coverage.reportsDirectory=webmcp-sight.ignore/coverage`：22/22。追加现有 `src/render/scenes/GameScene.test.ts` 并指定 `coverage-scene` 目录：49/49。

| 范围 | 文件 | 语句 | 分支 | 函数 | 行 |
| --- | --- | ---: | ---: | ---: | ---: |
| 新增测试 | visible-cells.ts | 96.80% | 92.97% | 100% | 100% |
| 新增测试 | GameScene.ts | 75.11% | 58.92% | 60% | 74.50% |
| 两文件 | visible-cells.ts | 96.80% | 92.97% | 100% | 100% |
| 两文件 | GameScene.ts | 95.21% | 89.28% | 96.66% | 95.09% |

`DungeonView.ts` 只有类型，无运行时代码。四文件定向 `pnpm run lint:code`、`pnpm run fmt:check`、`pnpm exec tsc -p webmcp-sight.ignore/tsconfig.json` 及 `git diff --check -- src/render/scenes` 通过。没有跑全量。待主管组织独立审核与统一提交。
