const fs=require('fs'),p=__dirname+'/',data=fs.readFileSync(p+'round-01/mob-robots.md','utf8');let lines=data.split('\n');
function sub(n,a,b){if(!lines[n-1].includes(a))throw Error(n);lines[n-1]=lines[n-1].replace(a,b)}
function plus(n,s){lines[n-1]+=' '+s}
plus(12,'主掉落是紫露珠，不同于死后撒的红、黄露珠；撒露珠用构造时取得的瓶，需开启自动收取才往瓶里装。[塔](Tower#L52-L53) [露珠瓶](Mob#L724-L756)');
plus(13,'生命比例低于四分之一开启流血，回升本身不会关闭。[更新](ui/BossHealthBar#update:75-83)');
plus(17,'自动拾取成功仍以零时间调用英雄的 `spendAndNext`。[拾取](items/Item#doPickUp:91-105) [交还](actors/hero/Hero#spendAndNext)');
plus(25,'毒气打到洞穴塔也会先触发报警，再由免疫把伤害置零。[塔受伤](Tower#damage,immunities) [免疫](actors/Char#damage:268-273)');
sub(27,'对非自身角色延长麻痹两单位','对非自身角色尝试施加麻痹');
plus(27,'相邻移动遇眩晕可随机改落点，格子无效时甚至不动；踩格用实际位置，治疗判断及落石仍围绕原参数。麻痹到期只推到不早于当前时刻加二，原剩三拍仍三拍；对塔等不接受状态的对象，附着失败也不增加麻痹计数。[改落点](actors/Char#move:504-521) [实际格](levels/Level#mobPress:1235-1241) [到期](actors/Actor#postpone) [附着](actors/buffs/Buff#attachTo,L58-L65) [麻痹](actors/buffs/Paralysis#attachTo)');
sub(39,'本层清空后','常规初生默认睡眠；这些层击杀最后一个原生非店主才可标记已清，不必杀光后来加入者。标记后');
plus(39,'[初态和清层](Mob#L61-L66,checkOriginalGenMobs,die:582-594)\n\n另一个入口是召唤陷阱。例如第十四层的陷阱房可抽中它；普通踩格未冻结时或怪物踩中明陷阱都会触发。首领层直接返回，否则计划召一至三只，从八邻无人且可走或可避的格子无放回抽取，候选耗尽即止。逐点按深度抽怪，十二至十四层可抽到机器人；设游荡、先按延迟二登记，再中断移动动画、调用 `move` 到目标并放置精灵，因此可能连踩别的机关。最后对陷阱格物堆调用 `summon`。[房间](levels/rooms/special/TrapsRoom#paint:18-27) [首领层](Dungeon#L710-L717) [触发](levels/Level#L1135-L1141,L1299-L1301) [选点与登记](levels/traps/SummoningTrap#DELAY,trigger) [传送](items/wands/WandOfBlink#appear) [踩格](Mob#move)');
plus(45,'眩晕、智能或集束炸弹也先移除、引爆并返回。未升级且不独特的其他物品可能被移除，正常遍历后空堆销毁。特别要测追踪投掷物：两种都直接继承 `Item`，堆先移除它，再强转成普通或集束炸弹会抛 `ClassCastException`，中断当前爆炸后面的查人和扫格；不生成角色。下文两种物品爆炸也经过此处。[堆的分支](items/Heap#explode:346-385) [普通追踪物](items/bombs/SeekingBombItem#SeekingBombItem) [集束追踪物](items/bombs/SeekingClusterBombItem#SeekingClusterBombItem)');
plus(47,'\n\n若可见射击已返回假，且攻击完成前这次自爆把自己炸死，死亡动作会替换攻击，精灵又被擦除；动画只为当前动作通知完成，旧射击因而可能没有伤害和 `next`。移除只删集合及编号，不清当前行动者，此时场景仍见行动处理中，常规更新可能停住。这是时序推断，不是每次自爆的必然后果。[自爆与擦除](BrokenRobot#act,doAttack,explode:226-229) [死亡动作](sprites/CharSprite#die,onComplete:431-435) [当前动画](~noosa/MovieClip#updateAnimation,play:70-84) [当前行动者](actors/Actor#next,processing,remove,process:206-236) [唤醒条件](scenes/GameScene#update:429-440)');
sub(51,'下文及上文的生成延迟','塔和投掷物直接调用 `spawnAt` 时，传入格先写入对象；召唤陷阱则先登记后移动到最终格。两类入口的延迟');
plus(53,'\n\n两版 `activate` 各是独立的类静态标志。取消选格不投；有效选格先用 `PROJECTILE` 确定碰撞格、置忙并算好耗时，飞行动画完成才从背包拆出物品、执行 `onThrow`、最后 `spendAndNext`。数量大于一时先减原堆，另造同类单件经存档字段复制；若将激活标志改为实例字段，拆出的单件可能不激活。拆分异常返回空，调用处直接调用方法，失败不会走到最后计时。[两版标志](items/bombs/ActiveMrDestructo#activate) [第二版](items/bombs/ActiveMrDestructo2#activate) [选格和拆分](items/Item#L118-L140,L514-L560,detach:204-238) [投掷完成](sprites/MissileSprite#onComplete:70-75)');
sub(57,'受恐惧或狂乱等影响时另选','狂乱时另选；普通选敌虽有恐惧分支，首领和机器人通常免疫恐惧');
plus(57,'\n\n非敌对不等于 `ally`，也不保证永不攻击英雄。英雄点中可见炮台会走攻击，目标活着、在射程内且未魅惑英雄时先耗时播动作，完成后命中会进怪物防御处理。若原敌为空，或不同攻击者严格更近，便把攻击者记为敌人并更新目标格，非被动者转追猎；下次炮台仍保留活着的英雄，可直接瞄准他。直接调用伤害而不经过防御处理则没有这一步。[阵营](Mob#L84-L85) [英雄攻击](actors/hero/Hero#L1449-L1458,actAttack:1156-1169,onAttackComplete:1791-1801) [命中处理](actors/Char#attack:129-139) [改目标](Mob#defenseProc:482-489,aggro) [保留目标](MrDestructo#chooseEnemy) [第二版](MrDestructo2dot0#chooseEnemy)');
sub(63,'用保存的敌人','读取完成时的 `enemy`');
sub(79,'取一件投到该格','取整个首项（含堆叠）投到该格');plus(79,'[取堆首](items/Heap#pickUp)');
plus(90,'\n\n### 记败还会改变什么\n\n上述首领电击、射线与爆炸都在伤害返回后检查英雄。祝福护符已令英雄立即复活时不再记败；普通护符会先摘除并打开复活窗，此刻英雄仍死。显式 `fail` 写结果描述，没有剩余护符才提交失败排行，随后尝试 `saveAll` 并吞掉其异常；英雄已死且复活窗存在时，保存逻辑会隐藏窗口并按所记死因执行 `reallyDie`。不能把记败简化成日志或统一塞进电击：电塔没有上述显式调用，毒气则是在最终死亡时经 `Doom` 回调按毒气记败。[英雄死亡](actors/hero/Hero#die:1675-1707,reallyDie:1762-1768) [复活窗](windows/WndResurrect#L29-L34) [记败和保存](Dungeon#fail,saveAll:1027-1043) [电塔](LitTower#zapAll) [毒气](actors/blobs/ToxicGas#onDeath)');
plus(96,'抵抗表不保证触发：该卷轴只对视野内敌对怪物施加这次伤害；吸血附魔的处理给攻击者回血，并不以自己为来源另打一次。[筛选](items/scrolls/ScrollOfPsionicBlast#L39-L42) [吸血](items/weapon/enchantments/Leech#L27-L50,L54-L78)');
sub(102,'底层的生成表与关卡通过 `classOf` 取具体类','整张怪物表的编号与权重成对放在 `src/content/`，启动时由 `Bestiary` 通过 `register` 接收编号对应的类；底层关卡零散用到具体类时通过 `classOf` 取得');
plus(105,'保留防御处理写入的当前敌人，不在共用函数里强制过滤活着的非敌对目标。');
sub(106,'关卡和物品传格号，生成返回实例，逻辑先登记位置和时间，再通知画面。','关卡和物品传格号，保留陷阱先登记再移动与 `spawnAt` 先定位再登记的区别。炮台在投掷完成后才生成。');
sub(106,'逻辑对外发攻击动作及完成回调、闪电及完成回调，分别接回攻击完成和 `next`。','回调留在逻辑 `waitFor`，事件只发普通数据和编号。界面在 `process` 返回后通过 `GameInput.finish` 交还编号，不在 `notify` 内同步调用。正常攻击完成读取当前敌人，闪电完成只调 `next`；电塔不等闪电。自爆中断攻击时标记该动作失效，仍交还编号一次以回收等待，但不补射也不补 `next`，保留可能停住的行为；若要自动恢复须另议。换层清理等待而不执行回调。');
sub(106,'即使无画面也须按相同顺序交还回合。','复活选择和记败由逻辑维护，界面只负责展示和回传选择。');
sub(111,'粒子数的随机调用不能移到画面异步执行，否则后续命中抽样会错位。','Java 当场抽粒子数；网页按架构只传范围，由画面独立抽样。逐抽对照要分开记录表现抽数，不能期待共用一条随机序列时后续抽样仍对齐。');
const result=lines.join('\n').replace(/\]\(([~\w/]+)#/g,(_,q)=>'](/pd.ignore/espd/app/src/main/java/com/'+(q.startsWith('~')?'watabou/'+q.slice(1):'github/epd/sprout/'+(q.includes('/')||q==='Dungeon'?'':'actors/mobs/')+q)+'.java#');if(fs.readFileSync(p+'work.md','utf8')!==data) throw Error('draft changed');fs.writeFileSync(p+'work.md',result);
