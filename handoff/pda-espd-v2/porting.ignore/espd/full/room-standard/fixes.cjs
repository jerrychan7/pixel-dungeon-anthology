const fs=require('fs'), d=__dirname+'/';let s=fs.readFileSync(d+'round-01/room-standard.md','utf8');
function fix(a,b){if(s.split(a).length!==2)throw Error(a);s=s.replace(a,b)}
fix('不另加一。','不另加一。[环形布局](~builders/LoopBuilder#build:116-122)和[直线布局](~builders/LineBuilder#build:55-62)只给主路径候选先加权；[分支布局](~builders/BranchesBuilder#build:20-34)从一份入口开始，直接建分支，不预加权。');
fix('## 房内怎样留通路',`楼梯格号和地形可能分离。[放怪后生成物品](~Level#create:344-348)时，[抓贼层](~ThiefCatchLevel#createItems,randomRespawnCell)先走父类再封出口为墙，[天狗巢](~TenguDenLevel#createItems,randomRespawnCell)即使已击杀也把入口改台座、出口改墙，格号都保留。两者和[下水道首领层](~SewerBossLevel#createItems,randomRespawnCell)找重生格都直接在入口房内重抽，排除入口格和实心格，不受常规三十次限制。[传送卷轴](~^items/scrolls/ScrollOfTeleportation#teleportHero)会调用这个方法，能重试 −1，却挡不住[读档未重绑](~RegularLevel#restoreFromBundle)导致的空引用。

[要塞](~FortressLevel#createItems)先在入口房放米，再把两楼梯改台座，在出口掉 SanChikarahLife；[深渊关卡](~ChasmLevel#build,createItems)也改两座，在出口掉 SanChikarahTranscend，之后仍走父类物品生成。[墓穴](~CatacombLevel#createItems)若顺利走到这一步，改两座并在出口掉 SanChikarahDeath；此前[初始放怪](~RegularLevel#createMobs:183-205)按引用排除入口，字段未赋值便可能选中该房。深渊关卡和[最后商店层](~LastShopLevel#build,randomRespawnCell)也在建成后显露暗门，后者找重生格直接返回 −1。[深渊建图](~ChasmLevel#build)

## 房内怎样留通路`);
fix('按填充率随机，','以原填充率算目标数；要求校正且平滑轮数为正时，先把填充率朝 0.5 拉近一半才逐格抽样，');
fix('不做末尾校正。','不做末尾校正。例如[四乘四烧毁房](~:Burned#paint)的填充率为一，实际初抽阈值为 0.75，内部二乘二不会强制补满。');
fix('清已领取标志','清已接任务标志（[接任务和交付](~^actors/mobs/npcs/Blacksmith#L65-L75,L91-L114)分开）');
fix('不能把行动者查询等同于','[行动者查询](~^actors/Actor#findChar,clear)只查 chars，[新建时已清空](~^Dungeon#newLevel:584-585)，不能等同于');
fix('## 哪些状态在房间生成后仍起作用',`初绘和旧档补货若都需要重新[生成商品](~rooms/special/ShopRoom#placeItems,generateItems:201-228)，还会改英雄状态：深度二十一且持有时光沙漏时，按五减已有沙袋数的八成向上取整，每加入一袋就增加沙漏的 sandBags，不是成交才记。已有商品列表则不重复生成。[两处摆货调用](~:ImpShop#paint,onLevelLoad)

## 哪些状态在房间生成后仍起作用`);
fix('## 网页版放在哪里、怎么拆',`重抽档位会影响[复活](~^scenes/InterlevelScene#resurrect)：锁层时新建，未锁层则[清行动者并重置](~^Dungeon#resetLevel)，[重置关卡](~Level#reset)再放怪而不重画；采用[常规放怪](~RegularLevel#createMobs)的层会按新档加权，入口字段未重绑也会让入口房参与。

若在弱地板中止循环前访问空项，或载入钩子补货抛异常，[外层解包](~!Bundle#get:85-103,get:106-107,getCollection)会将整个关卡恢复为 null，[读层](~^Dungeon#loadLevel)转抛 IOException，[换层场景](~^scenes/InterlevelScene#L257-L261,L307-L324)显示错误窗；不能把新建时空引用等运行错误也当成同类读档错误，后者之外的异常还可能转抛 RuntimeException。[恢复循环](~RegularLevel#restoreFromBundle)

## 网页版放在哪里、怎么拆`);
fix('建议全放在','建议把房间类放在');
fix('档位顺序、权重和工厂','档位顺序和工厂');
fix('工厂存有序登记名，调用时 `classOf` 获取构造器；','在 `src/content/standard-rooms.ts` 按源码顺序配对稳定编号和各深度权重，保留零项，尺寸权重也放内容层。`src/logic/register/levels-rooms-standard.ts` 用 `stored()` 列可恢复类，`register()` 调 `StandardRoom.register` 传按房型编号索引的无参构造器表，工厂抽中后查该表；');
fix('交给存档登记表用原类名复建，','由入口在开局、读档前执行 `registerAll()`，再按稳定编号（如 `levels.rooms.standard.ImpShopRoom`）向 `Bundle.addClass` 登记，不用运行时类名作键。未登记时读档前就报错，工厂及解包都须透传 `NotRegisteredError`，表已填但旧编号未知才按查无对象返回空。');
fix('由画面接收；','由画面接收；[原场景已销毁或尚未就绪](~^scenes/GameScene#L395-L395,L584-L588,L597-L607,L664-L668)时这些调用不更新画面，生成、读档期间无场景就静默丢弃，不在进入后补播；');
fix('第一件从左上内角开始。','首件候选为左上内角，无堆直接放，有堆则随机避堆避怪；深度二十一携带沙漏时另验[沙袋计数](~rooms/special/ShopRoom#generateItems:201-228)只随首次生成增加。');
const base='/pd.ignore/espd/app/src/main/java/com/',root=base+'github/epd/sprout/',levels=root+'levels/';s=s.replace(/\(~([!:^]?)([\w/]+)#/g,(_,m,p)=>'('+({'!':base+'watabou/utils/','^':root,':':levels+'rooms/standard/'}[m]||levels)+p+(m===':'?'Room':'')+'.java#');fs.writeFileSync(d+'work.md',s);
