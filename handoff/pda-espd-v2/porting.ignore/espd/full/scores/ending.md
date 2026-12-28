
## 谁决定结局，什么时候提交

[ResultDescriptions](~ResultDescriptions#ResultDescriptions) 在类初始化时一次取好[怪物、物品、刻印、陷阱模板](~ResultDescriptions#MOB,ITEM,GLYPH,TRAP)和[各种死因及胜利文本](~ResultDescriptions#L12-L21)，燃烧用 `burn` 键。[消息查找](~messages/Messages#L86-L107)用去包前缀的类名加键，转英文小写，找不到再试父类，最终返回缺文提示；无参数时不代入。提交时存的是已经取得的文本，而非日后还能换语言的键。[写入记录](~Rankings#submit:40-48)

- [普通攻击](~actors/Char#L186-L189)要对手已死、战斗可见且对手为英雄才按怪物报败。[远程攻击](~actors/mobs/DM300#L135-L138)和[宠物攻击](~actors/mobs/pets/Fairy#L153-L156)也用怪物模板。[格式化](~utils/Utils#format,indefinite)用英文区域，名字通常先按当前语言加不定冠词（中文原样，其他语言空名变 `a`）；[Yog 的两处](~actors/mobs/Yog#L398-L399,L632-L633)直接传名字。
- [法杖](~items/wands/WandOfTransfusion#damageHero)、[卷轴](~items/scrolls/ScrollOfPsionicBlast#L70-L72)和[圣杯](~items/artifacts/ChaliceOfBlood#L108-L110)传物品名；[炸弹](~items/bombs/Bomb#L248-L251)、[机器人爆炸](~actors/mobs/BrokenRobot#L234-L235)和[Zot 精灵](~sprites/ZotSprite#L125-L126)传固定的 `bomb`，而[矮人巫妖精灵](~sprites/DwarfLichSprite#L88-L89)传 `bone explosion`。不能仅凭攻击者的类型推断模板。[护甲刻印](~items/armor/Armor#L371-L371)与[延迟伤害](~items/armor/glyphs/Viscosity#L120-L121)取刻印名，[陷阱](~levels/traps/LightningTrap#L36-L36)传陷阱名。
- 不带名字的死因也有两条时序。[流血](~actors/buffs/Bleeding#L58-L63)、[腐蚀](~actors/buffs/Ooze#L34-L39)、[倒计时](~actors/buffs/CountDown#L70-L73)在行动里直接报败。[燃烧](~actors/buffs/Burning#onDeath)、[饥饿](~actors/buffs/Hunger#onDeath)、[两种](~actors/buffs/Poison#onDeath)[毒](~actors/buffs/LokisPoison#onDeath)、[毒气](~actors/blobs/ToxicGas#onDeath)、[腐化气体](~actors/blobs/CorruptGas#onDeath)与[坠落](~levels/features/Chasm#L154-L160)则在死亡回调里报败；[真正死亡](~actors/hero/Hero#reallyDie:1731-1768)留骨、鉴定和散落物品、通知游戏结束后才回调 `Hero.Doom`，再删局。

[英雄死亡](~actors/hero/Hero#die)遍历背包优先祝福十字架：有则满血、解麻痹、抵消冷却、消耗并增加使用次数后返回；否则先校时、调用父类死亡。没有十字架直接真正死亡，有普通十字架则先取下它、删除游戏但不要求删楼层，才开窗口。[确认复活](~windows/WndResurrect#L48-L57)关窗、增加使用次数、切换复活流程；[拒绝](~windows/WndResurrect#L62-L69,L77-L85)关窗、直接提交败局、再真正死亡，返回键无效，销毁才清窗口实例。

[失败入口](~Dungeon#fail)先写[静态描述](~Dungeon#resultDescription)，此刻背包查不到十字架才提交，之后尝试[保存全部](~Dungeon#saveAll)，捕获保存异常，不包住提交。英雄已死且窗口实例还在时，保存会关窗并真正死亡，并非等待玩家再选择。由此有两种不能合并的情况：

1. [可见普通攻击](~actors/Char#L186-L189)杀死只有一枚普通十字架的英雄时，[开窗前已经取下它](~actors/hero/Hero#die:1701-1706)，返回攻击处报败就能提交，随后保存可直接结束复活窗口。[保存分支](~Dungeon#saveAll:1037-1041)
2. [中毒](~actors/buffs/Poison#L56-L56,L78-L80)致死先留下复活选择；若拒绝，[直接提交](~windows/WndResurrect#L64-L68)没有先写本次描述，可能读到旧值或初始空引用。随后[回调](~actors/hero/Hero#reallyDie:1762-1768)才写中毒描述，[没有剩余十字架会再交一次](~Dungeon#fail)。这一顺序也使两次详情里的鉴定状态可能不同。

[胜利](~Dungeon#win)则先鉴定随身物品、写文本、提交胜局。[护符画面](~scenes/AmuletScene#L46-L64,L98-L101)选择退出才胜利，删局后按 `noText` 去标题或排行榜，留下走返回流程。[一层上楼](~actors/hero/Hero#actAscend:995-1010)查实际护符，没有就提示，有但没确认就弹窗，[确认只设 forcedone 并关闭](~windows/WndAscend#L42-L46)，上楼逻辑看到已确认才胜利、删局、去地面。

## 一行排名和一份详情怎样保存

[Rankings 是单例枚举](~Rankings#L22-L24)，[列表、最新位置、总局数和胜局数](~Rankings#records,lastRecord,totalNumber,wonNumber)不是一回事。[提交](~Rankings#submit)先读榜，再新建[可序列化的 Record](~Rankings#Record)。[各字段](~Rankings#L165-L175)记录描述、胜负、职业、护甲阶数（[未穿为零](~actors/hero/Hero#tier)）、等级、当前深度、分数和详情名。[计分](~Rankings#score:89-93)败局是等级乘当前深度再乘 100，胜局把深度替换为 26 再翻倍；胜局记录本身仍写真正深度，任何一项统计计数都不直接加分。

1. [详情命名与保存](~Rankings#DETAILS_FILE,submit:50-56)用[每帧更新](^noosa/Game#onDrawFrame:191-197)的[毫秒时钟](^utils/SystemTime#tick)而不是行动时长。它调用[保存游戏](~Dungeon#saveGame:996-1010)，不另存楼层。提交者只有接到输入输出异常才记空串，而保存游戏自身捕获该异常、把职业进度标成未知；[写返回假](^utils/Bundle#write,writeext)也不抛出，因此可能留下有名字却读不到的详情。
2. [追加后稳定排序并找新对象的位置](~Rankings#submit:58-63)，[匿名比较器](~Rankings#scoreComparator)取右分减左分的符号，通常高分在前，同分旧记录在前。超过[容量](~Rankings#TABLE_SIZE)时[反复裁剪](~Rankings#submit:64-79)：最新就在末位则删倒数第二并把最新位置减一，否则删末位。被删行的详情名非空才请求删除私有文件，未检查是否与保留行重名。最后[增加累计局数，胜利另增胜局数并写榜](~Rankings#submit:81-86)，不是按剩下几行重算。
3. [榜文件及键](~Rankings#RANKINGS_FILE,RECORDS,LATEST,TOTAL,WON)对应[列表、最新下标、总数、胜数](~Rankings#save)，私有文件和外部副本依次写，忽略布尔结果，捕获输入输出异常，不回滚内存。[记录写入](~Rankings#storeInBundle)按[独立的行内键](~Rankings#L157-L163)写各字段，职业[单独存名字、读空串回盗贼](~actors/hero/HeroClass#storeInBundle,restoreInBundle)。

[读榜](~Rankings#load)见列表非空引用就返回，否则先建空表再读私有文件；打开失败会保留空表，不自动重试。按[容器集合顺序](^utils/Bundle#getCollection)直接追加，不重新排序、修最新位置或裁剪。总数为零才以表长补，胜数为零才逐行数胜局，二者独立。捕获的是输入输出异常，不是所有坏档：[解析失败返回空引用](^utils/Bundle#L352-L370)，随后取集合可能抛错；[对象构造或恢复异常返回空引用](^utils/Bundle#L85-L103)，集合可能含空行，补胜数或展示时访问会失败。

[恢复一行](~Rankings#restoreFromBundle)先取描述、胜负、分数、职业、阶数和详情名，然后处理旧记录：

- [深度键缺失](~Rankings#restoreFromBundle:199-212)才把描述里所有数字拼接后按十进制整数解析，解析失败取零，另按字面 `on level` 切开保留首段并去首尾空白。切分不在捕获内；已有深度键即使为零也直接用，不改描述。两路遇到 30015 都改为 15，不重算分数。
- [等级键缺失，或值为零且偏好版本小于 30](~Rankings#restoreFromBundle:218-231)才回读详情 `hero.lvl`，异常取零；[版本来自偏好，默认零](~ShatteredPixelDungeon#version:321-323)，不是从详情里的版本号判断。

[榜页](~scenes/RankingsScene#L55-L63,L76-L100,L114-L117)加载后空表显示无记录；非空按最新下标突出对应行，总局数达到容量才显示胜局与总局数。[行按钮](~scenes/RankingsScene#L154-L207)最后一个容量位置留空名次，按胜负着色，胜显示护符，败且深度非零才显示深度，等级非零才显示等级，另显示职业与描述。[点击](~scenes/RankingsScene#L271-L278)空文件名直接报无信息；非空[开线程读详情，更新时等它结束](~windows/WndRanking#L42-L57,L71-L80)，失败显示错误，成功才建详情。用[字符串重载](~Dungeon#loadGame:1049-1051)传 `false`，不是[职业重载](~Dungeon#loadGame:1045-1047)传 `true`；[统计页](~windows/WndRanking#L164-L183)读刚恢复的时长、普通最深层、击杀、复活、浇水和暗影 Yog 数，不从列表推断。

## 网页版怎样拆和调用

以下是移植建议，不改变上述触发位置。

- `src/logic/espd/Statistics.ts` 保存一份可变状态，提供 `reset(): void`、`storeInBundle(out): void`、`restoreFromBundle(input): void`。保留[行动者校时](~actors/Actor#fixTime)、[怪物清场](~actors/mobs/Mob#L582-L595)和[读档](~Dungeon#loadGame:1174-1187)直接更新同一对象的顺序；图层不根据走路动画累计。随机数仍由生成、掉落和[换层](~scenes/InterlevelScene#L350-L358)的逻辑按原短路顺序向注入的随机源请求，统计本身不抽取。
- `src/logic/espd/Badges.ts` 放名字枚举、两套集合、待写标志及[存取和判重](~Badges#loadLocal,saveLocal,loadGlobal,saveGlobal,validateOtilukeRescued,validateMastery)。本局读写收子包，无返回；`checkOtilukeRescued(): boolean` 与 `isUnlocked(badge): boolean` 分查本局、全局；精通授予从当前英雄读职业，调用处不要把传入拾取者当成全局英雄的替代物。`src/ui/espd/` 管[监听生命周期](~scenes/StartScene#L166-L180)、图案、窗口和场景切换，不自行追加加载成功通知。
- `src/content/espd/ResultDescriptions.ts` 放[模板的键和只读文本](~ResultDescriptions#L8-L21)，由逻辑在首次使用时按已选语言取一份，依[调用者](~actors/Char#L186-L189)的实参格式化。`src/render/` 只画爆炸，原先[精灵里触发的判败](~sprites/DwarfLichSprite#L88-L89)要移入相应逻辑动作，若需等表现完成则由逻辑发通知并在对应完成回调继续，不能渲染和逻辑各提交一次。
- `src/logic/espd/Rankings.ts` 保留单例、比较器与 `submit(win: boolean): void`、`load(): void`、`save(): void`；`RankingRecord.ts` 放行字段、容器登记和[兼容读取](~Rankings#restoreFromBundle)，与 `src/ui/espd/` 的同名[行按钮](~scenes/RankingsScene#L134-L143)分开。逻辑通过当前游戏状态读取描述（允许初始空引用）、英雄和深度，请游戏保存详情；只需类型的引用用 `import type`，不在统计或徽章文件导入具体怪物或界面。复活窗口只回传选择，逻辑按[两种顺序](~windows/WndResurrect#L48-L69)处理，不能把提交统一推迟到删档后。
- 逻辑声明平台接口，界面启动时注入 `src/platform/` 的容器、私有读写、外部副本写、删除、偏好版本和帧时钟。区分[打开文件抛错和底层写返回假](~Badges#saveGlobal)，保留[详情、裁剪、写榜](~Rankings#submit)的先后；若底层异步，串行等待对应操作完毕才继续原调用，不能让删局抢在详情快照前。界面点击非空详情名时显示等待状态，读完再按[窗口更新分支](~windows/WndRanking#L71-L80)转入详情或错误，不启动单局行动循环。

## 验证时容易漏掉的差异

- 给[苔藓骷髅](~actors/mobs/MossySkeleton#L37-L37,L56-L56)分别设 49、50 次，整数除法须先截断才与浮点上限比较，否则速度提前变化。用同一随机序列测试[金贼](~actors/mobs/GoldThief#L90-L111)和[弓手](~actors/mobs/npcs/Ghost#L640-L659)跨过门槛，检查掉落用加一前还是加一后的值。
- 给[本局徽章](~Badges#restore)传重复名、未知名和 `toString`，只保留实际枚举名，不用普通对象的继承属性判定；再分别删除子包和子包内数组，核对重置与失败两路。[读取入口](~Dungeon#loadGame:1122-1127)
- 满榜追加同分末名，验证旧末名被删、新行仍在、[显示名次留空](~scenes/RankingsScene#L166-L170)。按 Java 有符号整数保留[计分乘法](~Rankings#score:89-93)与[比较减法](~Rankings#scoreComparator)的溢出行为，例如右分为最大正整数、左分为 -1 时差回绕为负，不能直接按双精度大小排序。用同一帧拒绝中毒复活，检查[两次保存可能同名](~Rankings#submit:50-56)而非自动生成两个唯一名。
- 读旧描述 `dm-300 on level 15`，应得 15 且描述剩 `dm-300`；再给超出整数范围的数字，不能用宽松的 `parseInt` 留下大数。对只有 `on level` 的文本，Java 默认丢弃尾部空段，取首段可能失败，不要悄悄改成有效空行。[旧记录处理](~Rankings#restoreFromBundle:199-212) 缺等级但偏好版本较新也应尝试回读；有零等级且同一版本则不读。[条件顺序](~Rankings#restoreFromBundle:218-231)
