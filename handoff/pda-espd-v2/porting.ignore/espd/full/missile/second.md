
[基础关卡的复活格](@levels/Level.java#randomRespawnCell) 内部持续抽到可通行、不可见、无人占据为止，没有候选时不保证返回；[洞穴首领层](@levels/CavesBossLevel.java#randomRespawnCell) 则直接返回 −1。不能拿饭团的外层计数当作整个搜索的上限。类似地，[角色受伤](@actors/Char.java#damage:264-279) 会解除魔法睡眠，还会在有麻痹时比较按伤害和生命抽出的整数，前者不小于后者就解除麻痹，因此飞镖刚施加的麻痹可能在同击消失；[残废](@actors/Char.java#speed) 则使基础速度减半。点地的火也不只是画面：[播种](@actors/blobs/Blob.java#seed:199-215) 在关卡按类取或新建并加量，异常可返回空，投掷物未判空；[场景](@scenes/GameScene.java#add:590-594) 负责登记行动者及有场景时加入显示。

## 两种返回武器

[Boomerang](@m/Boomerang.java#L12-L27,throwEquiped,cast) 是唯一物品，[JupitersWraith](@m/JupitersWraith.java#L55-L69,throwEquiped,cast) 初始已强化；两者都不可堆叠、不留遗骨，在父级卸装之前记录是否从装备槽投出，并在已装备时预先转换快捷占位。因此被诅咒拦住也已执行转换。[占位](@QuickSlot.java#convertToPlaceholder,replaceSimilar) 用 [实际类无参构造的零数量物品](@items/Item.java#virtual)，构造失败返回空，转换只换原对象，恢复则替换同类。

[回旋镖](@m/Boomerang.java#proc,miss,circleBack) 与 [木星武器](@m/JupitersWraith.java#proc,miss,circleBack) 命中时在父处理之后，仅当英雄临时武器正是自己才从受击者位置返回；射击失败从碰撞格返回，投向空格或自己反而不会返回。先用共享 `curItem` 发出终点为 `curUser.pos`、无回调的飞行动画，再立即处理归属：原来装备着就直接写回 owner 的武器槽，调用 `spend(-TIME_TO_EQUIP)`、替换同类快捷项并刷新，不重新执行激活；否则尝试 [收到当前使用者背包](@items/Item.java#collect:149-188)，已有自己算成功，优先递归进接收它的袋子，新入包才替换快捷项并排序，失败就掉到 owner 脚下。返还耗时和 [投掷耗时](@items/Item.java#cast:541-549) 是分开的两次调用，不能合并后交给 [时间冻结](@actors/hero/Hero.java#spend)。

- [回旋镖升级](@m/Boomerang.java#isUpgradable,upgrade:34-37,upgrade:39-48,degrade) 允许升级，无参按不附魔处理；先给上下界加一、二，再把附魔请求传父级并刷新，降级先逆减。[木星升级](@m/JupitersWraith.java#isUpgradable,upgrade:125-128,upgrade:130-143,degrade) 加二、四，请求附魔只提示拒绝，仍以 false 升级刷新；降级却只减一、二。[父级](@items/weapon/Weapon.java#upgrade) 收到真才按是否已有附魔选普通或进阶附魔，随后 [物品](@items/Item.java#upgrade:314-324,degrade:334-339) 升级解咒、标已知、升等级并刷新，降级只减等级。
- [背包选择](@windows/WndBag.java#L406-L408) 的武器模式两者都可选，附魔模式只纳入其中的回旋镖；[短剑重铸](@items/weapon/melee/ShortSword.java#L88-L126) 却排除回旋镖，取消或拒绝时恢复短剑，不能和 [铁匠接受回旋镖配 AdamantWeapon](@actors/mobs/npcs/Blacksmith2.java#L96-L98) 合成一个判断。
- [通用说明](@m/MissileWeapon.java#info) 依次拼子类描述和伤害上下界；只在英雄背包直属列表里时检查力量不足或猎手力量有余，再写远程说明、已装备提示和非空附魔名称与描述。[回旋镖描述](@m/Boomerang.java#desc) 用自身文案按轻重、强化追加；[木星描述](@m/JupitersWraith.java#desc) 基本文案取自身，轻重、强化、满充或当前与上限取 RelicMeleeWeapon 文案。

## 木星武器的充能为何可能重复

[装备入口](@m/JupitersWraith.java#L31-L52,doEquip,activate,passiveBuff:334-336) 先创建新的 ExplodeCharge，写入 passiveBuff 并尝试附着，忽略附着结果，再进确认框；不是等确认成功才开始。[确认成功的父级](@items/KindOfWeapon.java#doEquip,activate) 又以 Hero 签名动态调用一次激活，不是 [Char 参数的空实现](@items/EquipableItem.java#activate)。[状态入列](@actors/hero/Hero.java#add:1583-1590) 会被时间静止挡住，否则 [逐实例登记](@actors/Char.java#add:370-374)。所以取消或旧武器卸不下也可能留下第一次充能；两次都成功则两个实例共享同一件武器，字段只指向后一个。activeBuff、exp、levelCap 没参与这条计算，不能套用神器升级机制。

[WeaponBuff](@m/JupitersWraith.java#WeaponBuff,level,isCursed) 读外层实时等级与诅咒；[ExplodeCharge](@m/JupitersWraith.java#ExplodeCharge,act,toString,icon) 未满时每次加当前等级，不封顶，跨到满值才提示，未满分支刷新快捷栏，已满也花一拍并返回真。零级不增长、负级能下降；名字取武器的状态名，冷却为零与否都无图标。[物品格](@ui/ItemSlot.java#L169-L170) 和 [快捷键](@ui/QuickSlotButton.java#L123-L124) 直接读 charge 和 chargeCap，百分比先整数除再 round。[卸下](@m/JupitersWraith.java#doUnequip) 只在父级成功后脱离当前引用并置空、清武器槽；[脱离](@m/JupitersWraith.java#detach) 先归零冷却与充能，再移除自身。旧实例未被这个字段持有，可能继续充；从装备投出也先卸下，返回写槽并不会补建状态。

[存档](@items/Item.java#storeInBundle,restoreFromBundle) 写数量、等级、已知标记、诅咒、强化及可能的快捷位置，恢复按等级正负 [逐次升降](@items/Item.java#upgrade:326-332,degrade:341-347)，再恢复诅咒和强化，英雄尚为空时处理旧新快捷字段；[Weapon](@items/weapon/Weapon.java#storeInBundle,restoreFromBundle) 另存识别计数、附魔和轻重，计数零恢复为初值，没有存充能、投出标志或实际伤害边界。因此木星升再降回零级，多出的一、二读档后消失。[英雄读档](@actors/hero/Hero.java#restoreFromBundle) 先恢复 [角色状态集合](@actors/Char.java#storeInBundle,restoreFromBundle)，其 [按类名无参反射](@u/Bundle.java#get:85-104,getCollection) 不能构造需要外层实例的非静态 ExplodeCharge，异常转空，角色跳过；再由 [物品栏](@actors/hero/Belongings.java#owner,weapon,storeInBundle,restoreFromBundle) 对非空武器重新激活，不会按旧状态数量恢复。

### 爆炸与普通命中的来源不同

[石堆合成](@items/Heap.java#L670-L720) 要求全是 NornStone 且总数达阈值，后续石头可能替换选中类型，销毁原堆后类型一构造木星并 [指定附魔](@items/weapon/Weapon.java#enchantJupiter,Jupiter)。[武器版 JupitersHorror](@items/weapon/enchantments/JupitersHorror.java#proc:39-62) 用非负等级加五为上界抽整数，至少四才触发；英雄受击请求眩晕，其他目标请求恐惧并记攻击者编号，还会再抽一次但爆炸调用已注释，不能略去随机消耗。

[木星 proc](@m/JupitersWraith.java#proc) 对 Gullin、Kupua、MineSentinel、Otiluke、Zot、ZotPhase 把局部伤害乘四传给父级，既不是返回四倍主伤害，也不是爆炸。[普通主伤害来源是攻击者](@actors/Char.java#attack:160-160)，[爆炸来源是武器](@m/JupitersWraith.java#doExplode)。六者在来源既非遗物近战武器也非木星武器时才重抽减伤：[Kupua](@actors/mobs/Kupua.java#L58-L61) 取原伤一半四舍五入作第二参数，[Gullin](@actors/mobs/Gullin.java#L84-L87)、[MineSentinel](@actors/mobs/MineSentinel.java#L191-L194)、[Otiluke](@actors/mobs/Otiluke.java#L105-L108)、[Zot](@actors/mobs/Zot.java#L244-L247)、[ZotPhase](@actors/mobs/ZotPhase.java#L124-L127) 则用四分之一；第一参数均为一，不要改成固定比例。

[菜单与执行](@m/JupitersWraith.java#AC_EXPLODE,actions,execute) 只在已装备且充能达到上限才追加本地化爆炸动作；执行按字符串匹配，不复查条件，算范围、警告、爆炸，未匹配才交父级。该分支没有主动扣英雄时间或调用 next。[范围与遍历](@m/JupitersWraith.java#distance,explode) 先用等级整数除三再 round 加一，清充能，从当前宽度起到长度减宽度之前按格号递增（不含首尾行，但不排左右列），只处理 [横纵差较大者](@levels/Level.java#distance) 严格小于范围的格。

[每格](@m/JupitersWraith.java#doExplode) 先震屏，可见且可走才发碎石；查人和伤害不受这两个条件限制，也不判敌我，只排空与全局英雄。用下界两倍、上界四倍作 [双抽样闭区间](@u/Random.java#NormalIntRange)，再减 [单参 Int](@u/Random.java#Int:25-27) 抽出的防御值（上界非正直接零，不抽）。正伤才扣血，然后先抽 `Int(3)`，等于一且仍活才延长一单位麻痹，致死也先抽；没有按距离衰减。

## 哪些调用只拿物品作图像

- [初始物品](@actors/hero/HeroClass.java#initWarrior,initRogue,initHuntress) 战士收八支飞镖设首格，盗贼收十支、有第二快捷格才放，猎手收回旋镖设首格，均鉴定并收包，不是调用确认装备。[随机武器表](@items/Generator.java#L263-L274) 中飞镖、回旋镖权重零，标枪、燃烧飞镖、麻痹飞镖、手里剑和投斧有权重；[按目标力量随机](@items/Generator.java#randomWeapon:450-455,randomWeapon:457-475) 两次选类，两件都随机化再比较力量差，相等取第二，异常返回空。[幽灵奖励](@actors/mobs/npcs/Ghost.java#L311-L318) 重抽排除投掷武器，另有 [按具体类生成麻痹镖战利品](@actors/mobs/npcs/Ghost.java#L438-L438)，[按类生成](@items/Generator.java#random:411-421) 无参后随机化，异常返回空。[金贼](@actors/mobs/GoldThief.java#L39-L39) 则直接用三枚手里剑。[遗骨背包抽取](@Bones.java#L98-L112) 只收允许留遗骨者，选中堆叠投掷物时以上述整叠数量为抽样上界而非减半。
- [弓手死亡](@actors/mobs/npcs/Ghost.java#die:634-645) 深度大于 25 时 [自动收取](@items/Item.java#autocollect) 三枚森林镖，关闭自动收取掉原地，开启却装不下掉英雄脚下，击杀计数另增。[日记返回](@items/teleporter/OtilukesJournal.java#L132-L147) 在 27 层先对找到的森林镖调用背包整件移除，击杀超过 49 才给三十枚，忽略拾取失败，清计数。[煮饭](@items/misc/Rice.java#execute:49-70) 先耗时置忙并操作，造单个饭团，[拾取](@items/Item.java#doPickUp) 成功有动画、声音并依自动收取设置耗时或零耗时交还行动，失败掉脚下，两边均加制作计数，超过两百还拆掉一份米。
- [弓手](@sprites/GnollArcherSprite.java#L42-L45)、[贼王](@sprites/ThiefKingSprite.java#L82-L85)、[蝎子](@sprites/ScorpioSprite.java#L64-L67) 用飞镖，[戏法师](@sprites/GnollTricksterSprite.java#L43-L46) 用麻痹镖，[刺客](@sprites/AssassinSprite.java#L49-L52)、[天狗](@sprites/TenguSprite.java#L67-L70) 用手里剑，[Zot](@sprites/ZotSprite.java#L70-L81) 用骷髅，[蟹王](@sprites/CrabKingSprite.java#L61-L64) 用波浪；这些无参物品传给精灵，完成回调走角色攻击完成，不执行物品落点。[猎手铠甲](@items/armor/HuntressArmor.java#doSpecial) 也只共享一件手里剑作图像，每个视野内敌对怪物用独立回调查目标并普通攻击，不调用 shoot；删除最后一个回调后才按攻击延迟交还行动，无目标警告返回，有目标先扣当前生命整除三并置忙。

## 网页版放在哪里、怎么验证

以下为移植方案，不改变上述行为。

- 在 `src/logic/items/weapon/missiles/` 让 MissileWeapon 单独成文件，继承武器，提供 `actions(hero): string[]`、`doEquip(hero): boolean`、`onThrow(cell): void`、`miss(cell): void`、`proc(attacker, defender, damage): void` 和查询方法。由物品层持有共享当前使用者、物品与可空选格回调，英雄层提供 `shoot(enemy, projectile): boolean` 和调度；逻辑只依赖关卡、状态、物品栏、快捷栏及注入的随机与通知接口。底层用 `classOf` 延后取得具体返程类和具体状态，不运行时导入子类；类型依赖用 `import type`。
- Dart、Skull、Wave、Shuriken 各留同名文件和独立登记，不能按同图合并实际类；CurareDart、CurareShuriken、IncendiaryDart、IncendiaryShuriken 也各直接继承基类，保留各自计价与随机化差别。Javelin、Tamahawk 分别保留父处理后添加状态；ForestDart、RiceBall 分别单列直接伤害和传送。带数量构造用默认参数一而非逻辑或，零数量占位仍为零。Boomerang 与 JupitersWraith 分文件，返程可抽只接收来源格、owner、武器及投出标志的函数，仍从物品层取当前使用者和动画物品；木星文件内保留两个状态类，显式传外层武器引用，字段 passiveBuff 与同名工厂分开命名；无参升级、布尔升级、按次数升级分名，按原静态类型调用。
- `src/logic/` 定义选格、确认、飞行完成和通知接口，`src/ui/` 接窗口、输入、提示与快捷栏，`src/view/` 画物品、发光、粒子、震屏和飞行，声音与随机源由平台适配。界面不决定命中或推进时间；去程回调只恢复一次，返程传空，场景加火拆成逻辑登记与画面通知。状态计时用行动者时间而非浏览器时钟。逻辑负责存档字段与反序列化顺序，平台负责读写；不把不能独立反射的充能实例恢复成额外的状态。
- 用固定随机序列验证 [保留判定](@m/MissileWeapon.java#onThrow,miss)：无戒指普通职业命中时仍抽一次且不留，射失传小于一的值落地；同一猎手对已有插镖状态的目标不再加三。让飞行中目标移走，验证 [耗时](@items/Item.java#cast) 沿用起手标记，而落点重查；再让背包满、投出未装备回旋镖射失，核对掉在主人脚下而不是碰撞格。
- 以 [饭团](@m/RiceBall.java#proc) 对比满血与少一点血、连续二十次 −1 后成功；用 [木星](@m/JupitersWraith.java#act,distance,doExplode) 对比等级二和三，前者只处理中心，后者包含斜邻；让不可见格站友军、防御为零、伤害致死，核对没有碎石却扣血并消耗致死后的随机数。再比较确认取消、正常确认、卸装和读档后的状态实例数，避免把 [重复激活](@m/JupitersWraith.java#doEquip,activate,doUnequip) 自动去重。
