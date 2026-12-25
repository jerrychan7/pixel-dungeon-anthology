## {actors.mobs.Goo} {#goo}

<!-- rules: logic/actors/mobs/Goo.ts logic/levels/SewerBossLevel.ts logic/actors/buffs/Ooze.ts logic/actors/buffs/Burning.ts logic/actors/mobs/Mob.ts | digest: 34a1c4a229be -->

**【规则】**

- 它一动，上楼的楼梯就被淹，打死才能离开。在水里每回合回 {goo.heal} 点生命。
- 阶段：出手前有可能先蓄力 {goo.pumpTurns} 回合（出现“!!!”），蓄力攻击能打到 {goo.reach} 格远。
- 抵抗毒气、{items.weapon.enchantments.Death}和{items.scrolls.ScrollOfPsionicBlast}。没有免疫。
- 打中你可能让你沾上{actors.buffs.Ooze}。

**【建议】**

- 它睡着时走过去打第一下：[没发现你就不会闪避](page:mechanics/combat#surprise)。
- 看到“!!!”就退到离它至少 {goo.away} 格：[它一挪步蓄力就取消](entry:actors.mobs.Goo)。
- 把它引到干地上打：[在水里会回血](entry:actors.mobs.Goo)。
- 沾上淤泥就踩进水里：[进水洗掉](entry:actors.buffs.Ooze)；洗完带它离开水。
- 有{items.potions.PotionOfLiquidFlame}可以扔它：[它不免疫火](entry:actors.mobs.Goo)，但在水里[火会灭](entry:actors.buffs.Burning)。
- 不要指望毒气：[它抵抗](entry:actors.mobs.Goo)。

## {actors.mobs.Tengu} {#tengu}

<!-- rules: logic/actors/mobs/Tengu.ts logic/levels/PrisonBossLevel.ts | digest: 7aa75930ee88 -->

**【规则】**

- 只要和你之间直线无阻，任何距离都能打你；看得见你却打不到时瞬移。
- 阶段：出手满 {tengu.attacks} 次以后，和你相邻时不打而是跳走，同时可能把场地里的地面变成看得见的毒镖陷阱。靠墙一圈不会变。
- 进竞技场的门是锁的，{items.keys.IronKey}在门外房间的箱子里。
- 抵抗毒气、{actors.buffs.Poison}、{items.weapon.enchantments.Death}和{items.scrolls.ScrollOfPsionicBlast}。

**【建议】**

- 进门前先拿钥匙：[钥匙箱在门外的房间](entry:items.keys.IronKey)。
- 在场地里走动时贴着墙走：[靠墙一圈不会生成陷阱](entry:actors.mobs.Tengu)。
- 有远程手段就保持距离打：[它只在相邻时因出手次数跳走](entry:actors.mobs.Tengu)，不相邻就少新增陷阱。
- 只有近战就直接贴上去：[拉开距离它照样能打到你](entry:actors.mobs.Tengu)。
- 别用毒和毒气：[它抵抗](entry:actors.mobs.Tengu)。

## {actors.mobs.DM300} {#dm300}

<!-- rules: logic/actors/mobs/DM300.ts logic/levels/CavesBossLevel.ts logic/actors/buffs/GasesImmunity.ts | digest: 10ef98c5ed25 -->

**【规则】**

- 每回合在脚下放毒气。
- 阶段：只有它走动时才会落石（有可能麻痹旁边的人），走到失效的陷阱上还会修复自己。
- 免疫毒气；抵抗{items.weapon.enchantments.Death}和{items.scrolls.ScrollOfPsionicBlast}。
- 进场后入口封住，打死才能离开。

**【建议】**

- 近战时贴住它别走开：[相邻时它不走动](entry:actors.mobs.DM300)，也就不落石、不修理。
- 贴身时盯着生命，毒气太痛就退开回一下：[它脚下一直冒毒气](entry:actors.mobs.DM300)。
- 有远程手段时别让它挨着你打：[落石只砸它身边一圈](entry:actors.mobs.DM300)，但它走到失效陷阱上会回血。
- 别扔{items.potions.PotionOfToxicGas}：[它免疫](entry:actors.mobs.DM300)。
- {items.potions.PotionOfPurity}喝下后短时间[不怕毒气和麻痹](entry:actors.buffs.GasesImmunity)，适合贴身硬拼的时候。

## {actors.mobs.King} {#king}

<!-- rules: logic/actors/mobs/King.ts logic/actors/Char.ts | digest: bf685233e33f -->

**【规则】**

- 他护甲很厚。手下不够数时走到基座上召唤{actors.mobs.King.Undead}，而不是打你；两个基座轮换。
- 阶段：生命越低，能同时存在的手下越多（[数量表](entry:actors.mobs.King)）。
- 免疫{actors.buffs.Paralysis}和{actors.buffs.Vertigo}；抵抗毒气、{items.weapon.enchantments.Death}、{items.scrolls.ScrollOfPsionicBlast}和{items.wands.WandOfDisintegration}。

**【建议】**

- 站到他正走向的基座上：[基座被占就召唤不了](entry:actors.mobs.King)。他打了站在上面的你以后会改去另一个基座。
- 法杖能用就用：[法杖不掷命中，也不被护甲减伤](page:mechanics/combat#attack-order)。
- 别让手下围住你：它们打中可能[麻痹](entry:actors.mobs.King.Undead)你。
- 别指望用麻痹定住他：[他免疫](entry:actors.mobs.King)。
- 他死后手下还在，先别放松：[打死手下才算完](entry:actors.mobs.King.Undead)。

## {actors.mobs.Yog} {#yog}

<!-- rules: logic/actors/mobs/Yog.ts logic/levels/HallsBossLevel.ts logic/actors/Char.ts logic/actors/buffs/Burning.ts | digest: 65dee17d6660 -->

**【规则】**

- 离开楼梯后它和两只拳头出现，楼梯消失。它本身不动不打。
- 阶段：拳头活着时它受的伤害大减（[比例](entry:actors.mobs.Yog)）。打死它，拳头跟着死。
- 被近身或投掷武器打中时，身边生出{actors.mobs.Yog.Larva}。
- {actors.mobs.Yog}免疫毒气、{actors.buffs.Terror}、{actors.buffs.Amok}、{actors.buffs.Burning}、{items.scrolls.ScrollOfPsionicBlast}等。
- {actors.mobs.Yog.RottingFist}在水里回血；{actors.mobs.Yog.BurningFist}能隔着距离打，并点着周围。

**【建议】**

- 先打拳头再打本体：[拳头在时打本体很亏](entry:actors.mobs.Yog)。
- 打本体用法杖：[只有挨到攻击才生幼虫](entry:actors.mobs.Yog.Larva)。
- 把{actors.mobs.Yog.RottingFist}引到干地上：[它在水里回血](entry:actors.mobs.Yog.RottingFist)。
- 打{actors.mobs.Yog.BurningFist}时贴上去：[贴身时它的攻击受护甲减免](entry:actors.mobs.Yog.BurningFist)；周围是火，着了就[踩水](entry:actors.buffs.Burning)。
- 别对{actors.mobs.Yog.BurningFist}用火：[它免疫燃烧](entry:actors.mobs.Yog.BurningFist)。
- 别对{actors.mobs.Yog.RottingFist}用毒：[它免疫中毒](entry:actors.mobs.Yog.RottingFist)。
- 打到一半别退回标题再读档：[原版遗留的问题会让本体更难打](entry:actors.mobs.Yog)。
