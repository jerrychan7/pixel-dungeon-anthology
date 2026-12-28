# 负责人核验的源码入口

北京时间 03:04。这里只保留负责人查过的证据和易漏点，不是作者或独立审核人的结果。来源为与清单同一版本的本树 pd.ignore/espd；所有 Java 内容均通过 CodeGraph 1.6.7 指定该工作目录读取。source-*.log 是 node -f 的带行号输出；Level、Hero、Dungeon 各有 -rest 补上字符上限截断的尾部，读时采用正文第一列 Java 行号，不采用日志物理行。check-*.log 为单方法或相关入口核验，*-refs.json 为 impact -d 1 原始查询，callers-{Level,Actor,Hunger,PET} 为逐名称 callers -l 100000 及族系 implementations -d 6。以 Windows 同名规则冲突的文件，查 same-names.log 再取 callers-case/<主类>-<声明行>-<名称>.log（含重载按名合并，具体重载另看 node）。

## 索引的限制及补查方式

- 03:03:46 已取全 121、37、16、39 个区分大小写的成员名，首批查询无非零退出；另做 71 处大小写相近或同名补查。数量上限不等于漏边已消除。callers 只按名称会合并同名结果甚至把多个重载列在第一个定义标题下，node 逐定义画出的链会折叠行；必须拿 callers 的全部行号再看方法。用名称+行段选择成员，不用裸名覆盖两个重载。
- 调用链中接收者本身是一次方法调用时，不能只查末端。例如 all-earnExp.log 中 PET.earnExp 不列调用，但 all-checkpet.log 与 Hero.checkpet:913–920 的返回类型指向 Mob.destroy:549–551，实际会调用宠物。Hunger.satisfy 也仅列出三组调用，必须反查 Hunger 类的引用、buff/affect 的调用处、Hero.earnExp:1559、1564 和食物等。level.fieldOfView 单独查是 0，但 Char.act:85 会把它传给 Level.updateFieldOfView，PET.chooseEnemy:197 会读。以上并非以查询上限截断，已用索引内的类型、相邻调用和方法体定位。不能从空结果推断不存在调用。

## 换层、地图和回合

- Level.create:187–349 先作非首领层的物品和氛围选择，重试循环重设四组对象和地坑标记，不把物品准备移进循环。Level.setSize:351–377 在构建和恢复时创建数组并重设寻路；类调用方共 26 组，包括 RegularPainter.paint 和 24 组 build，加上 Level.restore 的两处。PatchRoom.setupPatch:14–56 在 ensurePath 下临时换为房间内尺寸，验证成功后切回，非 finally。PathFinder.setMapSize:29–68 依宽重算邻接，不是只比较总长度。Dungeon.setupPassable:1299–1304 是另一按长度复用的工作区。
- Level.restoreFromBundle:390–457 先要求同时有 width/height，缺一即走旧档默认；再以存档数组替换 map/visited/mapped，恢复集合与黑暗，建标志、清理墙面；怪物跳过 null，其他集合不都防空。Bundle.get:85–108 反射或恢复抛 Exception 则交回 null，getCollection:175–189 可能保留 null 或在取数组失败时返回已读前缀。Dungeon.loadLevel:1190–1207 先清当前层和 Actor 再取层，null 抛 IOException。需区别 loadGame 取 mapSize 选项与各层实际尺寸。
- Dungeon.switchLevel:742–791 重新设寻路尺寸，赋当前层后即 Actor.init，之后才重建 visible、尝试挂三个定时对象、按 pos/-1 设置英雄位置与视距、挂宠物定时对象、清动作、observe、尝试 saveAll。每个定时对象先调用工厂判断，真正登记再调用一次。存档 IOException 被吞，不能写成任何错误都吞。saveAll:1027–1043 活英雄分支先 fixTime 再存全局及楼层。InterlevelScene.restore:423–435 先全局后楼层，深度 -1 分支用最深层出口。GameScene.create:345–367 落物处理后 next；update:418–467 才依当前对象与英雄存活启动/唤醒。
- Actor.process:158–240 同时刻英雄优先，其次角色替换非英雄，非角色同刻不替换；看 HashSet 遍历，不读 actPriority。Float.MAX_VALUE 哨兵可与同值角色相等。sprite.wait 与 actorThread.wait 是两处不同等待，next 只清同一 current。移动完成 CharSprite.onComplete:397–421 先清标识、擦 motion、回调、再 notifyAll；动画完成另一重载:423–444 优先 animCallback。GameScene.destroy:369–399 发中断等待 GameScene.class，截止后还在 processing 才报超时。remove:272–283 对非空对象即便未在集合也执行 onRemove，既不清 current 也不唤醒。init 中已有状态仅放 all 并 onAdd，正常 Char.add 在另一条路调用 Actor.add。clear 不重置 current 或 nextID。

## 饥饿与经验

- Hunger.act:39–90 是否已饥饿至极在 tick 入口判定。已达时先取 Random.Float 才检查麻痹和深度；初次跨界先日志、请求固定伤害、标记、打断，然后写入新值与刷新，不与持续分支共用减免条件。Hero.damage:1256–1302 可因时间静止早退，饥饿来源不走一般打断，仍需看伤害修正、父类和自动治疗。Regeneration.act:12–50 判断未满且未饥饿至极，独立决定回复与延迟。Hero.earnExp:1506–1567 循环升级后再提示、补血、术士额外上限，再分别处理术士与号角饱食。
- Char.die:307–310 先虚调用 destroy 后 sprite.die；Mob.destroy:532–555 经 Char.destroy:302–305 先移除行动者，再从楼层移除。活英雄、EXP 正是奖励条件，hostile 只管杀敌统计；先英雄后 Hero.checkpet 的首个 PET，取的是当时楼层集合，非最后攻击者或按 id 匹配。PET.earnExp:178–188 一次最多升一级且清余量。完整读档 PET.restore:74–86 恢复八项后动态调 adjustStats；Hero.actDescend:953–963 首个 PET 和邻格有 PET 两个条件不是同一身份判断，迁移仅拷六项再 destroy。Level.respawnerPet:546–636 先按英雄位置和 petfollow 选邻格，有格且持有并跟随才尝试删除已有首只、依类型重建；无格则继续花 PET_TICK，不预先清跟随。spawnPet:647–659 建新对象并登记 Pushing，成功才清跟随。

## 03:06 补核

- Hero.storeInBundle:235–243 与 restoreFromBundle:263–271 保存、读取持有/跟随、六项数据和 petCount，并非宠物对象或其 id。InterlevelScene.checkPetPort:550–564 的前提不是邻接，而是找到宠物且 !fallIntoPit。Whistle.petCall:95 起以预检格和 haspet 起步，再实际选邻格，spawnPet:201–212 并不照抄 Level.spawnPet 末尾清跟随的操作。查过全部 12 类的 adjustStats，原始输出 stats-*.log。例如 BlueDragon:53–58、Spider:43–48、SugarplumFairy:59–64 都重新设置等级、最大生命和防御，没有把当前生命回满。SugarplumFairy.act:102–106 可另行给英雄经验，并不经过 Mob.destroy。
- Char.damage:256–300 会先处理免疫、抗性、麻痹、护盾，再按 HP 判死。Hero.die:1658–1708 祝福复活、防护物待选、无复活物三条路径不同；reallyDie:1762–1768 才在 GameScene.gameOver 后、删档前回调 Hero.Doom。Char.onRemove:472–477 复制 buff 数组后逐个 detach。状态继承 Buff.attachTo:23–33，先免疫检查，给 target 赋值并调用 add 后回读状态集。append:58–66 不看 attachTo 的布尔结果，异常时返回 null。时间静止通过 Hero.add:1584–1589 拒绝新状态。
- TimekeepersHourglass:211–231 挂接成功且尚未饿极才先补给再清 charge；Pickaxe:93–99 在操作回调中传负数、另刷状态、再完成操作。Metabolism.proc:31–45 抵达条件时会治疗，但消耗饥饿的那行是注释。WaterOfHealth.affectHero:23–41 先治疗和装备解咒，随后才给饱食，不能推断一定加满。以上均需用该名称附近的实际调用处补查索引未连出的链。
- 地图标志：buildFlagMaps:868–919 先按地形旗标填数组，再封边，最后改水和深渊外观；cleanWalls:921–951 两次邻格查找不要求同一个格。set:953–965 并不照搬整图构建，水按显式范围判定；plant:1030–1049 直接写 map。drop:978–1028 有重抽、递归和深渊丢弃后继续向堆放入物品、用空角色压格的路径。选羊格距离允许等于上限、统计时严格小于（802–819）；随机找草与地板有停止计数但返回最后候选，调用者要再验地形。GameScene.create:132–155、202–203 按当前关卡实际宽高建水层、地砖、雾层，与 Dungeon.observe:1263–1294 先更新可见、再局部合并到访问记录是两件事。
