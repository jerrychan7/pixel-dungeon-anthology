# 英雄窗口：职业说明、转职、状态与宠物操作

**看专精说明不等于转职，查看英雄也不一定只读。** [开始场景](~/scenes/StartScene.java#updateClass:186-196)再次选中同一职业才开说明；[读书](~/items/consumables/TomeOfMastery.java#execute)才给出选择；而游戏内两处看起来一样的图鉴按钮，[长按条件](~/windows/WndHero.java#L197-L203)与[实际奖励](~/windows/WndHero.java#L290-L304)都不同。

## 职业说明里的两页从哪里来

[开始时](~/scenes/StartScene.java#L161-L163)先清空当前职业，再按上次职业的枚举序号选中；[点盾牌](~/scenes/StartScene.java#L368-L369)仍走同一入口。[职业改变](~/scenes/StartScene.java#updateClass:186-206)会换高亮、查进度；相同则直接把 [WndClass](~/windows/WndClass.java#L13-L22) 加到开始场景并返回，传入的是职业枚举 `cl`，不需要本局英雄。

[构造时](~/windows/WndClass.java#WndClass:24-53)总建 `tabPerks`，用职业标题转大写作标签，先设 `TAB_WIDTH`；只有[职业对应的专精徽章](~/actors/hero/HeroClass.java#masteryBadge)已在[全局集合](~/Badges.java#isUnlocked)才建 `tabMastery`，分别取两页宽、高的最大值，否则只取特性页，转整数后调整窗口。徽章不是读完书才给：[拾取尝试](~/items/consumables/TomeOfMastery.java#doPickUp)在调用父类前就[登记并标记待保存](~/Badges.java#validateMastery)，父类返回失败也没有撤销；[离开开始场景](~/scenes/StartScene.java#destroy)会请求保存全局数据。

- [PerksTab 的边距、间隙和尺寸](~/windows/WndClass.java#L74-L80)用于排列[职业给的字符串数组](~/actors/hero/HeroClass.java#perks)，女猎手从第 2 条开始，不能按统一编号生成。[逐条排版](~/windows/WndClass.java#PerksTab:82-119)从上边距开始，非首条先加间隙；量出短横宽度后，正文按 `WIDTH` 扣两边距及短横宽换行。累计正文高度再加下边距；最终宽度只给最宽正文加一次边距和短横宽，并非 `WIDTH`。
- [MasteryTab](~/windows/WndClass.java#L122-L127)把[两个专精描述](~/windows/WndClass.java#MasteryTab:132-154)隔一空行放在两侧留边的文本框，右边和底边再加边距得宽高；没有转职按钮。四种[职业](~/actors/hero/HeroClass.java#L58-L60)的顺序与[读书选择](~/items/consumables/TomeOfMastery.java#execute:58-78)一致：战士先 GLADIATOR 后 BERSERKER，法师先 BATTLEMAGE 后 WARLOCK，盗贼先 FREERUNNER 后 ASSASSIN，女猎手先 SNIPER 后 WARDEN；中间两组都不能照[枚举声明次序](~/actors/hero/HeroSubClass.java#L10-L22)配对。

两种分页窗共用 [WndTabbed](~/windows/WndTabbed.java#add,resize,layoutTabs)：加标签时先取消选中，改变尺寸时重加；单签铺满，多签寻找能整分的间隔再等宽排布，所以首签初设宽度不是最终宽度。[初选第 0 页](~/windows/WndClass.java#WndClass:51-53)和[点击换页](~/windows/WndTabbed.java#L165-L169)最终都按[标签对象身份切换](~/windows/WndTabbed.java#L38-L54)。[基类](~/windows/WndTabbed.java#L149-L163,L202-L206)给选中签换背景、提亮文字并停用该按钮；[RankingTab 保存页面](~/windows/WndClass.java#L56-L58,RankingTab:60-63)，[先调父类再同步非空页面的可见与活动状态](~/windows/WndClass.java#select)，页面的启用方向与标签按钮相反。

## 真正转职在何时消耗物品和时间

[专精书](~/items/consumables/TomeOfMastery.java#actions,execute)追加阅读动作，其他动作交父类；失明只警告返回。否则写 `curUser`，按基础职业取上面的两个专精，传书本身和这两个值给 [WndChooseWay](~/windows/WndChooseWay.java#L14-L21)。这里不检查徽章，也不检查是否已有专精。[游戏内显示窗口](~/scenes/GameScene.java#show)先取消格子选择再加窗，并不等同于替英雄执行 `next`。

[标题](~/windows/WndChooseWay.java#WndChooseWay:28-37)取书图标（无发光参数）和名字；正文按 `WIDTH` 排两段描述及 `message` 提示，用空行分隔，不用静态 `TXT_MESSAGE` 查的 `msg`。[两个选项](~/windows/WndChooseWay.java#WndChooseWay:39-58)把专精标题首字母大写，按浮点 `GAP` 留缝等宽并排，高 `BTN_HEIGHT`；[取消按钮](~/windows/WndChooseWay.java#WndChooseWay:60-69)用 `TXT_CANCEL`，单独占满下一行，底边截断为窗高。选任一项都先关窗再对原书调用 `choose(对应专精)`；取消只关窗，和[点窗外、按返回](~/ui/Window.java#L49-L55,L127-L145)一样，[移出父容器、销毁并注销相机与按键监听](~/ui/Window.java#hide,destroy)，没有扣书、耗时或还原 `curUser` 的步骤。

1. [确认](~/items/consumables/TomeOfMastery.java#TIME_TO_READ,choose)从当时 `curUser` 的背包分离书，不查返回值；按 10 个时间单位调用 [spend](~/actors/hero/Hero.java#spend)，时间冻结处理成功就不再调父类；[busy](~/actors/hero/Hero.java#busy)清 `ready`，随后才写 `subClass`。专精由[英雄保存、恢复](~/actors/hero/Hero.java#L225-L226,L252-L253)，[按枚举名读写，解析异常回退 NONE](~/actors/hero/HeroSubClass.java#storeInBundle,restoreInBundle)。
2. [在自身位置启动操作动画](~/items/consumables/TomeOfMastery.java#choose:117-128)，接着放音效、法术图和粒子、记日志，不等动画结束才判狂怒。只有选择 BERSERKER 且生命不高于最大生命乘 [Fury.LEVEL](~/actors/buffs/Fury.java#LEVEL,act) 才调用 `Buff.affect`，恰好四成也算；狂怒在自己行动时高于此界才脱离。
3. [精灵](~/sprites/CharSprite.java#L159-L162,L423-L444)有单独动画回调时优先调用并清掉，否则操作动画结束转空闲并通知英雄。[英雄](~/actors/hero/Hero.java#onOperateComplete)仅对开锁、开箱另作处理，普通读书直接清动作，交给[角色](~/actors/Char.java#onOperateComplete)调 [next](~/actors/hero/Hero.java#next)。[调度器](~/actors/Actor.java#next,processing,process:216-235)只在当前行动者就是它时清空 `current`；[场景更新](~/scenes/GameScene.java#update:429-441)见不在处理且英雄存活才启动或唤醒行动线程。关窗本身不负责唤醒。

## 英雄面板在打开时读什么

[点状态栏头像区域](~/ui/StatusPane.java#L59-L68)时若精灵不可见先把镜头对准它，然后总开无参 [WndHero](~/windows/WndHero.java#L55-L60,L81-L89)。[工具栏检查格子](~/ui/Toolbar.java#L263-L285,L306-L325)则要通过已探索或已映射、可见等判断，英雄所在格才把英雄加入候选；单对象直接检查，多对象先选，按对象身份认出英雄才开同一窗口。

[构造](~/windows/WndHero.java#WndHero:101-123)取大状态图集 `icons`，按 16×16 切成 `film`，依次建立统计、楼层、可选宠物、状态页；[checkpet](~/windows/WndHero.java#checkpet)只认当前层怪物集合里遇到的第一只 `PET`，不查距离、归属或英雄的宠物标志。四个标签分别使用静态本地化标题；[各自的 select](~/windows/WndHero.java#WndHero:125-164)先走父类再同步对应组的 `visible`、`active`，无宠物连标签也省掉。初选统计，固定 `WIDTH`，高度只取统计与状态两者较高者并截断，楼层页和宠物页再高也不参与。[几个标题与数字标签](~/windows/WndHero.java#L62-L79)在类初始化时取词，下面各页自己的标题、按钮则随页面创建。

[统计页](~/windows/WndHero.java#L167-L175,StatsTab:177-187)和[楼层页](~/windows/WndHero.java#L261-L269,LevelStatsTab:271-281)都据基础职业和[护甲阶数（无甲为零）](~/actors/hero/Hero.java#tier)画头像，用等级和[职业名（有有效专精则用专精名）](~/actors/hero/Hero.java#className)按英语区域转大写。`label` 第二参数[是颜色](~/windows/IconTitle.java#L87-L94)，随即被覆盖：统计页简单模式用 `EASY_COLOR`，否则及楼层页恒用 `SHPX_COLOR`。

- [统计行](~/windows/WndHero.java#StatsTab:220-235)从日志按钮底加 `GAP` 开始，依次为[计力量戒指与虚弱的力量](~/actors/hero/Hero.java#L195-L203)、当前生命加护盾比最大生命、经验比升级要求、攻防技能字段之比（不是调用战斗方法算命中率）；只有带饥饿状态时再列 `100 − round(hungerLevel / 7f)` 加百分号，[原始饥饿先转整数](~/actors/buffs/Hunger.java#hungerLevel)，这里不限制百分比范围。
- [楼层行](~/windows/WndHero.java#LevelStatsTab:321-335)从图鉴按钮底加间隙开始，仅深度小于 26 时列本层步数、按当前深度直接索引的 `pars`、上一层步数；同一条件下若有 [Dewcharge](~/actors/buffs/Dewcharge.java#L8-L10) 才追加[剩余冷却加一再截断的显示回合](~/actors/buffs/FlavourBuff.java#dispTurnsInt)。深度 26 起按钮和标题仍在。
- [统计](~/windows/WndHero.java#statSlot:238-250,statSlot:252-254,height:256-258)、[楼层](~/windows/WndHero.java#statSlot:338-350,statSlot:352-354,height:356-358)和[宠物](~/windows/WndHero.java#statSlot:527-539,statSlot:541-543,height:545-547)各有从零开始的 `pos`；整数重载先转十进制字符串，再与字符串行共用排法：标签和值同高，值的横坐标对齐到窗宽的 65%，每行按值的基线加各页间距推进。构造末再加一段间距，`height()` 返回 `pos`。

### 两个图鉴按钮的长按不能合并成同一个动作

[统计页](~/windows/WndHero.java#StatsTab:189-218)与[楼层页](~/windows/WndHero.java#LevelStatsTab:283-319)的图鉴、日志按钮按所需大小加余量并排；普通点击先关英雄窗，再开图鉴或日志。[按钮基类](/pd.ignore/espd/app/src/main/java/com/watabou/noosa/ui/Button.java#L10-L10,L23-L41,L52-L61)按帧累计按住时间，达到 `longClick` 且回调返回真就重置触区、标记已处理，松手不会再触发普通点击。

- [统计页长按](~/windows/WndHero.java#StatsTab:196-203)重新取当前英雄，只有脚下是水且未穿甲才调用 `playtest`；条件不成立也返回真，不关窗。
- [职业的 playtest](~/actors/hero/HeroClass.java#playtest)只有在 `Dungeon.playtest` 为假时才执行：生命上限和当前值设 999，基础力量加 20，置标志、记日志；循环 199 次，每次依次鉴定并尝试收取五种卷轴，再补当前升级差额。[收取](~/items/Item.java#L149-L192)会找子袋、尝试堆叠，装不下提示并返回假，调用者不因此中止。[逐次升级](~/actors/hero/Hero.java#earnExp)会增生命上限、生命及攻防，低等级更新感知、发升级提示，术士还涉及超额生命和饥饿，号角充能等级也会影响饥饿，不能只改等级。
- [楼层页长按](~/windows/WndHero.java#LevelStatsTab:290-304)无水或护甲限制，先调同一个 `playtest`，无论它是否跳过，接着提示、把最大与当前生命重新设为 999、基础力量再加 20，依次尝试收取 OtilukesJournal、Sokoban1、Sokoban2，不检查结果并返回真。因此首次从这里触发可加 40 力量，之后每次仍加 20；[创建统计文字](~/windows/WndHero.java#StatsTab:222-230)只在构造时取值，不能把未关闭的统计页当作实时绑定。

## 状态详情为何要保存状态实例

[BuffsTab](~/windows/WndHero.java#L362-L366,BuffsTab:368-377,height:379-381)遍历[英雄状态集合的副本](~/actors/Char.java#L335-L337)，跳过图标为 `NONE` 的状态，空页高度为零。其余每个实例一行，整行可点，高为图标高度，`pos` 每次加行高和 `GAP`，末行也留间隙。[BuffSlot](~/windows/WndHero.java#L383-L386,BuffSlot:388-402)留住 `buff`、大图标与 `toString()` 文字；[重排](~/windows/WndHero.java#layout)先更新按钮，再按自身 y 放图标、按外层 `pos` 加半个高度差放文字，差先转整数再整除，横向隔一个间隙。初次设矩形时 `pos` 尚未推进，事后重排不一定仍等于行顶。

[点击行](~/windows/WndHero.java#onClick:412-415)不关英雄窗，直接叠加 [WndInfoBuff](~/windows/WndInfoBuff.java#L15-L22)；另一入口是 [BuffIndicator 的小图标](~/ui/BuffIndicator.java#L116-L124,L151-L166,L169-L196)，同样过滤 `NONE`，按状态对象维护按钮而非按图标合并，传入的是按钮保存的状态，不限定必须从英雄列表查找。[详情构造](~/windows/WndInfoBuff.java#WndInfoBuff:24-46)重新加载大图集并切帧，再读实例的 `icon()` 和 `toString()`，标题用 `Messages.titleCase` 和标题色；正文当场调 `desc()`，按 `WIDTH` 换行、距标题 `GAP`，按文本底边截断窗高。[默认状态](~/actors/buffs/Buff.java#icon,desc)不显示图标、描述为空；[露水状态](~/actors/buffs/Dewcharge.java#desc)甚至会再从当前英雄取状态算回合，不能在列表创建时就缓存所有描述。详情没有对空参数或已消失的露水状态另作恢复。

## 宠物页显示谁，按钮又操作谁

[PetTab 的标题、按钮、速度文字与控件](~/windows/WndHero.java#L421-L438)在[构造时](~/windows/WndHero.java#PetTab:441-463)绑定开窗时找到的宠物。单独的 `name` 会首字母大写并按模式着色，但添加语句被注释；实际标题是等级和名字按英语区域转大写、用 `SHPX_COLOR`。页面加了以浮点生命比例初始化的血条和绑定宠物的[状态指示器](~/ui/BuffIndicator.java#L83-L90)，这里没有另给两者设矩形；`image` 由 [sprite() 新建，实例化异常返回 null](~/actors/mobs/Mob.java#L147-L154)，先加入页再传给[标题图标](~/windows/IconTitle.java#icon)，没有备用图，不是治疗时操作的场上精灵。

[三键下方](~/windows/WndHero.java#PetTab:502-507)列 `attackSkill(null)`（如[红龙](~/actors/mobs/pets/RedDragon.java#attackSkill)返回防御技能）、全局 `petHasteLevel`、生命分数及经验；等级不足 100 才显示经验除以 `5 + 等级 × 5` 的分数字符串，否则显示满级。[末行](~/windows/WndHero.java#PetTab:508-522)按类型选标签：4、5、6、7、12 用吐息，1 用 spin，3 用 feathers，8 用 sting，10、11 用 sparkle，9 用 fangs，2 和未列类型没有此行。仅 [int 类型的冷却](~/actors/mobs/pets/PET.java#cooldown)恰为零显示就绪，其他值先算整数 `(1000 - cooldown) / 10` 再 `round` 并加百分号。

[召回和停留键](~/windows/WndHero.java#PetTab:476-499)先关闭窗口，操作捕获的那只宠物：召回置 `callback`、清 `stay` 和 `enemy`；另一键按原 `stay` 显示释放或停留，只翻转 `stay`。这不是立即传送或禁止攻击：[重新选敌](~/actors/mobs/pets/PET.java#chooseEnemy)仍可能找到目标，[尝试靠近时](~/actors/mobs/pets/PET.java#getCloser,checkNearbyHero)有敌且非召回才追敌，否则目标是英雄，邻接时清召回；选完目标才检查停留，停留就不靠近，否则交父类。宠物自身的[存取](~/actors/mobs/pets/PET.java#storeInBundle,restoreFromBundle)包含召回、停留和冷却，窗口不写存档。

### 喂食先选物品，再查宠物与位置

1. [喂食键](~/windows/WndHero.java#PetTab:465-474)关窗并把 `itemSelector`、`ALL` 和选物提示传给[场景](~/scenes/GameScene.java#selectItem)，取消选格后打开并返回背包窗口，按钮不用返回值。[上次模式相同且袋还在包里](~/windows/WndBag.java#L132-L145)才沿用，否则开主包。[切袋](~/windows/WndBag.java#L233-L237)保留监听器；[无名物品禁用，有名物品不预筛食性](~/windows/WndBag.java#L387-L416)，[长按也不设置快捷栏](~/windows/WndBag.java#L452-L462)。
2. [返回](~/windows/WndBag.java#onBackPressed)先回传 `null` 再关闭，[itemSelector](~/windows/WndHero.java#itemSelector)忽略它；[点已不在袋中且未装备的物品](~/windows/WndBag.java#L434-L444)只关窗，否则先关窗再回传物品。此时[feed](~/windows/WndHero.java#feed:569-578)重新找第一只宠物，有才按其类型查食性；无论结果都[遍历英雄八邻偏移](~/windows/WndHero.java#checkpetNear)，用 [Actor.findChar](~/actors/Actor.java#findChar) 按位置找角色，任一为 `PET` 即算近，不比较是否同一只。
3. [checkFood](~/windows/WndHero.java#checkFood:596-630)按 `instanceof` 而非物品名判断。1 接受 Nut；2 接受 Blackberry、Blueberry、Cloudberry、Moonberry、FullMoonberry 这五种莓；3 接受 `Plant.Seed`、Nut、ToastedNut；4 接受 Meat、ChargrilledMeat、FrozenCarpaccio、MysteryMeat 这四种肉。[5](~/windows/WndHero.java#checkFood:633-647)取前两种肉、3 的全部以及五莓；[6 和 7](~/windows/WndHero.java#checkFood:649-668)分别为四肉加两种坚果、前三肉加种子。[8、9 同 4，10、11 同 2](~/windows/WndHero.java#checkFood:670-708)；[12](~/windows/WndHero.java#checkFood:709-726)接受上述全部，未匹配默认拒绝。
4. [同时合口且近](~/windows/WndHero.java#feed:578-592)才成功：差额为正才补满、放治疗粒子和 `TXT_HEALS` 正面数字；满血乃至超额生命都不改血，但仍将冷却设为 **1**、从英雄背包分离一件、按物品名报告吃下。失败时不近优先报远，近才报拒绝；三种宠物命令都没有主动扣英雄时间或调用 `next`。[单件分离](~/items/Item.java#detach:204-238,detachAll)数量非正返回空，最后一件走快捷栏处理及递归移除，多件先减量刷新再构造副本，复制异常会返回空而不回滚，喂食不查返回值。以[红龙行动](~/actors/mobs/pets/RedDragon.java#act,canAttack)为例，冷却还大于零时只能近攻，下一次行动才按等级平方减少至最低零，并另做随机恢复判断，喂食当场并不执行这一步。

## 网页版放在哪里、怎么拆

以下为移植方案，不改变上述判定。窗口只接收普通数据，规则不引用窗口、精灵或平台实现。

- `src/ui/windows/WndClass.ts` 保留说明、两页和 RankingTab；`src/logic/GameQueries.ts` 的 `classInfo(classId)` 返回标题、按序特性、全局徽章是否解锁及可见专精。职业与专精的有序对应放 `src/logic/actors/hero/HeroClass.ts`，让书与说明用同一顺序，别用显示文字作枚举键。只在说明窗应用徽章门槛。
- `src/ui/windows/WndChooseWay.ts` 只排标题、说明、两个选项和取消。`src/logic/items/consumables/TomeOfMastery.ts` 处理动作、失明和 `ask`，逻辑内部保留书实例和原有 `curUser` 语义，界面只收图、名和有序选项。关窗后经 `src/logic/GameInput.ts` 回 `{option: 0}`、`{option: 1}` 或 `null`，撤回问题只关窗；先判空再取下标，不能把 0 当取消。确认后通知 `src/render/` 播操作动画，按等待编号交还完成消息，规则内部再跑完成处理；音效、日志、狂怒判断不排在完成消息之后。存档由逻辑经注入接口读写，窗口不另存选择。
- `src/ui/windows/WndHero.ts` 负责标签和四页，统计行用同文件函数把整数转字符串再排；`src/ui/windows/WndInfoBuff.ts` 供列表和小图标复用。`GameQueries.heroPanel()` 返回开窗时的标题、行、可选宠物及可见状态的有序数据；用临时实例编号保留宠物和状态身份，`buffDetail(ref)` 在点击时查原实例并取当前详情，不按图标反查，也不传函数。帧时间由界面接平台输入计算长按；开图鉴、日志及镜头聚焦交界面和画面，不下发规则命令。
- `GameInput` 增设 `holdCatalog(page)`、`callPet(ref)`、`toggleStay(ref)`、`askToFeed()`，返回空，变化通过通知及下次查询可见。长按区分两页并交 `src/logic/actors/hero/HeroClass.ts` 的测试逻辑；宠物命令与食性放 `src/logic/actors/mobs/pets/pet-commands.ts`，召回、停留认开窗时实例，喂食只问物品，按 `ALL` 展示，答 `{item: 编号}` 或 `null`，失效选择结束问题不扣物。收到有效物品才重查本层和八邻，调用既有物品分离、日志与治疗通知；不为粒子增加回合等待。宠物自身行动仍用逻辑注入的随机源。

## 容易写错的地方与验证办法

- [专精顺序与低血量](~/items/consumables/TomeOfMastery.java#execute:60-78,choose)分开测：法师点左侧应成 BATTLEMAGE，战士生命 40/100 点右侧应尝试狂怒，41/100 不应；按返回不扣书、不启动动画。用假画面延迟归还编号，检查职业已改、还没因关窗而额外推进回合。
- [两页长按](~/windows/WndHero.java#L197-L203,L290-L304)用干地穿甲、测试标志未设的英雄依次试：统计页无奖励也不开图鉴，楼层页首次执行升级循环后仍回到 999，再按不重复升级但仍加力量。给满包，检查收取失败不会短路后续操作。
- [状态列表](~/windows/WndHero.java#L368-L377,L412-L415)给两个图标相同但说明不同的实例及一个隐藏实例，应有两行并各自打开对应说明。Java 的散列集合不保证次序，网页不要把某个固定行号当身份，也不要在换页时重新枚举替换原绑定。
- [喂食](~/windows/WndHero.java#checkpetNear,feed)安排集合第一只为远处满血红龙，另一只紧邻英雄，选红龙吃的肉，核实前者改冷却、后者不变、扣一件且无治疗数字；移走近宠再选不吃的物品应报远。按[进度计算](~/windows/WndHero.java#PetTab:508-520)，冷却 1 要先 `Math.trunc(999 / 10)` 得 99%，直接四舍五入会错成 100%，直接清零则错误显示就绪。
