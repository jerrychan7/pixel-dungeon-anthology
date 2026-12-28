## 击败天狗后，钥匙从哪里来

[监狱天狗死亡](Tengu#die)先按英雄四职业选专精徽章，查全局解锁集合：没有则尝试收取专精之书，有则换成蛋；找到信标就加充能上限并继续父类升级、提示。再尝试收取第二张推箱子物品，通知首领死亡，直接在死亡格掉当前深度的骷髅钥匙。[职业](actors/hero/HeroClass#L58-L60) [解锁](root/Badges#isUnlocked) [信标](items/artifacts/LloydsBeacon#upgrade) [监狱掉落](levels/PrisonBossLevel#drop)在交给普通掉落前就取消锁定、把门改回普通门并刷新地图和视野，英雄不用先拾取钥匙。此后才执行父类死亡，设 `tengukilled`，尝试在原位加入逃跑者；生成失败也不回滚开门和标记。[尾部顺序](Tengu#die:105-112) [生成](TenguEscape#spawnAt)

[逃跑者](TenguEscape#escapeCount,jumps,JUMPS_TO_ESCAPE,jump)每跳把 `escapeCount` 重设为上限，但真正判定的是扣时后自增的 `jumps`。第五跳不是直接消失，而是把生命设为 1，再设置毒时长为抗性状态时长系数乘二。毒每次按剩余量的一半截断加一送入受伤，再递减并到期移除；天狗抗毒可以抽成零，护盾也可能挡住，所以不保证立即或必然死，达到上限后仍可普通攻击和移动。[毒](buffs/Poison#set,act,durationFactor) [抗性与盾](actors/Char#damage:268-299) [跳数限制](TenguEscape#getCloser,doAttack,resistances)

[逃跑者死亡](TenguEscape#die)看死亡时的跳数而非死因：已满只喊逃走，未满喊英雄名字且 `tengukey` 未出才先记已出再送天狗钥匙。两支都直接 `destroy`、抹去精灵并放粒子，不走 `Mob.die` 的普通掉落；仍移除并可计敌人击杀，零经验不会发给宠物。[移除](Mob#destroy) [经验](TenguEscape#L39-L44) 还有另一来源：[豺狼人弓手](npcs/Ghost#L581-L588,L640-L659)先累计自己一类的击杀数，要求监狱天狗已死且钥匙未出，超过 30 抽十分之一，超过 50 仍未出就补发。

[巢穴天狗死亡](TenguDen#die)先通知、设 `tengudenkilled`、喊话，再尝试收取精金戒指，原地掉一笔随机金，最后才走父类死亡。日记返回动作在 36 层检查此标记，40 层检查 `banditkingkilled`；未过就提示并提前返回，通过则分别关闭第 16、13 页入口，之后清时间冻结和隐身、销毁幽灵英雄、移除本层铁钥匙、检查宠物并切回记录的楼层位置。[返回](items/teleporter/OtilukesJournal#execute:132-136,execute:220-228,execute:250-258,execute:305-332)

## 偷到什么、怎么逃、读档还剩什么

[盗贼](Thief#Thief,L31-L50,damageRoll,attackSkill,attackDelay,dr)是不死怪，构造时随机生命，防御和随机伤害上限也引用 `adj(0)`；[调整函数](Mob#adj)的 `switch` 没有 `break`，最终进默认分支得到 1，并不随深度增长。攻击技能和护甲上限固定，强盗和强盗王继承伤害与攻击延迟。[强盗](Bandit#Bandit,L20-L23)换名称和精灵；[强盗王](BanditKing#BanditKing,L26-L43,dr,speed)在父类初始化之后改生命、经验、等级字段、防御、战利品概率和精灵，设飞行与首领属性，护甲更高，`speed()` 固定返回 2，不走携物减速或基础速度修正，但仍经过[花时换算](actors/Char#spend)。

[攻击钩子](Thief#attackProc,steal,item,TXT_STOLE)只在没携物且目标为英雄时尝试，成功改为逃跑，伤害原样返回。只从[主背包列表](actors/hero/Belongings#randomUnequipped)随机取一次，空列表返回空；抽到唯一物品或等级至少一也失败，不重抽，负等级不被排除。[随机元素](utils/Random#L109-L116) 成功先记录偷窃提示、清快捷栏并刷新，再处理物品：

- [普通物品](Thief#steal:150-155)保存原对象，若是碎罐先让蜂跟随新持有者；`detachAll` 按对象身份从背包或子包整叠移走，刷新快捷栏并触发移除。碎罐只在同深度且能按编号找到蜂时更新。[移除](items/Item#detachAll) [跟随](items/consumables/Honeypot#setHolder,updateBee)
- [完整蜜罐](Thief#steal:147-149)先以贼为主人在贼脚下打破，保存返回值，原物只调用单件 `detach`。格子有人时从四邻可走空格中选；成功造蜂入场并返回关联碎罐，无格则返回原罐，仍算偷窃成功。多件时 `detach` 先减量，再复制出一件，复制异常返回空也不撤销前面的赋值。[打破](items/consumables/Honeypot#shatter) [单件拆出](items/Item#detach:204-238)
- [强盗](Bandit#steal)父类成功后才依次延长失明、设置毒、延长残废并刷新视野；先抽失明再抽毒，毒系数用怪物的 `enemy`，不是方法形参。父类失败无附加效果。[强盗王的偷窃方法](BanditKing#steal)也先要求父类成功，浅于 25 层同样处理，其他深度若英雄无倒计时则尝试给 `enemy` 附加；但它的[普通攻击钩子](BanditKing#attackProc)完全替换父类，不调用 `steal`，不能把这组分支并入普通命中。

[盗贼携物](Thief#item,description,TXT_CARRIES,speed)时速度为父类的五分之六，描述追加大写开头的名字和物名；两个英文叉勺检查常量没有用于该描述或偷窃。[常量](Thief#TXT_RATCHECK1,TXT_RATCHECK2) 燃烧可清除携带卷轴，寒冷或冻结附着时可先在目标格打碎药水再清空，寒冷遇已有冻结直接失败。清空没有同时让贼退出逃跑。[燃烧](buffs/Burning#act:82-85) [寒冷](buffs/Chill#attachTo) [冻结](buffs/Frost#attachTo) 这里和[保存恢复](Thief#ITEM,storeInBundle,restoreFromBundle)使用的都是 `Thief.item`：两个子类又声明的同名字段是另两个存储位置，父类方法和按 `Thief` 转型的状态代码不会读子类那份。[强盗字段](Bandit#item) [强盗王字段](BanditKing#item)

[金币贼](GoldThief#GoldThief,L30-L46,item,damageRoll,attackSkill,dr,speed,attackDelay,description)直接继承 `Mob`，有独立携物字段和独立逃跑对象；构造生命看当时击杀数，攻击技能固定，伤害随机，护甲却每次读实时击杀数。只有 `item` 非空才减速，描述不追加物品。[偷钱](GoldThief#attackProc,steal,TXT_STOLE,goldtodrop)同样限空手命中英雄，抽 100 至 499 的金币对象，正数才成功；覆盖记录为抽值加一百与现有金币的较小者，扣记录值却显示抽值，不写 `item`。英雄没钱也成功转逃跑，下次偷窃覆盖而非累计；只保存恢复最后金额，不另存 `item`。[存档](GoldThief#GOLDTODROP,storeInBundle,restoreFromBundle) [金币构造](items/Gold#L33-L39) [抽取](utils/Random#Int:29-31)

两类都用自己的 `FLEEING` 对象。看见敌人更新目标，能远离就移动花时，否则先花一拍，有恐惧走父类空实现，无恐惧显示愤怒并改追击。防守时只要状态就是该对象，就在脚下落一枚金币，仍原样返回伤害，不经过父类偷袭加伤和换敌逻辑。[逃跑](Mob#act:953-972,nowhereToRun,defenseProc) [盗贼](Thief#Fleeing,nowhereToRun,defenseProc) [金币贼](GoldThief#Fleeing,nowhereToRun,defenseProc) [默认数量](items/Gold#L33-L35) [怪物存档](Mob#storeInBundle,restoreFromBundle)按状态标记恢复到该实例的逃跑对象，同时恢复上次目标、是否见敌和初始生成标记；[角色](actors/Char#storeInBundle,restoreFromBundle)负责生命、盾和状态，[行动者](actors/Actor#storeInBundle,restoreFromBundle)负责时间与编号。三个天狗没有把跳跃倒数或累计跳数加进这些存档，新构造再恢复会回到初值，不等于移除已保存的毒。[初值](Tengu#timeToJump,restoreFromBundle) [巢穴](TenguDen#timeToJump) [逃跑者](TenguEscape#timeToJump,jumps,escapeCount) [毒的存档](buffs/Poison#storeInBundle,restoreFromBundle)

## 首领的倒计时和血条

[强盗王](BanditKing#attackProc)对任何尚无倒计时的受击者尝试附加并自己转逃跑；已有时既不刷新也不切状态，两支都返回原伤害。[倒计时](buffs/CountDown#ticks,storeInBundle,restoreFromBundle,act)从零累计并存档，目标活着才递增并提示，第六次按目标生命上限的四分之一送伤害，再遍历当层所有强盗王，各按目标上限八分之一回血，不超过自身上限，随后移除；两次除法都先做整数除法。若目标是死去的英雄，另记失败和死亡提示；末尾仍花一拍。

[基础警觉](Mob#notice)显示警报；[监狱天狗](Tengu#notice,restoreFromBundle)、[盗贼王](ThiefKing#notice,restoreFromBundle)再指定血条并喊英雄名字，[强盗王](BanditKing#notice,restoreFromBundle)只加血条。这三者读档在父类之后重新指定，不再喊话。[巢穴](TenguDen#notice,description)警觉时指定并喊话，没有相应读档覆盖；[逃跑者](TenguEscape#notice,description)只喊话不指定，二者描述都取主天狗文本。[主天狗](Tengu#description)、[刺客](Assassin#description)和[盗贼王](ThiefKing#description)取各自描述，供[怪物详情](windows/WndInfoMob#L23-L23)使用。[血条](ui/BossHealthBar#assignBoss,update)只记一个对象，后指定者替换前者并清出血显示，更新时死亡或离开本层就隐藏，不自动切回另一只首领。

## 死亡、普通战利品和限次奖励的先后

[普通死亡](Mob#die,destroy)经[角色死亡](actors/Char#die,destroy,onRemove)清生命、从[调度与角色集合](actors/Actor#remove)移除、逐个脱离状态并从楼层移除，然后才播死亡动画。英雄活着时敌对怪计击杀，经验正数就先给英雄，再给 `checkpet()` 找到的宠物，未在这里按 `maxLvl` 拦截；[英雄](actors/hero/Hero#earnExp)可连续升级，[宠物](pets/PET#earnExp)加击杀数，达标且不足百级时升一级调整属性并清经验。`Mob.die` 还处理露珠充能、清层和战利品：满足深度和非首领层等条件、最后一个初始怪消失才清层；按臂章状态高于十级的部分修正概率，先抽主掉落，失败才另抽副掉落，最后刷新快捷栏并在英雄活着而死亡格不可见时提示。[顺序](Mob#die:578-645,checkOriginalGenMobs)

`createLoot()` 不只是返回对象。父类按类别、类型或已有对象生成并自行收取或落地，`die` 对非空返回值仅再处理几种露珠。[父类](Mob#createLoot,die:625-637) 普通 `Item.autocollect(item,pos)` 开启时尝试拾取，失败落在英雄格，关闭才按传入位置落地；基础拾取成功还会调用英雄的零耗时继续动作。直接 `level.drop` 不能替换成这个接口。[收取](items/Item#autocollect,doPickUp) [首领横幅与声音](scenes/GameScene#bossSlain)只在英雄活着时显示播放，不是通关判定。

- [盗贼](Thief#L40-L47,createLoot,die)按更多掉落选普通莓果概率；父类结算时若臂章未出则按原类别处理，已出则按更多掉落选区间抽金，**只返回**金币，不自行发放，外层也不会替它落地。父类结束后才归还剩余携物，若臂章未出再抽 5%，先标记再尝试收取，未显式鉴定。[强盗](Bandit#die)在这之后若还没出再抽 10%，成功显式鉴定。不能合成一次概率抽取。
- [强盗王](BanditKing#die)同样完整执行盗贼死亡；若浅于 25 层先喊话和提示，叉勺未出才尝试收取、记已出、清可用标记并喊话；最后不论深度，臂章仍未出才再抽 10% 并在成功时显式鉴定。它既不设置首领关击杀标记，也不发骷髅钥匙。[盗贼王](ThiefKing#die)则先发首领通知、尝试收取精金戒指、原地落随机金，调用普通死亡后对未出的臂章抽 20%，成功先标记再收取，未显式鉴定，最后设 `banditkingkilled` 并喊话。关卡另有[首次掉骷髅钥匙开门](levels/ThiefBossLevel#drop)的分支，不能代替日记的标记判断。
- [金币贼](GoldThief#die,TXT_KILLCOUNT)先在深度小于 27 时送城市钥匙，所有深度都爆露珠。中心和八邻依序只查界内可走格，先抽红、否则再抽黄；自动收取且已有未满瓶则增加瓶量并封顶，否则落地，结束刷新快捷栏。[露珠](Mob#explodeDew,L724-L724) 然后按**自增前**击杀数判定：古币未出且超过 30 才抽十分之一，若仍未出且超过 50 则保底，先标记再收取；臂章未出先抽 5% 再检查是否超过 50，若仍未出且超过 100 则保底，先收取已鉴定物品再标记。之后累计并显示击杀数、调用父类死亡，最后才尝试归还可能的非空 `item`。[判定顺序](GoldThief#die:90-116)
- [金币贼初始化](GoldThief#L37-L45)虽把手里剑设为战利品且主概率为一，实际[覆盖方法](GoldThief#createLoot)按最后偷款加 50 到加 100 抽金。自动时直接加总金，并查询父类构造时缓存的英雄身上是否有盗窃状态，有则按金额整数除二增加臂章充能；关闭时落在当前英雄格而非尸体。返回值不会再发一次。[英雄引用](Mob#hero,die:625-630) [充能](items/artifacts/MasterThievesArmband#collect)

[限次计数](root/Dungeon#L95-L116,L965-L969,L1083-L1096)非零算已出，`drop()` 写一，按枚举次序存数组，完整读档短数组缺项补零，无数组旧档另恢复几种旧计数。三个击杀标记和叉勺可用性另存，不应从角色是否还在场反推。[全局](root/Dungeon#L233-L240,L949-L953,L1141-L1145) [金币贼击杀数](root/Statistics#goldThievesKilled,L39-L39,L80-L80,L101-L101)也会重置、保存和恢复，金库返回时还参与四项击杀都超过 49 才送金坚果的判定。[日记](items/teleporter/OtilukesJournal#execute:189-196)

## 网页版怎样拆和验证

建议在 `src/logic/actors/mobs/` 一类一文件，保留 `Mob` 的动态分派。`Tengu.ts` 负责布陷阱和开门后的接续，`TenguEscape.ts` 管跳数、毒和钥匙，`TenguDen.ts` 管召唤尝试，`Assassin.ts` 独立管理随机生命和出场检查；保留各自的 `spawnAt(pos): 对应类型 | null`，由逻辑中的楼层、行动者服务同步入场，不等待精灵。这样能保留[占格检查](Assassin#spawnAt)和[移除后生成](Tengu#die:108-112)的差异。

`Thief.ts`、`GoldThief.ts` 各保留自己的逃跑状态类及保存恢复，实现 `attackProc(enemy,damage)`、`defenseProc(enemy,damage)` 返回伤害，`steal(hero)` 返回是否成功，`createLoot()` 返回物品或空但允许当场发放。`Bandit.ts` 和 `BanditKing.ts` 继承前者，子类同名字段各改为独立名称；`ThiefKing.ts` 直接继承 `Mob`，不继承偷窃。把[日记开关](items/teleporter/OtilukesJournal#execute:220-228)留在物品逻辑，把[入场触发](levels/ThiefBossLevel#press)留在关卡，不让怪物死亡代码反向操控界面。存档由逻辑写容器，物品和状态按稳定类型编号恢复，平台通过 `src/logic/outside.ts` 注入的同步文件接口读写，勿把构造器名当键。

逻辑只向内容和共享工具取依赖，使用注入的 `Random`，按原先顺序同步更新位置、地形、奖励、状态和行动时间；不读墙钟。通过 `GameOutput` 把位置、显隐、弹丸、粒子和地图变化送 `src/render/`，提示、血条和横幅交 `src/ui/`，音效由外层请求 `src/platform/`。原来夹在[精灵攻击](sprites/TenguSprite#attack)里的状态抽取必须留在逻辑的可见远程分支，特效自用独立随机。可见攻击保留待完成动作，接到对应弹丸或近战动画结束只结算一次；无画面测试也要能主动交付完成通知。移动完成只解移动等待，不充当攻击结束。[两种完成](sprites/TenguSprite#attack,onComplete) [行动继续](actors/Actor#next,process:186-208)

可用以下输入逐步比对，而不只核对最终生命：

- [监狱天狗](Tengu#doAttack,jump)倒数为一、远处能射到，下一次才相邻：第一次照射，第二次跳。让两次布陷阱都抽普通地，验证零陷阱；另令 `getCloser` 跳到合法格，默认速度下两次浮点半拍合计一拍，攻击跳则只有半拍。无合法格时用测试随机源耗尽来发现循环，不在规则里添加保底位置。[计时](Mob#act:926-931)
- [逃跑者](TenguEscape#jumps,jump,die)第四跳后存读，确认累计重新从零开始；不读档则第五跳后让毒伤都抽零，再击杀也没有钥匙。不要用是否死于毒替代跳数，也不要把[抵抗](actors/Char#damage:268-273)实现为固定减半。
- [强盗](Bandit#item,steal)偷一叠卷轴后施加[燃烧](buffs/Burning#act:82-85)，应清父类字段、恢复速度、死亡不归还卷轴，状态仍可逃跑；把子类字段覆盖成同一属性会破坏按声明类型访问的语义。另用生命上限 31 的目标触发[倒计时](buffs/CountDown#act)，送入伤害 7，每只王加 3 而非四舍五入成 8 和 4。
- [金币贼](GoldThief#steal,dr,die,createLoot)面对持金 20 的英雄抽到 100，只扣 20 却显示 100；再偷空钱包记录归零，死后只抽基础区间。击杀数 50 时 `1 / 10` 在 Java 已截断为零，护甲上限为 64；此时古币仍要抽、臂章仍消耗随机但不能中，直到自增后下一只死亡才进入古币保底与臂章可中奖范围。固定随机序列同时核对[双抽分布和上界](utils/Random#NormalIntRange,Int:29-31)。
