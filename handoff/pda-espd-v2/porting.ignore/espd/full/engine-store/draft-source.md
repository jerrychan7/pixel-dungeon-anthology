# 简单发芽的存档、位图、事件和按数字查找对象

读一层存档时，读不出整份文件、找不到关卡类和找不到某个怪物类，结果各不相同。要保留这些区别，不能只把 Java 对象改成普通对象后一次性转成文本，也不能把所有读失败都变成空数组。[读文件](U/Bundle.java#read:352-370) [恢复关卡](G/Dungeon.java#loadLevel) [恢复怪物](G/levels/Level.java#restoreFromBundle:437-443)

## 一次存档写在哪里

英雄还活着时，[保存全部](G/Dungeon.java#saveAll)先校正行动时间，再写游戏、写当前层、登记进度；条件不成立但仍有复活窗时，关窗并执行真正死亡。游戏档含英雄、掉到下层的物品、章节、任务和徽章等；当前层另起一个容器，按职业和深度选文件名，里面的 `level` 是对象，不是游戏档的一部分。[游戏数据](G/Dungeon.java#saveGame:939-998) [楼层数据](G/Dungeon.java#saveLevel)

每份都先打开私有输出流，再把同一容器写到应用外部目录的同名文件；两次的布尔返回值都没检查。[内部写](U/Bundle.java#write)用缓冲字符流写整个对象的文本并关闭，只有输入输出异常变成假；[外部写](U/Bundle.java#writeext)自己开文件，任何 `Exception` 都变成假。成功后外层还会再关一次内部流。由此，即使内部写返回假，外部写仍可进行；反过来，外部写失败也不阻止更新进度。逃到[游戏档外层](G/Dungeon.java#saveGame:1000-1010)的输入输出异常会把职业进度标成未知，并不重新抛出，随后仍可能被 [saveAll](G/Dungeon.java#saveAll:1030-1035) 的登记覆盖；[楼层写](G/Dungeon.java#saveLevel)未捕获的异常则可以中断登记。

这也影响单独保存的文件：[全局徽章](G/Badges.java#saveGlobal)在流关闭后清掉待保存标志，不能拿这个标志证明两处都写成了；[排行榜](G/Rankings.java#save)与[遗骨](G/Bones.java#L48-L61)也各写内外两处。读档则不自动尝试备份：[游戏档](G/Dungeon.java#gameBundle)、[楼层档](G/Dungeon.java#loadLevel)、[全局徽章](G/Badges.java#loadGlobal)、[排行榜](G/Rankings.java#load)和[遗骨](G/Bones.java#L127-L140)分别开内部文件。

[流读取](U/Bundle.java#read:354-370)按默认字符集逐行读，拼接时不放回换行，用 JSON（JavaScript Object Notation，JavaScript 对象表示法）解析器取第一个值，转成对象后才关读者；解析、类型转换或关闭等抛 `Exception` 都返回空引用，没有保证失败时关闭的 `finally`。[字节数组读取](U/Bundle.java#read:373-381)直接转字符串，不去换行，且只捕获 JSON 异常；同样传入合法数组文本，前者会返回空引用，后者的类型转换异常能传出去。两者都没有另查是否读到文本末尾。实际上述文件调用走流，不要把字节重载的行为套到继续游戏上。

- [进度查询](G/GamesInProgress.java#L15-L35)先查缓存；未缓存时只 [预览](G/Dungeon.java#preview)深度、挑战和英雄子容器，深度为负一才回退到旧字段。解析失败后访问空引用也会被查询捕获，缓存的结果是空，不是立刻删档。
- [读层](G/Dungeon.java#loadLevel)先清当前层和行动者。读到容器但取不出关卡对象时主动抛输入输出异常；若文件解析已经返回空引用，则调用 `get` 本身就会失败。普通[跨层线程捕获](G/scenes/InterlevelScene.java#L257-L260)后，[静止阶段](G/scenes/InterlevelScene.java#L307-L325)分别提示找不到文件、读写失败，返回键回开始画面；其他异常升级为运行时错误。另有[重返日记关卡](G/scenes/InterlevelScene.java#L518-L538)的两条分支，捕获异常后改建新层，再从入口进入，不能把它推广到所有跨层。

### 玩家确认恢复时先删什么

[恢复窗](G/windows/help/WndRecoverSave.java#L35-L58)点否只隐藏。点是先删内部目录的文件，再在 `try` 内从外部目录递归复制；复制抛异常则显示失败消息并返回，不还原已经删除的内容。正常结束调用游戏活动的 `finish`，没有直接把恢复出的英雄塞进当前回合。[FileOperations](U/FileOperations.java#FileOperations,url1,url2) 在类初始化时就从纹理缓存所用的活动取外部和内部绝对路径，所以即使调用的是删除，也依赖上下文和外部目录可用；这一步或删除本身出错不在按钮的复制异常处理内。[上下文赋值](W/noosa/Game.java#onCreate:83-86)

[删除](U/FileOperations.java#delete)只对普通文件调系统删除，忽略返回值，目录列表为空或取不到就返回，递归后也不删目录。[目录复制](U/FileOperations.java#copyDirectiory)先建目标目录，逐项按原名复制文件或递归到同名子目录，不检查建目录结果；源列表为空数组等于成功，取不到列表却会在访问长度时失败。[文件复制](U/FileOperations.java#copyFile)先开源再开覆盖式目标，按实际读到的字节数写、刷新、关闭缓冲流和底层流；中途异常可留下部分内容，没有事务。另一个[命令入口](U/FileOperations.java#main)忽略参数，顶层普通文件直接把目标路径与文件名拼起来，少了分隔符，子目录才补分隔符。恢复窗直接调用目录复制，不受这个拼接错误影响。

## 容器里的值怎样变回游戏对象

[Bundle 的数据](U/Bundle.java#L25-L31)是一个 JSON 对象。[空构造](U/Bundle.java#Bundle:33-35)新建对象，[内部构造](U/Bundle.java#Bundle:41-43)只保留引用；[转成文本](U/Bundle.java#toString)才序列化。[列字段](U/Bundle.java#fields)按键迭代顺序做一份列表，不按真假筛选；[contains](U/Bundle.java#contains)排除缺键和 JSON 空值，却保留零、假和空字符串。[写子容器](U/Bundle.java#put:235-240)直接放入其底层对象，不复制；[读子容器](U/Bundle.java#getBundle)会重新包装对象，缺键或类型不对时返回的仍是包装，只有 [isNull](U/Bundle.java#isNull) 才表明里面没有对象。不能向这种包装照常列字段或读整数。

[完整载入](G/Dungeon.java#loadGame:1053-1119)会按有无字段处理地图尺寸、限量掉落和章节，并在任务容器不存在时逐个重置任务；[局内徽章](G/Dungeon.java#loadGame:1122-1130)的载入或重置在这段完整载入条件外，随后才清空并恢复英雄。按[职业与文件名的两个入口](G/Dungeon.java#loadGame:1045-1047,loadGame:1049-1051)，不能把只载入游戏档的调用都视为完整载入。[旧排行记录](G/Rankings.java#restoreFromBundle:199-231)则在缺等级，或等级为零且版本较旧时，尝试从另一份游戏档连读英雄的等级，异常才用零；此处不先问子容器是否为空。

### 标量、数组和缺值

- [布尔、整数、浮点、字符串读取](U/Bundle.java#getBoolean,getInt,getFloat,getString)分别委托可选读取，缺键默认假、零、非数值 `NaN` 和空串；浮点由双精度转单精度。按安卓 JSON 的转换规则，能转换的文本数字也能读，不能用 JavaScript 的真假判定替代，例如字符串 `false` 不是布尔真。[四种写入](U/Bundle.java#put:191-197,put:211-217,put:219-225,put:227-233)把值直接交给对象，静默吞 JSON 异常；空字符串仍是字段，Java 空字符串引用传给对象的 `put` 则删键。非有限浮点写入失败不会覆盖旧值。[行动时间](G/actors/Actor.java#L57-L66)漏读成 `NaN` 时，[选行动者](G/actors/Actor.java#process:168-179)的小于和相等判断都不会选中它；随手补零会让它提前行动。
- [枚举写入](U/Bundle.java#put:255-262)跳过空引用，否则写声明名；[枚举读取](U/Bundle.java#getEnum)只有取字符串抛 JSON 异常才取声明顺序第一项。取到了不认识的名字，`valueOf` 的非法参数异常不在此捕获。[关卡](G/levels/Level.java#restoreFromBundle:451-456,storeInBundle:473-473)恢复为黑暗时要缩短视距并向上取整；[武器](G/items/weapon/Weapon.java#L89-L98)也按枚举读灌注。相比之下，[物品堆](G/items/Heap.java#restoreFromBundle:808-812,storeInBundle:819-819)自己用字符串和 `valueOf`，缺字段也不享受第一项回退。
- [整数、布尔、字符串数组](U/Bundle.java#put:289-299,put:313-323,put:325-335)先逐项复制，最后才放到键上，JSON 异常静默处理；[对应读取](U/Bundle.java#getIntArray,getBooleanArray,getStringArray)也逐项从数组取得，任一项触发 JSON 异常即整组返回空引用，空数组则保留长度零。[地图、走过和已测绘的格子](G/levels/Level.java#restoreFromBundle:403-405,storeInBundle:463-465)分别用整数和布尔数组；[徽章](G/Badges.java#L58-L78)写名字数组，读取时忽略不认识的单个名字，却直接访问数组长度，整组缺失可使[全局载入](G/Badges.java#loadGlobal)退回空集合。
- [浮点数组](U/Bundle.java#put:301-311,getFloatArray)同样先组装后写，但读单项改用可选转换，转不了补零；取不到数组则记录异常并返回空引用，写时 JSON 异常也会记录。[记录异常](G/ShatteredPixelDungeon.java#reportException)是输出错误堆栈，不是给玩家弹窗。上述数组写入都要访问数组长度，传空引用不是传空数组，空指针不会被 JSON 异常捕获。

### 类名、别名与恢复失败

[可存档接口 Bundlable](U/Bundlable.java#Bundlable,storeInBundle,restoreFromBundle)只要求能向容器写状态、从容器恢复自身，不负责选文件。[单对象写入](U/Bundle.java#put:243-253)遇空引用什么也不做，否则建新容器，先写运行时类全名到 `__className`，再调实例写状态，最后挂到父对象。只吞 JSON 异常；例如对象自己写字段抛出的空指针不会变成保存成功。[按键取对象](U/Bundle.java#get:106-108)先取子容器，再在[无参取对象](U/Bundle.java#get:85-104)内查一次别名、按名找类、调用可访问的无参构造、转换成接口、恢复，逐次读会重建实例，不保证身份相同。这段捕获 `Exception` 返回空引用，所以缺键、没有无参构造、恢复中枚举名错误都可能在这里变成空；调用者随后转换成某一具体类型却在该保护之外。[别名登记](U/Bundle.java#addAlias)按旧名覆盖映射；[游戏构造](G/ShatteredPixelDungeon.java#ShatteredPixelDungeon:26-34)把旧武器升级卷轴名指向魔法灌注卷轴，并非按简称模糊匹配。

[类数组写入](U/Bundle.java#put:199-209)逐项放入类本身，不调用实例的存档方法；[读取](U/Bundle.java#getClassArray)从字符串去掉 `class ` 再查别名，找到类即保留类型，不实例化。类不存在时记录异常、该位置填空并继续，JSON 异常则记录并返回整组空引用。[特殊房间](G/levels/rooms/special/SpecialRoom.java#storeRoomsInBundle,restoreRoomsFromBundle)先清现有列表，有字段时跳过空项却不防整组为空；缺字段才重新初始化并报告，随后读取陷坑和井的深度。[不稳定法术书](G/items/artifacts/UnstableSpellbook.java#L221-L228)与[炼金工具](G/items/artifacts/AlchemistsToolkit.java#L200-L216)则直接批量加入，空项不会像特殊房间那样自动消失。

[集合写入](U/Bundle.java#put:337-350)按实际迭代顺序逐项写类名和状态，空集合仍写空数组；集合或元素为空引用都会在最终写键之前失败。[集合读取](U/Bundle.java#getCollection)总是先建列表：缺数组得空列表，中途遇非对象会跳出整个循环、保留此前结果；遇到对象却恢复不了则加入空引用，继续处理下一项。后果由调用者决定：

- [物品堆](G/items/Heap.java#restoreFromBundle:810-812)批量加入后删空项。[关卡](G/levels/Level.java#restoreFromBundle:424-449)丢弃空堆和空引用怪物，但堆本身为空引用、植物为空引用或气体为空引用，会在查询是否空堆、取位置或取类时失败。异常再由外层[恢复关卡对象](U/Bundle.java#get:94-102)捕获，最终是[读层报错](G/Dungeon.java#loadLevel:1200-1205)，不是只少一株植物。
- [排行](G/Rankings.java#load:131-147)先把记录加入，再在总数或胜场为零时分别按列表长度或逐条获胜标记推算；空引用也占长度，取获胜标记却可能失败。不能在平台统一过滤空项。
