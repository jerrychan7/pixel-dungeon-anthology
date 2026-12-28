# 宝箱怪、雕像与会远攻、撤退或改变伤害的怪物

开箱失败不一定留下箱子，命中也不一定马上扣血。要判断下一步，先看谁发起动作，再看它是在父类结算之前、之后，还是在画面回调里修改状态。[开箱](items/Heap#L148-L181) [普通攻击](Mob#L429-L448) [紫龙远攻](AdultDragonViolet#doAttack,onZapComplete)

## 从生成到行动

- 普通房间用当前深度抽怪，先构造再选格；有怪或不可通行就没放成。同一房间的首次成功会标为原生，追加的第二只没有这句赋值。召唤陷阱用同一工厂，但先设游荡、延迟登记，再在选定格出现。[房间](levels/RegularLevel#L205-L225) [陷阱](levels/traps/SummoningTrap#L63-L74)
- [怪物表](Bestiary#L124-L181)按权重在洞穴选到 Spinner、Elemental，城市选到 Elemental、Golem，深处选到 Scorpio；[另一组深度](Bestiary#L230-L255)只在 Kupua、Gullin 间选。普通 `mob` 不变种，`mutable` 多抽一次，选中 Scorpio 且抽中变种才换成 Acidic；反射构造异常返回空，抽类型在捕获之外。[两个入口](Bestiary#mob,mutable) [加权抽样](~utils/Random#L41-L60)
- 一般关卡补怪用 `mutable`，检查清层或浅层条件及数量后，先写游荡、分配位置，英雄存活且位置有效、距离够远才加入场景；与普通房间一样，写字段前没判工厂是否返回空。[补怪](levels/Level#L527-L542) [初次布置](levels/RegularLevel#L207-L214) 特殊关卡也传当前深度，不是传编号给某只怪的构造器，例如[战场](levels/BattleLevel#L197-L217)、[渔场](levels/FishingLevel#L199-L228)、[田地](levels/FieldLevel#L179-L199)、[虫群关](levels/InfestBossLevel#L336-L356)、[宝库](levels/VaultLevel#L202-L222)。
- 普通怪的行动先把自己的视野写进 `Level.fieldOfView`，清警觉；麻痹则清 `enemySeen`、耗一拍返回真。否则选敌：恐惧来源优先；丢失目标时，狂乱先随机选可见敌对怪、再选友军、最后英雄，通常则在可见友军和英雄间选最近、等距偏向英雄。[刷新](actors/Char#L84-L86) [分派](Mob#L157-L185) [选敌](Mob#chooseEnemy)
- 追猎时把「存在、存活、在视野内且没隐身」写入 `enemySeen`；看得见、没被对方魅惑、能打才进攻击。否则看得见就更新目标格，有目标才尝试靠近；成功走一步耗速度的倒数，移动或直接放置精灵都返回真；失败耗一拍、改游荡并随机选目的地。[判定](Mob#L183-L185) [追猎](Mob#L914-L940) [移动](Mob#moveSprite) [默认只打邻格](Mob#canAttack)

### 命中和恢复调度

[普通攻击](Mob#doAttack,onAttackComplete)只查 `Dungeon.visible` 的攻击者格。不可见立即打，再花攻击延迟并返回真；可见先播动作，也花延迟但返回假，通常由[精灵攻击完成](sprites/CharSprite#L423-L444)调用怪物，此时才打当前 `enemy`，随后[角色完成攻击](actors/Char#L539-L541)调用 `next`。它只在自己仍是当前行动者时清空当前项；[调度器](actors/Actor#L148-L156,L186-L237)遇假会暂停，返回真也可能因英雄死亡而停；[场景更新](scenes/GameScene#L411-L442)在没有当前行动者且英雄活着时启动或唤醒处理线程。不能把表示是否继续的布尔值解释成命中与否。

[命中](actors/Char#L210-L214)比较两边的随机攻防值，魔法加倍的是攻击抽值，平手命中；[怪物防御](Mob#L451-L464)没见敌人或麻痹时为零，其他时候还受英雄精准戒指影响。[普通打击](actors/Char#L124-L160)命中后通常先在零到对方减伤上限间含端点抽取（狙击手远程例外），再掷伤、相减保底零；零也照样调用攻击方 `attackProc`、防御方 `defenseProc`。若此时目标已死，不再扣第二次；否则以攻击者本身为来源扣血。未中时可见战斗取防御语，[未命中分支](actors/Char#L196-L207)与[查看怪物时取说明](windows/WndInfoMob#L20-L28)是不同的文字入口。

六种按表生成的怪物有个共同陷阱：[调整量](Mob#adj)的 `switch` 没有 `break`，传零和一最后都落到默认值一。下文的「调整」都指这个结果，不按深度另算。构造时生命值的随机项、攻击时伤害的随机项是两次独立调用；[NormalIntRange](~utils/Random#L25-L39)用两次随机数之和，区间含上界，不是一次均匀抽样。

### 状态和伤害如何被拦截

[附着](actors/buffs/Buff#L23-L33)按具体类查免疫，拒绝便不调 `add`；否则设目标、调用 `add`，再以是否真的进入集合判成功。[affect 与 prolong](actors/buffs/Buff#L58-L96)复用已有对象或新建；新建时忽略附着的布尔结果，异常才返回空，后续链式调用没有统一判空。延长是[把到期时间至少推到当前时刻加时长](actors/Actor#L34-L38)，不是累加。[怪物接收状态](Mob#L272-L287)还会因狂乱、恐惧、睡眠分别转入追猎、逃跑、睡眠，睡眠还会推迟行动。

[怪物受伤](Mob#L519-L530)先处理恐惧恢复，睡眠转游荡并置警觉；[角色受伤](actors/Char#L256-L300)才检查是否还活着、移除冻结和魔法睡眠，按来源对象的实际类先判免疫归零，否则命中抗性就在零到原伤间重抽，再判麻痹解除、扣盾和生命，生命不正走死亡。传空来源在活体取类时会出错；减为零不撤销前面的状态变化。下文各类返回自己的静态集合，不复制，也不要把 `instanceof` 和这里的精确类相等混用。

亡灵与邪恶是另一组属性。非友方亡灵受[输血法杖](items/wands/WandOfTransfusion#L59-L81)按当前生命计算的伤害而非友方治疗，[棱光法杖](items/wands/WandOfPrismaticLight#L54-L70)对亡灵放大伤害再转整数；[叉勺](items/weapon/melee/Spork#L44-L49)和[皇家叉勺](items/weapon/melee/RoyalSpork#L25-L29)对邪恶目标另以武器为来源结算一笔，不等于让整次普攻绕过防护。

### 死亡、奖励和重置

[角色死亡](actors/Char#L302-L310)先动态调用 `destroy` 再播放死亡；[怪物销毁](Mob#L532-L555)经父类把生命置零、[移出行动和角色集合及编号表](actors/Actor#L272-L283)，再从关卡移除。英雄存活才统计敌对击杀，正经验先给英雄，随后查到宠物也给同额；此处没有拿 `maxLvl` 限制经验。[怪物死亡余下步骤](Mob#L557-L595)还处理露珠状态和清层：未清层、原生、没有剩余的原生非店主怪、深度在指定范围且非首领层时才置清层、通知并计算剩余步数。

[普通掉落](Mob#L597-L644)先按盗贼臂章超过门槛的等级修正概率，有无副掉落时主项增幅和上限不同；主项抽中才调 `createLoot`，没抽中才另抽副项，主项返回空也不补抽。父类[主项](Mob#createLoot)和[副项](Mob#createLootOther)自己负责生成和交付，本文的非金币、非露珠实物在开启自动拾取时交给英雄，否则落在死亡格；外层只对返回的几种露珠另行落地。随后刷新快捷栏，英雄存活且死亡格不可见才发死亡提示。[自动拾取](items/Item#L194-L202)关闭时按传入格掉落，开启而拾取失败时改落英雄格；[普通物品拾取成功](items/Item#L91-L105)在自动模式仍调用零耗时的 `spendAndNext`。

[关卡重置](levels/Level#L379-L388)遍历副本，删除 `reset()` 返回假的怪物再创建一批；[默认返回假](Mob#L798-L800)，下文的箱怪和雕像返回真，改状态但不会因此重新构造。

## 宝箱变成怪物时，谁还持有里面的物品

### 四个入口，四种后果

[普通房间](levels/RegularLevel#L297-L316)把随机物品落地后才写堆类型；抽到拟态分支也要深度大于一才标 `MIMIC`，此时没有行动者。[两种箱怪](Mimic#L29-L43)都用本类名称和精灵并带亡灵属性，[MonsterBox](MonsterBox#L27-L42)还带邪恶。后者的[堆类型与开箱代码](items/Heap#L73-L75,L141-L155)、[每回合召唤](MonsterBox#L81-L88)和[出生时扎根](MonsterBox#L140-L156)都在注释里；没有查到实际调用它的 `spawnAt` 的入口，不能把下列调用分一半给它。

1. [直接打开](items/Heap#L148-L155,L176-L181)：以堆位置和原物品表生成 Mimic。成功提示并销毁堆；失败先改为普通箱，随后因类型已不是拟态，立即变成散堆并重连精灵、播落下，不必再开一次。
2. [火烧](items/Heap#L241-L252)：成功才重新点燃新怪、放火星、销毁堆；失败保留拟态，非散堆直接返回。
3. [冰冻](items/Heap#L528-L540)：成功才按该怪冻结时长乘随机因子延长冻结，再销毁堆；失败同样保留。这里延长的是新怪身上的状态，不是给怪物背包里的每件东西调用冻结。
4. [狂怒卷轴](items/scrolls/ScrollOfRage#L27-L47)先遍历原怪物副本呼唤，视野内还给狂乱；再遍历[按索引复制出来的堆列表](~utils/SparseArray#L18-L25)，不要求堆可见。成功就[呼唤新怪](Mob#L802-L810)到使用者格，已追猎的不改游荡，再销毁堆；失败无处理，新怪也不补前一轮的狂乱。

另有[爆炸](items/Heap#L318-L326)直接把拟态变散堆就返回，不走出生、死亡或额外奖励；[召唤陷阱对堆的调用](levels/traps/SummoningTrap#L70-L73)也只作用于[散堆中的蛋](items/Heap#L500-L511)。

### 先把人推走，再登记怪物

[两份生成逻辑](Mimic#L109-L149)与[MonsterBox 的对应段](MonsterBox#L113-L156)都先用[角色当前坐标](actors/Actor#L285-L291)找占据者。无人则跳过推挤；有人才按八邻偏移收集可通行或可避让且无人的格，空集直接返回空，不耗奖励随机数。否则随机选一格，以负延迟加入推挤，立刻改被推对象的位置；怪物走[怪物踩格](levels/Level#L1235-L1255)，非怪物走[一般踩格](levels/Level#L1059-L1085)，例如非飞行怪或英雄可能当场触发掉坑。返回后不重查占位、存活或原堆是否已变。

推挤不是出生的前置动画：[Pushing](effects/Pushing#L29-L45,L66-L88)有精灵才建效果，行动时先移除自己，尚有同时到期的推挤则返回真，否则返回假，由效果到终点时调用 `next`；无精灵或没有父容器时不能假定有更新回调。[延迟登记](actors/Actor#L246-L270)按当前时间加延迟累入对象时间，角色同时进坐标查询集合。[场景加入怪物](scenes/GameScene#L615-L619)依次加入关卡、延迟登记、连接精灵，不是等延迟结束才占格。

[拟态](Mimic#L136-L172)与[另一种箱怪](MonsterBox#L140-L156)都浅复制输入列表，用当前深度调整后补满生命、占原格、设追猎，延后一拍加入并转向英雄；只在英雄可见时放星和声音。[销毁原堆](items/Heap#L741-L747)会移除映射、清列表，所以不能直接共享列表。只有 Mimic 在登记后再抽一次额外奖励：两个结果生成随机金币，余下分别直接随机护甲、武器，或按类别抽戒指、法杖，非金币立即鉴定。类别入口还会修改类别概率；[生成器](items/Generator#L385-L408,L423-L474)异常可返回空，链式鉴定没有兜底，此时怪物可能已经登记，不能自动回滚或重抽。

### 等级、存档和死亡

[拟态的计算](Mimic#adjustStats,attackSkill,damageRoll,attackProc)和[另一种箱怪的计算](MonsterBox#adjustStats,attackSkill,damageRoll)都记下等级，以等级加常数决定命中，传空目标也合法；防御取命中整除二，经验在等级减一后先乘再整除，标为已见敌。生命上限按等级加三分别乘五和四，伤害按上限的十分之一到四分之一作整数范围抽样；调整函数本身不回满。拟态攻击附加处理只是[原样转交父类](actors/Char#L236-L238)。

- [拟态存取](Mimic#level,items,LEVEL,ITEMS,storeInBundle,restoreFromBundle)与[另一种箱怪存取](MonsterBox#level,items,LEVEL,ITEMS,storeInBundle,restoreFromBundle)都先写父类，再写 `items` 和 `level`。读时拟态先重建物品表、调数值，最后读父类，所以保存的生命上限和已见敌标志胜出；另一种先读父类再重建表、调数值，重算上限、强制已见敌，却不重写已读的当前生命。[角色还原位置、生命、盾和状态](actors/Char#L107-L122) [怪物还原行为和目标](Mob#L122-L145)
- 列表字段未初始化时不是空数组。[容器写集合](~utils/Bundle#L337-L350)要求可遍历且元素非空；[读取](~utils/Bundle#L85-L104,L175-L189)缺键得到空列表，遇格式异常可只保留前缀，单个对象构造或还原失败可留下空元素，箱怪不做过滤。
- [拟态的死亡和重置](Mimic#die,reset)与[另一种箱怪](MonsterBox#die,reset)都先完成父类死亡，列表非空引用时逐件按原顺序交给关卡并播落下，不经自动拾取；[关卡掉落](levels/Level#L978-L1028)遇炼金地形可能换格、遇锁箱等可递归改投邻格，新堆遇坑会登记坠落，通常还要以空角色踩格。重置只改游荡并保留怪物。
- 两者都返回只含灵能冲击卷轴的免疫集合；[卷轴用自身为伤害源](items/scrolls/ScrollOfPsionicBlast#L36-L46)，所以可免掉该笔伤害。说明都按自身取本地化文本。[拟态](Mimic#IMMUNITIES,immunities,description,L175-L179) [另一种箱怪](MonsterBox#IMMUNITIES,immunities,description,L159-L163)

## 雕像被唤醒前后用的是同一把武器

[雕像房](levels/rooms/special/StatueRoom#L19-L56)锁门、安排本层铁钥匙，按门方向在对面画一排雕像地形，另外把一个真正的怪物放在这排前方，按本关宽度换算坐标。[雕像初始化](Statue#L23-L33)设置名称、精灵、按深度算的经验和被动状态；[构造](Statue#Statue:35-47)反复从武器类别抽，直到是非负等级的近战武器，不因诅咒标志而单独拒绝。空值也会因不是近战而重试；每次走[类别生成](items/Generator#L385-L408)都影响类别概率。选中后鉴定，再赋随机附魔，然后按深度设生命和防御。

[行动](Statue#act)每次先在英雄可见时登记日志，再走父类；[被动行为](Mob#L987-L992)清已见敌，耗一拍返回真。[呼唤](Statue#beckon)为空操作，不写目标，无论传入[警报格](levels/traps/AlarmTrap#L22-L22)、[敌人格](BrownBat#L85-L85)还是[英雄格](Tower#L76-L76)；[狂怒卷轴](items/scrolls/ScrollOfRage#L29-L34)另加的狂乱仍可经[状态入口](Mob#L272-L287)转追猎。[受伤](Statue#damage)只要仍被动就先转追猎再交父类，即使传零；普通[仇恨更新](Mob#L482-L496)本身不会让被动怪追猎。

[攻击数值和触发](Statue#damageRoll,attackSkill,attackDelay,dr,attackProc)直接用武器最小最大值掷伤，当前深度加常数乘精准系数后向零截断，攻击间隔读武器延迟，减伤上限读当前深度；命中后以雕像、敌人和已减免的伤害调用武器 `proc`，保留[附魔等副作用](items/weapon/Weapon#L64-L76)，返回原伤害。[说明](Statue#description)把武器名填进文字。其[共享集合](Statue#RESISTANCES,IMMUNITIES,resistances,immunities,L138-L143)抗毒气、中毒、死亡附魔，免疫吸血附魔；但[吸血的普通武器分支](items/weapon/enchantments/Leech#L26-L51)直接给攻击方加血，不拿附魔当伤害源，不能据免疫集合禁止回血。

[存取](Statue#weapon,WEAPON,storeInBundle,restoreFromBundle)先处理父类，再以 `weapon` 保存或覆盖武器；[容器](~utils/Bundle#L85-L108)先调用无参构造，故读档仍消耗抽武器、附魔的随机数，缺失武器也不能保留构造出的替代品。[死亡](Statue#die,destroy,reset)先把同一武器交自动拾取，再调父类死亡；动态调用销毁时先移除日志再清怪。单独销毁不送武器，重置只转被动、返回真。[日志](Journal#L80-L101)按特征和当前深度去重而非按怪物编号，多只雕像共用记录，移除一只可使记录消失，另一只可见时行动才会再登记。

## 紫龙和蝎子都查弹道，但只有一方等待毒弹

[魔法弹道](mechanics/Ballistica#L21-L38,L77-L111)会被人物和地形挡住，不因经过指定终点就停止，取首次碰撞；撞进不可通行且不可避让的格子会先记前一格，没有碰撞才用路径末格。两种怪都要求碰撞格等于敌人格，因此可见不等于能隔着另一只怪攻击。[紫龙](AdultDragonViolet#canAttack) [蝎子](Scorpio#canAttack)

### 紫龙

[AdultDragonViolet](AdultDragonViolet#L21-L37)设独立名称、精灵、加快的基础速度和固定生命、防御、经验；`timeToJump` 由 `JUMP_DELAY` 初始化，此类没有据此递减或起跳的分支。[攻击与防御](AdultDragonViolet#damageRoll,attackSkill,dr)用固定区间掷伤、固定命中和减伤上限。它不是[上述常规抽怪分支](Bestiary#L124-L181,L230-L255)中的一种；未确认活跃的生成入口，以下说明已有该实例时的行为。

[攻击分流](AdultDragonViolet#doAttack)邻格走父类普通攻击；远处查的是 `Level.fieldOfView` 中任一端而不是 `Dungeon.visible`。按[正常追猎条件](Mob#L183-L185,L914-L918)目标格本就可见，即使英雄看不见战斗也可能等待。两端均不可见的直接调用路径当场 `zap` 并返回真；可见则请求精灵发射、返回假，暂不花施法时间。

[精灵](sprites/AdultDragonVioletSprite#L29-L37,L41-L54)转向、调用 `play(zap)`、发毒弹并播放声音；它克隆的是 `cast` 而不是 `zap`，[动画播放器](~noosa/MovieClip#L66-L87)容许空动画。恢复依靠[毒弹及其更新](effects/MagicMissile#L122-L132,L166-L183)的匿名回调，调用[怪物的 onZapComplete](AdultDragonViolet#onZapComplete,call)，先结算再 `next`；怪物另实现的 `call` 只 `next`，不是这枚弹的命中回调。

[施法](AdultDragonViolet#TIME_TO_ZAP,zap)先花固定时间、喊话，针对当时的敌人做魔法命中；命中直接打双倍掷伤，来源为龙，不经过普通减伤抽取和攻防附加处理，再把中毒时长设为目标的时长系数，没在两步间检查死亡。未中只给目标显示防御语。[中毒](actors/buffs/Poison#set,act,durationFactor)取抗性状态的系数或一，覆盖而非累加余时；每拍活体先按余时折算受伤、耗时、扣余时，到期或目标已死脱离。紫龙[抗性](AdultDragonViolet#RESISTANCES,resistances,L126-L133)包括毒气、中毒、死亡附魔和灵能冲击卷轴，抗伤而非阻止附着；[死亡和说明](AdultDragonViolet#die,description)在父类死亡全部结束后喊话，说明取本类文本。

### 蝎子

[Scorpio](Scorpio#L21-L41)是亡灵，用照明距离作视距，初始化随机生命、调整后的防御、经验和等级字段，主副奖励分别预建治疗药水和神秘肉。[伤害](Scorpio#damageRoll,attackSkill,dr)只调整区间上端，命中和减伤上限也加调整量。[变种 Acidic](Acidic#L9-L33)沿用这套行为，换名字和精灵，受击时先在零到来伤间掷值，正数才以自身为来源反伤，再交父类防御处理，死亡照旧。

[蝎子的攻击和移动](Scorpio#canAttack,getCloser,attackProc)先建弹道再排除邻格；可射击仍走普通攻击，命中时一半机会延长残废，原伤返回，[角色基础速度](actors/Char#L244-L252)因此减半，优先于加速。追猎时调用「靠近」却只有已见敌才[尝试远离](Mob#getFurther)，看不见就直接失败；邻格无路可退会按[追猎失败](Mob#L922-L939)花一拍改游荡，不会改打近战。游荡才走[通常的靠近](Mob#L302-L317,L377-L396)，包括扎根和占格检查。

[主掉落](Scorpio#createLoot)虽有返回肉的分支，但[单参数随机整数](~utils/Random#L25-L27)不含上界，抽五的结果总不大于四，仍要消耗一次随机数。它只返回药水，不走父类创建时的交付；[死亡外层](Mob#L625-L637)只放露珠，所以命中主项时没有药水落地或入包，也不再抽肉。主项未中，副项才可能经[父类交付](Mob#createLootOther)得到肉。其[抗性与说明](Scorpio#RESISTANCES,resistances,L98-L103,description)返回吸血附魔、中毒的共享抗性集合和本地化说明，吸血直接治疗的例外与雕像相同。

## 蜘蛛先移动还是先结束逃跑

[Spinner](Spinner#L19-L35)构造时设随机生命、调整防御、经验与等级字段、神秘肉奖励，还用本类的逃跑对象替掉继承的 `FLEEING`。[父类存读](Mob#L101-L145)按状态对象身份写标签、按标签找本实例的状态对象，所以读回逃跑仍应使用替换后的实现。[攻击和防御](Spinner#damageRoll,attackSkill,dr)调整伤害上端、命中、减伤上限；[抗性、免疫和说明](Spinner#RESISTANCES,IMMUNITIES,resistances,immunities,L87-L103,description)分别为抗中毒、免疫扎根、按自身取说明。

[命中处理](Spinner#attackProc)有一半机会给敌人中毒，时长用左闭右开区间抽整数乘[目标系数](actors/buffs/Poison#durationFactor,set)，随后把自己切到逃跑，无论是否真的挂毒都返回原伤。[本轮行动](Spinner#act)却是先跑完整个父类再检查：此时仍在逃跑、自己无恐惧、敌人非空且已见、敌人身上已无毒，才转追猎，沿用父类返回值，不补一次攻击。因而不可见的即时攻击若目标免疫毒，可能当次就恢复追猎；[可见攻击](Mob#L429-L448)返回假时还没执行命中处理，动画后切入的逃跑要等以后再判断。

[逃跑行动](Mob#L953-L975)更新可见性与目标格，有可用目标就尝试远离，成功按速度耗时；[蜘蛛移动](Spinner#move)在仍逃跑时先按随机量把网播在旧位置，再交给[父类移动并踩格](Mob#L416-L423)。无目标或远离失败则不铺网，耗一拍调用[本类 Fleeing.nowhereToRun](Spinner#Fleeing,nowhereToRun)：无恐惧直接追猎，即使敌人还有毒；有恐惧交给父类空方法。网在[演化](actors/blobs/Web#L16-L37)时先减量，仍为正才延长该格角色的扎根；[扎根](actors/buffs/Roots#L11-L22)还要求非飞行且成功附着，蜘蛛自己不被网困住。

## 元素与魔像：免疫判断在添加状态之前

[Elemental](Elemental#L21-L42)是飞行亡灵，随机生命、调整防御，带经验与等级字段，主副项是液火药剂和烤肉；飞行使[正常移动](Mob#L417-L423)不走怪物踩格。[攻击与说明](Elemental#damageRoll,attackSkill,dr,attackProc,description)调整伤害上端与命中，减伤上限固定，命中一半机会对敌人取得燃烧并[重设持续时间](actors/buffs/Burning#L110-L112)，原伤返回，说明取自身文本。

[向元素添加状态](Elemental#add)有三个分支：直接收到燃烧时仅在未满血时加一点并发治疗粒子；冻结或寒冷则看脚下水标志，在水中从半血上限到满上限、否则从一到上限的三分之二抽伤害，以状态对象为来源立即受伤，不保存状态；其余才交给父类。[冻结](actors/buffs/Frost#L23-L31)及[寒冷](actors/buffs/Chill#L21-L31)依赖父类附着成功才做后续处理，后者遇已有冻结还会先拒绝。

[免疫表](Elemental#IMMUNITIES,immunities,L92-L96,L6-L13)含燃烧、武器的火焰附魔和火焰法杖，不是同名地面火焰。正常[地火](actors/blobs/Fire#L75-L83)通过 `affect`，在[附着前](actors/buffs/Buff#L23-L33,L58-L65)已被挡下，给未附着的对象重设时长不会触发回血；[附魔](items/weapon/enchantments/Fire#L32-L40)和[火焰法杖](items/wands/WandOfFirebolt#L49-L60)另以自己为来源的伤害也会被免疫。

[Golem](Golem#L15-L26)初始化随机生命、调整防御、经验和等级字段。[战斗和文字](Golem#damageRoll,attackSkill,attackDelay,dr,defenseVerb,description)调整伤害两端、命中和减伤上限，用较长的固定攻击间隔，防御语与说明各取自己的文本。[抗性集合为空，免疫狂乱、恐惧和睡眠](Golem#RESISTANCES,resistances,IMMUNITIES,immunities,L65-L81)，不等于免疫所有困倦来源。[饭团](items/weapon/missiles/RiceBall#L63-L112)和[饺子炸弹](items/bombs/DumplingBomb#L125-L149)按类型显式跳过魔像和雕像的困倦及传送分支，饭团仍会走父类处理。

[魔像死亡](Golem#die)先把自身送交[小恶魔任务](npcs/Imp#L213-L221)：已生成、已交付任务、未完成且不是要求武僧的分支，才以死亡格为参数自动拾取一枚矮人令牌；不检查击杀者，随后才走父类死亡。不能把这枚令牌塞进普通掉落概率里。

## Gullin 和 Kupua 看的是本次伤害来源，不是英雄手里的武器

[Gullin](Gullin#L24-L42)和[Kupua](Kupua#L19-L38)都是亡灵兼邪恶，各有自己的精灵、随机生命、防御、经验、等级字段和矿石主掉落概率，后者还提高了基础移动速度。[Gullin 的战斗与文字](Gullin#damageRoll,attackSkill,dr,defenseVerb,description)和[Kupua 的对应方法](Kupua#damageRoll,attackSkill,dr,defenseVerb,description)都在各自伤害上下限、命中与减伤上限加调整量，防御语和说明分别取本类文本。

[Gullin 受伤](Gullin#damage)与[Kupua 受伤](Kupua#damage)先看 `src` 是否为遗物近战武器或 JupitersWraith 实例（含子类）。是则保留原输入；否则分别把四分之一、二分之一的伤害四舍五入成上界，再调用[双参数 Int](~utils/Random#L29-L31)，从一开始重抽，不是直接按比例扣血。两条路汇合后，用这笔数与生命上限整除八比较，严格大于才在自己格播腐化气体，再原样传来源和新伤害给父类。于是播气早于存活、免疫、护盾和死亡判定。

- [英雄攻击处理](actors/hero/Hero#L1194-L1202)先调用武器，返回后的[普通伤害](actors/Char#L135-L160)来源仍是英雄。[遗物近战武器](items/weapon/melee/relic/RelicMeleeWeapon#L126-L144)遇这两种目标会在附魔前以自己为来源加打一笔，只有这笔直接绕过重抽；[链锯](items/weapon/melee/Chainsaw#L23-L23,L63-L81)也加打一笔，却是普通近战武器，仍要重抽，且该分支不查开关。
- [JupitersWraith 的 proc](items/weapon/missiles/JupitersWraith#L153-L169)放大的是传给父类的局部伤害，不能改写调用者的整数；英雄正把它当远程武器时还安排回旋。[范围伤害](items/weapon/missiles/JupitersWraith#L273-L290)对非英雄角色先掷伤、减随机护甲，正值才以武器自身为来源打出，才可绕过重抽，还会抽取麻痹机会并查目标是否存活。
- [两个类](Gullin#IMMUNITIES,immunities,L102-L108)的[免疫集合](Kupua#IMMUNITIES,immunities,L80-L86)分别含死亡附魔、毒气和腐化气体。[气体演化](actors/blobs/CorruptGas#L23-L54)先按迷乱气体免疫单独判眩晕，再查腐化气体免疫决定是否流血、残废和受伤，故它们仍可能眩晕。[死亡附魔](items/weapon/enchantments/Death#L31-L35,L52-L56)则能把目标当前生命当来伤，以附魔为源，可能先触发播气再被免疫归零。播气和蜘蛛布网都按类型在[当前关卡取或建同一团](actors/blobs/Blob#L199-L216)，播种后[登记行动、按场景情况加画面](scenes/GameScene#L590-L595)；构造异常会报告并返回空，调用处没拦截。

只有[Gullin 死亡](Gullin#die)先查全局石头计数是否低于按更多掉落选项决定的上限，未满才抽概率。成功则女猎手走 `NORNSTONE`，其余走 `NORNSTONE2`（[绿色石头的权重为零](items/Generator#L367-L371)），用死亡格自动拾取，调用正常返回后加一，背包满而落地也算，最后才进父类处理矿石。计数由[地下城](Dungeon#L95-L101,L184-L185,L208-L209,L934-L934,L965-L970,L1083-L1096,L1169-L1169)新局清零、按枚举顺序保存，完整加载时旧数组缺项按零；不是每层重置。生成器返回空时这里也没判空，不能假定一定会走到加一。[类别生成](items/Generator#L385-L408) [交付](items/Item#L194-L202)

## 网页版怎样拆

以下是移植建议，不替原版修正行为。十个类各在 `src/logic/actors/mobs/` 设同名 TypeScript 文件，沿用 `Mob` 调度和 `Char` 结算，内部类型留在对应文件。父类不在运行时反向导入这些类；类型用 `import type`，底层文件需要具体类时经 `classOf` 和登记表取得，尤其 Scorpio 还有 Acidic 子类。存档类标识、精确类集合和继承判定分开，不依赖打包后的名字。

- Mimic、MonsterBox 各保留 `spawnAt(pos, items)`，返回对应实例或空。可共用选择推开位置的私有逻辑，但不要合并两套还原次序或让关卡负责抽额外奖励。传入当前关卡的格子标志、邻接偏移、占位查询、踩格、堆操作与行动者登记；关卡和物品模块根据返回值决定是否清堆。Statue 独立保管武器，在构造、日志、攻击、销毁四处调用生成器、日志和物品接口。[两种还原](Mimic#restoreFromBundle) [另一种次序](MonsterBox#restoreFromBundle) [同一武器的使用](Statue#attackProc,die)
- AdultDragonViolet 把 `doAttack(enemy): boolean` 和 `onZapComplete(): void` 成对提供，Scorpio 只覆盖弹道许可和追猎步法，Spinner 保留每实例的逃跑对象。需要两套可见性、弹道碰撞格、寻路返回的格号或失败值，以及调度器的消耗时间和继续接口，不能在画面层按距离自行挑攻击方式。[攻击分流](AdultDragonViolet#doAttack) [撤退](Scorpio#getCloser) [状态替换](Spinner#L31-L35)
- Elemental 保留 `add(buff)` 和免疫查询的先后，Golem 只在死亡前调任务；Gullin、Kupua 可共用按比例重抽的函数，但 `damage(amount, source)` 必须拿到真实来源对象，让两者独立决定比例，Gullin 另依赖全局掉落计数与英雄职业。状态附着、气体演化、拾取成功与否都由逻辑同步决定。[添加状态](Elemental#add) [任务](Golem#die) [受伤与限量掉落](Gullin#damage,die) [另一种比例](Kupua#damage)
- 逻辑声明随机数、存档和通知接口，启动时由 `src/ui/` 接入 `src/platform/` 的随机源、声音和存储；规则时间取行动者时钟，不读墙钟。逻辑构造和还原存档对象，按原调用顺序取随机数。`src/render/` 接收移动、转向、攻击、毒弹、推挤、地面效果和粒子通知；`src/ui/` 展示日志、说明和快捷栏。普通攻击完成、毒弹命中、推挤结束分别回传对应行动者和完成信号，避免将粒子结束也算作一次命中；无画面测试用可手动触发的回调，验证暂停前后两份状态。[精灵完成](sprites/CharSprite#L423-L444) [毒弹](sprites/AdultDragonVioletSprite#L41-L54) [推挤](effects/Pushing#L70-L88)

## 容易写错的地方和验证方法

1. 固定随机序列，把同样一只魔像分别放在两个深度，基础命中应相同；若给分支补 `break` 就不同。用相同随机序列重新读雕像，观察下一次随机结果，跳过无参构造会错位。[调整](Mob#adj) [雕像构造](Statue#Statue:35-47) [容器](~utils/Bundle#L85-L104)
2. 给两种箱怪同样的存档：已见敌为假、保存上限与公式不一致。拟态应保留存值，另一种重算上限且已见敌为真。再用八邻全占的拟态堆分别开、烧、冻，只有打开变散堆；边缘格越界要像 Java 一样报错，不能把数组的 `undefined` 当不可通行。[还原与生成](Mimic#restoreFromBundle,spawnAt) [对照](MonsterBox#restoreFromBundle,spawnAt) [堆](items/Heap#L148-L181,L241-L252,L528-L540)
3. 给 Gullin 输入普通来源的零伤害，四舍五入上界为零，随机数乘负一再向零截断仍为零，结果是一点，不是零。不要钳制区间、改用向下取整或省去随机调用。再以遗物为源分别输入刚好等于和高于整除阈值的伤害，满盾也只有后者播气。[重抽](Gullin#damage) [随机数](~utils/Random#L29-L31) [护盾](actors/Char#L284-L298)
4. 令蜘蛛对免疫中毒者触发毒，分别模拟可见和不可见普通攻击，记录 `act` 返回时及完成回调后的状态。另让无恐惧蜘蛛面对仍中毒的敌人但无路可退，必须转追猎，不应等待毒消失。[蜘蛛](Spinner#act,attackProc,nowhereToRun) [普通攻击](Mob#doAttack,onAttackComplete)
5. 让元素缺血，分别直接调用 `add` 和通过 `Buff.affect` 传入燃烧，只有直接调用能加血；再用奇数生命上限测试水中的冻结，区间下界要截断，结束后状态列表中没有冻结。[元素](Elemental#add,immunities) [附着](actors/buffs/Buff#L23-L33)
