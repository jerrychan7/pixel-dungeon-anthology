import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
let body=readFileSync('work.md','utf8');
if(createHash('sha256').update(body).digest('hex')!=='4074351604fd685862fe349230a55d7c8ca5f042f3464e1e35a186d3dd53ea77')throw Error('wrong input');
function sub(a,b){if(body.split(a).length!==2)throw Error(a);body=body.replace(a,b)}
function link(path,s){return '['+path.split('/').pop()+'.java](/pd.ignore/espd/app/src/main/java/com/github/epd/sprout/'+path+'.java#'+s+')'}
sub('场景不检查它，普通物品','洞穴首领层和安全层直接返回 −1，死路层则固定给入口上一行的同列。'+link('levels/CavesBossLevel','randomRespawnCell')+' '+link('levels/SafeLevel','randomRespawnCell')+' '+link('levels/DeadEndLevel','randomRespawnCell')+' 场景不检查 −1，普通物品');
sub('之前的副作用不会回滚，列表删除和后面的 `next` 也不会执行。','种子在 `plant` 读地形时也会越界。之前的副作用不会回滚，列表删除和后面的 `next` 也不会执行。药水按具体的 `shatter` 分派：基类先读可见数组，毒气药水在有效但不可见的格子也会播种并加气体，冰霜则先把格号交给寻路计算距离，不能把所有药水都当成只在可见时才生效。'+link('levels/Level','plant:1032-1040')+' '+link('items/potions/Potion','shatter')+' '+link('items/potions/PotionOfToxicGas','shatter')+' '+link('items/potions/PotionOfFrost','shatter:25-36')+' ');
sub('活英雄先校正行动时间，再保存游戏、层和进度；','活英雄先校正行动时间，再保存游戏、层和进度；`saveGame` 内部捕获的写入异常只是暂把进度标为未知，仍可继续保存层、重设进度并保存徽章，`saveLevel` 向外抛出的输入输出异常才会中断这条路径。'+link('Dungeon','saveGame:1007-1010,saveLevel,saveAll')+' ');
sub('视野内的怪物（交互','`Level.fieldOfView` 内的怪物（交互');
sub('并主动搜索、耗时交棒。查看回调先关查看标志，空号立即返回；未知格提示不知道，已知但当前不可见','并主动搜索、耗时交棒，不经选择器 `cancel`，也不在这个按钮回调里立即恢复默认监听。查看回调先关查看标志，空号立即返回；负数、严格大于地图长度的格号和未知格提示不知道，等于长度却会读越界。已知但在 `Dungeon.visible` 中不可见');
sub('投掷监听者收到非空号才用当前物品和使用者 `cast`，弹道决定碰撞格，先置忙，飞行结束才从背包分离、执行投掷结果并花计算好的时间。法杖先确认仍是法杖，瞄准或撞到自己都拒绝；有足够充能时置忙，特效结束再施法并结算使用，没充能也耗施法时间。两者取消均不执行这些步骤。','投掷监听者收到非空号才调当前物品的 `cast`。基类按弹道求碰撞格，先置忙，飞行结束才从背包分离、执行投掷结果并花计算好的时间。已装备的单件装备卸不下会提前返回；回旋镖和 `JupitersWraith` 若已装备，调父类前先把快捷栏项转为占位。无味果附有液火、毒气、麻痹气体、冰霜、漂浮或净化药效时改调药水的 `cast`，返回就分离果实，不等弹道结束。'+link('items/EquipableItem','cast')+' '+link('items/weapon/missiles/Boomerang','cast')+' '+link('items/weapon/missiles/JupitersWraith','cast')+' '+link('items/food/Blandfruit','cast')+'\n\n   法杖取消不施法，非空时先确认仍是法杖，瞄准或撞到自己都拒绝；充能不足也耗施法时间。充能够则置忙，调 `fx`，返回才破隐；回调先 `onZap` 再 `wandUsed` 扣能、处理鉴定、耗时交棒。基类把回调交给飞弹；闪电、两种解离和棱光法杖却在挂出视效后立即回调，因此在破隐和选择器恢复默认之前已经结算。'+['WandOfLightning','WandOfDisintegration','WandOfDisintegration2','WandOfPrismaticLight'].map(n=>link('items/wands/'+n,'fx')).join(' ')+' ');
sub('#L99-L105,zapper,wandUsed)', '#L99-L105,zapper,fx,wandUsed)');
sub('盗贼甲要求可见、可走或可避让且无人，合法才扣血、影响视野内怪物、闪现、踩格、观察并交棒；战士甲排除空号和自己，碰撞处有人可能退一格，扣血后置忙，跳跃完成才移动、踩格、更新视野、麻痹邻近角色并耗时。','盗贼甲要求目标在 `Level.fieldOfView` 内、可走或可避让且无人，合法才扣血、影响同一视野内的怪物并闪现。战士甲排除空号和自己，碰撞处有人可能退一格；扣血后若狂战士生命不高于狂怒阈值就加狂怒，再置忙、跳跃。盗贼闪现内和战士跳跃完成时都调英雄 `move`，不飞行先踩实际位置；两件甲还会再显式踩指定目标或落点，此次不以飞行为条件。眩晕且相邻时父类移动可能改走或停步，两次位置甚至不同。随后两者都观察再请求整图雾更新，盗贼耗时交棒，战士还先麻痹邻近角色再耗时交棒。'+link('items/wands/WandOfBlink','appear:65-68')+' '+link('actors/hero/Hero','move:1772-1784')+' '+link('actors/Char','move:506-523')+' ');
sub('场景空则都不画。','场景空则都不画。种子的 `couch` 若构造失败会捕获异常并返回空，关卡仍先写表再通知；有场景时给空植物写回精灵就会失败。'+link('plants/Plant','couch')+' ');
sub('初始可见性取当前位置，','`Mob.sprite` 构造异常会被捕获并返回空，动态添加时先前的入层和行动登记仍在，写精灵可见性才失败。'+link('actors/mobs/Mob','sprite')+' 初始可见性取当前位置，');
sub('`Dungeon.observe` 先重算英雄可见格，','`Char.act` 会按当前行动角色改写 `Level.fieldOfView`，这是默认点怪和盗贼甲读的数组，不可与查看和刷新精灵用的 `Dungeon.visible` 合并。'+link('actors/Char','act:84-86')+' '+link('actors/hero/Hero','handle:1449-1451')+' '+link('items/armor/RogueArmor','teleporter')+' '+link('ui/Toolbar','informer')+' `Dungeon.observe` 先重算英雄可见格，');
sub('角色的逻辑精灵保留状态和编号，画面从 `charAdded` 获取初始状态，自行查可见性。','简单发芽不能把原版规则里「已登记气体不再通知」照搬为整段退出：已登记但没有发射器时，另外通知画面检查并补配。创场时已有角色从 `spriteStates()` 读取状态，不发 `charAdded`；动态加入才由 `addMob` 用 `charAdded` 附上初始状态，画面自行查可见性。种子或怪物精灵构造失败要在相应阶段显式报错，不能静默丢通知或回滚已写入的表。');
sub('对地图选格，在逻辑入口按帧末采样的 `enabled` 判断是否准备好，不在每次触摸前重采；','这里沿用输入入口而非原版 `tapCell` 的立即执行和忙碌取消语义：简单发芽的 `handle` 设行动而不立即 `act`。对地图选格，在逻辑入口按帧末采样的 `enabled` 判断是否准备好，不在每次触摸前重采；');
sub('第二次能写入行动，而不是因为新读了英雄的忙碌状态而走取消。','第二次能写入行动并调用 `next`，可能在投掷回调前就再次轮到英雄，而不是因为新读了忙碌状态而走取消。'+link('actors/hero/Hero','handle:1496-1503,busy')+' '+link('items/Item','cast:514-549')+' ');
sub('投掷、跳跃等用 `waitFor` 登记后续操作','基类投掷、战士跳跃和异步法杖飞弹用 `waitFor` 登记后续操作');
sub('切场景先停止旧调度','同步法杖只发视效通知并当场结算，不等 `finish`；等待只标记对应动作，不把全部未交还编号当作禁止下一轮的条件。'+link('items/wands/Wand','zapper,fx')+' '+link('items/wands/WandOfLightning','fx')+' 切场景先停止旧调度');
sub('后者用普通物品验证越界之前没有提前删列表。','后者既测普通层重试耗尽，也测安全层直接失败，用普通物品验证越界之前没有提前删列表。'+link('levels/SafeLevel','randomRespawnCell')+' ');
sub('不能让 JavaScript 静默得到 `undefined` 后转成移动。','不能让 JavaScript 静默得到 `undefined` 后转成移动。换查看监听者，−2 应出未知提示，而等于地图长度时应查出越界。'+link('ui/Toolbar','informer')+' ');
writeFileSync('work.md',body);
