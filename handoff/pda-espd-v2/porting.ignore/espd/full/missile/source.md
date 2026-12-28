# 投掷武器：什么时候消耗、落地、返回和充能

一次投掷要区分三个对象：选格时拿的物品、飞行结束后拆下的一件、当时站在碰撞格的角色。前两者可能不是同一实例，第三者也未必是起手时记录的目标。[选择与飞行](@items/Item.java#execute:122-134,cast,thrower) [拆分](@items/Item.java#detach:204-238) [落点](@m/MissileWeapon.java#onThrow)

## 从操作到恢复行动

[MissileWeapon](@m/MissileWeapon.java#L21-L33,random,isUpgradable,isIdentified) 继承 Weapon，默认可堆叠、等级已知、以需要目标的投掷为默认动作；随机化默认原样返回，不可升级，鉴定查询恒真（并不代表诅咒已知）。[武器菜单](@items/KindOfWeapon.java#actions,isEquipped) 根据武器槽是否正是自己加上装备或卸下；[投掷武器](@m/MissileWeapon.java#actions) 对猎手、盗贼以外的职业删去两项，只改菜单，不在执行方法里设同样的限制。

1. [装备操作](@items/EquipableItem.java#execute) 先记快捷栏位置，调用 `doEquip` 后不看返回值，有原位就重新放回并刷新。[确认框](@m/MissileWeapon.java#TXT_MISSILES,TXT_R_U_SURE,TXT_YES,TXT_NO,doEquip,onSelect) 用类初始化时取得的标题、问题、是和否，开窗即返回假；只有回调下标 0 才绕过本层直接调用父级装备，不能把假当作取消或再弹一次窗。
2. [真正装备](@items/KindOfWeapon.java#doEquip,doUnequip) 先从背包整件移出，原槽空或旧武器成功卸下才写槽、激活、刷新、标记诅咒已知并在有诅咒时提示，最后耗时交回行动；失败尝试收回新武器。[卸下](@items/EquipableItem.java#doUnequip:74-95,doUnequip:97-99) 遇诅咒报错返回假，否则按 single 选择耗时并交还行动或只耗时，要求收回却装不下就分离、清快捷栏并掉在英雄脚下，成功由武器层清槽。
3. [投掷操作](@items/Item.java#execute:122-134,doThrow,curUser,curItem,thrower) 写共享的当前英雄和物品，请求选格；取消传空不做事，非空用当时的共享值调用 `cast`。[已装备且只剩一件](@items/EquipableItem.java#cast) 先不收回、不交还行动地卸下，失败直接停止；整叠多件不卸。
4. [起手](@items/Item.java#cast:514-539) 用 PROJECTILE 弹道的碰撞格而非点击格，播放施放动作、置忙、发声、记快捷目标；投掷基础耗时乘武器速度。碰撞格有角色才取狙击标记，有标记就移除，只有编号相同才先把耗时减半；空格不消费标记。[速度](@items/weapon/Weapon.java#speedFactor) 先算力量缺口（猎手少算两点），按轻重调整基础延迟，再按狂怒戒指等级和正缺口调整。
5. [去程完成](@sprites/MissileSprite.java#onComplete) 先结束精灵，再调非空回调；[回调](@items/Item.java#cast:541-549) 现在才从该英雄背包拆一件、在返回对象上处理碰撞格，最后按起手锁定的耗时 `spendAndNext`。[英雄](@actors/hero/Hero.java#spend,spendAndNext) 再置忙、让时间冻结先尝试处理耗时，最后 [next](@actors/Actor.java#next) 只在自己是当前行动者时释放调度；返程没有第二次等待。

[拆一件](@items/Item.java#detach:204-238,detachAll) 在数量非正时返回空；恰好一件时，可堆叠物及两件返程武器先转换快捷占位，再整件移除，背包里找不到也返回原实例。多件先减一并刷新，再按实际类无参构造、经存档复制、设数量一并调用分离钩子；异常返回空不回滚。[去程回调](@items/Item.java#cast:544-547) 没判空，不能悄悄改成空投也扣时间；[近战消耗](@m/MissileWeapon.java#proc) 则忽略拆分返回值。

## 射击与近战为什么不同

[落地时](@m/MissileWeapon.java#onThrow) 用 [当前角色位置](@actors/Actor.java#findChar) 重查。空格或自己：Boomerang 和 JupitersWraith 直接走 [普通落地](@items/Item.java#onThrow)（交关卡掉落，堆非空才播落地），其余调用 `miss`。有别的角色不检查敌我，调用 [Hero.shoot](@actors/hero/Hero.java#rangedWeapon,shoot)：把拆下的一件临时写入远程武器，调用普通攻击，解除隐身、清空临时槽，返回命中与否。不是在 finally 里清空。

- [命中检定](@actors/Char.java#hit,attack:124-139) 比较攻防随机值，平手命中；[英雄](@actors/hero/Hero.java#attackSkill,damageRoll) 优先用远程武器，远程打相邻格命中系数减半，伤害另加力量戒指等修正。[武器精度](@items/weapon/Weapon.java#acuracyFactor) 对战士增加力量缺口、猎手减少，先乘瞄准等级总和对应的指数，再按正缺口惩罚。
- [基础伤害](@items/KindOfWeapon.java#damageRoll) 在上下界间用双抽样；[投掷武器修正](@items/weapon/Weapon.java#damageRoll) 的超额力量除五、英雄等级除十均先整数除法，前者最低零。猎手从力量项到两项之和加一闭区间抽整数，整除四后乘原伤再加回；其他职业两项之和为正才从等级项到两项之和抽倍率，直接乘，可能得零；最后才按轻重四舍五入。[随机区间](@u/Random.java#IntRange,NormalIntRange)
- [攻击顺序](@actors/Char.java#attack:129-161) 是命中后先抽防御减免（狙击手远程为零），掷伤害减免后最低零，调用攻击方处理、受击方处理，战斗可见时播放带随机音高的命中声；此时目标已死仍返回真，否则才以攻击者为来源扣主伤害。[英雄攻击处理](@actors/hero/Hero.java#attackProc) 对非魔杖调用 `void proc`，再处理专精，狙击手远程按攻击延迟延长标记并写目标编号，武器内部改局部伤害不会改主伤害。
- [默认 proc](@m/MissileWeapon.java#proc) 先调 [Weapon](@items/weapon/Weapon.java#proc:63-76) 执行附魔和未知等级的识别计数，再强转英雄；只有临时槽为空且可堆叠才消耗，恰一件调用不收回、不交还行动的卸下（失败也不重试），否则 `detach(null)`，所以挥击未命中不消耗，远程不会扣第二件。[雕像](@actors/mobs/Statue.java#L39-L40) 和 [矿井守卫](@actors/mobs/MineSentinel.java#L59-L60) 的随机持武循环要求近战武器，不能据它们也调用武器处理就删除强转约束。

[射失](@m/MissileWeapon.java#miss) 将所有 Aim 等级求和为 b，仅当随机浮点数严格小于 `0.6^(-b)` 才普通落地；[射中普通投掷物](@m/MissileWeapon.java#onThrow:55-73) 重新求和，猎手且目标还没有 PinCushion 才额外加三，严格大于 `0.7^b` 才保留，否则消失。保留时已死就掉在目标此刻的位置，未死则 [复用或创建状态](@actors/buffs/Buff.java#affect:75-82,append:58-66) 并 [插入](@actors/buffs/PinCushion.java#stick,detach,storeInBundle,restoreFromBundle)，按 [实际类相同](@items/Item.java#isSimilar) 合并数量，列表随状态保存，脱离时逐项掉在目标新位置，再移除状态；[角色移除](@actors/Char.java#onRemove) 会对状态快照逐个脱离。返程两类不做这次命中保留抽样。[随机浮点](@u/Random.java#Float:21-23) 有转单精度步骤，别把严格比较换成含等号。

## 各种投掷物怎样构造和触发效果

下面各组可堆叠物都由无参构造转交数量一，带整数的构造直接赋数量，不校正零或负数；各自的 `random` 若有覆盖，都是原地改数量并返回自身，使用 [左闭右开整数抽样](@u/Random.java#Int:29-31)，`price` 按整叠计价。不要在构造时自动随机化，商店会 [另设数量](@levels/rooms/special/ShopRoom.java#L136-L137,L143-L144,L150-L151)。

- [Dart](@m/Dart.java#L9-L20,Dart:22-24,Dart:26-29,desc,random,price)、[Skull](@m/Skull.java#L9-L20,Skull:22-24,Skull:26-29,desc,random,price)、[Wave](@m/Wave.java#L9-L20,Wave:22-24,Wave:26-29,desc,random,price) 各用自己的名称、图像和说明，不留遗骨，随机数量 5 至 14，单价二；不覆盖命中处理。[Shuriken](@m/Shuriken.java#L9-L21,Shuriken:23-25,Shuriken:27-30,desc,random,price) 数量同样，单价六，基础延迟减半。
- [CurareDart](@m/CurareDart.java#L12-L24,CurareDart:26-28,CurareDart:30-33,proc,desc,random,price) 随机 2 至 4、单价八；[CurareShuriken](@m/CurareShuriken.java#L12-L26,CurareShuriken:28-30,CurareShuriken:32-35,proc,desc,random,price) 数量、价格、图像、速度和说明沿用普通手里剑的设定但直接继承投掷基类。两者都在父处理前用各自 DURATION 请求麻痹三单位；[prolong](@actors/buffs/Buff.java#prolong) 用 [postpone](@actors/Actor.java#postpone) 把到期时间至少推到当前时间加指定时长，不累加；[麻痹](@actors/buffs/Paralysis.java#attachTo,detach) 成功附着才增加计数，解除时回减。
- [IncendiaryDart](@m/IncendiaryDart.java#L17-L27,IncendiaryDart:29-31,IncendiaryDart:33-36,onThrow,proc,desc,random,price) 随机 3 至 5、单价五；[IncendiaryShuriken](@m/IncendiaryShuriken.java#L15-L27,IncendiaryShuriken:29-31,IncendiaryShuriken:33-36,onThrow,proc,desc) 用普通手里剑图像、速度和说明，但没有覆盖随机化和 [价格](@items/Item.java#price)，所以数量保持、价格为零。两者在空格或自己且易燃时直接播种四单位火并加入场景，不调父落点；否则走通常投掷，打别人未命中不会点地。命中先对 Burning 调 [重新点燃](@actors/buffs/Burning.java#reignite,duration,act) 按抗性重设时长，后调父处理，持续伤害由状态行动执行。
- [Javelin](@m/Javelin.java#L12-L22,Javelin:24-26,Javelin:28-31,proc,desc,random,price) 数量同普通飞镖，单价十二，父处理之后才按 [Cripple 自带时长](@actors/buffs/Cripple.java#DURATION) 延长残废；[Tamahawk](@m/Tamahawk.java#L12-L22,Tamahawk:24-26,Tamahawk:28-31,proc,desc,random,price) 随机 5 至 11、单价十五，也是先父处理，再用传入伤害直接覆盖 [流血强度](@actors/buffs/Bleeding.java#set,act)，后续状态行动重新抽强度，正值扣血，否则解除。上述请求不能等同于必定生效：[附着](@actors/buffs/Buff.java#attachTo,append:58-66) 遇免疫可拒绝，append 仍可能返回未附着的实例，构造或附着抛异常才返回空。
- [ForestDart](@m/ForestDart.java#L23-L34,ForestDart:36-38,ForestDart:40-43,desc,random,price,GREEN,glowing) 与普通飞镖同图、同随机数量和价格，但伤害上下界更高，固定返回共享绿色发光对象。[命中处理](@m/ForestDart.java#proc) 对 Gnoll、GnollArcher、Shaman、Brute、Bat、Rat、RatBoss、Assassin、Thief、GoldThief、PoisonGoo、SpectralRat 及其子类，以传入 d 在 `[2d,5d)` 抽一次额外伤害，其余 `[d,2d)`，直接以飞镖为来源扣血；不调父处理，因此也跳过附魔与近战消耗。即使 d 为零也走双参随机函数；若这一步致死，[攻击流程](@actors/Char.java#attack:138-160) 仍先运行防御处理才提前结束。
- [RiceBall](@m/RiceBall.java#L29-L43,RiceBall:45-47,RiceBall:49-52,desc,random,price) 同普通飞镖的数量和计价，不留遗骨，基础延迟四分之一；声明的 DURATION 没传给 [命中处理](@m/RiceBall.java#proc)。目标为空或属于 NPC、BlueWraith、Wraith、RedWraith、Sentinel、FlyingProtector、Golem、Skeleton、DwarfLich、Statue、Yog、ShadowYog、SpectralRat 时跳过特效，仍调父处理。其余先请求困倦并发音符，睡眠免疫会阻止 [困倦附着](@actors/buffs/Drowsy.java#attachTo,act)，新附着且剩余时间零才随机等 3 至 5，行动时请求魔法睡眠再脱离；传送不以附着成功为条件。

[饭团的传送判断](@m/RiceBall.java#proc:82-112) 在主伤害之前计算整数 `HP / HT > 0.01f`：正常正上限下满血才过，99/100 会提示无事发生。通过时先取随机复活格再检查计数后减，所以连续失败可取 21 次；最后一次不是 −1 仍有效。最终 −1 就警告，否则直接改位置、摆放并按该格视野设可见，以当前使用者和目标名提示，不调用普通移动，再调父处理。这样主伤害致死后的 [掉落位置](@m/MissileWeapon.java#onThrow:67-71) 也可能已变。
