# 护甲刻印：命中后先触发什么，哪些伤害留到以后

## 受击不是直接扣血

命中后，攻击者先算减伤（持远程武器的狙击手跳过防御掷点），以不小于零的差值进入攻击方的 `attackProc`，再把返回值交给目标的 `defenseProc`。英雄依次用地缚根护甲的返回值更新伤害、通知阳光草状态吸收、把敌人、自己和当前伤害交给身上护甲。直接调用 `damage` 没有这一步。[Char.java](@actors/Char.java#attack:129-160,damage:256-300) [Hero.java](@actors/hero/Hero.java#defenseProc,damage:1257-1283)

护甲有刻印才调用 `glyph.proc(this, attacker, defender, damage)`，以其整数返回值为准。随后若护甲等级未知，命中计数减一，耗尽就鉴定并提示；刻印没触发、返回零或已造成自伤都不跳过计数。攻击方在可见时还会抽取命中音调，然后才检查**防守者**是否存活：已死就返回命中，否则按返回值判断震屏，仍对目标调用 `damage`，不重查距离或攻击者生死。即使传零，基础伤害方法也可能解除冻结、魔法睡眠；遇到免疫或抵抗再调整伤害，先消耗护盾再扣生命，生命耗尽调用 `die`。[Armor.java](@items/armor/Armor.java#proc:168-181) [Char.java](@actors/Char.java#attack:139-160,damage:256-300)

### 刻印从哪里来

随机护甲有十分之一机会走无参 `inscribe()`。刻笔先从背包消耗并以原名提示，也走这个入口，随后播放动作并让使用者花时间、进入忙碌。它们会重抽直到与旧类不同；`upgrade(true)` 却直接装一次抽到的对象，可以同类。转成职业甲可沿用原对象，读档则把保存的对象传回有参入口。只有从无到有或从有到无才分别增加或减少一个 `tier` 的防御；存在刻印还会在诅咒等修正之前把价格乘以 1.5。[Armor.java](@items/armor/Armor.java#L65-L79,L148-L157,L257-L259,L273-L281,inscribe:294-305,inscribe:307-317) [Stylus.java](@items/consumables/Stylus.java#inscribe) [ClassArmor.java](@items/armor/ClassArmor.java#L50-L53)

两个随机工厂按相同的十类顺序、各自的一组等权重抽取并构造，捕获异常就返回空；无参重抽会直接取结果的类，并没有空值兜底。刻印基类不写额外存档字段。护甲名把原名交给各子类按类初始化时取到的 `name` 模板格式化；详情和死因等需要单独显示刻印时，无参名把护甲通用占位名送入同一格式化方法，说明按实际类查 `desc`。无刻印时护甲不发光；有则委托子类，未重写的 Bounce 继承白光。[Armor.java](@items/armor/Armor.java#L190-L193,L215-L218,L307-L316,L323-L365,L368-L379,L382-L399)

## 哪些效果只在近身时判定

下文 `L` 是护甲等级与零的较大者，除法对整数向零截断。`Int(n)` 在正上界时从零抽到不含上界，非正直接返零；双参数 `Int(a,b)` 和 `IntRange(a,b)` 分别把随机小数乘 `b-a` 和 `b-a+1`，截断后加 `a`，不交换上下界。相邻要求按当前层宽拆坐标后横纵距离的最大值恰为一，含斜角，不含同格；下面五种不相邻时都不抽触发随机数，且即使触发也原样返回伤害。[Random.java](~Random.java#L13-L35) [Level.java](@levels/Level.java#distance,adjacent) [Affection.java](%Affection.java#proc) [AntiEntropy.java](%AntiEntropy.java#proc) [Bounce.java](%Bounce.java#proc) [Potential.java](%Potential.java#proc) [Stench.java](%Stench.java#proc)

状态的两个入口不可互换。`affect` 先复用已有状态，没有才创建；带时长时在原时间上加。`prolong` 同样取状态，却只把时间推迟到至少“现在加时长”。新建时若目标免疫，或目标拒收，`attachTo` 返回假，`append` 仍返回对象；若创建或挂接抛出异常，`append` 返回空，后面直接调用方法可能失败。限时状态正常到时自行移除。[Buff.java](@actors/buffs/Buff.java#L23-L37,L58-L96) [Actor.java](@actors/Actor.java#spend,postpone) [FlavourBuff.java](@actors/buffs/FlavourBuff.java#act)

### 改变攻击者的下一次行动

- [Affection.java](%Affection.java#Affection,TXT_AFFECTION,PINK,proc,name,glowing) 使用粉光。等级另封顶到 6，`Int(封顶等级 / 2 + 5) >= 4` 才抽 3 至 7 的整数时长，乘攻击者的魅惑时长系数，给攻击者追加魅惑时间并把 `object` 改成防守者编号，再在攻击者身上发心形粒子。并不反过来魅惑防守者。编号随状态保存；比对的是指定角色的编号，因此普通怪物追猎时不能攻击这个对象，不是停止一切行动。[Charm.java](@actors/buffs/Charm.java#object,storeInBundle,restoreFromBundle,durationFactor) [Char.java](@actors/Char.java#isCharmedBy) [Mob.java](@actors/mobs/Mob.java#L913-L923)
- [AntiEntropy.java](%AntiEntropy.java#AntiEntropy,TXT_ANTI_ENTROPY,BLUE,proc,name,glowing) 使用蓝光。`Int(L + 6) >= 5` 时，以攻击者的冻结时长乘 `Float(1,1.5)` 延长冻结，在其格放雪花，不点燃防守者。首次成功挂接才加麻痹计数、解除燃烧与寒冷；盗贼持有的药水会碎并清空，若目标是英雄则有随机选未装备物品、碎药水或把肉冻成冻肉的分支。解除冻结时减少正的麻痹计数，水中还会续上寒冷。[Frost.java](@actors/buffs/Frost.java#duration,attachTo,detach)

### 把攻击者推开

[Bounce.java](%Bounce.java#Bounce,TXT_BOUNCE,proc,name) 查的是**防守者**没有 `IMMOVABLE`，然后才判 `Int(L + 5) >= 4`。在八邻偏移中匹配攻击者位置减防守者位置，沿原方向再走一格；必须可走或标为 `avoid`，且按角色现位置查不到人。匹配后即使被挡也不换方向。成功先按延迟 −1 登记从旧格到新格的 `Pushing`，再直接写攻击者位置，不调用 `move`。怪物走 `mobPress`，其他角色走 `press`；所以怪物可能在动画开始前已落坑，普通踩格则另有英雄掉坑、时间冻结时延后陷阱等处理。[PathFinder.java](~PathFinder.java#L45-L46) [Actor.java](@actors/Actor.java#findChar,addDelayed,L250-L260) [Level.java](@levels/Level.java#L1059-L1084,L1192-L1208,L1235-L1251)

轮到推行动画才在有精灵且尚无效果时创建效果，调度对象随即移除；还有冷却恰为零的推行则返回真让它们一起开始，否则返回假。效果到终点调用 `next()`，只有仍是当前行动者才清空当前项，画面更新在调度空闲且英雄存活时唤醒处理线程。没有精灵时没有这个效果回调，不能把创建推行当成同步完成。[Pushing.java](@effects/Pushing.java#L30-L45,L76-L88) [Actor.java](@actors/Actor.java#next,processing,L206-L235,L272-L283) [GameScene.java](@scenes/GameScene.java#L429-L439)

### 立即放电与以后扩散的毒气

[Potential.java](%Potential.java#Potential,TXT_POTENTIAL,BLUE,proc,name,glowing) 发浅蓝光。`Int(L + 7) >= 6` 时抽 `IntRange(1, damage)`，以电击陷阱的 `Electricity` 实例为来源直接伤害攻击者，不再抽一次伤害防守者。随后仍检查防守者死因，若是当前英雄则震屏，最后从攻击者连闪电到防守者，没有完成回调。即便来伤是零，抽取也会消耗一次随机数并得到 1，实际扣血还取决于伤害处理。[LightningTrap.java](@levels/traps/LightningTrap.java#LIGHTNING) [Random.java](~Random.java#IntRange) [Char.java](@actors/Char.java#damage:268-298)

[Stench.java](%Stench.java#Stench,TXT_STENCH,GREEN,proc,name,glowing) 发亮绿光。`Int(L + 5) >= 4` 时先给防守者延长气体免疫，再在攻击者格投放 20 单位的 **ToxicGas**。同层按类复用气体，累加格内量和总量并扩大区域，交给场景登记行动者，有场景才加画面；重复登记同一对象不会重排时间。播种捕获异常会报告并返回空，刻印没有检查就交给场景。[Blob.java](@actors/blobs/Blob.java#seed:178-186,seed:199-215) [GameScene.java](@scenes/GameScene.java#add:590-594) [Actor.java](@actors/Actor.java#L242-L260)

毒气演化时先调用父类，再对区域内 `cur` 为正且有人的格子，根据生命上限和深度算伤害，余数还要随机进位，随后才交给角色。英雄把已挂状态提供的免疫类合并，气体免疫包括毒气，因此免疫有效时基础伤害归零，而不是跳过演化或随机数。[ToxicGas.java](@actors/blobs/ToxicGas.java#evolve) [Hero.java](@actors/hero/Hero.java#immunities) [GasesImmunity.java](@actors/buffs/GasesImmunity.java#DURATION,L26-L32) [Char.java](@actors/Char.java#damage:261-275)

## 不要求相邻的四种即时效果

### 传送时可能踩两次地面

[Displacement.java](%Displacement.java#Displacement,TXT_DISPLACEMENT,BLUE,proc,name,glowing) 发淡蓝光。首领层或防守者当前生命大于上限乘 `0.333f` 时立即返回；不是等这击扣完血再比较。否则至多 `5 × (L + 1)` 次从整层长度中独立抽格，可重复。只接受当前可见、可走且无人的第一格，不单凭 `avoid` 放行。全部失败不做补偿；成功则依次闪现、防守者踩所选格、追加隐身时间、按英雄位置重算视野及已探索区域、再要求刷新雾。两种结果均返回原伤害。[Dungeon.java](@Dungeon.java#L710-L717,L1263-L1294) [Invisibility.java](@actors/buffs/Invisibility.java#DURATION,attachTo,detach)

闪现先中断动画，再虚调用 `move`，按传入格摆精灵，仅原本不可见计数为零时做淡入，最后放光和声音。非飞行英雄在 `move` 内已按实际位置踩格一次；刻印在闪现返回后仍按**抽中的格**显式踩一次，飞行也不跳过这次。若相邻且眩晕，基础移动可能另抽方向甚至受阻原地不动，这两个格就可能不同。不可把闪现简化为改坐标，也不可把两次调用合并。[WandOfBlink.java](@items/wands/WandOfBlink.java#appear) [Char.java](@actors/Char.java#move) [Hero.java](@actors/hero/Hero.java#move) [Displacement.java](%Displacement.java#proc:43-49)

### 先加保护还是先减伤

[Entanglement.java](%Entanglement.java#Entanglement,TXT_ENTANGLEMENT,GREEN,proc,name,glowing) 发深绿光。`Int(4) == 0` 时延长定身至至少 `5 - min(4, 原等级)`，再用 `5 × (L + 1)` 更新地缚根护甲，脚下扬土并震屏。飞行会拒绝定身，不会阻止后续护甲。护甲值只升不降，但重新记住当前位置，轮到状态行动发现换格才脱离；吸收时最多扣除来伤的一半向上取整，耗尽就移除。本击吸收早于刻印，所以新给的护甲不回头抵消本击，返回值不变。[Roots.java](@actors/buffs/Roots.java#attachTo,detach) [Earthroot.java](@plants/Earthroot.java#act:78-83,absorb:86-94,level:96-101) [Hero.java](@actors/hero/Hero.java#defenseProc)

[Metabolism.java](%Metabolism.java#Metabolism,TXT_METABOLISM,RED,proc,name,glowing) 发红光。`Int(L / 2 + 5) >= 4` 后先抽 `Int(1, HT / 5)`，取它和生命缺口的较小值，所以满血也会抽。结果为正才查饥饿状态；必须有状态且未达到饥饿极限，才先刷新英雄状态栏、直接加生命、放治疗粒子并显示数值。不消耗饱食度，不改变返回伤害；治疗在本击伤害之前，无法治疗这次才出现的缺口。[Hunger.java](@actors/buffs/Hunger.java#isStarving) [Char.java](@actors/Char.java#attack:138-160)

### 造出镜像才会自伤

[Multiplicity.java](%Multiplicity.java#Multiplicity,TXT_MULTIPLICITY,PINK,proc,name,glowing) 使用偏褐的粉光。`Int(L / 2 + 6) >= 5` 后，依当前八邻偏移顺序收集防守者周围无人且可走或标为 `avoid` 的格子。空列表到此结束；否则先新建镜像，把防守者强转为英雄，复制层级、以英雄自己为目标算的攻击技能和当场掷出的一次伤害；镜像自己的攻击处理会在父类处理后销毁自身。非英雄参数在有候选格时会在强转处失败。[PathFinder.java](~PathFinder.java#L45-L46) [MirrorImage.java](@actors/mobs/npcs/MirrorImage.java#duplicate,attackSkill,damageRoll,attackProc)

先加入关卡怪物集合、行动者和画面，再随机选候选格闪现；非飞行怪物移动会触发 `mobPress`。最后抽 `IntRange(1, HT / 6)`，以刻印本身为来源对防守者调用 `damage`，检查死因并返回原来伤。不能把自伤和本击合成一次，也不能在复制伤害之前先抽落点。[GameScene.java](@scenes/GameScene.java#add:609-613) [Random.java](~Random.java#L109-L114) [WandOfBlink.java](@items/wands/WandOfBlink.java#appear) [Mob.java](@actors/mobs/Mob.java#move) [Multiplicity.java](%Multiplicity.java#proc:44-56)

镜像与放电调用的 `checkOwner` 只在传入者已死且是英雄时以刻印名单独报告失败并写日志，返回的布尔值两边都不用。检查发生在伤害处理之后，祝福十字架已让英雄复活就不会命中；普通十字架可能已被取走并弹出复活窗。`fail` 设置结果描述，当时找不到十字架才提交败绩，然后尝试保存并忽略保存异常。[Armor.java](@items/armor/Armor.java#checkOwner) [Hero.java](@actors/hero/Hero.java#die:1659-1706) [Dungeon.java](@Dungeon.java#fail) [Multiplicity.java](%Multiplicity.java#proc:50-51) [Potential.java](%Potential.java#proc:30-40)

## 黏性把伤害留在哪儿

[Viscosity.java](%Viscosity.java#Viscosity,TXT_VISCOSITY,PURPLE,proc,name,glowing) 发紫光。恰为零立即返回零，连判定也不抽；否则 `Int(L + 7) >= 6` 才延后，失败返回原值。成功先找角色已有的 `DeferedDamage`，没有才手工构造并挂接；给状态累加本击数值，显示的是**本次**延后的警告，返回零。挂接失败也没有改回原伤害，例如时间静止让英雄拒绝新增状态时，未挂上的临时对象仍被累加。[Hero.java](@actors/hero/Hero.java#add:1584-1590) [Buff.java](@actors/buffs/Buff.java#attachTo)

- [DeferedDamage 的挂接和累加](%Viscosity.java#DeferedDamage,damage,attachTo,prolong)：余额从零开始，父类挂接成功才 `postpone(TICK)` 并返回真，否则返回假。已有状态的 `prolong(int)` 只加余额，既不调用通用的限时续期，也不改变下次行动时间。图标固定为 `DEFERRED`，状态名和说明分别用 `bname` 和 `bdesc` 带入当前余额。[状态显示](%Viscosity.java#icon,toString,desc)
- [状态读写](%Viscosity.java#DAMAGE,storeInBundle,restoreFromBundle)：先交父类处理行动时间和编号，再用 `damage` 键读写整数余额。它保存在角色的状态集合中，不在护甲实例上；角色恢复非空状态时会再次调用 `attachTo`，仍执行推迟时间的下限检查，不能无条件改成从读档起正好一回合。[Actor.java](@actors/Actor.java#storeInBundle,restoreFromBundle,postpone) [Char.java](@actors/Char.java#L96-L121)
- [轮到状态行动](%Viscosity.java#act)：目标已死就直接移除；活着则先以状态为来源请求 1 点伤害。若当前英雄因此变成死亡状态，临时构造黏性刻印取名报告失败并用 `bkill` 记日志，不走通用 `checkOwner`。接着花一个 `TICK`，余额先减一，再在不大于零时移除；各分支都返回真，调度器仍会因英雄死亡停止连续行动。[Actor.java](@actors/Actor.java#L206-L211)
- 延后扣血不是直接减生命。英雄时间静止时直接返回，其他时候这个来源与饥饿一样绕过受伤打断和停止休息的分支，却仍能驱散困倦、经过荆棘处理（攻击者传空）、坚韧修正、基础护盾和后续自动治疗。余额按尝试次数减少，不按实际掉血减少。最初返回零的那一击仍以攻击者为来源，不享受延后伤害的打断豁免。[Hero.java](@actors/hero/Hero.java#damage:1257-1300) [Char.java](@actors/Char.java#attack:149-160,damage:284-298) [Viscosity.java](%Viscosity.java#act:113-128)

## 网页版怎样拆

以下是移植建议，不是现有实现。

- 在 `src/logic/items/armor/glyphs/` 按上面十个类各放一个同名文件。基类由护甲模块提供 `proc(armor, attacker, defender, damage): number`、有原名和无原名两种取名入口、说明和光色查询；具体类由启动登记表按上游顺序注册，父类不在运行时导入子类，只作类型用的护甲和角色用 `import type`。构造和存档识别用登记的稳定类名；`DeferedDamage` 保留原拼写，与 Viscosity 同文件单独导出登记，英雄判断来源用 `classOf`，不按显示名比较。[护甲的类表与接口](@items/armor/Armor.java#L328-L365) [英雄的来源判断](@actors/hero/Hero.java#L1257-L1264)
- 英雄防御同步接收返回值。Affection、AntiEntropy 分别调用追加与延长状态的接口，Entanglement 还要保留地缚根的数值与位置，Metabolism 只查询饥饿并修改生命。Potential、Multiplicity、DeferedDamage 调用角色的伤害方法，传真实来源对象；失败、排名及存档由地牢逻辑处理，平台通过逻辑声明的接口读写，不能等到画面显示死亡再计算。[伤害来源](@actors/Char.java#damage:268-298) [失败与保存](@Dungeon.java#fail)
- Bounce 用当前地图和行动者查询位置，保留推行的调度及完成通知；Displacement 和 Multiplicity 共享闪现的移动步骤而不共享额外踩格。Multiplicity 的怪物登记、Stench 的气体登记从场景拆回逻辑，分别同步写怪物集合或气体表和调度集合。地图提供尺寸、偏移、可走性、陷阱、视野；角色实际坐标和动画目标分别传出。[场景登记](@scenes/GameScene.java#add:590-594,add:609-613) [闪现](@items/wands/WandOfBlink.java#appear)
- 逻辑调用注入的随机数接口，保留方法重载的区间、调用次序以及可见命中音调等条件抽取；时间只由行动者调度推进。`src/content/` 放文本模板和光色数据，`src/render/` 处理精灵、粒子、镜头、闪电和雾，`src/ui/` 接状态栏、日志并转发声音到平台。普通通知不等待；推行按调度结果暂停，由画面完成通知对应行动者 `next`，无画面测试也要模拟这个通知，不把延后伤害改为浏览器计时器。[推行结束](@effects/Pushing.java#L76-L88) [可见命中](@actors/Char.java#attack:141-150)

## 怎样验证容易写错的分支

1. 让等级 1 的代谢刻印判定随机小数为 0.75，整数上界应是 5，结果 3 不触发；漏截断成 5.5 则得到 4，连下一次抽取都变了。另用满血且判定成功的英雄，验证仍消费治疗随机数。[Metabolism.java](%Metabolism.java#proc:25-35) [Random.java](~Random.java#L25-L35)
2. 用生命 10、上限 30 的非首领层英雄验证传送不会抽格，改成精确三分之一就会错。再用剩 9 点且眩晕的英雄选邻格，令第二次随机落到阻挡格，分别记录实际位置与显式踩格位置。[Displacement.java](%Displacement.java#proc:28-47) [Char.java](@actors/Char.java#move:504-515)
3. 等级 −2 的缠绕应给 7 的定身时长和 5 的护甲目标值；原有护甲若吸收前为 10、本击为 3，则先余 8、来伤变 1，再触发也不能把 8 降回 5。[Entanglement.java](%Entanglement.java#proc) [Earthroot.java](@plants/Earthroot.java#absorb:86-94,level:96-101)
4. 让击退落点越出数组，用显式边界检查保留 Java 的出错位置，不能让 JavaScript 的 `undefined` 冒充墙；另测落点被占用时不登记推行。镜像则要测八格全占时连复制掷伤和自伤都没有。[Bounce.java](%Bounce.java#proc:29-48) [Multiplicity.java](%Multiplicity.java#proc:34-52)
5. 连续延后 2、3 点，在首次行动前核对余额 5、警告 3、调度时间没因第二次延后而变。用护盾挡住第一次，再保存恢复，应剩 4，下一次仍传状态对象而非刻印。另让第一次就致死，确认失败保存发生在本次减余额之前。[Viscosity.java](%Viscosity.java#proc,prolong,act,storeInBundle,restoreFromBundle) [Dungeon.java](@Dungeon.java#fail)
