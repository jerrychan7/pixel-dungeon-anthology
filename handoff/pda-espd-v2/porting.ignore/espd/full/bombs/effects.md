
## 爆炸为什么能改变下一格的结果

[普通](@b/Bomb.java#explode)、[集束](@b/ClusterBomb.java#explode)、[眩晕](@b/DizzyBomb.java#explode)、[智能](@b/SmartBomb.java#explode)的 `explode(cell)` 都先清本物品引信，播放爆炸声（参数 2），爆心可见才发 30 个爆炸粒子。按[九格偏移](@u/PathFinder.java#L45-L48)从中心开始，先轴向再斜向，只检查一维下标是否在层长度内。每格按以下顺序同步执行：

1. 可见才发 4 个烟粒子，不可见也结算。易燃则设为余烬、通知刷新该格；[设置地形](@/levels/Level.java#set)同时改通行、遮挡和易燃等标志。有改地形才在本次循环末[重新观察](@/Dungeon.java#observe)，更新视野和已探索区域。递归爆炸可以先完成自己的观察，因此不能在最外层统一取一次可见性。[普通爆炸](@b/Bomb.java#explode)
2. 有堆先执行[堆爆炸](@/items/Heap.java#explode)，再按[角色当前位置](@/actors/Actor.java#findChar)查目标，不预存角色列表。拟态箱、普通箱、骸骨转为普通堆并刷新后返回，其他非普通堆直接返回。普通堆按物品快照遍历，药水有一成机会移除并碎裂；没命中专门处理且没升级、不唯一的物品还可能按一成概率移除，包括粽子和捕鱼炸弹。正常遍历完若空则[销毁并从关卡移除](@/items/Heap.java#destroy)。[物堆分支](@/items/Heap.java#L318-L385)
3. 快照遇普通、眩晕、智能、集束炸弹，先移除整件再直接在堆位置引爆，随即从**这层堆处理**返回，不是结束外层九格循环。无须已点火，已排队的旧引信会因引用不符退出。两种追踪物品则在移除后被强转为普通或集束炸弹；实际分别[直接继承物品](@b/SeekingBombItem.java#L18-L24)和[直接继承物品](@b/SeekingClusterBombItem.java#L17-L24)，这条路径会类型转换失败，不能按注释补成正常爆炸。[强转与返回](@/items/Heap.java#L340-L375)
4. 查到角色后，以当前深度 `d` 区分中心和周边。普通下限为 `6d`、`3d`，上限 `5+15d`；集束为 `9d`、`5d` 和 `5+20d`；眩晕为 `4d`、`2d` 和 `5+10d`；智能为 `8d`、`4d` 和 `5+18d`。[普通](@b/Bomb.java#L233-L251) [集束](@b/ClusterBomb.java#L128-L146) [眩晕](@b/DizzyBomb.java#L131-L153) [智能](@b/SmartBomb.java#L128-L148) 先以两次随机数之和取均值、按含上限区间缩放截断，再减 `Int(ch.dr())`，减伤参数非正时返回零且不抽随机数。只有差值为正才把该值和炸弹对象传给 `damage`。[随机实现](@u/Random.java#L25-L27,L37-L39)
5. 这不是直接扣血：[英雄处理](@/actors/hero/Hero.java#damage)可能因时间静止直接返回，还会处理打断和装备；[角色处理](@/actors/Char.java#damage)判断来源类型免疫与抗性，经护盾和生命值结算后可能调用 `die`。普通、集束、眩晕在正伤判断之外检查全局英雄是否已死，死则以物品 `bomb` 报失败；[失败处理](@/Dungeon.java#fail)记录描述，无复活十字架才提交失败排行，再尝试保存并吞掉保存异常。[智能](@b/SmartBomb.java#explode)在抽伤害前就排除全局英雄，内部英雄死亡判断通常不可达，但先处理的堆仍可引爆普通炸弹伤到英雄。

[眩晕](@b/DizzyBomb.java#L138-L145)在正差值调用伤害后，即使护盾挡住也继续检查：不是非玩家角色（Non-Player Character，`NPC`）且不免疫混乱气体，就尝试施加眩晕，不再检查存活。按[抗性系数调整时长](@/actors/buffs/Vertigo.java#DURATION,duration)，[复用或追加状态并花费该时长](@/actors/buffs/Buff.java#L75-L89)；[相邻移动](@/actors/Char.java#L506-L512)会随机改选邻格，占用或不可走且不可避让时停止移动，[状态到时脱离](@/actors/buffs/FlavourBuff.java#act)。

### 谁会绕过引信

- [普通堆燃烧](@/items/Heap.java#burn)遇普通炸弹及其子类移除并引爆，随即返回；[冻结](@/items/Heap.java#freeze)直接清这种炸弹的引信。不要把这两种处理推广到另外五类。[损坏机器人爆炸](@/actors/mobs/BrokenRobot.java#L208-L213)也调用堆爆炸；[随机魔杖](@/items/wands/RandomWand.java#L203-L207)直接在弹道碰撞格引爆新普通炸弹。
- 制作出的[追踪](@b/SeekingBombItem.java#execute,onThrow)与[追踪集束](@b/SeekingClusterBombItem.java#execute,onThrow)在有角色时先尝试弹开（含英雄），按最终格非坑且启动追踪才生成对应的非玩家角色，否则掉落。普通追踪的[怪物](@/actors/mobs/SeekingBomb.java#attackProc,die)和[非玩家角色](@/actors/mobs/npcs/SeekingBombNPC.java#attackProc,die)在攻击处理和死亡处理都新建普通炸弹于自身位置引爆。攻击先取得父类伤害，爆后喊话、销毁自己并播死亡动画，再返回伤害；这一末尾调用不是再次执行 `die`。
- 集束追踪的[怪物](@/actors/mobs/SeekingClusterBomb.java#attackProc,die)与[非玩家角色](@/actors/mobs/npcs/SeekingClusterBombNPC.java#attackProc,die)攻击都只对周围 24 个偏移逐个抽三分之一，随后销毁并返回父类伤害，不额外保证中心爆炸。死亡时怪物只爆自身格，非玩家角色仍按偏移抽取，之后调用父类死亡处理。不能把追加爆炸写进 `ClusterBomb.explode` 本身。[集束单次爆炸](@b/ClusterBomb.java#explode)

## 不直接扣血的两种炸弹

[粽子](@b/DumplingBomb.java#explode)与[捕鱼](@b/FishingBomb.java#explode)同样清引信、响声、在有效可见格冒烟，但没有中心爆炸粒子、烧地和直接伤害。先调用[另一种堆处理](@/items/Heap.java#dumpexplode)：只在普通堆按快照查粽子炸弹，移除后递归引爆并返回，不引爆捕鱼炸弹，正常遍历完才清空堆。再查当前格角色；成功移动直接改 `pos`、放置精灵、按新格重设可见性，消息用共享的[当前使用者](@/items/Item.java#curUser,execute:122-135)和角色名字，不是引信保存的投掷者。成功移动后若使用者为空，读取名字可能失败。[按当前位置查询](@/actors/Actor.java#findChar)使已移入稍后格子的对象可能被再处理。

- [粽子炸弹](@b/DumplingBomb.java#L118-L164)扫九格，排除全局英雄、`NPC`、`BlueWraith`、`Wraith`、`RedWraith`、`Sentinel`、`FlyingProtector`、`Golem`、`Skeleton`、`DwarfLich`、`Statue`、`Yog`、`ShadowYog`、`SpectralRat`（含各自子类）。其余先尝试嗜睡并发音符，不以附着成功为传送条件。[已有状态复用](@/actors/buffs/Buff.java#L75-L82)，新[嗜睡](@/actors/buffs/Drowsy.java#attachTo,act)要过睡眠免疫与父类附着检查，冷却为零时用 `Int(3,6)` 等待 3 至 5，再尝试魔法睡眠并脱离。[整数生命值](@/actors/Char.java#HP,HT)相除后大于 `0.05f` 才找目的格，正常正上限下满血才过，残血即使只差一点也不过。目的格须可走、不可见且无人；若连续返回 -1，最多调用 11 次后用传送卷轴的失败提示。[找怪物落点](@/levels/Level.java#randomRespawnCellMob)
- [捕鱼炸弹](@b/FishingBomb.java#explode,TXT_NO_TELEPORT)按[包含中心的 25 个偏移](@u/PathFinder.java#L60-L65)处理，只传送白化食人鱼，不附嗜睡。最多调用 21 次，失败用自己的提示；[鱼的落点](@/levels/Level.java#randomRespawnCellFish)须可走、无人且地形为 `EMPTY`，不要求不可见。离水后是[鱼下次行动](@/actors/mobs/AlbinoPiranha.java#act)对自己造成生命上限的伤害，若死亡才在[死亡处理](@/actors/mobs/AlbinoPiranha.java#die)中掉落并增加击杀计数，不是炸弹立即加计数。

两个外层次数都来自先取格、再判断 `count-- <= 0`。但[怪物](@/levels/Level.java#randomRespawnCellMob)和[鱼](@/levels/Level.java#randomRespawnCellFish)的取格实现内部一直抽到合法才返回，没有合法格时外层次数不能防止卡住。是否另改这种行为不属于等价移植。

## 网页版怎样拆，怎样验证

以下是移植方案，不是新增规则。

- 在 `src/logic/items/bombs/` 分别放 `Bomb.ts`、`ClusterBomb.ts`、`DizzyBomb.ts`、`SmartBomb.ts`、`DumplingBomb.ts`、`FishingBomb.ts`。每个文件保留自己的引信，前两者也保留自己的双份包装；用不同登记名恢复嵌套类型。普通负责制作与补给，集束负责追加爆炸，眩晕和智能分别控制附加状态与目标筛选，粽子和捕鱼独立实现传送。可以把落地、引信查找和四种伤害的相同步骤抽成只依赖传入对象的函数；不能用一个静态布尔值替代六份标记。父类不反向导入子类；底层用 `import type` 表示类型，具体物品、角色和状态从 `classOf` 取。依据是[同名引信的绑定](@b/ClusterBomb.java#ignite,restoreFromBundle)和[普通炸弹制作其他物品](@b/Bomb.java#execute)。
- 让背包、地面堆和英雄继续调用 `isSimilar(item): boolean`、`doPickUp(hero): boolean`，动作入口 `actions(hero)` 返回字符串列表，`execute(hero, action)` 无返回值。逻辑保存选格和飞行回调所需的引用；`src/ui/` 提交选择或取消，`src/render/` 播放飞行和操作并回报完成，无画面测试也在同一回调边界继续。[投掷回调](@/items/Item.java#cast)与[拾取结果](@/actors/hero/Hero.java#actPickUp)决定何时修改背包和交还行动权。
- `explode(cell): void` 同步依赖当前关卡、角色、物堆、状态与行动调度，不等动画；`Fuse.act(): boolean` 按逻辑时间调用它。随机源与存档读写由界面注入平台实现，逻辑只操作随机接口、存档对象及类型登记，不使用浏览器定时器或直接读文件。图标与文本放内容数据，逻辑通知声音、粒子、落地、可见性与日志，规则不读取播放结果。[引信](@b/Bomb.java#act) [地形与堆](@b/SmartBomb.java#explode) [存档](@b/FishingBomb.java#storeInBundle,restoreFromBundle)

验证时固定随机序列，记录调用顺序和输入，而不只比最终画面：

1. 同格放一枚未点燃与两枚同刻点燃的普通炸弹，验证不同引信不合并；把一枚移到另一堆，存读后仍按新位置和原剩余时间爆炸。另试满包拾取失败，原引信到期不再炸。[相似与拾取](@b/Bomb.java#isSimilar,doPickUp:195-202,act,restoreFromBundle)
2. 让智能炸弹扫到英雄脚下的普通炸弹，检查先递归再查人、普通炸弹可能伤英雄且没有补给；把普通换为集束，堆引爆不应抽 24 次。另测靠近上边缘的集束引信，强制选择负下标爆心；[中心可见性读取](@b/ClusterBomb.java#L99-L113)早于逐格边界检查，Java 会越界，TypeScript 不能用 `undefined` 静默跳过，也不能把一维范围检查擅改成二维裁边。[偏移](@u/PathFinder.java#L50-L59)
3. 给粽子炸弹同类目标分别设 99/100 和 100/100，前者只尝试嗜睡，后者还传送；用 `Math.trunc` 保留整数除法并对零除显式报错。用能返回 -1 的测试替身验证第 11 或 21 次才成功时仍移动；不要在真实无可用格地图上等待失败提示。[粽子](@b/DumplingBomb.java#L136-L160) [捕鱼](@b/FishingBomb.java#L118-L138)
