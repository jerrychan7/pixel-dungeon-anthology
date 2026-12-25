## 什么对首领有效 {#what-works}

<!-- rules: logic/actors/mobs/Goo.ts logic/actors/mobs/Tengu.ts logic/actors/mobs/DM300.ts logic/actors/mobs/King.ts logic/actors/mobs/Yog.ts | digest: 0de9f4d283ab -->

下表只比较麻痹、恐惧、催眠、中毒、燃烧和毒气这几种，没标出的照常生效。

{table.works}

恐惧能让{actors.mobs.Goo}、{actors.mobs.Tengu}和{actors.mobs.King}一阵子不出手，可以趁机喝药。催眠用处不大：你在旁边它很快又醒。

## {actors.mobs.Goo} {#goo}

<!-- rules: logic/actors/mobs/Goo.ts logic/levels/SewerBossLevel.ts logic/actors/buffs/Ooze.ts logic/actors/buffs/Burning.ts logic/actors/mobs/Mob.ts logic/actors/mobs/AiState.ts | digest: f9640fff3078 -->

{table.goo}

{rules}

- 它一动，上楼的楼梯就被淹，打死才能离开。在水里每回合回 {goo.heal} 点生命。
- 阶段：出手前有可能先蓄力 {goo.pumpTurns} 回合（出现“!!!”），蓄力攻击能打到 {goo.reach} 格远。
- 打中你可能让你沾上[腐蚀淤泥](entry:actors.buffs.Ooze)。

{advice}

- 它睡着时从远处先投掷：[没发现你就不会闪避](page:mechanics/combat#surprise)。不戴{items.rings.RingOfShadows}、也没在飘浮或隐形时，走到身边一定惊醒它。
- 看到“!!!”就退到离它至少 {goo.away} 格：[它一挪步蓄力就取消](entry:actors.mobs.Goo)。退不到这么远就留下继续打。
- 把它引到干地上打：[在水里会回血](entry:actors.mobs.Goo)。
- 淤泥不会自己消失，踩进水里[洗掉](entry:actors.buffs.Ooze)，再带它离开水。
- 有{items.potions.PotionOfLiquidFlame}可以扔它：[它不免疫火](entry:actors.mobs.Goo)，但在水里[火会灭](entry:actors.buffs.Burning)。

## {actors.mobs.Tengu} {#tengu}

<!-- rules: logic/actors/mobs/Tengu.ts logic/levels/PrisonBossLevel.ts | digest: 7aa75930ee88 -->

{table.tengu}

{rules}

- 只要和你之间直线无阻，任何距离都能打你；看得见你却打不到时瞬移。
- 阶段：从第 {tengu.attacks} 次出手起，挨着你时改为瞬移走，然后重新数起。每次瞬移都可能把场地里的地面变成看得见的毒镖陷阱。靠墙一圈不会变。
- 进竞技场的门是锁的，{items.keys.IronKey}在门外房间的宝箱里。

{advice}

- 进门前先拿钥匙：[钥匙箱在门外的房间](entry:items.keys.IronKey)。
- 不用为躲陷阱绕路：[新陷阱看得见](entry:actors.mobs.Tengu)，点远处会自动绕开；每多走一步它就多打你一次。
- 只有近战就直接贴上去：[拉开距离它照样能打到你](entry:actors.mobs.Tengu)。

## {actors.mobs.DM300} {#dm300}

<!-- rules: logic/actors/mobs/DM300.ts logic/levels/CavesBossLevel.ts logic/actors/buffs/GasesImmunity.ts logic/actors/mobs/AiState.ts logic/actors/blobs/ToxicGas.ts logic/items/potions/PotionOfPurity.ts | digest: 0743ca1f4e93 -->

{table.dm300}

{rules}

- 每回合在脚下放毒气。
- 阶段：只有它走动时才会落石（有可能麻痹旁边的人），走到失效的陷阱上还会修复自己。
- 进场后入口封住，打死才能离开。

{advice}

- 贴住它打，别走开：[相邻时它不走动](entry:actors.mobs.DM300)，退开它就跟上来，落石、修理。
- 开打前备好治疗手段，生命不够就当场喝药，不要走开回血：[毒气一直在冒](entry:actors.mobs.DM300)。
- 它走过来的几步用远程打，挨上以后就近战。[麻痹对它有效](page:tactics/bosses#what-works)：隔远扔{items.potions.PotionOfParalyticGas}，趁它不动用远程打，自己别进气体。
- 别对它用恐惧：它会走动，踩到失效陷阱就[修复自己](entry:actors.mobs.DM300)。
- {items.potions.PotionOfPurity}喝下后 {purity.turns} 回合[不怕毒气和麻痹](entry:actors.buffs.GasesImmunity)，适合贴身硬拼的时候。

## {actors.mobs.King} {#king}

<!-- rules: logic/actors/mobs/King.ts logic/actors/Char.ts logic/levels/CityBossLevel.ts | digest: 0a1176dc22be -->

{table.king}

{rules}

- 他护甲很厚。手下不够数时走到基座上召唤{actors.mobs.King.Undead}，而不是打你；两个基座轮换。
- 阶段：生命越低，能同时存在的手下越多（[数量表](entry:actors.mobs.King)）。

{advice}

- 他走向基座时不打你，趁这时追着打：[手下不够时他只顾去召唤](entry:actors.mobs.King)。
- 不要先去清手下：[少了他又会召唤](entry:actors.mobs.King)。
- 法杖能用就用：[法杖不掷命中，也不被护甲减伤](page:mechanics/combat#attack-order)。
- 别让手下围住你：它们打中可能[麻痹](entry:actors.mobs.King.Undead)你。
- 他死后手下还在、会继续打你：可以直接走，打死它们[没有经验](entry:actors.mobs.King.Undead)。

## {actors.mobs.Yog} {#yog}

<!-- rules: logic/actors/mobs/Yog.ts logic/levels/HallsBossLevel.ts logic/actors/Char.ts logic/actors/buffs/Burning.ts logic/actors/blobs/Fire.ts | digest: 9cbfaa607ab1 -->

{table.yog}

{rules}

- 离开楼梯后它和两只拳头出现，楼梯消失。它本身不动不打。
- 阶段：拳头活着时它受的伤害大减（[比例](entry:actors.mobs.Yog)）。打死它，拳头跟着死。
- 被近身或投掷武器打中时，身边生出{actors.mobs.Yog.Larva}。
- {actors.mobs.Yog.RottingFist}在水里回血；{actors.mobs.Yog.BurningFist}能隔着距离打，并点着周围。

{advice}

- 先打拳头再打本体：[拳头在时打本体很亏](entry:actors.mobs.Yog)。
- 打本体用法杖：[只有近战和投掷打中才生幼虫](entry:actors.mobs.Yog.Larva)。
- 把{actors.mobs.Yog.RottingFist}引到干地上：[它在水里回血](entry:actors.mobs.Yog.RottingFist)。
- 有法杖或投掷就隔开打{actors.mobs.Yog.BurningFist}：[它远程一次花两倍时间](entry:actors.mobs.Yog.BurningFist)。护甲很厚时贴身才划算。
- 贴着它时踩水没有用，它每回合重新点火：离开以后再[踩水](entry:actors.buffs.Burning)。
- 打到一半别退回标题再读档：[原版遗留的问题会让本体更难打](entry:actors.mobs.Yog)。真要中断，关掉整个页面再打开。
