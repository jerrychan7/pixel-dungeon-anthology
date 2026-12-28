# 简单发芽的怪物精灵：攻击在哪一刻结算，外观从哪里取

**动画播完、特效到达和怪物造成伤害是三件事。** [魔眼](M/MagicEye.java#doAttack,attack)等攻击动作完成，结算后才可能[画光束](S/MagicEyeSprite.java#onComplete)；[束缚之拳](S/PinningFistSprite.java#onComplete)动作完成才发弹，等弹到才结算；[雷塔](M/LitTower.java#zapAll)即使不画闪电也会当场伤害英雄。

## 哪些实例代表地牢里的角色

[Mob.sprite()](M/Mob.java#spriteClass,L147-L154)按类无参新建，捕获 Exception 后返回空值，不是读取同名字段；[场景](G/scenes/GameScene.java#L547-L552)直接写可见性、加入组再绑定，没有空值兜底。[CharSprite](S/CharSprite.java#CharSprite,link,worldToCamera,turnTo)构造时把自己设为动画监听者，绑定才双向记录角色、按当前地图宽度将脚底置于格子底边中心、在地图长度范围抽一格决定左右朝向（同列不变），再同步角色状态；[MobSprite](S/MobSprite.java#update)每帧从绑定对象判断睡眠，允许未绑定。

[怪物信息窗](G/windows/WndInfoMob.java#L15-L28,L39-L54)先建标题再取描述，标题另造精灵，不做地牢绑定；[任务窗口](G/windows/WndQuest.java#WndQuest)也向任务给予者要新实例。[睡眠分支](M/Mob.java#L282-L286)写的同样是方法调用，改状态后对另造的对象调用 [showSleep](S/CharSprite.java#showSleep)，再推迟行动，不能简化成对原绑定对象操作。

- [鼠王](M/npcs/RatKing.java#L18,description)与[巢穴鼠王](M/npcs/RatKingDen.java#L15,description)都读绑定的 [RatKingSprite.festive](S/RatKingSprite.java#RatKingSprite,festive)，用鼠王的两条描述择一。每次构造独立抽 `Random.Int(5)`，为零才把待机、跑动和两个单帧动作的图号整体平移；新标题与原角色可能穿得不同，描述不跟着标题重抽。改字段本身不会重建构造时已选定的帧。[选帧](S/RatKingSprite.java#L15-L36)
- [镜像](M/npcs/MirrorImage.java#L26,L32-L61,L115-L120)复制并存取英雄的甲阶，而 [MirrorSprite](S/MirrorSprite.java#MirrorSprite,FRAME_WIDTH,FRAME_HEIGHT,updateArmor)构造取当前英雄职业贴图，先按零阶建待机、跑动、单帧死亡和攻击，更新尾部和构造尾部都请求待机。[镜像工厂](M/npcs/MirrorImage.java#L115-L120)对新实例再套自身甲阶（即使未绑定也如此，父工厂返回空会失败）；[link](S/MirrorSprite.java#link)先做父绑定，强转 MirrorImage 后再按同一字段重建，不能只在绑定时更新。[HeroSprite.tiers](S/HeroSprite.java#tiers)缓存的是按盗贼贴图整行切的区域，按阶取行再按镜像宽高[切帧](N/TextureFilm.java#L54-L89)，并不是把贴图换成盗贼；越界无行不能默选零阶。[镜像攻击处理](M/npcs/MirrorImage.java#attackProc)还会自行销毁角色并播放死亡。
- [鼠](M/Rat.java#L24)与[鼠首领](M/RatBoss.java#L19)分别用 [RatSprite](S/RatSprite.java#RatSprite)、[RatBossSprite](S/RatBossSprite.java#RatBossSprite)，图源不同，待机长停、跑动循环、攻击回到起始图、独立死亡的排列相同。[地表场景](G/scenes/SurfaceScene.java#L117-L128,L298-L310)还直接派生前者：点天空让未绑定的宠物播跑动，收到跑动完成就待机，不转发父完成处理，也没有角色跳跃位移。
- [任务中的奥提鲁克](M/npcs/OtilukeNPC.java#L25,L125-L130)用 [OtilukeNPCSprite](S/OtilukeNPCSprite.java#OtilukeNPCSprite)，长待机，跑动和死亡只显示初始图，没建攻击动画；[非玩家角色基类](M/npcs/NPC.java#L19)初态被动。这与下面能施法的石像不是同一套动作。

## 怎样从播帧回到回合

[切图](N/TextureFilm.java#L34-L52)按整行整列从零编号，边上不足一格不计；[Animation](N/MovieClip.java#L93-L113)按图号顺序取矩形，重复图号仍占时间，克隆保留循环方式、共用矩形数组但产生不同的动画对象。[播放](N/MovieClip.java#L66-L85)默认不强制，同一个仍在循环或未完成的动作不重启；否则清游标、完成标记和计时，非空才贴首帧。传空也会清当前动作，不能凭空生成完成通知。

[逐帧更新](N/MovieClip.java#L25-L64)在未暂停且动作有效、延迟为正、循环或未完成时累加 `Game.elapsed`，严格超过帧间隔才走一步，可连走多步；越过尾帧时循环动作先绕回，两类都会置完成并通知。监听者可以当场切换动作、清计时或置空；若非循环动作未切走，同一次长帧内仍可能多次通知，完成标记挡的是下次进入。[角色更新](S/CharSprite.java#L255-L264,L315-L322)还有反例：麻痹或冻结暂停时，即使没推进帧也把当前动作交给监听者，不能用暂停计时替代整个更新。

[移动](M/Mob.java#moveSprite)在精灵可见且起终至少一格在视野内时走[转向、跑动与位置插值](S/CharSprite.java#move)，可见且非飞行从水中出发另起涟漪；否则直接放到目标格。[插值完成](S/CharSprite.java#L408-L420)清移动标志、移除插值器、回报角色并唤醒等待者；[调度](G/actors/Actor.java#L182-L212)在该角色行动前等移动，不是等跑动循环结束。

[追击判定与默认攻击](M/Mob.java#L914-L919,doAttack,onAttackComplete)在敌人在视野、未被其魅惑且能攻击时进入：只查攻击者自身的 `Dungeon.visible`，可见向精灵传敌人格，隐藏则立即 `attack(enemy)`，两者随后都花攻击间隔，返回值是不可见才为真。[精灵的单参数入口](S/CharSprite.java#L148-L157)转向并播攻击，双参数重载自行保存回调并播放，没有转调单参数的子类覆盖。

[动画完成](S/CharSprite.java#L424-L444)优先调用已有回调，调用后再清，不走普通分支；否则按对象身份认攻击或操作，先待机再通知角色。[怪物完成攻击](M/Mob.java#onAttackComplete)对届时的 enemy 调用实际攻击，再由[角色](G/actors/Char.java#onAttackComplete)调用 [next](G/actors/Actor.java#next,process)，仅当前行动者本人能清 current。行动返回假时处理线程会停下来；[场景更新](G/scenes/GameScene.java#L429-L440)在没有当前行动者且英雄活着时启动或唤醒线程，不是 `next` 递归发下一回合。

### 哪些动作仍走普通攻击完成

- [国王](M/King.java#L45,canAttack,attack)用 [KingSprite](S/KingSprite.java#KingSprite)的长停顿待机、连续跑步和独立攻击、死亡；同一攻击动作完成时若仍能在指定台座召唤就召唤而不普攻，否则敌人占台可切换下次台座再普攻。[Kupua](M/Kupua.java#L24)的 [KupuaSprite](S/KupuaSprite.java#KupuaSprite)跑动从待机图开始、攻击末图重复，不可把重复图压成一步提前通知。
- [僧侣](M/Monk.java#L27)与 [Oni](M/Oni.java#L18)的 [MonkSprite](S/MonkSprite.java#MonkSprite,kick,attack,onComplete)、[OniSprite](S/OniSprite.java#OniSprite,kick,attack,onComplete)各用自己的贴图，都先普通起手，再取一次随机浮点数，严格小于一半才改播更短的踢击。完成把 kick 映成 attack 交给父类，其他原样转发；隐藏时默认路径不进入这次抽取。
- [感染之拳](M/Yog.java#L463-L469,L505-L519)命中处理可能施毒并逃跑，自己行动先放毒气；[InfectingFistSprite](S/InfectingFistSprite.java#InfectingFistSprite,FALL_SPEED,attack,onComplete)仅在普通起手后赋向上初速及其四倍大小的向下加速度，单帧攻击完成先交父类，再清速度和加速度、按角色当前格复位、震主镜头，不靠落地判命中。
- [食人鱼](M/Piranha.java#L26)的 [PiranhaSprite](S/PiranhaSprite.java#PiranhaSprite,onComplete)待机和游动同图不同速，攻击完成也先交父类，再按自身当前格请求[回收并重置涟漪](G/scenes/GameScene.java#ripple)，此处不再检查水、命中或可见性。

### 光束不是投射物

[魔眼](M/MagicEye.java#L37,canAttack,doAttack,attack)、[两代毁灭者](M/MrDestructo.java#L33,canAttack,doAttack,attack)及其[升级型](M/MrDestructo2dot0.java#L33,canAttack,doAttack,attack)、[Zot 球](M/OrbOfZotMob.java#L33,canAttack,doAttack,attack)均用遇地形停止的路径检查敌人格是否在起点后至碰撞格这段，攻击先耗时，再从起点到碰撞点查任意格可见才传碰撞格给精灵并返回假，否则直接攻击并返回真。[subPath](G/mechanics/Ballistica.java#subPath)包含右端，截到路径尾，截取异常给空列表，不能把空段当作能打。

[MagicEyeSprite](S/MagicEyeSprite.java#MagicEyeSprite,attackPos,attack,onComplete)用单独的眼部帧序，[MrDestructoSprite](S/MrDestructoSprite.java#MrDestructoSprite,attackPos,attack,onComplete)、[升级型](S/MrDestructo2dot0Sprite.java#MrDestructo2dot0Sprite,attackPos,attack,onComplete)和 [OrbOfZotSprite](S/OrbOfZotSprite.java#OrbOfZotSprite,attackPos,attack,onComplete)各换贴图但共用一种帧排列。四者都先记传入格再调父攻击，完成先交父类；是攻击且此时自身格或记下的格可见才从精灵中心向该格中心加死亡射线，只有中段可见时可以等了动画、造成伤害却不画线。[射线端点检查](S/MagicEyeSprite.java#L43-L51)

实际攻击逐格找人，跳空，分别做魔法命中；未中显示防御语，命中对可见受害者闪光并迸紫粒，英雄死亡记失败。[魔眼](M/MagicEye.java#attack)直接伤害，[初代](M/MrDestructo.java#attack)和[升级型](M/MrDestructo2dot0.java#attack)按不同深度区间伤人，[球](M/OrbOfZotMob.java#attack)另用固定区间，后三者每次命中还喊话并自伤，不能等画线后才扣血。反例是[地衣](M/Lichen.java#L19-L30,attackProc,chooseEnemy)：也用初代精灵，却走[默认相邻判定](M/Mob.java#canAttack,doAttack)，攻击处理附加缠绕，不能由画出的射线推导穿透伤害。

### 哪些要等特效

[束缚之拳](M/Yog.java#L559-L564,L600-L602,L614-L647)检查魔法弹能否到敌人格，沿用默认起手。[PinningFistSprite](S/PinningFistSprite.java#PinningFistSprite,posToShoot,attack,onComplete,call)记格后播多帧攻击，非攻击完成才转父类；攻击完成先放施法声，从当前格向所记格发力场弹，立即请求待机，弹到的匿名回调才通知角色攻击完成。[实际攻击](M/Yog.java#L614-L647)此时再判相邻，相邻走父攻击，否则另花一份攻击间隔（叠加[起手耗时](M/Mob.java#doAttack)），魔法命中才伤害、可能定身、溅血闪光并检查英雄死亡，未中只示防御语；隐藏直接结算也保留两次耗时。

[石像奥提鲁克](M/Otiluke.java#L45,canAttack,doAttack)相邻走默认攻击，远程看 `Level.fieldOfView` 两端，任一可见才向敌人格施法并返回假，否则直接结算返回真。[OtilukeSprite](S/OtilukeSprite.java#OtilukeSprite,zap,call,onComplete)把攻击克隆为独立施法动作，转向播放后立即发暗影弹再放声；施法动作完成先待机再交父类，不在此结算。弹到才强转调用 [onZapComplete](M/Otiluke.java#zap,onZapComplete,call)，先执行与隐藏路径相同的耗时及命中判定（英雄可能先虚弱，再受伤并判死亡；未中示防御语），再 next，不能错用仅 next 的 call。

[两种飞弹](G/effects/MagicMissile.java#reset,force,shadow,L171-L182)都从组回收，取格中心距离除以速度作飞行时间，按帧推进，开启且余时减到非正才先关再回调。与之相反，[雷塔](M/LitTower.java#L37,act,checkOtiluke,doAttack,zapAll,call)行动时英雄活着、距离不足五且层中有奥提鲁克才向英雄格放电，之后仍处理脚下物品并返回父行动结果，自己的普通 doAttack 只返回假。喊话抽伤害后两端任一在 `Level.fieldOfView` 才请求闪电，但无论是否请求，随即伤英雄、迸火花、闪光并震屏。[LitTowerSprite](S/LitTowerSprite.java#LitTowerSprite,zap)用同一张静止图循环，移动、死亡、攻击与施法都是独立克隆；先添加[闪电](G/effects/Lightning.java#L31-L33,L48-L74)再转向播放，闪电构造出声，寿命严格小于零移除后才调塔的 call 尝试 next，并非等循环动作结束才算伤害。

## 血色、死亡和毒胶怪的额外动作

[普通命中](G/actors/Char.java#L158-L185)向受害者传攻击者中心与有效伤害；[bloodBurstA](S/CharSprite.java#bloodBurstA,blood)只在可见时按伤害占生命上限的比例开方、封顶并转整数，用虚方法取色，[流血](G/actors/buffs/Bleeding.java#L50-L59)也在可见时取色但方向不同。[Splash](G/effects/Splash.java#L17-L46)数量非正直接返回。[角色死亡](G/actors/Char.java#L305-L310)与[画面消失](S/CharSprite.java#die,idle)不同步：播死亡后待机不会抢掉它，[父精灵](S/MobSprite.java#onComplete)等死亡完成再淡出移除；[坠落](G/levels/features/Chasm.java#mobFall)传空死因后另调 [fall](S/MobSprite.java#fall)，随机转向旋转并缩小至移除。

- [拟态怪](M/Mimic.java#L35)与[怪物箱](M/MonsterBox.java#L33)分别用 [MimicSprite](S/MimicSprite.java#MimicSprite,blood)与 [MonsterBoxSprite](S/MonsterBoxSprite.java#MonsterBoxSprite,blood)，贴图不同，跑动往复、攻击从闭合图开始，返回同一金褐色。
- [幼虫](M/Yog.java#L685-L690)的 [LarvaSprite](S/LarvaSprite.java#LarvaSprite,blood,die)先以自身中心和黄绿色喷溅，不在此判断可见，再走单帧死亡；[苔藓骷髅](M/MossySkeleton.java#L29)的 [MossySkeletonSprite](S/MossySkeletonSprite.java#MossySkeletonSprite,blood,die)返回灰色，先播父死亡，只有 `Dungeon.visible[ch.pos]` 才喷骨屑。
- [毒胶怪](M/PoisonGoo.java#L51,act,attackProc)水中用治疗粒子，攻击处理施毒并逃跑；[PoisonGooSprite](S/PoisonGooSprite.java#PoisonGooSprite,blood,play)返回黑色，带强制参数的播放照转给父类。除常规动作外，[pump 与 pumpUp](S/PoisonGooSprite.java#pump,pumpUp)循环蓄力，[同名字段与方法](S/PoisonGooSprite.java#pumpAttack:15-15,pumpAttack:49-51,onComplete)播带额外尾帧的单次蓄力攻击；完成先交父类，仅此动作另待机并通知攻击完成。
- [内嵌 GooParticle](S/PoisonGooSprite.java#GooParticle,FACTORY,emit,reset)构造设黑色、寿命和向下加速度，工厂忽略序号，回收后复活、复位坐标、余寿和大小，依次抽负角度用的幅度和速率，重设速度。[更新](S/PoisonGooSprite.java#update)先让[父粒子](N/particles/PixelParticle.java#L7-L47)扣时间并收缩，再按剩余比例从透明升至半程全显，后半保持。核对[本怪物的行动](M/PoisonGoo.java#act,attackProc)与[播放覆盖](S/PoisonGooSprite.java#play)未见接入上述蓄力或工厂，不能依据[另一种胶怪](M/Goo.java#doAttack)的同名动作补触发。

## 网页版放在哪里、怎么验证

以下是移植建议，不预先决定别的变体能否共用。

- `src/content/` 放贴图键、切格尺寸和各动作的帧号、帧率、循环配置；`src/render/sprites/` 由工厂按稳定键创建新对象。King、Kupua、Rat、RatBoss、OtilukeNPC 用普通怪物播放器；Mimic 和 MonsterBox 再给血色。其余按 Java 精灵同名文件放行为：Monk 与 Oni 可共用踢击实现，MagicEye、两代 MrDestructo、OrbOfZot 可共用记格画线实现，但每个实例单独保留目标和动画对象。InfectingFist、Piranha、Larva、MossySkeleton 分别保留父操作前后的附加效果；PinningFist、Otiluke、LitTower 直接在各自文件接 `src/render/effects/` 的完成通知。PoisonGoo 的粒子和工厂留同文件，动画字段改名区分同名方法。Mirror 按传入职业与甲阶重切，RatKing 每次构造保留抽到的外观。合并或拆开都在文件头标明对应方法。
- `src/logic/actors/mobs/` 保存角色、敌人、甲阶、弹道和耗时；不导入精灵。逻辑声明动作通知，界面装配实现，参数含角色标识、动作种类、目标格和需要时的完成函数；普通攻击完成调用角色公开入口，法弹和闪电各按上文时点回报，不用一个统一延时。头部图像与地表宠物由 `src/ui/` 请求未绑定的画面实例，鼠王描述由界面根据绑定外观挑文本，不让规则读图。依赖只取逻辑公开数据，类型用 `import type`，底层不反向导入子类。场景时钟推进画面，音效交平台；随机由注入的服务按原调用点提供，测试时记录抽取顺序。读档恢复镜像字段后再创建精灵，不把临时标题的随机外观写入存档。
- 用相同图号不同身份的[施法克隆](S/OtilukeSprite.java#L26-L30)试短程弹先到和长程动作先完；两种都只在弹到结算。把 [MovieClip](N/MovieClip.java#updateAnimation) 累计值设成恰等延迟、略超和跨多个周期，检查严格比较、回调内切动作以及循环通知；暂停时单测[角色补发](S/CharSprite.java#L315-L322)。不要用帧数组相等判动作，也不要把每一轮循环都绑定为攻击完成。
- 在地图第二行非首列放[镜像](S/CharSprite.java#worldToCamera)，行号用 `Math.trunc(cell / width)`，否则脚底会下沉；读档后英雄换甲，镜像标题与地牢应仍取[保存的阶](M/npcs/MirrorImage.java#L40-L60,L115-L120)。给[鼠王](S/RatKingSprite.java#festive,L15-L25)连续喂零和非零，确认标题换装不会改变已绑定描述。给两端不可见而中间可见的[魔眼](M/MagicEye.java#doAttack,attack)安排两名路径目标，核对等待、逐格判定与不画线并存；再换成[地衣](M/Lichen.java#L24,attackProc)，即使画线也不能穿透。
