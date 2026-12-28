# 简单发芽：豺狼人、武僧、鬼怪与施法者

**一次攻击在哪里结算，要看攻击方式，不能只看有没有动画。** [普通近战](Mob# doAttack,onAttackComplete)可在挥击结束才命中；[萨满](Shaman#doAttack,call)放出闪电就结算，[术士](Warlock#doAttack,onZapComplete)却要等暗影弹抵达。这也决定了什么时候可以让下一个角色行动。

## 从关卡生成到轮到怪物

[普通房间](levels/RegularLevel#L205-L224)把当前深度交给 [Bestiary.mob](Bestiary#mob)，先造怪、选格，再查通行和占用；第一只成功的怪标记为初始生成，同室追加的那次没有同样的赋值。[召唤陷阱](levels/traps/SummoningTrap#L60-L72)也走 `mob`，却直接改为游荡。[常规补怪](levels/Level#L526-L542)在清层后或头两层且数量不足时走 [mutable](Bestiary#mutable)：选好种类后才抽一次三十分之一的变种机会，精确匹配 Brute 换 Shielded、Monk 换 Senior，再构造，不是先造两个实例。它把新怪设为游荡，即使格子是 −1、离英雄不足四格或英雄已死也已经消耗了生成随机数；通过才由 [GameScene](scenes/GameScene#L609-L619)加入楼层、调度和画面。[战场](levels/BattleLevel#L195-L224)也分初始生成和补怪两条路。

[深度选种](Bestiary#mobClass)用平行的种类和权重数组：Gnoll 可从前期延续到第八层，萨满和 Brute 在第九层都受 `sporkAvail` 排除；武僧先于术士出现，魅魔既可能和两者同层，也出现在后面的恶魔群。深度 32 只选 Oni，35 则由 GreyOni 与 SpectralRat 平分权重，未列出的深度退到 Eye。[权重抽取](~Random#L42-L60)按单精度累加、严格小于判中，若未命中返回 −1；[拿下标](Bestiary#L249-L255)在两个工厂捕获构造异常的范围外，不应把数组越界也变成空结果。反射创建失败则[返回空](Bestiary#mob,mutable)，上述房间和补怪代码并未先判空。

构造时常见的 `adj(0)`、`adj(1)`、`adj(3)` **实际都返回 1**：[Mob.adj](Mob#adj) 的分支没有 `break`，最后一定执行默认赋值。不要由参数猜测随深度增长。另一个区别是 [Random](~Random#L13-L39) 的 `NormalIntRange` 取两次随机再平均，`IntRange` 一次且含上界，两参数 `Int` 不加一，单参数 `Int` 上界非正时直接返回零、不抽数。

[Char.act](actors/Char#act)用当前行动者重新填写[视野数组](levels/Level#updateFieldOfView)。[Mob.act](Mob#act,chooseEnemy)先取出再清掉警觉标志；麻痹时清掉看见敌人的记录，花一拍返回，否则选敌，要求非空、活着、在视野内且没有隐身。[追猎](Mob#L914-L939)还要求自己未被对方魅惑、能打到，才调用 `doAttack`；否则尝试靠近可见目标或上次目标，失败就耗一拍改为游荡并重选目的地。不要把目标类型写成英雄：[选敌](Mob#chooseEnemy)也考虑恐惧来源和其他角色。

[普通近战](Mob#canAttack,attackDelay,doAttack,onAttackComplete)要求相邻，只以攻击者所在格的 `Dungeon.visible` 判断是否播挥击。不可见时先直接攻击，之后花攻击延时、返回真；可见时启动动作并花延时，返回假，[动画完成](sprites/CharSprite#L424-L443)后才对成员 `enemy` 攻击，再由 [Char](actors/Char#onAttackComplete) 调 `next`。这里的真假表示是否继续调度，不是是否命中。[Actor](actors/Actor#next,process)只允许当前行动者清掉自己的占用，行动返回假会让处理线程等待，返回真但英雄已死也会停止；[场景更新](scenes/GameScene#L409-L440)在不再忙且英雄存活时启动或唤醒处理线程。选中的角色仍在移动时，还得等[精灵发出移动结束通知](sprites/CharSprite#L408-L420)。

[命中判定](actors/Char#hit)依次抽攻击、闪避，平手命中，魔法把攻击抽值翻倍；[怪物防御](Mob#defenseSkill,defenseProc)没看见敌人或被麻痹时闪避为零，其他时候还会计入英雄精准戒指，遇到更近的攻击者可能换敌。[近战命中](actors/Char#attack)通常先抽从零到对方减伤值的整数（狙击手远程例外），再掷伤害，差值最低为零，但仍先调用攻方 `attackProc`，再调用守方 `defenseProc`。任一端对玩家可见时还会抽命中音调；守方若已死则提前返回，否则才以攻击者为来源扣血并处理后续附魔等效果。未命中只在战斗可见时显示守方闪避词并播放音效。[伤害处理](actors/Char#damage)按来源对象的实际类先判免疫归零，否则抗性使伤害在零至原值间重抽，再检查麻痹解除、护盾与生命，生命耗尽才调用 `die`。这与[状态附着](actors/buffs/Buff#attachTo)按状态自身的类拒绝免疫目标不同。

## 近战的差异

### 豺狼人和持盾变种

[Gnoll 初始化](Gnoll#L14-L40)直接用深度乘随机值决定生命增量，闪避加的是先整除再取整的半深度；[攻击](Gnoll#damageRoll,attackSkill,dr)会重新读深度调整伤害上限和命中，但减伤固定。开启 `moreLoots` 时主、副掉落从金钱类和肉实例变成卷轴、药水两种类别。[幽灵任务创建的诡术师](npcs/Ghost#L174-L185)与[弓手](npcs/Ghost#L581-L623)都是子类；[诡术师](npcs/Ghost#L426-L480)改掉命中和主掉落却沿用普通伤害、减伤和副掉落，弓手另改了伤害与两种掉落，不能跳过父类初始化所抽的随机数。

[Brute 初始化](Brute#L18-L35)随机增加生命，配金钱类和肉；[命中、减伤和攻击间隔](Brute#attackSkill,dr,attackDelay)分别取调整后的固定值和比默认一拍更长的时间。[受击](Brute#enraged,damage)先走[怪物受击](Mob#damage)解除符合条件的恐惧、唤醒睡眠状态并警觉，再经护盾和死亡判断；仅存活、尚未激怒且剩余生命严格低于最大生命整除四时置位并额外花一拍。看不见也花，只是不报状态。[掷伤害](Brute#damageRoll)自此改用更高的上下限，治疗不会主动清标志；[恢复](Brute#restoreFromBundle)在父类恢复后按当前血量重算，不再扣时间。[免疫集合](Brute#IMMUNITIES,immunities)只列恐惧，不是免疫一切精神效果。

[Shielded](Shielded#L7-L14)继承上述过程，换名和精灵，提高初始化闪避；[减伤与闪避词](Shielded#dr,defenseVerb)单独覆盖，[死亡](Shielded#die)只透传原因。对 Gnoll、Shaman、Brute 及其子类，[森林飞镖](items/weapon/missiles/ForestDart#proc)以自己为来源再调一次 `damage`，正伤害时抽取两倍至不足五倍而非普通的一倍至不足两倍；这不是更改返回伤害，可能提前触发激怒或死亡。

### 武僧缴械和任务

[Monk](Monk#L21-L42)是亡灵，随机增加生命，带口粮与肉。[攻击和防御](Monk#damageRoll,attackSkill,attackDelay,dr,defenseVerb)每半拍出手一次，`adj(01)` 的参数是整数一；伤害只调整上界，闪避词取自身文本。[免疫集合](Monk#IMMUNITIES,immunities)阻止狂乱与恐惧。

[Senior](Senior#L11-L16)换名和精灵，[提高伤害区间](Senior#damageRoll)，命中时[先抽十分之一麻痹](Senior#attackProc)，不要求是英雄，再无条件进入[父类缴械](Monk#attackProc,TXT_DISARM)。[麻痹](actors/buffs/Paralysis#attachTo,detach)成功附着才加计数；[延长](actors/buffs/Buff#prolong)是把到期时间[至少推到当前时间加指定时长](actors/Actor#postpone)，不是每次叠加。即便刚挂上，[同一击造成的伤害](actors/Char#L275-L282)也能立即解除它，包括零伤时两次抽值相等的情况。

[缴械](Monk#attackProc)先抽十二分之一，再检查目标是否正是玩家；空手、拳套及子类、受诅咒的武器都不掉。成功时直接置空装备字段，不走正常卸下流程，先[清快捷栏](QuickSlot#clearItem)，再把同一件武器交给[关卡掉落](levels/Level#drop)，播放落地、用 `TXT_DISARM` 报双方名称并[刷新快捷栏](items/Item#updateQuickslot)，最后原样返回伤害。传的是英雄位置，不保证落在脚下：炼金格可能另找邻格，锁箱等会递归改格，悬崖可能把物品送下层，放入堆后还可能以空角色触发踩压。[关卡掉落](levels/Level#L978-L1028)

[Senior 的死亡](Senior#die)也进入 [Monk.die](Monk#die)，先把自身传给[小恶魔任务](npcs/Imp#L213-L221)，再交父类死亡；任务已生成、接取、未完成且选的是武僧分支时，按 `instanceof Monk` 发矮人令牌，调用[自动拾取](items/Item#autocollect)时传死者位置。关闭自动拾取就落在那里，开启但背包不收才改落英雄位置；这一步独立于普通掉落抽取。

### 两种鬼的属性

[Oni](Oni#L14-L29) 和 [GreyOni](GreyOni#L13-L27) 分别直接继承 Mob，初始睡眠，都标亡灵和邪恶；前者生命和闪避按深度增长并指定经验等级字段，后者用固定生命、闪避，沿用[父类默认等级字段](Mob#maxLvl)。[灰鬼](GreyOni#damageRoll,attackSkill,attackDelay,dr,defenseVerb)比[另一种鬼](Oni#damageRoll,attackSkill,attackDelay,dr,defenseVerb)有更高的伤害范围和命中，二者都是一拍半攻击、相同固定减伤，按各自类型显示闪避词。两者各自保留空抗性集合和包含狂乱、恐惧的免疫集合，而不是共用一个可变对象。[Oni](Oni#RESISTANCES,resistances,IMMUNITIES,immunities)、[GreyOni](GreyOni#RESISTANCES,resistances,IMMUNITIES,immunities)

[属性](actors/Char#properties)不是按类名猜的：[棱光法杖](items/wands/WandOfPrismaticLight#L54-L71)对亡灵将伤害乘一点五后截断；[输血法杖](items/wands/WandOfTransfusion#L58-L81)先看盟友才看亡灵，非盟友亡灵按剩余生命的比例向上取整受伤；[叉勺](items/weapon/melee/Spork#L43-L46)和[皇家叉勺](items/weapon/melee/RoyalSpork#L24-L27)则查邪恶再以自己为来源追加伤害，不能把所有亡灵都算进去。
