
## 魅魔何时闪现，魅惑谁

[Succubus](Succubus#L26-L50)是亡灵，以光照距离作视距，带催眠卷轴与肉；[普攻](Succubus#damageRoll,attackSkill,dr)的上界、命中和减伤用 `adj`，并非随等级提高。[免疫与抗性](Succubus#IMMUNITIES,immunities,RESISTANCES,resistances)分别是 Sleep 和 Leech。前者能拦下[睡眠引发的状态切换](Mob#add)，后者不等于阻止所有吸血：[吸血附魔](items/weapon/enchantments/Leech#proc)的武器和法杖分支直接给攻击者回血，并不将附魔作为伤害来源传给魅魔。

[命中处理](Succubus#attackProc)先抽三分之一；成功时把目标的[魅惑时长系数](actors/buffs/Charm#durationFactor)乘以含两端的三至七随机整数，将结果交给[带时长的 affect](actors/buffs/Buff#L75-L89)，并把自己而非受害者的[行动者编号](actors/Actor#id)写入返回状态的 `object`，再向目标发心形粒子和声音，仍返回原伤害。已有状态就给原到期时间[加时](actors/Actor#spend)，并覆盖来源；新建时[append](actors/buffs/Buff#L58-L66)不因附着返回假而丢弃对象，所以免疫时也能播效果却没有实际限制，反射抛异常返回空时随后 `spend` 则没有保护。[Charm 存取来源](actors/buffs/Charm#object,storeInBundle,restoreFromBundle)，[角色检查](actors/Char#isCharmedBy)逐个比编号，阻止的是[英雄攻击动作](actors/hero/Hero#L1158-L1177)和[怪物追猎](Mob#L914-L920)中对该来源的攻击，而非禁止一切行动。

[靠近](Succubus#getCloser,delay,BLINK_DELAY)既可能由[游荡](Mob#L887-L899)也可能由[追猎](Mob#L924-L939)调用，传入的是非 −1 的格子，不必有敌人。仅当该格在本次视野内、[横纵差的较大值](levels/Level#distance)大于二且计数不大于零才闪现；所以[父类的定身检查](Mob#L302-L316)不拦这条路径。否则先减计数再走父类，哪怕走不动也减，可以减成负数。计数不随单纯攻击或等待而减少。

[闪现](Succubus#blink)取 [PROJECTILE 的首次碰撞](mechanics/Ballistica#L25-L37)；[路径](mechanics/Ballistica#L79-L110)遇到不可进入的墙可先记前格，人物或目标格也可截住。碰撞格有[角色](actors/Actor#findChar)且不是起点就取路径 `dist − 1`，只退一次。非坑才调用[显现](items/wands/WandOfBlink#appear)：打断移动，调用[怪物移动](Mob#move)，再放精灵、播效果。不能直接写坐标：[相邻且眩晕时](actors/Char#move)可能改格或被挡，非飞行怪还按实际位置[触发陷阱或坠落](levels/Level#mobPress)。即便候选格是坑而根本没动，[闪现](Succubus#blink,getCloser)仍将计数设为五，花负的 `1 / speed()` 并报成功；外层[再花正的同式时间并移动精灵](Mob#L927-L930)，[moveSprite](Mob#moveSprite)两条分支都返回真。通常两次时间抵消，但两笔都要经过[速度和状态折算](actors/Char#speed,spend)，不能把负数钳成零。

## 萨满和术士各由谁结束施法

[Shaman](Shaman#L25-L50)的卷轴和肉随 `moreLoots` 调概率；[Warlock](Warlock#L24-L47)是亡灵，带药水和肉。两者都随机增加生命；[萨满](Shaman#damageRoll,attackSkill,dr)和[术士](Warlock#damageRoll,attackSkill,dr)各有近战区间与命中，前者固定减伤、后者加调整值。两者的[可攻击判断](Shaman#canAttack)都要求[魔法弹恰好撞在敌人格](Warlock#canAttack)，[轨迹](mechanics/Ballistica#L25-L36)会被角色和地形阻挡，不因指定终点而强制停止。通过后[萨满](Shaman#doAttack)按距离不超过一，[术士](Warlock#doAttack)按[恰好为一](levels/Level#adjacent)转入普通近战。同格时这两个条件不同，不能假定绕过弹道检查后规则仍等价。

两者远程都看 `Level.fieldOfView` 两端的或，不是玩家的 `Dungeon.visible`；[常规追猎](Mob#L914-L920)已要求看见敌人，因此通常会播放动作。若两端都不可见，[萨满](Shaman#doAttack)跳过启动动画，[术士](Warlock#doAttack)直接调 `zap`，两者都在当次调用完成并返回真。远程命中沿用[魔法命中判定](actors/Char#hit)，但没有走普通近战那次减伤抽取与攻防处理；失手仍显示防御词，打死玩家则在 `damage` 返回后检查生死、[登记失败](Dungeon#fail)并发各自的击杀提示。[萨满分支](Shaman#TXT_LIGHTNING_KILLED,doAttack)、[术士分支](Warlock#TXT_SHADOWBOLT_KILLED,zap)

- **闪电先结算。** [萨满精灵](sprites/ShamanSprite#zap)把怪物本身交给闪电；[出手](Shaman#TIME_TO_ZAP,doAttack)紧接着花两拍，再判断命中。命中时按 `Int(2 + adj(0), 12 + adj(3))` 抽取，目标在水中且不飞行才乘一点五并截断，以[电击实例](levels/traps/LightningTrap#LIGHTNING)为来源，随后放火花、闪烁，目标为英雄还震屏。可见时返回假，[闪电寿命降到负数](effects/Lightning#update)才调用 [Shaman.call](Shaman#call)，只调 `next`，不再扣血。萨满自身[抗电击](Shaman#RESISTANCES,resistances)，不等于免疫其他萨满的近战。
- **暗影弹抵达才结算。** [术士精灵](sprites/WarlockSprite#zap,onComplete)播施法，动作结束只回到待机；[飞弹计时不大于零](effects/MagicMissile#shadow,update)才通过匿名回调进入 [onZapComplete](Warlock#onZapComplete)，依次调 `zap`、`next`。不要改接同类的 [call](Warlock#call)，它只放行。`doAttack` 参数决定[动画终点](Warlock#doAttack)，[zap](Warlock#TIME_TO_ZAP,zap)却重新读成员 `enemy`，没有重新验弹道或判空：先花一拍，命中且为英雄才抽二分之一虚弱，之后才抽 `Int(16, 24 + adj(0))` 并以术士自身为来源扣血。术士自身[抗死亡附魔](Warlock#RESISTANCES,resistances)，该附魔触发时[拿当前生命作为伤害](items/weapon/enchantments/Death#proc)，被抗性重抽后不保证致死。

[虚弱](actors/buffs/Weakness#duration,attachTo,detach)依元素戒指调整时长；只有成功新附着到英雄才置虚弱并让[物品栏](actors/hero/Belongings#discharge)遍历有电的法杖，各耗一充能、刷新快捷栏；[英雄有效力量](actors/hero/Hero#STR)减二，移除后清标志，已有虚弱仅[延后到期](actors/buffs/Buff#prolong)，不再放电。命中触发虚弱在扣血之前，不能按最终扣血量决定是否触发。

[英雄受击](actors/hero/Hero#damage)遇时间静止可提前返回；荆棘把角色来源传下去，电击则传空，随后才走角色伤害。[英雄](actors/hero/Hero#resistances,immunities)从状态汇集免疫、从元素戒指查询抗性，[魔法免疫](actors/buffs/MagicImmunity#L36-L49)与[戒指完整集合](items/rings/RingOfElements#L39-L59)都列了电击和术士类，戒指按等级随机返回完整或空集合。因此术士用自身造成的近战伤害也可能被挡，萨满自身却不等于电击。[神圣手雷](items/bombs/HolyHandGrenade#L132-L150)又直接按类型列入术士，两分支都先附恐惧并记使用者编号，再掷伤害，其中一支还从上界扣随机减伤；不是按亡灵属性统一处理。[受伤时恢复恐惧](actors/buffs/Terror#recover)要求剩余时间严格小于默认时长，刚加的完整时长不满足。

## 死亡、掉落和读档

[角色死亡](actors/Char#die,destroy)动态调用 [Mob.destroy](Mob#destroy)，先从调度和楼层移除。英雄活着才统计敌对击杀，正经验先给英雄，再检查当前宠物并给同量经验；这里不比较 `maxLvl`。[Mob.die](Mob#L567-L595)随后处理露珠充能，并对未清层、最后一只符合条件的初始怪检查清层、深度与首领限制，才进入掉落。

[掉落判断](Mob#L597-L644)用局部概率，盗贼臂章只累计超过十级的部分。双掉落都有概率时，主项每点加 0.012 且最高一半，副项每点加 0.024 且最高一；即使没有加成都截顶。因此[额外掉落模式的豺狼人](Gnoll#L26-L39)不是按标出的四分之三掉卷轴，而是先以一半试卷轴，失败才另抽药水；[术士](Warlock#L40-L44)的药水也受限。两次不是独立发奖，主项抽中却生成失败也不补抽；[两种鬼沿用的零概率](Mob#L625-L649)也要走两次随机判断。

[主项](Mob#createLoot)与[副项](Mob#createLootOther)按类别、类、现成物品分别调用[生成器](items/Generator#L388-L420)或沿用实例。关闭自动拾取通常在怪物位置落地；开启时金钱直接入账并通知臂章，非露珠交给[物品拾取](items/Item#autocollect,doPickUp)，普通拾取成功在自动模式仍以零时间调用英雄 `spendAndNext`，失败则掉到英雄位置。主项为空仍会进入关卡掉落分支，副项为空则跳过处理，不能一概提前返回。[死亡末尾](Mob#L625-L644)只对返回的几种露珠另做落地，刷新快捷栏，英雄活着而死者不可见时另报死讯。

[关卡存取怪物集合](levels/Level#L437-L443,L468-L474)，[容器](~Bundle#L85-L104,L175-L189)先按类名及别名无参构造，再恢复字段；单个构造或恢复抛异常返回空，关卡跳过空项。构造涉及的随机数仍要消耗，即使[当前和最大生命从存档覆盖](actors/Char#storeInBundle,restoreFromBundle)。[Mob](Mob#storeInBundle,restoreFromBundle)还记行为状态、是否看见敌人、目标格和初始生成标志，但没有[魅魔的计数](Succubus#delay)，所以读回从零开始；[Brute](Brute#restoreFromBundle)及其持盾子类则按读回的生命重建激怒。

## 网页版怎样拆和验证

建议在 `src/logic/actors/mobs/` 按原类各放一个同名 TypeScript 文件，保持无参构造和登记过的类型编号，由怪物工厂、存档注册表和物品判断共用，不用压缩后的类名。Gnoll 要能继续派生任务怪；Shielded 继承 Brute，Senior 继承 Monk，保留父类初始化顺序及副作用；Oni 和 GreyOni 不互相继承，分别维护属性与静态集合；Succubus 保留实例计数，Shaman 和 Warlock 各管自己的回调，不能抽成同一个“弹道结束扣血”函数。

- 逻辑中的 `Mob` 调 `canAttack(enemy: Char): boolean`、`doAttack(enemy: Char): boolean` 或 `getCloser(cell: number): boolean`，后两者分别表示能否继续调度、是否作为移动成功处理。`Char` 调用 `attackSkill(target)`、`dr()`、`damageRoll()` 得到整数；`attackProc(enemy, damage)` 即便返回同一整数也可能改装备与状态。受击入口 `damage(amount, source)`、`die(cause)` 要保留来源对象，装备、任务和楼层的改动在逻辑完成，不能交给画面。
- 通过 `src/logic/outside.ts` 取注入的随机源、输出和存档服务。回合用行动者时间，不取墙钟。由 `src/render/` 处理移动、挥击、闪电和飞弹，按逻辑发出的动作和行动者编号回报对应完成事件一次；无画面测试也在相同阶段送回，不在发送动画请求时重入。日志、声音、粒子和快捷栏通知不阻塞回合；[精灵类型](Mob#sprite)改用资源编号，[查看窗口](windows/WndInfoMob#L20-L28)由界面按说明键显示，保留[从实际类向父类查找](messages/Messages#L82-L106)。[豺狼人](Gnoll#description)、[蛮兵](Brute#description)、[武僧](Monk#description)、[两](Oni#description)[种鬼](GreyOni#description)、[魅魔](Succubus#description)、[萨满](Shaman#description)、[术士](Warlock#description)都按实例取 `desc`；持盾者和高阶武僧继承方法也按实际类查找。固定由类取的击杀、缴械和激怒文本则不要改按受害者查。
- 对照测试用可记录的随机序列和动作完成事件。深度 13 时[豺狼人](Gnoll#L20-L21)的闪避增量应为六，不是七；[激怒](Brute#damage)可用最大生命 65、剩余 16 和 15 验证严格整除阈值，再治疗、保存、重读，检查只有首次跨线花时间。对非英雄让 [Senior](Senior#attackProc) 麻痹抽取失败，仍须消耗[武僧](Monk#attackProc)的缴械随机数。魅魔对坑闪现后记录两次相反花时、五次普通靠近和读档重置；对水中非飞行目标令萨满基础伤害为五，应在回调前收到七点电击输入。相同可见条件下术士弹未到时应既未花时也未抽命中，先结束施法动作不能触发伤害，飞弹到达才结算一次。[魅魔](Succubus#getCloser,blink)、[萨满](Shaman#doAttack,call)、[术士](Warlock#doAttack,zap,onZapComplete)
