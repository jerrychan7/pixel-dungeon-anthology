# 简单发芽的背包、专用袋和钥匙

**捡到钥匙时，先决定放在哪个袋里，再判断能否合并；使用时，先按种类和层数找到对象，等动作完成才扣一把。** 因此主包有空格也可能捡不起来，而状态栏的铁钥匙数不能用来代替实际查找。[收集顺序](@items/Item#collect:149-188) [查找与计数](@actors/hero/Belongings#getKey,countIronKeys) [开锁完成](@actors/hero/Hero#onOperateComplete)

## 物品放到哪里

[Bag](@items/bags/Bag#Bag,owner,items,size) 既是物品又能遍历，`owner` 是可空的角色，`items` 只放直属物品，`size` 限制直属条数，不是总件数；普通袋初始只有一格，带默认图像、唯一标记和打开动作，不能升级，始终视为已鉴定。[初始化](@items/bags/Bag#L19-L25) [判断](@items/bags/Bag#isUpgradable,isIdentified) [容量检查](@items/Item#collect:173-185)

[Belongings](@actors/hero/Belongings#BACKPACK_SIZE,Belongings:35-45) 为英雄建的是匿名子类，改名、扩到 27 格再设主人。四种职业先走[公共初始化](@actors/hero/HeroClass#initHero,initCommon)，依次领取种子袋、卷轴筒、药带、露珠瓶、法杖套、护符链等，之后在各自分支收钥匙环；法师先收法杖，盗贼后收炸弹，因而这些物品已有对应袋可进。[战士](@actors/hero/HeroClass#initWarrior:155-156) [法师](@actors/hero/HeroClass#initMage:182-185) [盗贼](@actors/hero/HeroClass#initRogue:219-227) [女猎手](@actors/hero/HeroClass#initHuntress:252-253) 无参 [collect](@items/Item#collect:190-192) 取全局英雄的主包，并非由初始化参数反推主人。

六种袋各有本地化名称、图像、24 格容量，`info` 取自身说明；基类 [grab](@items/bags/Bag#grab) 总返回假，各子类按 `instanceof` 判断是否接收，因而子类也算，空引用不匹配。这是**自动归类条件**，不是向袋中直接写入时的合法性检查。[Item.collect](@items/Item#collect:149-180)

- [种子袋](@items/bags/SeedPouch#SeedPouch,grab,info) 除植物种子还收米、普通和烤过的坚果、金坚果，以及黑、蓝、云、月和满月浆果。[初值](@items/bags/SeedPouch#L20-L25)
- [卷轴筒](@items/bags/ScrollHolder#ScrollHolder,grab,info) 还收普通、眩晕、智能、追踪、集束和追踪集束炸弹，两个版本各自启用和未启用的 MrDestructo、OrbOfZot 和圣手雷。[初值](@items/bags/ScrollHolder#L23-L28)
- [药带](@items/bags/PotionBandolier#PotionBandolier,grab,info) 收药水和六种指定食物：BlueMilk、DeathCap、Earthstar、GoldenJelly、JackOLantern、PixieParasol，不是所有食物。[初值](@items/bags/PotionBandolier#L16-L21)
- [法杖套](@items/bags/WandHolster#WandHolster,grab,info) 只认 Wand，还负责重新挂上和停止充能。[初值](@items/bags/WandHolster#L11-L16) [收放](@items/bags/WandHolster#collect,onDetach)
- [护符链](@items/bags/AnkhChain#AnkhChain,grab,info) 收 Ankh、Ring，另认分解与冰霜两种神器戒指以及 AdamantRing。[初值](@items/bags/AnkhChain#L15-L20)
- [钥匙环](@items/bags/KeyRing#KeyRing,grab,info) 还收 SanChikarah 的死亡、生命、超越三件任务物品；日志从对应层返回时用 `getItem` 找它们，找不到就警告并中止，并不把它们当开锁用的 Key。[初值](@items/bags/KeyRing#L14-L19) [日志检查](@items/teleporter/OtilukesJournal#execute:260-291)

### 捡物品和捡袋子不是同一过程

[物品进包](@items/Item#collect:149-188) 时，直属列表已有该对象便成功；否则碰到第一个愿收的袋就以它为参数重新调用这件物品的 `collect`，直接返回结果，失败也不再看下一袋或主包。没有袋接收时，可堆叠的来物才逐个调用自己的 `isSimilar`；匹配就加到旧对象并更新快捷栏，不占新格。再不匹配才看容量：有空位就追加，按条件替换相似快捷项、刷新、按类别稳定排序，未归类的袋排在其他未归类物品后；没空则提示并返回假。[比较器](@items/Item#itemComparator) [类别次序](@items/Generator#order) [替换](@QuickSlot#replaceSimilar)

[拾取](@items/Item#doPickUp) 成功才发拾取画面、声音并花时间交回合，自动拾取开启时花零时间；[英雄手动拾取](@actors/hero/Hero#actPickUp:766-803) 已从堆中取出物品，失败要在脚下重新掉落并恢复输入。[自动收取](@items/Item#autocollect) 开启时也在失败后落到英雄脚下，关闭则直接落在所传位置。

[袋子进包](@items/bags/Bag#collect) 要先由父类成功收进外袋，失败就不接管任何东西；成功后复制外袋的主人，再对外袋当前直属列表做**浅拷贝**。每个符合条件的对象先整叠取出，再让它自己收进新袋，不检查返回值；所以拿满袋去收已有的不同物品，可能物品已被移除、袋仍报告成功。即使父类只是发现袋已在列表，后续动作也会重做。[整叠取出](@items/Item#detachAll) 在每层先清该对象的快捷项并刷新，按身份找直属项，删掉才调用 `onDetach`；遇袋则用 [contains](@items/bags/Bag#contains) 递归确认后才深入。不在包里也返回原对象，不会执行移除回调。[袋被取出](@items/bags/Bag#onDetach) 时只清主人、直属内容的快捷项并刷新，不清内容、不递归调用子项回调；[clear](@items/bags/Bag#clear) 则只清列表。

[法杖套收集](@items/bags/WandHolster#collect) 在上述移入完成且主人非空后逐件强转为 Wand、调用单参数 `charge(owner)`；[卸下](@items/bags/WandHolster#onDetach) 先走普通袋清理，再逐件停充。[法杖本身](@items/wands/Wand#collect,charge:126-129,charge:131-134,onDetach,stopCharging) 每层收集成功且该层有主人也会充能，整件移除会停充；因此从主包转入套内可能多次调用挂接，但同一法杖只在充能对象为空时新建，停充才卸下置空。这里没有传倍率，也没有自动校验内容；直接往有主人的套内塞入非杖，下一次整套收集或卸下可能在强转处抛错。[直接收集](@items/Item#collect:149-180)

## 谁能看见袋内物品

[iterator](@items/bags/Bag#iterator,ItemIterator,index,nested) 每次新建游标，起始下标为零，内层游标为空。[hasNext](@items/bags/Bag#hasNext) 看内层尚有内容或外层下标未到实时长度；[next](@items/bags/Bag#next) 先取未尽的内层，否则清掉它，读当前项并后移下标，遇袋先准备内层游标，返回的仍是袋本身。于是顺序是袋、它的全部内容、下一个同层物品；空袋本身也会出现，根袋自己不会出现。[remove](@items/bags/Bag#remove) 有内层就转给它，否则删的是**当前下标**而非刚读出的项，末尾可能越界；持有物的[外层游标](@actors/hero/Belongings#L261-L320) 先过非空装备再走背包，也会转发删除。不能把这种删除当作正常的 `detachAll`。

- [查询普通物品](@actors/hero/Belongings#getItem) 走含装备的遍历，返回首个类型兼容的对象或空；[英雄死亡](@actors/hero/Hero#die:1663-1705) 因而能在护符链里找到 Ankh，优先祝福过的，取一件立即复活或打开复活选择；没有则走真正死亡。此时[散落物](@actors/hero/Hero#reallyDie:1740-1768) 却从主包直属副本抽取，先打乱可落脚的邻格，再每格随机取一项并从副本移除，可整袋掉落。
- [复活清理](@actors/hero/Belongings#resurrect:176-188) 只扫主包直属快照，钥匙先于唯一标记判断，与传入层相同就整叠移除，其他层保留；其他唯一项包括袋子保留，袋内同层钥匙因此幸免，其余未装备的普通物品移除。[传入的是重置层](@actors/hero/Hero#L1944-L1944)
- [剥夺陷阱](@levels/traps/FleecingTrap#trigger:44-87) 先从[主包直属项](@actors/hero/Belongings#randomUnequipped) 随机抽，抽到袋只再抽一次袋内直属项。空选、等级高于五或唯一物品（包括钥匙）不会被拿走，反而保留按当前生命约 95% 伤害英雄的分支；其余物品不堆叠就整件取走，堆叠则先抽数量，特定多件护符或强化卷轴只取一件，最后交回合。[移除诅咒卷轴](@items/scrolls/ScrollOfRemoveCurse#L75-L85) 和[露珠瓶](@items/DewVial#L364-L374) 也只在遇袋时额外查直属项：被诅咒且解咒后仍为负级时，前者提升负值绝对值的两倍，后者只提升一倍。

### 窗口和默认动作

[默认执行](@items/Item#execute:138-140) 传入默认动作；[Bag.execute](@items/bags/Bag#AC_OPEN,execute) 用字符串内容比较本地化的打开动作，直接显示当前袋、全部模式、空监听和空标题，不花回合，不走父类设置当前使用者和物品的路径。其他动作转回[父类](@items/Item#actions,execute:122-136,doDrop,doThrow)，普通动作列表仍是丢弃和投掷，不因默认打开而增加打开按钮；丢弃先花时间再整件放下，投掷先选格。

[按用途选物](@scenes/GameScene#selectItem) 对种子、卷轴、药水、法杖优先指定对应袋；[找不到或其他模式](@windows/WndBag#getBag,lastBag:132-145) 只有模式相同且旧袋仍递归包含在背包里才沿用，否则回主包。[页签](@windows/WndBag#L113-L129) 按主包、种子、卷轴、药水、法杖、钥匙环、护符链顺序跳过不存在的袋；[摆放](@windows/WndBag#placeItems) 先放装备，再列直属非袋物品，另补空格，只有主包显示金币。隐藏的袋仍占主包容量。[切页](@windows/WndBag#onClick:233-237) 保留监听、模式和标题；[点物品](@windows/WndBag#onClick:434-450,onLongClick:452-463) 若已不在当前袋且未装备只关闭，否则有监听就关闭并交付，无监听打开详情，普通浏览时长按有默认动作的物品可设到首个快捷格。[返回](@windows/WndBag#onBackPressed) 对监听传空，菜单键则只在无监听时关闭。[菜单处理](@windows/WndBag#onMenuPressed)

## 钥匙的层数决定什么

[Key](@items/keys/Key#Key,depth,isUpgradable,isIdentified) 是唯一、默认可堆叠、不能升级且已鉴定的物品。[初值](@items/keys/Key#L11-L16) [相似判断](@items/keys/Key#isSimilar) 要求运行时类完全相同且层数相等，不接受仅仅同属 Key；[地上物品堆](@items/Heap#drop) 也会合并，但只在来物可堆叠且非出售时由旧物发起比较，合并后钥匙放堆首。[查钥匙](@actors/hero/Belongings#getKey) 不用相似判断，直接遍历背包而非装备，按精确类和层数返回首项或空，不检查数量。

四个子类分别初始化名称和图像、按自身类型取说明；无参构造都转传零，有参直接保存，不把零替成当前层。[物品格](@ui/ItemSlot#L172-L176) 和[快捷格](@ui/QuickSlotButton#L126-L131) 显示钥匙层数但排除普通骷髅钥匙。

- [铁钥匙](@items/keys/IronKey#L10-L19) 的[无参](@items/keys/IronKey#IronKey:21-23) 和[带层数构造](@items/keys/IronKey#IronKey:25-28) 不负责计数；[转字符串](@items/keys/IronKey#TXT_FROM_DEPTH,toString,info) 用层数模板而非普通物品名。房间可排入当前层铁钥匙供生成，例如[武器库](@levels/rooms/special/ArmoryRoom#paint:52-52)；[监狱首领层](@levels/PrisonBossLevel#createItems:82-82) 直接放进箱子。[推箱城堡](@levels/SokobanCastle#createItems:654-659) 预置多把，羊触发[显物格](@levels/SokobanCastle#L417-L426) 时按类从候选列表取出并掉落，非空却没匹配才随机取，空列表返回空；不要把这里传的类当作新建请求。[按类挑奖品](@levels/SokobanCastle#genPrizeItem:211-233)
- [普通金钥匙](@items/keys/GoldenKey#L7-L12) 的[无参](@items/keys/GoldenKey#GoldenKey:14-16) 与[有参构造、说明](@items/keys/GoldenKey#GoldenKey:18-21,info) 对应普通金色图像。[宝库](@levels/rooms/special/VaultRoom#paint:27-57) 随机决定一只锁箱、两只装不同类型奖品的水晶箱或台座；前两支都只安排一把本层金钥匙，三支都锁入口并安排本层铁钥匙。
- [金骷髅钥匙](@items/keys/GoldenSkeletonKey#L8-L13) 也用金钥匙图像，但[另有共享的浅色发光和独立说明](@items/keys/GoldenSkeletonKey#WHITE,glowing,info)，[无参](@items/keys/GoldenSkeletonKey#GoldenSkeletonKey:15-17) 和[有参](@items/keys/GoldenSkeletonKey#GoldenSkeletonKey:19-22) 不继承普通骷髅钥匙。贝壳把层数零、数量随机二至四的钥匙设为战利品，寄居蟹死亡则走单把零层钥匙的自动收取。[贝壳](@actors/mobs/Shell#L48-L48) [寄居蟹](@actors/mobs/HermitCrab#die:140-140)
- [骷髅钥匙](@items/keys/SkeletonKey#L8-L14) 关闭堆叠，[无参](@items/keys/SkeletonKey#SkeletonKey:16-18) 与[带层数构造](@items/keys/SkeletonKey#SkeletonKey:20-23) 都保留该例外，[相似判断](@items/keys/SkeletonKey#isSimilar,info) 即使传自己也为假。掉落用当前层，例如[天狗](@actors/mobs/Tengu#die:106-106)、[矮人王墓](@actors/mobs/DwarfKingTomb#die:109-109)、[Yog](@actors/mobs/Yog#die:194-194)；[Goo](@actors/mobs/Goo#die:191-202) 和[毒 Goo](@actors/mobs/PoisonGoo#die:190-202) 要两种都清空才解封掉钥匙，[塔](@actors/mobs/Tower#die:194-205) 检查塔和 DM300，[DM300](@actors/mobs/DM300#die:195-204) 此处只数塔。

**掉到地上本身就可能解封，不等拾取，也不查层数。** [监狱](@levels/PrisonBossLevel#drop) 遇骷髅钥匙就清锁、改固定门并刷新视野；[城市](@levels/CityBossLevel#drop)、[蟹王](@levels/CrabBossLevel#drop)、[骷髅](@levels/SkeletonBossLevel#drop)、[盗贼](@levels/ThiefBossLevel#drop) 首次才记 `keyDropped`、解除封锁、改竞技场门并刷新视野。[洞穴](@levels/CavesBossLevel#drop) 首次还喷石屑，改为装饰空地；[大厅](@levels/HallsBossLevel#drop) 则恢复入口到楼梯位置并改为台座。上述处理之后才转普通掉落。

### 铁钥匙数量和整叠移除

[数量缓存](@items/keys/IronKey#curDepthQuantity) 从零开始，属于类而非某个包。[收集](@items/keys/IronKey#collect) 在父类返回真、层数等于当前层且全局英雄存在时才让该英雄重数；[移除](@items/keys/IronKey#onDetach) 同层就重数，不防英雄为空。[重数](@actors/hero/Belongings#countIronKeys) 先归零，再递归加本层所有铁钥匙的数量（允许子类），不是加一；[状态栏创建](@ui/StatusPane#createChildren:101-101) 也重数，[更新](@ui/StatusPane#update:184-190) 只在值变化时改字和位置。经钥匙环递归收集可重数多次，若在环尚未加入主包前收集，重数只看当时英雄的包，不看传入容器。[递归入口](@items/Item#collect:157-161)

[消耗一件](@items/Item#detach:204-238) 时数量非正返回空；只剩一件的可堆叠钥匙先尝试转快捷占位，再整件移除；多件先减一、刷新，再用无参构造和存档复制出一件，在副本上执行移除回调，异常返回空但不还原原数量。另一个[指定数量重载](@items/Item#detach:240-274) 多件时直接减所传数量，未限制在现有数量以内，不用于开锁。[占位](@QuickSlot#convertToPlaceholder,replaceSimilar) 用[无参构造的零数量对象](@items/Item#virtual)，不复制层数；非零层钥匙与这种占位不相似。

[日志返回](@items/teleporter/OtilukesJournal#execute:132-136) 先耗时；第 25、26 层额外用普通 `getItem` 删除第一件骷髅钥匙，不查层数，也不受是否取得护符的判断限制。[两层分支](@items/teleporter/OtilukesJournal#execute:198-218) 其他层可能[提前阻止](@items/teleporter/OtilukesJournal#execute:220-301)；走到公共返回段才在清状态和幽灵后找当前层铁钥匙，找到就整叠移除，刷新快捷栏、检查宠物、设置返回位置并切场景。[公共返回段](@items/teleporter/OtilukesJournal#execute:305-332)

### 从点格到扣钥匙

[点格判定](@actors/hero/Hero#L1460-L1485) 先区分堆、出售物和其他容器，再看锁门或锁出口；英雄[执行动作](@actors/hero/Hero#L546-L553) 时，开箱允许同格或相邻，开门要求相邻，够不到则尝试接近，成功返回真，失败恢复输入并返回假。[开箱](@actors/hero/Hero#actOpenChest) [开门](@actors/hero/Hero#actUnlock)

1. [开门](@actors/hero/Hero#actUnlock:874-901) 清普通候选，按当时地形为锁门查本层铁钥匙、锁出口查本层骷髅钥匙。没有就警告、[恢复输入](@actors/hero/Hero#ready:584-588)，不耗开锁时间；有就扣[一回合](@items/keys/Key#TIME_TO_UNLOCK)、启动操作动画、播开锁音，返回假。
2. [开箱](@actors/hero/Hero#actOpenChest:817-860) 遇空堆位置、普通堆或出售物只恢复输入。其他容器先清两个[候选字段](@actors/hero/Hero#theKey,theSkeletonKey)；仅锁箱、水晶箱同时查本层普通金钥匙和零层金骷髅钥匙，都没有才警告并提前返回。墓穴播音并震屏，骷髅和遗骸此时不响，其他走开锁音，之后同样耗时、启动动画并返回假。硬墓特例是警告并调用 `ready` 却不提前返回，因当前动作已清，后续仍耗时播放但完成时不走开箱分支。[清动作](@actors/hero/Hero#ready:584-588)
3. [精灵动画结束](@sprites/CharSprite#onComplete:423-444) 有自定义回调先走它，否则操作动画回空闲再通知角色。[英雄完成回调](@actors/hero/Hero#onOperateComplete) 按**此时**动作类型分派，不再检查是否仍持有钥匙，也不依赖 `detach` 返回值。开门先扣候选并清引用，再读目标地形，仍是锁门则设普通门，否则设已解锁出口并刷新地图；开箱优先扣普通金钥匙，只有它为空才扣金骷髅，各清所用引用，再按位置重取堆，骷髅或遗骸此时播骨音，调用 [Heap.open](@items/Heap#open)；锁箱和水晶箱变普通堆，重新绑定并播放落下，不直接把内容放入背包。若堆消失，这里直接读类型会出错；正常尾部清当前动作，经[角色完成处理](@actors/Char#onOperateComplete) 调 [next](@actors/Actor#next)，仅当前行动者能释放自己。

## 保存与恢复

[持有物保存](@actors/hero/Belongings#storeInBundle,restoreFromBundle) 把主包内容直接写进传入容器，装备另写；读取先清已有主包再恢复，之后才恢复并激活装备。[袋的写入](@items/bags/Bag#ITEMS,storeInBundle) 在[物品字段](@items/Item#storeInBundle,restoreFromBundle) 后以 `inventory` 保存直属列表，不单存主人、容量和游标；[钥匙](@items/keys/Key#DEPTH,storeInBundle,restoreFromBundle) 同样先处理父类，再用 `depth` 写读层数，缺键的整数读取走 [optInt](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#getInt)，默认零。父类仅在全局英雄为空时恢复快捷格，旧格式优先。

[集合写入](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#put:337-350) 为每件物品写类型和自身数据；[读集合](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#getCollection) 先按顺序还原整个列表，数组缺失或中途遇到非对象等格式错误返回此前积累的结果；[单项恢复](/pd.ignore/espd/app/src/main/java/com/watabou/utils/Bundle.java#get:85-104) 解析别名、无参实例化并恢复，异常返回空，不妨碍下一项。[袋的读取](@items/bags/Bag#restoreFromBundle) 自己不清旧项，跳过空项，逐件转为 Item 后重新收集，不管布尔结果。因此保存的顺序会影响重排、合并和满袋丢失；套内杖先在无主人状态恢复，套进入主包时才按主人挂充能。[杖的收集](@items/wands/Wand#collect) [套的收集](@items/bags/WandHolster#collect)

## 网页版怎么拆、怎样验证

以下是移植建议，不修改上述行为。

- 在 `src/logic/items/bags/Bag.ts` 保留 `Bag` 和私有游标。向物品提供 `items: Item[]`、`size: number`、`owner: Char | null`、`grab(item): boolean`、`contains(item): boolean`；向持有物提供清空、存取和遍历。无参收集和向指定袋收集分开命名，前者委派给后者，后者保留虚调用。六种袋各用同名文件继承 Bag，法杖套调用杖的充能接口，其余只提供初始化、判断和说明。底层 Item 不反向导入具体袋，按逻辑类登记表作袋判断；分类所需的具体物品类型在运行时查表，保留子类匹配，不按图像或名字猜。
- `src/logic/items/keys/` 下 Key、IronKey、GoldenKey、GoldenSkeletonKey、SkeletonKey 各用同名文件，暴露无参或显式层数构造、精确相似比较、存取及物品查询。`Belongings` 保留 `getKey(kind, depth): Key | null` 和 `countIronKeys(): void`；IronKey 通过当前游戏状态取全局英雄、层数并触发重数，缓存只写声明类。英雄保管候选对象、耗时与完成回调，关卡负责地形和掉落。袋和钥匙本身不需外部时钟或随机抽取；战利品、陷阱、打乱死亡落点等由各调用方按原顺序使用 `src/logic/outside.ts` 注入的随机源。逻辑通过同步存档接口传容器，平台负责读写；类型按稳定登记编号和旧名映射恢复，不能保存打包后的类名。
- `src/ui/` 通过 `GameQueries` 取格子、图像编号、层数、缓存和说明，使用临时物品编号，不写逻辑对象；操作经 `GameInput` 进入，状态栏创建所需重数作为初始化动作而非查询副作用。普通打开用通知，选择模式用 `ask`，切页保留同一请求，返回答空，提交时重新校验归属；可选条件留在逻辑。文本和图像数据放 `src/content/`，发光只传颜色，`src/render/` 实现绘制、音效和操作动画。开锁由逻辑发带等待编号的动画通知，画面交回编号后才运行完成回调；日志、刷新和普通开包不交还该编号。逻辑不导入窗口、精灵或平台实现。

建议用以下输入对照结果：

1. 主包有余位而首个钥匙环已满，再给一把同层同种铁钥匙应合并；换成新层且无匹配应失败，即使另有空环。反过来把已满的环收进已有散钥匙的主包，应看到先移除、后失败而不是退回。用浅拷贝避免遍历时跳过相邻两把。[归类](@items/Item#collect:149-188) [移入](@items/bags/Bag#collect)
2. 对直属 `[甲,乙]` 调一次 `next` 再 `remove`，删的是乙；若只有甲则要显式报越界，不能用数组 `splice` 静默忽略。若首项为空袋，刚读袋后删除会委派给空游标，同样越界。[游标操作](@items/bags/Bag#next,remove)
3. 本层两把铁钥匙开门，动画前后数量应为二和一，拆出的副本应保留层数并触发重数；仅凭 JavaScript 构造默认值而漏掉恢复，会因层数为零不重数。另把同层散钥匙和环内钥匙放在复活清理输入中，验证只删除前者。[拆分](@items/Item#detach:204-238) [重数](@items/keys/IronKey#onDetach) [复活](@actors/hero/Belongings#resurrect:178-188)
4. 同时持有本层金钥匙和零层金骷髅开水晶箱，先验证等待期间都未扣，再交还一次编号，只少普通金钥匙；改用非零层金骷髅且无普通金钥匙应在动画前失败。不能用真假值判断层数，也不能在点击时就扣钥匙。[发起](@actors/hero/Hero#actOpenChest) [完成](@actors/hero/Hero#onOperateComplete)
