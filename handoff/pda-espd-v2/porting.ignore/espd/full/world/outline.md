# 一局游戏的建立、换层和保存

**先决定去哪一层，再把它设为当前层。** `Dungeon` 把英雄、当前层、深度、金币、快捷栏、章节、英雄视野和跨层物品存在静态字段里；造层或读层时，深度已经是目标值，当前层却是空的。返回的 `Level` 还要经过 `switchLevel`，行动者、位置和视野才接上；自动保存甚至早于新游戏画面分发掉下来的物品。{D#Dungeon,hero,level,quickslot,depth,gold,chapters,visible,droppedItems} {D#newLevel:584-594,loadLevel,switchLevel:745-783} {G#L345-L363}

## 开局用哪些设置

- 开始画面把英雄清空。下楼时先校正时间，发现没有英雄才 `init`，如要跳过开场就把下水道章节当成看过并撤销跳过标记，然后清日志；已有英雄则保存。章节窗口遇到已有编号不再显示，有文本并加窗后才登记编号。{scenes/StartScene#L227-L227} {I#descend:337-347} {windows/WndStory#L121-L135}
- 先读简单模式各项、挑战和地图大小。**攻击选项写到了生命选项上**：先读生命，再用攻击覆盖 `moreHeroHP`，没有赋值给 `moreHeroATK`。战士依次按力量、生命上限与当前生命、攻击技巧、防御技巧各自判断；所以冷启动只开攻击会增加生命，不会增加攻击技巧。读过把攻击设为真的档再开局，旧的攻击字段还可能生效。`easyEnabled` 是十一项的逻辑或，不包括挑战和地图大小，英雄和宠物面板都查询它。{D#L122-L132,challenges,mapSize,init:174-188,loadGame:1150-1171,easyEnabled} {actors/hero/HeroClass#initWarrior:132-146} {windows/WndHero#L185-L185,L444-L444}
- 商店数量改变普通层是否配商店；降价会让交易报价变成一，而不是物价乘以按深度整除所得的档次。购买扣同一份金币，拾金增加它；挑战还会影响能否留下及取回遗骨。{D#shopOnLevel} {levels/RegularLevel#L88-L89} {windows/WndTradeItem#L256-L256,L265-L265} {items/Gold#L49-L49} {Bones#L41-L41,L144-L144}
- 露珠瓶容量要同时看无限开关及 `dewWater`；超级露珠改变杀怪时的补充量。升级调整在升级卷轴使用时判断，更多战利品能提高诺恩石计数上限，任务调整会改变幽灵生成奖品的参数。{items/DewVial#L43-L50} {M#L737-L748} {items/scrolls/ScrollOfUpgrade#L39-L48} {actors/mobs/Gullin#L67-L75} {actors/mobs/npcs/Ghost#L310-L322}
- 再清行动集合和编号、初始化卷轴药水戒指外观、重置统计及日志、快捷栏和按钮、深度及金钱；新建掉落表、清限量计数和章节，依次清幽灵、制杖师、铁匠和小恶魔任务，初始化特殊房间和神器。然后创建英雄并使其存活，重置徽章，按所选职业配装；最后才清测试、击杀等标记并新建长度一百的零数组 `pars`。这里不是把所有静态字段还原到声明值，例如没有重置版本或死因。{D#init:190-245,version,resultDescription,pars} {A#clear,resetNextID} {S#reset}

## 跨层保留的进度

这些值在开局末尾重置，主档分别写入、读回；和本层怪物是否仍在场不是一回事。{D#L135-L143,L148-L151,init:229-243,L857-L873,saveGame:944-957,loadGame:1135-1148}

- `playtest` 防止重复发测试属性和装备，也影响排名详情标签；`sanchikarahtranscend` 由任务物品置位和撤销，坠落代码也会清它。`dewWater` 在普通造层走到最后一层时开启，此后换到浅层不因此自动关闭。{actors/hero/HeroClass#playtest:261-271} {windows/WndRanking#L164-L164} {items/quest/SanChikarahTranscend#L37-L37,L50-L50} {levels/features/Chasm#L114-L114} {D#newLevel:652-655,switchLevel}
- 暗影、蟹王、骷髅王和盗贼王等分别置位，尤其 `banditkingkilled` 看的是 `ThiefKing`；天狗与巢穴里的天狗也分别记。日记按这些标记检查进度，幽灵中的钥匙判定用普通天狗标记。蟹王还能用 `shellCharge` 恢复并扣掉消耗，开局给二十，计算恢复量先做整数除法。{actors/mobs/ShadowYog#L146-L146} {actors/mobs/CrabKing#L68-L75,L89-L89} {actors/mobs/SkeletonKing#L91-L91} {actors/mobs/ThiefKing#L73-L73} {actors/mobs/Tengu#L110-L110} {actors/mobs/TenguDen#L70-L70} {items/teleporter/OtilukesJournal#L221-L251,L294-L294} {actors/mobs/npcs/Ghost#L651-L657}
- 鼠王房重计宝箱数，鼠王按进度、现有箱数和叉勺判断 `sporkAvail`，怪物选择会读这个值，强盗王掉叉勺后关闭它。宠物加速窗口把戒指等级写进 `petHasteLevel`，英雄与宠物都读它，戒指代码有条件地清零。{levels/rooms/special/RatKingRoom#L40-L40,L78-L78} {actors/mobs/npcs/RatKing#L72-L76} {actors/mobs/Bestiary#L105-L109} {actors/mobs/BanditKing#L99-L102} {windows/WndPetHaste#L48-L48} {H#L410-L414} {actors/mobs/pets/PET#L158-L164} {items/rings/RingOfHaste#L64-L65}
- `pars` 以实际深度作下标，普通关卡会写基准步数，具体层还会按深度、暗门及地图大小计算。清场时可用基准减去已走步数、最低取零，写入 `prevfloormoves`，影响下一层充能；强行下楼清场则写零。{levels/RegularLevel#L168-L168} {levels/SewerLevel#L82-L82} {M#L582-L589} {items/scrolls/ScrollOfPsionicBlast#L59-L59} {H#actDescend:935-951} {D#newLevel:684-687}

## 从哪一层到哪一层

层间画面的工作线程先重置生成器，再按模式调用；成功后按深度是否为五的倍数加载音效，**不是**按 `bossLevel`。线程和淡入都结束才淡出进入游戏；静止等待时，找不到文件和其他读写错误分别弹窗，返回去开始画面，其他异常重新抛出。等待时间转整数恰为十时另有超时异常。{I#L173-L204,L242-L269,update:283-332}

### 普通下楼、坠落与回头

- 英雄下楼时，既未强制通过又未清场、且不在免清场范围就先显示确认窗并恢复待命；真正站在未封的出口才移交近处宠物等状态。免清场包括头两层、主线首领、末段商店和从二十四层开始的深层，不等于首领层。{H#actDescend:935-963} {D#notClearableLevel}
- `descend` 看的是**出发层**。在六十五层且不浅于实际最深层就新建矿井首领层；在城镇与矿井范围（五十五至六十五）时，达到实际最深层或随机整数小于二（十选二）就普通新建，前一条件成立不抽数；不在该范围则达到主线最深层才普通新建。否则深度加一再读层，最终都去入口。英雄判断能否从深层出口下楼也用这一区间。{I#descend:349-360} {D#townCheck,newMineBossLevel} {H#L1483-L1485}
- 坠落先检查宠物，再校时保存，只按主线最深层分新建或加一读层，按是否落坑选坑位或随机重生格。指定返回也先检查宠物、校时保存，改深度后读层，用传入位置；返回进度层则从主线最深层避开一次首领层，去入口。{I#fall,returnTo,returnToSave} {D#bossLevel:714-717}
- 上楼本身只校时再决定读哪层：四十一回四十入口，其他超过二十六又不属城镇范围的回一层入口，其余减一到出口。英雄上楼分支另有出发前保存；跳层窗口也会先尝试保存，即使读写异常仍把深度设为目标加一再请求上楼。推箱子失败同样走上楼，不能强制所有模式先保存一次。{I#ascend,L245-L247} {H#L1046-L1052,L1088-L1094,L1136-L1142} {windows/WndOtiluke2#L36-L46,L405-L414}
- 复活先校时。锁层时用本层深度复活英雄，深度先减一再普通造层；未锁用负一复活，清行动者，对当前层的怪物副本逐个调用重置、移除不保留的，再造怪、标记重置，重新从入口接入。{I#resurrect} {D#resetLevel} {L#reset:379-388}

### 造层不是设置当前层

普通 `newLevel` 先清层和行动者，深度加一；实际最深层取更深者，主线最深层只在新深度小于二十七且刷新纪录时增加。前四个区域按普通层接首领层，之后是末段商店、大厅、首领和最终层；另有追贼层及矿井段和矿井首领。未匹配用死路层，深度小于二十七还要把主线最深层减一。{D#newLevel:584-597,newLevel:598-655,newLevel:656-682}

第二层在 `create` 之前先设置上层剩余步数，并按基础时长加五十延长露珠充能；生成之后，低于二十五、非二十一且非首领的层按基础时长加至少一步的剩余步数再延长。延长是把到期时间向后推到至少指定时刻，不是累加两段。普通造层末尾无论是否延长都发提示。无参首领判断转用当前深度，带参版本除主线五个首领外还认三十六与四十一，不按关卡类名推断。{D#newLevel:601-605,newLevel:682-689,bossLevel:710-712,bossLevel:714-717} {actors/buffs/Buff#prolong:91-95} {A#postpone}

传送分支先转存宠物、校时保存，再按分支新建并切入口。下列专用入口都先清当前层和行动者、**直接写目标深度**、只在更深时改实际纪录，再构造并 `create`，不经普通造层末尾的充能和提示。{I#portal:454-505}

- 前四路去地下墓穴、堡垒、深渊和侵扰首领；最后这路还在创建后检查原主线纪录，超过二十四就把它改为当前深度，并非取最大值。{D#newCatacombLevel,newFortressLevel,newChasmLevel,newInfestLevel}
- 各区域入口去田野、战场、钓鱼、宝库和大厅首领；大厅首领直接回到二十五，不按出发层递增。{D#newFieldLevel,newBattleLevel,newFishLevel,newVaultLevel,newHallsBossLevel}
- 其余专用入口分别去蟹王、天狗巢穴、盗贼王、骷髅王和 Zot；矿井首领另由下楼触发。传送分支不匹配才退回普通造层。{D#newCrabBossLevel,newTenguHideoutLevel,newThiefBossLevel,newSkeletonBossLevel,newZotBossLevel,newMineBossLevel} {I#portal:487-505,descend:350-352}

日记只在页号为零、五、八时走层间场景的宠物检查，然后校时保存。零和五非首次先按对应深度尝试读取，捕获任意异常改建；其余直接建。建时先按五十加页号，六、七改到六十八、六十九，只有低于六十八才可能更新实际纪录。零是安全层，一至四为推箱子，五是城镇，六、七是宝库、龙穴。越界页号并不报参数错：例如八先写五十八，再调用普通造层到五十九，回来赋 `Level.first` 后**再次**调用 `create`。推箱子判定仅覆盖一至四对应的深度，影响职业护甲及闪烁，不含宝库。{I#journalPortal} {D#newJournalLevel:527-542,newJournalLevel:544-578,newLevel:659-689,sokobanLevel} {items/armor/ClassArmor#L77-L77} {items/wands/WandOfBlink#L35-L37,L58-L60}

## 什么时候能在新层行动

1. 设尺寸时，关卡就已分配地图、探索记录、英雄视野、角色视野和地形标志，并通知寻路器。读档须宽高都在才按档案分配，否则用旧的正方形默认尺寸，再换进存下的地图和探索记录。`switchLevel` 再次用返回层的宽高设置寻路器，先公布当前层，后初始化行动者，最后重新分配全假的英雄视野。不要在关卡生成时缓存一份视野指针长期使用。{L#setSize,restoreFromBundle:393-405} {D#switchLevel:745-750} {P#setMapSize}
2. 清行动者时清时间、集合和编号映射；初始化才按英雄（带一个极小的负延迟）、怪物、气团加入并清正在行动的对象。随后依次尝试加刷怪、再生、掉落行动者：先调工厂判空，符合条件时**再调一次**才加入；再生只在田野、战场、堡垒、宝库和城镇对应的深度，掉落只在四十层。再生判定也影响踩高草的抽取。{A#clear,init} {D#switchLevel:752-765,growLevel,dropLevel} {levels/features/HighGrass#L140-L143}
3. 仅位置等于负一时用出口，否则原样赋给英雄，既不验通行也不找替代空位。无光照用层视距，有光照取两种视距较大者。再试两次取得宠物行动者（首次为空则止），清当前和上次动作，观察后尝试保存；这里仅吞读写异常。{D#switchLevel:767-790}
4. 转移宠物的场景检查取层内首只宠物，非落坑才把类型、等级、击杀、生命、经验和冷却写到英雄，销毁旧宠并置跟随；否则只保留已有宠物且原在跟随的状态。切层保存时还不必有新宠物：由宠物行动者在英雄位置有角色且要求跟随时随机找可走无人邻格，有位置且拥有并跟随才清旧宠并按类型重建；成功后恢复数据、加宠物和推动动画、清跟随。没空位就花掉本次时间，留给下一次。{I#checkpet,checkPetPort} {H#L230-L237,L258-L265} {L#respawnerPet:546-581,respawnerPet:626-634,spawnPet}
5. 游戏画面建立时处理跨层物品后调英雄的 `next`，只有英雄恰为当前行动者时它才清当前对象。后续画面更新在有场景、英雄活着且未在处理行动时启动或唤醒处理线程；切层函数不直接循环跑回合。{G#L345-L363,L411-L440} {A#next,process}

## 物品什么时候算生成过

`limitedDrops` 是带可变计数的枚举，一局共享。`dropped()` 判非零，负数也算；`drop()` 写一而非递增。开局逐个清零，存盘按声明序号，不能按名字排序或把它们都改成布尔值。{D#limitedDrops,count,dropped,drop,init:206-211,saveGame:965-968}

- 非首领层先按地图设置加食物，再依次判力量药、升级卷轴和刻笔；加入待生成物品后立刻由关卡加计数，不等拾取。前两者各从自己的深度与累计目标数配对中取首个不浅于当前层的目标，用一次浮点随机数严格小于「还差数量除以含本层的剩余层数」判定；即便超额也消耗这次抽取，超过最后深度直接假。刻笔则用随已生成数增长的整数上界抽取，小于深度才需要；非正上界直接返回零。力量药计数还被物品生成器用于计算装备。{D#strengthPotions,upgradeScrolls,arcaneStyli,posNeeded,souNeeded,chance,asNeeded} {L#create:189-209} {~Random#L21-L27} {items/Generator#L425-L425,L452-L452}
- 踩草时升级吞噬者种子和浆果分别把已出数量从随机结果扣去，符合条件再增加；诺恩石也累加，但另有数量上限。{D#berries,upgradeEaterSeed,nornstones} {levels/features/HighGrass#L123-L135} {actors/mobs/Gullin#L67-L75}
- 臂环是不同怪物共用的一次机会，金贼还另记古币，强盗王另记叉勺。`royalspork` 在本次调用中没有找到独立发放点，仍占存档位置，不并入叉勺。{D#armband,spork,royalspork,ancientcoin} {actors/mobs/GoldThief#L90-L107} {actors/mobs/BanditKing#L99-L108} {D#saveGame:965-968}
- 穿戴效果触发的宝库页与龙穴分别记，普通及白化食人鱼分别检查洞穴钥匙和海螺；骷髅检查骨头，幽灵相关代码按击杀等条件检查天狗钥匙与安全页，逃跑天狗也碰同一把钥匙的标记。抽中先置位会阻止随后保底再发。{D#vaultpage,dragoncave,caveskey,conchshell,bone,tengukey,safespotpage} {H#L745-L755} {actors/mobs/Piranha#L87-L90} {actors/mobs/AlbinoPiranha#L113-L120} {actors/mobs/MossySkeleton#L74-L81} {actors/mobs/npcs/Ghost#L651-L668} {actors/mobs/TenguEscape#L77-L79}

**掉到下层不等于立即在下层放置。** 新建物堆时地形为深渊，或已存在当前层且是坑，关卡把物品交给 `dropToChasm`，丢弃临时堆。按当前深度加一找列表，没有就创建，按顺序追加；进入对应画面后每件独立抽重生格，药水碎裂、种子种下、蜜罐碎后掉内容物，其他直接掉落，最后移除整个键。自动保存早于消费，若在下次存盘前重读这份档，仍会重新分发。{L#L995-L1009} {D#dropToChasm,switchLevel:780-783,saveGame:959-961} {G#L345-L360}

## 观察和寻路用的不是同一份视野

英雄行动和换层可无参观察，先读英雄视距加一；光照代码也能明确传光照距离加一。带参入口无层就返回，否则由关卡按英雄本身视距与状态填 `Dungeon.visible`，不是把参数当照明半径。失明等情况清视野再处理感知；心灵视野、女猎手近敌及察觉可点亮额外区域，也会更新可见物堆的已见标记。{H#L506-L506} {actors/buffs/Light#L31-L31} {D#observe:1263-1265,observe:1267-1276} {L#updateFieldOfView:1350-1386,updateFieldOfView:1388-1428}

距离参数决定以英雄为中心、裁到地图内的矩形。逐行把可见格并入原 `visited`，两端都算；心灵视野、察觉或预见等级严格超过三十五时要求全图更新雾，否则传左上角、含两端的宽和**不加一**的高。全图刷新不把远处可见格自动写进已探索。最后同步怪物精灵可见性，无场景时画面通知不生效。{D#observe:1275-1293} {utils/BArray#or:35-45} {G#updateFog:681-684,updateFog:686-690,afterObserve}

`findPath`、非相邻 `findStep` 和 `flee` 都先把私有通行数组按当前长度重建或清空，再复制调用者的通行条件；飞行会并入避让格，狂乱只有前两种会并入。遍历行动者里的角色，按**传入**视野封掉可见角色所在格，不改调用者数组。{D#passable,setupPassable,findPath,findStep:1331-1344,flee} {A#chars:301-301} {utils/BArray#or:31-33}

- 英雄重算时还限定为走过或已绘制的通路，怪物直接用可走图，二者都传 `Level.fieldOfView`。寻路器从目标倒推，目标入队和回到起点不要求该格可走；起终相同或不通返回空引用，成功路径去掉起点、含终点，距离相同时先遇到的方向保留。英雄取首步移动、耗时并搜索，追击怪物还会拒绝过长绕路。{H#getCloser:1399-1426} {M#getCloser:377-394} {P#find,buildDistanceMap:155-196}
- 两种食人鱼和推箱子哨兵传水格图求一步。相邻（含斜角）直接问目标有没有人，不管看不看得到；空且水格或避让格即返回目标，否则负一。非相邻用距离图，失败也是负一。哨兵还会拒绝避让格。{D#findStep:1325-1329,findStep:1344-1344} {L#adjacent,distance} {A#findChar} {P#getStep} {actors/mobs/Piranha#getCloser} {actors/mobs/AlbinoPiranha#getCloser} {actors/mobs/SokobanSentinel#getCloser}
- 逃跑重新开放当前位置，用威胁格求逃离距离、把达到指定距离的格作目标再选一步。普通怪物传可走图，食人鱼传水格；失败负一不移动。{D#flee:1357-1364} {P#getStepBack} {M#getFurther} {actors/mobs/Piranha#L121-L129} {actors/mobs/AlbinoPiranha#L154-L162}

## 保存失败后还能读到什么

职业决定两套文件名，一份主档加按层号格式化的层档。战士、法师各自独立，女猎手用 ranger，盗贼走默认分支。`gameFile` 直接给文件名，`depthFile` 返回模板，格式化时用当时的深度；排名详情传的则是另外的文件名。{D#L831-L841,gameFile,depthFile,saveLevel} {R#submit:50-56}

### 写入顺序和错误

1. `saveAll` 在英雄存在且存活时先校时：英雄在集合中才把当前时间计入统计，对所有行动者减去最早时间并归零当前时间。然后写主档、写层、最后按职业缓存深度、等级和是否有挑战。英雄不存在或不活时，有复活窗口就隐藏并按保留的死因执行真正死亡，没有就什么也不写。{D#saveAll} {A#fixTime} {windows/WndResurrect#L26-L34,L78-L81} {C#set}
2. 主档写的是运行游戏的版本号，不是刚读出的旧版本。写各简单设置、挑战、地图、英雄、金币、深度、进度与步数，再按实际存在的深度键写跨层物品、快捷栏占位、限量计数数组和章节编号数组。章节从集合遍历得到，不依赖顺序。三个 `SPAWN` 常量只是声明，不能据此额外写生成状态。{D#L843-L854,L857-L873,L880-L890,saveGame:920-975}
3. 四个任务共用子容器；再保存特殊房间、统计、日志、生成器、卷轴药水戒指的身份、行动者下个编号和本局徽章子容器。层档另包当前层，不塞进主档。两者都先写内部文件，再向外部同名文件写副本，最后关闭内部流。{D#saveGame:977-1005,saveLevel:1015-1024}
4. 内部写函数遇读写异常返回假，外部写函数遇异常也返回假，调用者都不检查。若打开或关闭等步骤向外抛出读写异常，主档写入会把进度缓存标为未知并返回，`saveAll` 仍可写层并再次把进度标为已知；层档抛出的读写异常则跳过缓存更新，交给上层处理。没有成对回滚。{B#write:384-394,writeext} {D#saveGame:1000-1010,saveLevel,saveAll:1030-1035} {C#setUnknown,set}
5. 切层末尾和暂停吞读写异常，暂停时还会跳过随后那次全局徽章保存。菜单返回标题即使读写异常也继续，缩放设置改变捕获范围更宽；护身符切场景却在保存成功返回之后才执行。层间场景若在出发前保存抛错，会进入切层错误处理而不是继续造层。{D#switchLevel:780-790} {G#pause} {windows/WndGame#L75-L85} {windows/WndSettings#L96-L106} {items/quest/Amulet#showAmuletScene} {I#descend:345-356,L257-L261}

### 预览、排名详情与继续游戏

- 预览不换局。按职业查缓存，连已缓存的空值也算命中；否则 `gameBundle` 开内部档、读取并关流，`preview` 填深度和挑战，深度负一才改读 `maxDepth`，再从英雄子容器取等级。异常缓存空值。删除进度写入空值，未知才移除键让下次重查。{C#check,delete,setUnknown} {D#gameBundle,preview} {H#preview}
- 继续游戏传职业，转主档名并完整读取；排名窗口传字符串，只做部分读取，等待结束才建控件，失败隐藏并报错。**部分读取也改静态世界**：两者都读版本、重置生成器、恢复下个编号、重置快捷栏与按钮，读挑战及地图大小（缺失取一），清当前层、暂置深度负一，恢复三类身份和快捷栏占位。版本先读有意义，物品标签恢复会判断版本。{I#restore} {windows/WndRanking#L47-L57,update:71-80} {D#loadGame:1045-1047,loadGame:1049-1051,loadGame:1053-1081} {items/ItemStatusHandler#L86-L89}
- 只有完整读取才重建限量计数、章节、任务和特殊房间。数组短了缺项补零，多了忽略；完全没有数组键才全清后取旧的力量药、升级卷轴和刻笔三键。若键有效但内容不能解析成整数数组，取值可能为空，代码仍访问长度，不能当成旧档。章节缺数组留空集合，缺任务子容器则重置四项。部分读取跳过整段，不是把它们清空。{D#POS,SOU,AS,loadGame:1083-1120} {B#contains,getIntArray}
- 两种读取随后都恢复或重置本局徽章，先清英雄引用再反序列化，才恢复金钱、深度、跨层标记、步数和简单选项，最后恢复统计、日志及生成器。缺少整数或布尔字段通常为零或假，故缺贝壳充能不等于新局的二十；缺 `pars` 能得到空引用，不会重建新局数组。跨层物品新建表，只从二扫到恢复后的实际最深层加一，非空列表才保留；写出的更远键不会自动读回。{D#loadGame:1122-1148,loadGame:1150-1187} {B#getInt,getBoolean,getIntArray,getCollection} {S#L93-L94}
- 继续游戏另读层：深度负一则改为主线最深层并把负一传给切层，落在出口；否则用档内英雄位置。`loadLevel` 清层和行动者后才打开文件，解出的层为空抛读写异常。坏文本可能在更早处让 `Bundle.read` 返回空引用，取层时解引用失败，和容器可读但没有层不同；这里不从外部副本补读。{I#restore:425-434,update:307-325} {D#loadLevel,switchLevel:767-767} {B#read:352-370,L85-L107}

### 结局不等于删档

战斗可见且敌方英雄死亡时攻击者会报失败，饥饿等也有自己的入口。`fail` 先写结果描述，仅在此刻行囊查不到重生十字架时提交败绩，再尝试 `saveAll`，只有这次保存包在捕获一般异常的范围内。不能把它改为一律在扣血时结算。{actors/Char#L186-L194} {actors/buffs/Hunger#L153-L153} {D#fail,resultDescription}

英雄死亡先找祝福十字架，祝福的消耗后满血返回；否则校时、执行父类死亡，没有十字架直接真正死亡，普通十字架则先取走、只删主档并弹复活窗口。因此后来 `fail` 看到的是**取走之后**的行囊；若此时触发保存，窗口还在就会走真正死亡。真正死亡揭图、留遗骨、观察、鉴定和散落物品，通知游戏结束，若死因实现死亡回调先调用，再连层档一起删除。{H#die:1665-1707,reallyDie:1712-1736,reallyDie:1738-1768} {D#saveAll:1037-1042,fail}

第一层入口带护身符且已确认离开时，或护身符画面选退出时，都先 `win`（鉴定行囊、写描述、提交胜绩），再由调用者删除并切画面。排名提交读描述等生成记录，以时钟给详情档命名，调用主档写入后排序、裁剪、更新局数并保存；主档内部吞掉的异常不会自动让详情文件名为空。{H#actAscend:995-1011} {scenes/AmuletScene#L46-L53} {D#win,saveGame:1007-1010} {R#submit:38-86}

`deleteGame` 总删内部主档，要求删层时先从一连续删到首次失败，再扫一至一百九十九，最后清进度。前段有空洞也能清掉九十九层；二百以上的孤立文件和外部副本没有同样保证。{D#deleteGame} {C#delete}

## 网页版怎样拆

以下是移植建议，不改变上述判断和调用顺序。

- `src/logic/Dungeon.ts` 保留一局共享的静态状态与深度判定。可空检查和清空用 `heroOrNull`、`levelOrNull`，其余访问空对象要报错；数组每次按当前尺寸取。嵌套枚举拆到 `src/logic/LimitedDrops.ts`，显式固定声明顺序，每项有可写整数、查询和置一方法。只在开局或完整读档重置；从调用方法取实例，不在模块顶层构造英雄或关卡。
- `src/logic/DungeonSetup.ts` 接职业、选项、挑战、地图大小及运行版本，提供开局和各造层方法，日记另收页号和首次标志，都同步返回未接入的层。`src/logic/DungeonTransition.ts` 按模式调用它和存档逻辑，切层接 `Level` 和整数位置，不返回路径；依赖关卡的尺寸、行动者工厂、重置和观察，及行动者的清空、初始化、加入和校时。跨层物品分发留在逻辑，由新画面准备好时触发一次，在恢复调度前完成。
- `src/logic/DungeonVision.ts` 提供默认观察与显式距离观察；`src/logic/DungeonPath.ts` 保管可重用数组，收角色、起点、目标或威胁、通行图与视野图，返回可移除首步的路径或空引用、单步整数或负一。依赖关卡标志和角色集合，不向画面索取可见性。
- `src/logic/DungeonSave.ts` 区分按职业继续、按字符串读排名、预览填入既有信息对象、按职业与当前深度读层、按名写主档、写层、全存、按职业及布尔值删档。`src/logic/DungeonResult.ts` 接收胜败描述，调排名与保存。复活待选状态和死因由逻辑持有，窗口的显示、关闭、选择通过通知与命令同步；保存触发真正死亡时先关闭待选状态，不能等下一帧再判。
- `src/ui/` 启动时连接 `src/logic/outside.ts`，由 `src/platform/` 提供逻辑随机源、时钟和同步内存存档接口，内部档和外部副本分开，保留写入返回假、打开抛错、读取返回空等区别；浏览器实际持久化在平台完成。逻辑从注入源按原顺序抽取，时钟供排名命名，不用动画耗时推进回合。界面负责模式、等待、错误和窗口，`src/render/` 接收雾区、精灵可见性等通知，缺场景时忽略；逻辑不导入界面、画面或平台。换层期间暂停调度，成功淡出、场景就绪且英雄活着再继续，异常不提前启动。

## 怎样验证容易写错的分支

- 先读攻击已开的详情档，再以生命开、攻击关的设置新建战士，和冷启动同设置对比。两次生命判断均为假，攻击判断却可不同；不要用批量赋值修正原来的覆盖。{D#init:175-178,loadGame:1151-1155} {actors/hero/HeroClass#initWarrior:137-146}
- 给力量药制造只差一瓶、剩两层的情形，抽取恰好一半应失败，略低才成功；不要把浮点除法截断，或把严格小于写成小于等于。已超额时再验证下次刻笔抽数没有提前。{D#chance:815-824,asNeeded} {L#create:197-208}
- 从长窄图换到同面积宽图，在非整行起点观察距离零。行号用向零截断，探索只并入自身一格，局部雾收到高零；再开察觉让远处物堆可见，确认其已见状态不等于对应格已探索。寻路还要用新行宽，不能只按面积判断是否更新方向。{D#observe:1275-1293,switchLevel:745-750} {L#updateFieldOfView:1415-1428} {P#setMapSize}
- 给鱼一个无人、非水但标避让的相邻目标，应能取到目标；改为哨兵应拒绝，放一个视野外角色占位则两者都失败。把目标移远后再测狂乱与飞行逃跑，只有飞行并入避让。保留数组越界检查，不能把越界当作假。{D#findStep:1327-1344,flee:1350-1364} {actors/mobs/SokobanSentinel#getCloser}
- 注入主档打开失败而层档成功，再反过来，分别核对进度缓存是否更新。旧档缩短计数数组后读，检查尾部补零；去掉数组键才读旧三项。缓存用是否含键区别未知和已删除，不能用一次空值合并处理。{D#saveGame:1007-1010,saveAll:1030-1035,loadGame:1085-1096} {C#check,setUnknown,delete}
