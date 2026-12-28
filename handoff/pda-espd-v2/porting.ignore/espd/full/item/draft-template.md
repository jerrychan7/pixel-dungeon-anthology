# 简单发芽的物品：收取、拆堆、投掷和鉴定

同一类药水喝过一瓶，其他瓶也能认出来；同一类戒指认出了宝石，却不一定知道手上这枚的等级和诅咒。[物品基类](I#Item,level,levelKnown,cursed,cursedKnown,isIdentified)把数量和装备属性记在实例上，[外观和已知种类](H#L13-L19)按实际类存，具体由[药水](P#isIdentified)和[戒指](R#isIdentified)决定怎样组合两种信息。

## 从哪里拿到物品，成功后谁结束行动

- [英雄拾取](actors/hero/Hero#actPickUp)没走到就尝试靠近；已经到格子才从[地面堆](items/Heap#pickUp)取第一件，空堆销毁，否则更新精灵。没有堆就回到就绪；拿出后若 `doPickUp` 失败，把原物放回英雄位置、播掉落并[清动作恢复输入](actors/hero/Hero#ready:584-592)。成功则清当前动作，露珠、沙袋、花瓣省去普通提示，指定的已知卷轴和药水用强调提示，其余显示普通获得消息。[商店购买](windows/WndTradeItem#buy:259-270)则先取货扣金，收不下落在货堆位置，不在此退钱。
- [基类拾取](I#doPickUp,TIME_TO_PICK_UP)先向所传英雄的背包收取。失败只返回假；成功才通知画面、播拾物音，然后按自动收取开关传零或通常的一回合给 [spendAndNext](actors/hero/Hero#spendAndNext,spend:459-464,busy)。零也经过忙碌、沙漏冻结判定和 [next](actors/Actor#next)，后者只在自己是当前行动者时清掉它。[金币](items/Gold#doPickUp)不进包，直接加钱并让盗贼臂章的效果收取，仍用正常拾取时间，再播带随机音调的金币音。
- [采集产生的物品](actors/hero/Hero#actCollect:720-752)可直接走 [autocollect](I#autocollect)：关掉时在传入位置落地；开启就调全局英雄的虚方法，成功另发带前导换行的获得日志，失败落在英雄位置，未必是产生位置。此处没有对物品判空，不能把[生成器捕获异常返回空](items/Generator#random:385-407)当成自动收取成功。只想给物品而不想触发拾取表现和扣时的还有[职业初始化](actors/hero/HeroClass#initCommon:103-112)：鉴定后链式调用[无参收取](I#collect:190-191)，实际目标是全局英雄的背包。

### 放进哪一个袋子

[收取](I#collect:149-161)看的是[袋子自己的列表](items/bags/Bag#items,size,grab)，不是它递归迭代出来的所有物品。当前层已含自己就返回真；否则按顺序遇到第一个愿收的内袋就把递归调用结果直接返回。例如[种子袋](items/bags/SeedPouch#grab)也收部分果实和米；内袋装满且不能合并时，外包有空位也不回退。

1. [允许堆叠时](I#stackable,quantity:58-58,collect:163-171)先用来物的 `isSimilar` 找第一个匹配者，直接加到旧对象数量并刷新其快捷栏；没有把来物减为零，也不重排。默认[严格同类](I#isSimilar)，不比等级和诅咒；[钥匙](items/keys/Key#isSimilar)还比楼层，[无味果](items/food/Blandfruit#isSimilar)看两边是否都没浸药或药水同类。反过来，[地上](items/Heap#drop)是旧物询问来物，待售堆不合并；合并后把旧物重新排到前面，非卖品的指定露珠和花瓣排末尾。
2. [不能合并](I#collect:173-187,TXT_PACK_FULL,itemComparator)才比较件数和容量。满了用当前显示名报告并返回假；否则追加，若可堆叠或是 `Boomerang`、`JupitersWraith`，先替换相似快捷项，再和其他新入袋物一样刷新、稳定排序。匿名比较器只减去两件物品的[类别序号](items/Generator#order)，按声明顺序找第一个适用的父类；未命中时普通物品在后，袋子更后，同序号不另比名字。
3. [袋子本身入包](items/bags/Bag#collect,onDetach)成功还继承所有者，遍历外包快照，把它愿收的物品先整个取出再收进来；没检查第二次收取结果。袋子离开时清所有者和直接内容的快捷项。[法杖](items/wands/Wand#collect,onDetach,stopCharging)则在成功且袋有主人时挂充能效果，离开时解除并清引用。[铁钥匙](items/keys/IronKey#collect,onDetach)入袋成功且英雄存在、或实际离袋时，若在对应楼层就[重新累计本层数量](actors/hero/Belongings#countIronKeys)。这些都是保留虚调用的理由。

## 整件离开和拆出一部分不是同一操作

[全部取走](I#detachAll,onDetach,updateQuickslot)每次递归都先按对象清快捷项、请求[按钮重读槽位](ui/QuickSlotButton#refresh)。直接命中才从列表删除、调用默认空的离袋钩子并立即返回；遇到[递归包含自己的袋子](items/bags/Bag#contains)则向下找。没找到也返回原对象，不调钩子，不表示真的从包中删除了它。[整卖](windows/WndTradeItem#sell,sellOne)会先尝试卸下已装备物，失败就停；单卖多件中的一件则按分出来的物品定价，最后把价款当金币拾取。

[取一件](I#detach:204-237)与[取指定数量](I#detach:240-273)都先看原堆，不看请求量：

- 非正数返回空。恰好一件，不论请求多少都走全部取走；可堆叠或上述两种回旋武器先尝试留占位。[转换](QuickSlot#convertToPlaceholder,getSlot,setSlot)先用[无参构造](I#virtual)造同类零数量实例，异常返回空；非空且原物在槽里才换。随后清原物不会清到占位。再入包时[替换相似项](QuickSlot#replaceSimilar,isPlaceholder,isNonePlaceholder)不限于占位，设置槽位又先清同一对象的旧槽；有多个相似项时最后匹配的留下。数量零才是占位，大于零才算可用。
- 原来多于一件，先减一或减请求量，刷新，再造同类、把**扣完的原物**写到临时存档容器，令新物读取，最后改成所取数量，调用新物的离袋钩子并返回。构造到钩子之间捕获异常返回空，不回滚原堆。这里不访问袋子，所以[近战消耗多枚投掷武器](items/weapon/missiles/MissileWeapon#proc)能传 `null`，一枚则改走卸装。指定数量不夹到合法范围，零、负数或超量也按减法和赋值处理；多件时装箱参数若为空，在进入捕获块前拆箱就会失败。[卖一件](windows/WndTradeItem#sellOne:245-251)与[飞行完成](I#cast:541-549)都直接用返回值，空不是安全的无操作。
- [铁匠](actors/mobs/npcs/Blacksmith#L96-L105)不足三十不收，正好三十全取，更多才分三十。[第二位铁匠](actors/mobs/npcs/Blacksmith2#upgrade)先直接写加固标志，普通模式另取一件材料；暗金普通模式大于四十九取五十，任务调整模式大于一取一，再按重新查询到的数量决定是否全部移除。正好五十时分堆后**仍在袋内且数量为零**，[按类查询](actors/hero/Belongings#getItem)不会过滤它。若预先自动删空堆，后面的查询可能返回空，紧接着读取数量就会出错。

## 从按钮到落点

[丢弃、投掷](I#AC_DROP,AC_THROW,actions)是取过文本的动作字符串，基类按此顺序新建列表，露水瓶和奥提鲁克的日记两项都不给。这不是执行时的权限检查。[详情窗口](windows/WndItem#L45-L78)在英雄活着且允许操作时逐项建按钮，用引用相等高亮默认项，点击传明确的动作再关窗；[快捷栏筛选](windows/WndBag#L396-L405)要求[默认动作](I#defaultAction,usesTargeting)非空，点击则[按需先进入瞄准，再调用单参执行](ui/QuickSlotButton#L71-L85)。例如[投掷武器](items/weapon/missiles/MissileWeapon#L28-L33)默认投掷，再次点击已瞄准的按钮会[试目标格及周围格](ui/QuickSlotButton#useTargeting,autoAim)，失败仍送目标本格。

[单参执行](I#execute:138-139)把默认值交给双参虚方法；到[基类分派](I#execute:122-135,curUser,curItem)时先改共享的使用者和物品，再按内容比较。未知非空字符串只改这两个引用，空引用会在 `equals` 处失败。子类可以不经过这里：[读卷轴](S#execute:104-122)失明或被诅咒的书妨碍时只警告（祛咒卷轴免后者），否则把**拆出的对象**放进共享字段再读。[需要选物的卷轴](items/scrolls/InventoryScroll#doRead,itemSelector,confirmCancelation)首次读先识别，选中对该件生效后才扣时、播音并解除隐身；非书本卷轴取消时，首次识别需再选放弃并扣时或重新选物，已知则把拆出的卷轴收回。

- [直接丢弃](I#doDrop,TIME_TO_DROP)先交出半回合，再整件移出并在英雄格请求落地和掉落动画。[装备](items/EquipableItem#doDrop,cast,doUnequip:74-94)已穿戴时丢弃前先卸；投掷则仅在已装备且剩一件时先卸，诅咒导致失败便不进入基类流程，成功按非单独操作另计卸装时间。
- [请求投掷](I#doThrow,thrower)只让[场景登记选格监听并提示](scenes/GameScene#selectCell)。[取消](scenes/CellSelector#cancel)回传空并让场景就绪，不拆物也不扣时；非空才从共享字段取物和人调用 `cast`。[已知的指定有益药水](P#doThrow)还要先确认。[炼金锅](levels/features/AlchemyPot#L37-L69)可绕过这层直接用锅格投果实或选中的种子；[特定浸药果实](items/food/Blandfruit#cast)反而让其药水飞出，立即拆果实，其他才走普通投掷。
- [发射](I#cast:516-525)以使用者格、所选格、[投射物规则](mechanics/Ballistica#PROJECTILE,L80-L110)算第一次碰撞，不能穿行也不可避让的墙取前格，挡视线格、角色、目标或横向边缘可截停。朝碰撞格做动作、置忙、播音，再查格上角色并[更新快捷目标和血条](ui/QuickSlotButton#target)，英雄本人不改目标，空可以清目标。[耗时](I#TIME_TO_THROW,cast:526-539)从一回合开始，仅投掷武器乘速度因子；格上有角色才查狙击标记，记录的编号匹配才减半，有标记就[从角色和调度中移除](actors/Char#remove:445-448)，不匹配也移除。空格则保留。
- [弹道动画](sprites/MissileSprite#reset:22-27,onComplete)结束才[拆一件、对拆出的对象执行落点效果、按先前算好的延迟交回行动](I#cast:541-549)。[普通落点](I#onThrow)只在返回堆非空时播掉落。[关卡放置](levels/Level#drop:978-1027)可把不适合炼金的物品改放附近特殊地板，遇锁箱、水晶箱或硬墓递归改投可通行或可避让邻格；新堆遇深渊或有效坑洞会登记坠落并丢弃堆的显示，否则登记新堆。接着仍向堆放物，存在当前关卡还以空角色压格，不能把返回堆当作一定仍在地图上。
- [药水](P#onThrow,shatter)遇井、坑或通过植物阶段检查就走普通落地，否则碎裂，基类碎裂只在可见时提示、播音和溅射。[投掷武器](items/weapon/missiles/MissileWeapon#onThrow,miss)重新查角色：空格或自己时两种回旋武器直接落地，其他走未命中；对别人射击失败也走未命中，通常按戒指加成随机落地或损失。命中的普通弹药通过回收判定后，目标活着就[插在身上，按相似性合并，效果解除时再掉落](actors/buffs/PinCushion#stick,detach)，死了就直接落地。两种回旋武器对敌命中触发攻击效果或射失时[飞回](items/weapon/missiles/Boomerang#cast,proc,miss,circleBack)，[另一种同样处理](items/weapon/missiles/JupitersWraith#cast,proc:166-169,miss,circleBack)：原已装备则投前就换占位，回来重装、退装备时间并替换快捷项，否则尝试入包，失败掉在主人处。返程动画没有完成回调，不再扣一次投掷时间。
