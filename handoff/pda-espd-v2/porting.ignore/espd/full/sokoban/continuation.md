
羊的移动规则仍由各自交互决定：转角羊还能斜推；交换羊先移到英雄格再让英雄移到旧格；停止羊只说话并返回假。黑羊先数距离严格小于 5 的空闲剪毛格，有才从距离不超过 5 的合格格子随机选，先改位置再移动，否则销毁自己；两条路英雄都进它旧格。黑羊和交换羊在此还扣一次按速度算的时间并设忙碌。[转角](~actors/mobs/npcs/SheepSokobanCorner.java#interact) [交换](~actors/mobs/npcs/SheepSokobanSwitch.java#interact) [停止](~actors/mobs/npcs/SheepSokobanStop.java#interact) [黑羊](~actors/mobs/npcs/SheepSokobanBlack.java#interact) [计数与选格](~levels/Level.java#countFleeceTraps,randomRespawnCellSheep) 坠落也不能共用删除逻辑：怪物 `die(null)` 再播放坠落，英雄清状态和幽灵后，活着才打断并切到坠落场景（这三层不是普通随机房间层，`fallIntoPit=false`），死了只隐藏精灵。[坠落](~levels/features/Chasm.java#heroFall,mobFall)

## 开关改的是哪口井

五个数组不是同一套下标。`portswitchspots` 中第一次找到脚下格的位置，决定从 `teleportassign` 取哪个**井格号**、从 `destinationassign` 取哪个目标格；再到 `teleportspots` 首次找到井格号，用这个下标改 `destinationspots`。只有井格当前仍是 `PORT_WELL` 才写入并用教学层的 `click` 文本提示。调用 `ActivatePortalTrap` 在查表之前，它只对普通、转角和交换羊置静态 `gen`，外层并不看这个值，故黑羊和法杖羊也能改井。[教学](~levels/SokobanIntroLevel.java#mobPress:335-377) [城堡](~levels/SokobanCastle.java#mobPress:428-476) [谜题](~levels/SokobanPuzzlesLevel.java#mobPress:428-475) [开关效果](~levels/traps/ActivatePortalTrap.java#trigger)

- 教学一井一开关，目的地初始为零，压下才通；城堡三井，前两口已有目的地，唯一开关关联第三口。[教学接线](~levels/SokobanIntroLevel.java#createSwitches) [城堡接线](~levels/SokobanCastle.java#createSwitches)
- 谜题七井四开关，第一口初始不通，前两开关都接第一口，最后一次有效踩压决定去向；第四开关改第六口。第三开关 (9,8) 写的是 (15,32)，实际井在 (32,15)，指定格是剪毛格而不是井，所以正常地图上不改目的地也没有点击提示，不能按猜测调换横纵坐标。[接线](~levels/SokobanPuzzlesLevel.java#createSwitches) [模板两行](~levels/SokobanLayouts.java#L182-L182,L199-L199) [地形检查](~levels/SokobanPuzzlesLevel.java#mobPress:454-471)

直接 `press` 压开关只调触发器，不改接线；教学还要求非空，另两层连空值也传入，关闭井的代码在注释中。井本身只接收当前英雄：找不到井，或对应目的地不大于零，都不传送；否则把原格、英雄和目的地传给机关。[教学](~levels/SokobanIntroLevel.java#press:207-236) [城堡](~levels/SokobanCastle.java#press:268-334) [谜题](~levels/SokobanPuzzlesLevel.java#press:269-334) [井](~levels/traps/SokobanPortalTrap.java#trigger)

落点要可走，且无人或仅有普通、转角、交换、法杖羊；有可替换的羊就先销毁并改成毛毯、刷新，再让英雄出现，**同步再压落点**、观察、提示，返回后才继续起点的植物判定。黑羊、停止羊或其他占用会走随机后备路径；计数从 10 起，先取格再后减判断，总计尝试 11 次仍为 −1，仅提示失效，不修改井的目的地。[落点处理](~items/scrolls/ScrollOfTeleportation.java#teleportHeroLocation) [起点收尾](~levels/SokobanIntroLevel.java#press:269-278)

三层 `randomRespawnCell()` 固定返回 −1，不消耗随机数；不是把所有随机选格都禁用。[教学](~levels/SokobanIntroLevel.java#randomRespawnCell) [城堡](~levels/SokobanCastle.java#randomRespawnCell) [谜题](~levels/SokobanPuzzlesLevel.java#randomRespawnCell) [其他选格](~levels/Level.java#randomRespawnCellMob,randomRespawnCellSheep) 补员会排除 −1，普通传送、传送法杖、信标、饭团等有重试失败提示，褪色叶的怪物分支只在成功时移动。不要统一改成入口或抛错：切层把 −1 解释为出口，而场景处理从上层掉来的物品没有这种保护，若真有普通物品待落，`drop` 直接读负下标会失败。[补员](~levels/Level.java#L527-L541) [传送卷轴](~items/scrolls/ScrollOfTeleportation.java#teleportHero) [法杖](~items/wands/WandOfTeleportation.java#L31-L55) [信标](~items/artifacts/LloydsBeacon.java#L220-L237) [饭团](~items/weapon/missiles/RiceBall.java#L82-L101) [褪色叶](~plants/Fadeleaf.java#L38-L50) [切层](~Dungeon.java#switchLevel:767-767) [掉物](~scenes/GameScene.java#L345-L361) [读格](~levels/Level.java#drop:978-981)

## 箱子、待发物品和落点是三件事

`createItems` 顺格扫描 `H`。首次才为每格做一次五选一，命中掉升级卷轴，否则才抽金币；重玩跳过第一抽，用较低的共同金币区间。首次城堡的金币区间高于教学和谜题，双参数 `Int` 含下限不含上限。每次先 `drop` 再将返回堆标成箱。首次条件不包住后面登记的物品，注释中的条件不能恢复。[教学](~levels/SokobanIntroLevel.java#createItems) [城堡](~levels/SokobanCastle.java#createItems) [谜题](~levels/SokobanPuzzlesLevel.java#createItems) [整数取样](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#Int:25-27,Int:29-31)

三层 `addItemToGen(item, arraypos, pos)` 忽略空物品，否则先把对象加入 `heapstogen`，再写 `heapgenspots[arraypos]`，不是把物品和格子组成一对。教学登记本深度铁钥匙和毛巾；城堡六把同深度钥匙的前六落点全在入口，另有相移和星花种子、眼镜、两张灌注和一张再生卷轴；谜题六把钥匙前六落点分开，另有两张灌注、蛋、相移两份、星花一份、捕蝇草两份种子及哨子，后段多个落点重合。城堡和谜题另放固定液火药水箱，不进待发集合。[教学](~levels/SokobanIntroLevel.java#addItemToGen,createItems:600-607) [城堡](~levels/SokobanCastle.java#addItemToGen,createItems:654-671) [谜题](~levels/SokobanPuzzlesLevel.java#addItemToGen,createItems:680-700)

五种羊在 `mobPress` 压到 `I` 才会发物。先调 `HeapGenTrap`（仅三种推箱羊置 `gen`，仍非前置条件），再按铁钥匙类型从集合取物并移除，**随后**才读 `heapgenspots[prizeNo]` 调 `drop`，成功返回才递增序号、标记揭奖并在收尾清空机关地形；不销毁这只羊。按模板计数，三层揭奖格分别为 2、12、15，正好对应登记件数。[机关](~levels/traps/HeapGenTrap.java#trigger) [教学](~levels/SokobanIntroLevel.java#mobPress:324-333) [城堡](~levels/SokobanCastle.java#mobPress:417-426) [谜题](~levels/SokobanPuzzlesLevel.java#mobPress:417-426) [模板](~levels/SokobanLayouts.java#SOKOBAN_INTRO_LEVEL,SOKOBAN_CASTLE,SOKOBAN_PUZZLE_LEVEL)

`genPrizeItem(match)` 空集立即返回空；否则遇到第一个符合类型的对象就从集合移除并立即返回，不再推进迭代器。无匹配才从集合转出的数组随机取一件并删除，所以钥匙先出，非钥匙物品未必落在登记时给的格子。无参重载传空类型，非空集合时会先在 `match.isInstance` 抛空指针异常，到不了后面的空类型兜底；实际揭奖传的是 `IronKey.class`。[教学两个重载](~levels/SokobanIntroLevel.java#genPrizeItem:136-138,genPrizeItem:141-162) [城堡](~levels/SokobanCastle.java#genPrizeItem:206-208,genPrizeItem:211-232) [谜题](~levels/SokobanPuzzlesLevel.java#genPrizeItem:207-209,genPrizeItem:212-233) [集合抽取](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Random.java#element:110-114)

`drop` 遇炼金台会按物品条件改格，遇锁箱、水晶箱或硬墓会另找邻格递归；新堆在深渊或当前层坑上改送下一深度，否则登记，已有普通堆可合并同类可叠物。堆接收物品后只有 `Dungeon.level` 非空才同步 `press(cell,null)`，所以新建时布箱不压格，游戏中揭奖会先执行落点的空角色判定再回到揭奖格递增序号。若坏档让集合提前为空，普通落点不会静默跳过：堆读 `item.stackable` 就会失败。[掉落](~levels/Level.java#drop) [堆处理](~items/Heap.java#drop:204-228) [切换前清空当前层](~Dungeon.java#newJournalLevel:525-530,dropToChasm)

## 读档与显示

存档先写父类，再以各自的八个键写剩余物品、落点、井格、开关格、当前目的地、开关对应目的地、开关对应井和下一次奖励序号；键名与字段大小写一致，尤其是 `prizeNo`。这是三个关卡实例各自的数据，不是共享的 `first`。[教学字段、键和写入](~levels/SokobanIntroLevel.java#L59-L75,storeInBundle) [城堡](~levels/SokobanCastle.java#L65-L81,storeInBundle) [谜题](~levels/SokobanPuzzlesLevel.java#L66-L82,storeInBundle) [关卡文件](~Dungeon.java#saveLevel,saveAll)

继续游戏按深度加载关卡，层对象为空抛输入输出异常；父类按存档尺寸（缺尺寸回退 32×32）恢复地图、怪物、堆、植物等并重建标志、清墙。子类再取六个数组和序号，另建集合，把反序列化结果转成物品并跳过空对象；不重新执行 `build` 或 `createItems`，否则已转向的井和已取的钥匙都会复原。缺键时整数默认为零、数组可为空、集合读取出错保留已读部分，不按新局补齐。[继续](~scenes/InterlevelScene.java#L423-L435) [加载](~Dungeon.java#loadLevel) [父类](~levels/Level.java#storeInBundle,restoreFromBundle) [教学](~levels/SokobanIntroLevel.java#restoreFromBundle) [城堡](~levels/SokobanCastle.java#restoreFromBundle) [谜题](~levels/SokobanPuzzlesLevel.java#restoreFromBundle) [容器](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#getInt,getIntArray,getCollection)

三层返回监狱地砖和水纹资源。四种出生标记显示通用地板名、空说明；毛毯、剪毛、变羊、揭奖、开关和井借用龙穴的名字和说明，水名、装饰空地和书架说明取监狱，其余各自回退父类。[教学](~levels/SokobanIntroLevel.java#tilesTex,waterTex,tileName,tileDesc) [城堡](~levels/SokobanCastle.java#tilesTex,waterTex,tileName,tileDesc) [谜题](~levels/SokobanPuzzlesLevel.java#tilesTex,waterTex,tileName,tileDesc) 地图和场景读取纹理，查格窗口按地形取图、标题和说明，再拼接该格气体文字，仍为空才显示无内容提示。[地砖](~DungeonTilemap.java#L19-L20) [水纹](~scenes/GameScene.java#L137-L139) [查格](~windows/WndInfoCell.java#L26-L60)

## 网页版怎样拆和验证

- 在 `src/logic/levels/` 保留 `SokobanIntroLevel.ts`、`SokobanCastle.ts`、`SokobanPuzzlesLevel.ts` 三个 `Level` 子类及各自登记的存档类型。`SokobanLayouts.ts` 和 `SokobanLayouts2.ts` 同目录一一对应，只依赖地形编号，不导入关卡；以只读模板导出，用副本建图。这样传送层、宝库和龙穴也能取模板而不依赖三层的构造逻辑。[模板使用](~levels/SokobanVaultLevel.java#build,decorate) [建图](~levels/SokobanIntroLevel.java#build)
- 工厂传页号和首次布尔值，只有 `Level` 持有静态 `first`；关卡保留无参 `create(): void`、`build(): boolean` 和布置钩子，向调用者提供 `press(cell: number, ch: Char | null): void`、`mobPress(mob: Mob): void`、`randomRespawnCell(): number` 及容器读写。奖励辅助方法保留在各类，类型匹配用登记的构造器做实例判断，不比较打包后的类名；无参与显式类型入口分开以测空值路径。[调用](~Dungeon.java#newJournalLevel) [重载](~levels/SokobanCastle.java#genPrizeItem:206-208,genPrizeItem:211-232)
- `src/ui/` 等日记选择再把选项交给逻辑，切层由逻辑按保存、构造或加载、切换顺序完成；经 `src/logic/outside.ts` 取同步 `files`、逻辑 `Random` 和 `output`，不读墙钟。地图纹理和文本只传资源键，`src/content/` 提供资源，`src/render/` 刷格和播放动画，界面显示消息，平台负责存储、音频。触发、改格、延迟加入替身和再次踩格不等画面播完，也不由渲染重做；原动作的 `next` 仍交调度处理。[选择](~windows/WndOtiluke.java#getPrize) [替换](~levels/traps/ChangeSheepTrap.java#trigger) [剪毛](~levels/traps/FleecingTrap.java#trigger) [落点](~items/scrolls/ScrollOfTeleportation.java#teleportHeroLocation)
- 验证数组边界：定长整型数组须填零并显式检查下标。伪造未登记开关会先以 −1 读分配表；井存在但未登记则可能向 −1 写目标，不能悄悄变成 JavaScript 对象属性。正常谜题第三开关因地形不符根本不写，不应提前因井索引为 −1 而报错。[查表顺序](~levels/SokobanPuzzlesLevel.java#mobPress:441-471)
- 验证奖励和重入：初次与再次进入分别记录随机调用，先领直送奖再进也应有待发的同类物品。对城堡连揭六次再读档，第七次从非钥匙集合抽取；Java 哈希集合遍历无固定顺序，网页版可按对象身份用 `Set`，验证剩余多重数量、抽样次数与落点，而不承诺同种子下对象顺序相同。把序号改成数组长度时应先移除物品再报越界，不能提前递增或回滚。[城堡布置](~levels/SokobanCastle.java#createItems,restoreFromBundle,mobPress:417-426,genPrizeItem:211-232)
- 验证时序：用法杖羊分别压变羊和开关，前者失效但不生成替身，后者可改目的地且保留开关；用黑羊堵目的地则仅提示失效。再用空角色压教学和城堡的剪毛格，只有教学打断。若简单共用一份羊类型列表、把空角色直接返回、或按动画结束顺序更新地图，都会改变这些结果。[法杖羊](~items/wands/WandOfFlock.java#L64-L70) [教学](~levels/SokobanIntroLevel.java#mobPress,press) [城堡](~levels/SokobanCastle.java#press) [传送](~items/scrolls/ScrollOfTeleportation.java#teleportHeroLocation)
