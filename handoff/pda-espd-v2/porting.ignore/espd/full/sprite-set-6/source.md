# Yog、Zot 和 ZotPhase 的精灵与攻击结算

**Zot 的爆炸和普通攻击是两次不同的结算。** 发射时精灵立即炸目标格，骷髅飞完才由怪物执行普通攻击；ZotPhase 则在发动闪电的那一回合直接判定命中和伤害，闪电消失只让调度继续。[ZotSprite.attack](~sprites/ZotSprite.java#attack:67-86) [Mob.onAttackComplete](~actors/mobs/Mob.java#onAttackComplete) [ZotPhase.doAttack、call](~actors/mobs/ZotPhase.java#doAttack,call)

## 哪个精灵属于地图上的怪物

[Yog](~actors/mobs/Yog.java#L51-L62)、[Zot](~actors/mobs/Zot.java#L45-L56)、[ZotPhase](~actors/mobs/ZotPhase.java#L31-L45) 各自指定不同的 `spriteClass`。每次调用 [Mob.sprite](~actors/mobs/Mob.java#sprite:147-153) 都反射调用无参构造器，不是读取已有精灵；捕获 `Exception` 后会返回空值，[场景](~scenes/GameScene.java#addMobSprite) 没有备用图，接着写 `visible` 就会出错。

- 进入场景为现有怪物建图，动态添加也走同一入口。先按 `Dungeon.visible[mob.pos]` 设可见性、加入怪物图层，再双向绑定；按地图宽度把图的底边中心对准格子底边中心，随机选一个格子决定朝向，最后同步角色状态。目标列在左则翻转，在右则取消翻转，同列保持原值。[GameScene](~scenes/GameScene.java#create:186-190,addMobSprite,L609-L619) [CharSprite](~sprites/CharSprite.java#link,place,worldToCamera,turnTo)
- [怪物信息窗口](~windows/WndInfoMob.java#MobTitle:39-53) 只创建另一份图加入标题，不会重绑角色，也不会消费绑定时的随机数。[Mob.add 的睡眠分支](~actors/mobs/Mob.java#add:282-285) 同样对新建实例调用 `showSleep`；实际地图上的 [MobSprite.update](~sprites/MobSprite.java#update) 每帧另按绑定对象的状态决定是否睡眠，[显示睡眠标记](~sprites/CharSprite.java#update:339-343,showSleep,idle) 会尝试待机，但不顶掉死亡动作。

### 初始动作为什么不同

三个类都继承 `MobSprite`。[YogSprite](~sprites/YogSprite.java#L8-L8,YogSprite:13-29) 按 20×19 切 `YOG`，先循环待机；重复帧让动作停顿，跑动也循环但只显示首帧，攻击同图却不循环，死亡则从首帧切入另一段。[ZotPhaseSprite](~sprites/ZotPhaseSprite.java#L9-L9,ZotPhaseSprite:14-33) 与 [ZotSprite](~sprites/ZotSprite.java#L22-L22,cast,ZotSprite:29-48) 分别按 18×18 切 `ZOTPHASE`、`ZOT`，只有待机循环；跑动、攻击、施法、死亡的帧序对应，死亡最后退回前一帧。分身从待机开始，施法用继承的 `zap`；本体另存私有 `cast`，开场播放 `run.clone()`。

[切图](^noosa/TextureFilm.java#TextureFilm:34-51) 逐行编号，[动画](^noosa/MovieClip.java#Animation:93-96,frames:103-109,clone) 按传入次序取图，克隆共享帧数组但不是同一动画对象。[播放和更新](^noosa/MovieClip.java#play:70-84,update,updateAnimation) 在未强制时不重启同一段尚未结束或循环中的动画，切换才从头计时；按 `Game.elapsed` 累加，严格超过一帧间隔才推进，循环回绕也通知监听者。非循环播完若回调不切动作就停在末帧；暂停时虽然不推进帧，[CharSprite.update](~sprites/CharSprite.java#CharSprite:79-82,update:315-321) 仍向监听者报告当前动作完成。

## Yog 的位置和死亡效果

[Yog](~actors/mobs/Yog.java#L59-L62,damage:118-145) 初始被动、不可移动，但生命低于最大值整除八、随机检查通过且来伤不致死时，会尝试另找位置。找到才在旧格放光、改 `pos`、直接 `place` 并更新可见性，不走跑动。连续二十次找不到则不搬图；后面的召唤没有一起跳过，怪物不足五只时仍将 `-1` 传给 [Eye.spawnAroundChance](~actors/mobs/Eye.java#spawnAroundChance)，后者对偏移后的格子直接读可通行数组，有负下标异常风险。若执行到无拳头的分支，还会召唤、放暗影并回血，再交父类处理伤害。[Yog.damage](~actors/mobs/Yog.java#damage:134-145)

[Yog.die](~actors/mobs/Yog.java#die:185-197) 遍历怪物集合副本使四类拳头和 Eye 死亡，通知首领已死、掉钥匙后才交父类，返回后喊话。[Mob.die、destroy](~actors/mobs/Mob.java#die:567-569,destroy:533-537) 和 [Char.die、destroy](~actors/Char.java#die,destroy) 先从行动者和关卡中移除，再通知精灵。[YogSprite.die](~sprites/YogSprite.java#die:33-36) 先由 [CharSprite.die](~sprites/CharSprite.java#die:191-198) 取消睡眠标志、播放死亡、清掉已有表情，再立即用精灵中心和[继承的血色](~sprites/CharSprite.java#blood) 发出十二个[飞溅粒子](~effects/Splash.java#at:13-14,at:17-29)，没有可见性判断，也不等死亡末帧。[MobSprite.onComplete](~sprites/MobSprite.java#onComplete:23-36,FADE_TIME) 等死亡动作结束才加三秒淡出，淡出后移除图和渐变对象；不能用淡出结束来触发逻辑死亡。

## Zot 的移动等的是哪一个动作

[Zot.getCloser、doAttack](~actors/mobs/Zot.java#getCloser,doAttack) 在追近目标格可见于自身视野时直接跳；攻击时先减跳跃计数，到期且相邻也改跳并返回真。[jump](~actors/mobs/Zot.java#jump:168-206) 重置计数，按分身数量和邻格情况尝试生成并推出分身；不断抽位置直到落点在自身视野内、可通行、不与敌人相邻且没有角色，没有次数上限。先调 `sprite.move(old,new)`，再调角色的 `move(new)` 更新位置和可见性、非飞行时触发格子；英雄看得见新格才有羊毛和音效，最后花移动时间。[Char.move](~actors/Char.java#move:517-529) [Mob.move](~actors/mobs/Mob.java#move:417-423)

[追击的外层](~actors/mobs/Mob.java#act:922-930,moveSprite) 在 `getCloser` 成功后还会再花移动时间，并按精灵可见且至少一端可见决定再调一次 `move` 还是只 `place`；不能把它和攻击改跳合并。普通 [CharSprite.move](~sprites/CharSprite.java#move,interruptMotion,onComplete:408-418) 从起点向终点插值，起点可见条件满足且未飞行时才可能在起点水面起波纹，位移结束清理并调用 `onMotionComplete`。而 [ZotSprite.move](~sprites/ZotSprite.java#move) 直接定位终点、播放真实 `run`、转向、置 `isMoving`；只查终点是不是水，不查飞行或可见，重复调用可能再起波纹，不会创建位移对象。

只有 `anim == run` 才走 [ZotSprite.onComplete](~sprites/ZotSprite.java#onComplete) 的同步分支：清移动标志、待机、唤醒在此精灵上等待的线程，不调用 `onMotionComplete` 或 `next`。开场副本和 `cast` 都交给 [MobSprite](~sprites/MobSprite.java#onComplete:23-28) 和 [CharSprite](~sprites/CharSprite.java#onComplete:424-444)，正常没有额外回调时它们都不会自动待机。[Actor.process](~actors/Actor.java#process:182-211) 不是一移动就停，而是下次选中该角色且精灵仍在移动时才等待；线程中断则放弃当前行动。这也意味着若别的动作替换 `run`，不能假定原动作一定收到完成通知。[MovieClip.play](^noosa/MovieClip.java#play:70-84)

## 本体发射骷髅时先炸哪里

[追击状态](~actors/mobs/Mob.java#act:914-918) 要看得见敌人、未受其魅惑并能攻击；[Zot](~actors/mobs/Zot.java#canAttack,doAttack) 检查弹道到达敌格，未改跳时调用 [Mob.doAttack](~actors/mobs/Mob.java#doAttack)。这里只查英雄能否看见攻击者 `Dungeon.visible[pos]`：

1. 看不见就直接 `attack(enemy)`、花攻击时间、返回真；即使目标格可见也不调用精灵、没有爆炸。看得见则先 `sprite.attack(enemy.pos)`，返回后才花时间并返回假。[Mob.doAttack](~actors/mobs/Mob.java#doAttack:429-441) [Zot.act](~actors/mobs/Zot.java#act:110-119) 在交回这个结果前仍计算再生并在受伤时回血。
2. [ZotSprite.attack](~sprites/ZotSprite.java#attack:67-86) 按目标与绑定角色当前格的[行列最大差是否等于一](~levels/Level.java#distance:1432-1437,adjacent:1440-1441) 分支，对角算相邻，同格不算。相邻走[单参数父方法](~sprites/CharSprite.java#attack:148-151,onComplete:426-440)，先转向再播攻击，正常完成先待机再通知角色；不是传回调的重载。
3. 非相邻先从父图层回收飞弹，传起止格、新 [Skull](~items/weapon/missiles/Skull.java#L11-L16,Skull:22-24) 和匿名回调。[MissileSprite.reset](~sprites/MissileSprite.java#reset:22-28,reset:32-66) 取图和发光，用 `SKULLWEP` 的固定朝向分支而不自旋，按世界距离除以飞行速度安排插值。接着本体播放 `cast`、转向、**当场** `explode(cell)`；[飞弹结束](~sprites/MissileSprite.java#onComplete) 先杀掉飞弹才执行[回调](~sprites/ZotSprite.java#L72-L75)，不是由施法动作结束触发攻击。
4. [Mob.onAttackComplete](~actors/mobs/Mob.java#onAttackComplete) 读取届时的 `enemy` 做[普通攻击](~actors/Char.java#attack:124-160)，有自己的命中、防御和敌人已死亡检查，不是再炸原格。再由 [Char](~actors/Char.java#onAttackComplete) 调 [Actor.next](~actors/Actor.java#next,processing)，只在自己仍是当前行动者时清空它。[行动线程](~actors/Actor.java#process:216-238) 返回假后等待场景通知，[GameScene.update](~scenes/GameScene.java#update:429-440) 在无当前行动者且英雄存活时才启动或唤醒它。

### 爆炸有三个不同的判断条件

- [起爆](~sprites/ZotSprite.java#explode:90-101) 总先尝试播放爆炸声，参数 `2` 是[双声道音量而不是次数](^noosa/audio/Sample.java#play:101-109)。只有中心在 `Dungeon.visible` 中可见才发中心粒子；这个数组在范围检查之前就读，非法中心不是静默忽略。周围是否可见不影响规则。
- 按 [PathFinder 的九个偏移](^utils/PathFinder.java#setMapSize:47-48) 从中心开始，只检查线性下标在层长内，不按行截边。每格先查 `Level.flamable`，可燃就设成余烬，连同[地形标志](~levels/Level.java#set:953-964) 一起改并[请求重绘单格](~scenes/GameScene.java#updateMap:664-667)，再查角色。[遍历结束](~sprites/ZotSprite.java#explode:98-109,explode:131-133) 只要改过地就调用一次 [Dungeon.observe](~Dungeon.java#observe:1263-1265,observe:1267-1293)，重算英雄视野、合并探索记录并[同步怪物可见性](~scenes/GameScene.java#afterObserve:692-697)。
- [Actor.findChar](~actors/Actor.java#findChar) 返回首个同格角色或空；[爆炸](~sprites/ZotSprite.java#explode:109-127) 只伤查到的英雄，不伤其他角色。深度为 `d` 时中心下限 `d+5`、旁格下限 `1`、上限均为 `10+2d`；先用[两次随机数取近似钟形分布](^utils/Random.java#NormalIntRange)，再减 `Random.Int(hero.dr())`，护甲非正时[返回零且不抽数](^utils/Random.java#Int:25-27)。只把正差交给英雄，来源是精灵本身，不是 Zot 角色；[英雄处理荆棘时](~actors/hero/Hero.java#damage:1257-1283) 因此传空攻击者，[基础伤害](~actors/Char.java#damage:268-299) 还要按来源类型检查免疫抗性、抵扣护盾和判死。

[致死检查](~sprites/ZotSprite.java#explode:118-126) 在正差判断之外。若此时英雄仍死，用物品格式和字面量 `bomb` 调 [Dungeon.fail](~Dungeon.java#fail)，写结果说明，仅当这时背包没有 Ankh 才提交失败；[Hero.die](~actors/hero/Hero.java#die:1663-1705) 可能已经消耗祝福复活道具直接复活，或移除普通道具并打开复活窗口，不能按受伤前的物品或预估伤害判定。

## 分身电击何时结束

[ZotPhase](~actors/mobs/ZotPhase.java#canAttack,doAttack:76-90,attackDelay,TIME_TO_ZAP) 用魔法弹道检查碰撞格。距离不超过一走普通怪物攻击，使用自己的短攻击间隔；更远则检查 `Level.fieldOfView` 的起点或终点，**不是**英雄的 `Dungeon.visible`。[Char.act](~actors/Char.java#act:83-86) 会把行动角色视野写入前者。任一端满足才调用 [ZotPhaseSprite.zap](~sprites/ZotPhaseSprite.java#zap:37-42)，先把绑定角色强转成实现回调的 [ZotPhase](~actors/mobs/ZotPhase.java#L25-L25)，以两个格号和该回调新建闪电加入父图层，再转向和播放 `zap`；不能给窗口那份未绑定精灵发送这条命令。

无论是否建图都立即花两单位时间，按[攻击随机值翻倍后不小于防御随机值](~actors/Char.java#hit) 判魔法命中。[命中时](~actors/mobs/ZotPhase.java#doAttack:90-117) 用 [上界不含的整数抽取](^utils/Random.java#Int:29-31)，目标站水且不飞时乘 1.5 后按整数截断，以 `LightningTrap.LIGHTNING` 为来源伤害目标，放火花并闪白；若是英雄还震屏，死亡按怪物格式报败并记日志。未中显示防御文字。未建闪电就返回真，建了则返回假，无论命中与否。

[Lightning](~effects/Lightning.java#Lightning:31-33,Lightning:47-60,DURATION,update:65-79) 创建电弧、存回调并播放声音，每帧扣画面时间，寿命等于零仍走透明度分支，小于零才移除并调用 [ZotPhase.call](~actors/mobs/ZotPhase.java#call) → `next()`。`zap` 完成不属于[普通攻击动作分支](~sprites/CharSprite.java#onComplete:424-444)，不会补伤害或自行切待机。另有[本体死亡清场](~actors/mobs/Zot.java#die:124-139)：遍历副本让分身和魔眼死亡，接着显式销毁并抹掉它们的图，不保证能看到正常淡出。

## 网页版怎样拆

以下是移植方案，不是新增玩法。按[架构边界](../../architecture/boundaries.md#目录骨架)与[等待画面的约定](../../architecture/logic-core.md#要等画面放完的地方)，规则不导入画面，不把角色实例或函数传给画面。

- `src/render/sprites/YogSprite.ts` 保留构造和死亡飞溅；`ZotPhaseSprite.ts` 保留分身动作和电弧；`ZotSprite.ts` 保留初始副本、瞬移、转向、施法和飞弹。这三个文件都在 `src/render/sprites/`，按 `look(): CharLook` 的稳定 `spriteId` 查 `src/content/` 图，不能用打包后的类名。`src/ui/` 的标题按同一外观另建实例。场景重建时重新绑定，不把帧钟和监听器存档；初始朝向由逻辑在地图绑定时用注入的随机源抽一次并随数据发送，窗口不抽。画面用帧时间推进，声音交 `src/platform/`。
- `src/logic/actors/mobs/Zot.ts` 负责在原 `sprite.attack` 的时点分支；把 `explode(cell): void` 拆到同目录 `ZotBlast.ts`，按原顺序发声音、按条件发粒子、改地并逐格通知、用逻辑随机源抽伤害、报败和观察。保留一个非角色的 `ZotSprite` 来源标识供伤害系统辨别。不能让画面是否实际绘制决定是否爆炸。`ZotPhase.ts` 负责端点视野、花时和电击结算，画面不判命中。`Yog.ts` 仍决定传送和死亡，画面收到 `place` 或 `die` 只改图。
- 逻辑发普通数据 `{kind, actorId, from, to, wait}`，用 `kind` 区分近攻、骷髅、闪电和移动。前三种要等时用 `waitFor` 保存后续，画面在对应攻击动作、飞弹或电弧结束后交 `GameInput.finish(wait)`，前两者执行 `onAttackComplete`，电弧只执行 `next`。未发攻击图的分支不建等待。移动单独按角色记录未完成编号，下次选中才挡住行动，完成只解除移动等待，不结算攻击。画面在本次调度返回后交还，动作被替换、暂停或实体已移除也只交一次；换层清除旧等待，不能让旧飞弹回调作用于新层。

## 怎样验证容易写错的地方

1. 给本体播放开场副本再播放同帧序的真跑动，分别记录 `isMoving` 与待机切换；按帧数组比较会让开场误入移动完成分支。再从干地跳到水面，检查立即定位、终点波纹和追击外层可能的第二次调用。[ZotSprite](~sprites/ZotSprite.java#ZotSprite:48-48,move,onComplete) [Mob](~actors/mobs/Mob.java#moveSprite,act:926-930)
2. 固定随机数，攻击者对英雄可见、中心不可见、英雄在可燃旁格。应有声音、无中心粒子、先改地再判英雄伤害、最后观察；飞弹未到前尚无普通攻击。反过来隐藏攻击者，普通攻击立即发生且没有爆炸。再用地图最右列作中心确认 `+1` 仍能落入下一行。[Mob.doAttack](~actors/mobs/Mob.java#doAttack) [ZotSprite](~sprites/ZotSprite.java#attack,explode)
3. 让分身击中水面非飞行目标，固定抽到奇数伤害，如 101 应传 151 而不是 151.5；改成飞行则传 101。两端都不在行动视野时仍结算，不等电弧；有电弧但未命中仍要等，寿命刚好为零还不能交还。[ZotPhase.doAttack](~actors/mobs/ZotPhase.java#doAttack:84-117) [Lightning.update](~effects/Lightning.java#update:65-79)
4. 对 Yog 构造二十次寻格失败、怪物不足五只的情况，检查没有 `place(-1)`，同时保留后续生成调用可能越界的事实。JavaScript 负下标只会读到 `undefined`，应显式检查并暴露与 Java 相同的失败，不能悄悄跳过。[Yog.damage](~actors/mobs/Yog.java#damage:118-137) [Eye.spawnAroundChance](~actors/mobs/Eye.java#spawnAroundChance)
