## 幽灵出现时奖品就已经决定

下水道建物品先试幽灵，再试弓手，随后才轮到盗贼额外炸弹和父类。未生成、深度大于 1 且 `Random.Int(5-depth)` 为零才造幽灵，找格失败就反复调用直到不是 −1，加入传入关卡的怪物集合。此时才记已生成、类型为深度减一、记本层、清接取和击杀标志。[顺序](levels/SewerLevel#createItems) [初始化](G#spawn:290-308) [单次找格](levels/RegularLevel#randomRespawnCell)

武器和甲先各抽一个，再按武器、甲的次序比较三轮。普通目标力量依次 10、11、12、13；开任务调整则始终 18。每次武器都重抽到不是投掷武器；同等级也用新对象覆盖。最后两件都鉴定，开调整再各连续升级 30 次。[任务选择](G#spawn:309-335) [重复升级](items/Item#L326-L332) 每次带整数的生成调用内部又各造两个随机对象，选力量需求更接近目标的，距离相同选第二个；异常返回空。空武器不是投掷武器，不会因此重抽，后面比较等级或鉴定时没有空值保护。[甲](items/Generator#L430-L448) [武器](items/Generator#L457-L475) [使用结果](G#spawn:309-335)

幽灵飞行、初态游荡，构造时预载声音；三套初谈静态文本初始化时就取英雄名，交谈还会再格式化，三套催促文本分别独立。它有自己的描述和防御用语，免疫集合直接返回同一份麻痹、缠绕类型集合。[初始状态与文本](G#L59-L80) [构造](G#L82-L86) [描述与免疫](G#defenseVerb,description:202-205,IMMUNITIES:207-207,L209-L212,immunities:214-217)

- 每次谈话都转身、播放幽灵声。未接时类型 2 造豺狼诡术师，3 造巨蟹，1 和其他值造腐臭鼠；先构造并格式化文本，只抽一次重生格。−1 时不弹窗、不记日志、不接任务，可再谈；成功则把怪加入当前层、调度和画面，显示任务后即置 `given` 并写 `GHOST`，不像铁匠要等返回键。[交谈](G#interact:129-134,interact:169-199) [当场添加](scenes/GameScene#L609-L613)
- 已接先看 `weapon`，为空则连催促也没有；未空且还未击杀时按同样类型给提示，再抽最多十次重生格。全失败不动；成功则原处发光，直接改位置、重放精灵并按 `Dungeon.visible` 设置可见，不走普通移动和踩格。[再次交谈](G#interact:134-168) [查角色直接比较当前位置](actors/Actor#findChar)
- 三只任务怪的 `die(cause)` 都先执行父类死亡，再调用无参 `process()`；巨蟹最后还额外交付神秘肉，不取决于任务是否推进。父类先经销毁清生命、移出调度与关卡，英雄活着时才计敌对击杀并在经验为正时给英雄和现有宠物经验，另有露珠、清层和战利品判定，不能以任务回调替代。[鼠](G#die:402-407) [豺狼](G#die:492-497) [蟹](G#die:566-573) [基础死亡](actors/Char#die,destroy) [怪物结算](actors/mobs/Mob#destroy,die)
- `process` 只认已生成、已接、未处理、当前深度等于记录深度，不核对怪物身份、类型或击杀者。通过才提示、响声、置 `processed` 并写神器权重。`completed()` 只看 `spawned && processed`：此后幽灵每次行动先把目标改成英雄位置，速度从 0.5 变成 2；它一直不选敌人，游荡能靠近才按速度倒数花时间，遇到相邻格被英雄占用会失败、换随机目的地并花一拍，下次再覆盖。[处理与判断](G#process,completed) [移动](G#act,speed,chooseEnemy) [父类判定](actors/mobs/Mob#L172-L185,L302-L317,L870-L901)
- 已处理且武器还在就开二选一窗口。按下按钮才取静态奖励引用；先隐藏窗口，拾取成功报物品名，失败改在幽灵位置掉落，两条路都继续。开任务调整时另提示，随后告别、`ghost.die(null)`，最后 `complete()` 清两件奖励和日志，不清击杀标志；不选择直接关闭不运行这段。[入口](G#interact:134-138) [选奖](windows/WndSadGhost#L32-L85,selectReward) [清理](G#complete) 另两个窗口只借幽灵的调整提示文本，不表示也领了幽灵奖。[小恶魔](windows/WndImp#L72-L72) [制杖者](windows/WndWandmaker#L91-L91)

**不要按注释把两次写权重合并。** 击杀时写下标 10 为 1，对应 `RingOfDisintegration`，初值已是 1，若此前生成过并被清零就可能再次抽到；干枯玫瑰在下标 12，初值为零。[实际写入](G#process) [顺序与初值](items/Generator#L297-L306,INITIAL_ARTIFACT_PROBS) [抽中后清零并记名](items/Generator#randomArtifact) 生成器重新初始化才按 `completed()` 把 12 设为 1；读档在此之后又按已生成名称逐个清零。故击杀后未领奖就完整存读一次，未出过的玫瑰也可以进入抽取，而已出过的戒指会再次被排除。[初始化与恢复](items/Generator#initArtifacts,restoreFromBundle) [恢复次序](Dungeon#L1106-L1117,L1174-L1176)

## 任务怪与弓手的行动差异

三只任务怪被 `Bestiary.isUnique` 列为特殊怪，弓手不在其中。[分类](actors/mobs/Bestiary#isUnique) 追猎时先写 `enemySeen`，能看见、未受目标魅惑且 `canAttack` 才发起攻击；攻击者所在格可见时先播攻击并花攻击时间、返回假，由动画结束调用攻击再 `next`，不可见则当场攻击再花时间、返回真。命中链先调攻击方处理，再调防御方处理，之后才把攻击者作为来源传给伤害入口。因此“判断可以攻击”“命中”“实际扣血”不能合并。[追猎](actors/mobs/Mob#L909-L940) [攻击](actors/mobs/Mob#doAttack,onAttackComplete) [释放与命中](actors/Char#onAttackComplete,L138-L160)

### 腐臭鼠

继承鼠的构造和掉落，再改为游荡，重设名字、精灵、生命、防御和经验；攻击技能与减伤各返回固定值，描述取幽灵的鼠文本。[父类](actors/mobs/Rat#L17-L38) [子类](G#L361-L373,attackSkill:375-378,dr,description:409-412) 命中处理三分之一机会对目标施加腐蚀，仍原样返回伤害；防御处理无论伤害数值先在自身格播种 20 单位恶臭气体并加入场景，再返回父类处理结果。返回的静态免疫集合只放恶臭气体，并非沿用幽灵的集合。[攻击与防御](G#attackProc:385-392,defenseProc) [免疫](G#IMMUNITIES:414-414,L416-L418,immunities:420-423)

### 豺狼诡术师

继承豺狼，重设生命、防御、经验和游荡状态，攻击技能固定，描述另取；构造就随机造麻痹飞镖作为主掉落，虽设主概率为 1，但父类的副掉落仍在，结算双掉落时主概率上限为 0.5，主判定失败才抽副项，不能写成必掉飞镖。[父类副项](actors/mobs/Gnoll#L14-L39) [初始化](G#L426-L442,attackSkill:444-447,description:499-502) [掉落判定和发放](actors/mobs/Mob#L597-L637,createLoot,createLootOther)

- 从自身到敌人格发 `MAGIC_BOLT` 射线，非相邻且碰撞格恰是目标才将 `combo` 加一并返回真；不等命中。尝试靠近时先清零，即使移动失败也清；若贴着当前敌人就用传入的目标格后退，否则委托父类靠近。[判断](G#canAttack:449-458) [移动](G#getCloser:482-490)
- 命中时抽 0–3 加当前连击，不超过 2 无附加效果；至少 6 且目标没有燃烧时，仅可燃格生成火，但无论地面如何都给目标重新点燃。其他大于 2 的情况（包括已在燃烧）设置中毒，时长为超出 2 的量乘目标的中毒时长系数；原样返回伤害。连击从零开始，独立于任务，先调父类再按 `combo` 键存读。[命中](G#attackProc:460-480) [存读](G#combo,COMBO,storeInBundle:506-510,restoreFromBundle:512-516)

### 巨蟹

继承螃蟹，保留其攻击和掉落，重设生命、经验、游荡、零防御技能和基础速度，描述另取。`moving` 从零开始，每次调用靠近先加一，前两次才委托父类，第三次清零直接报真。计的是尝试，不是成功步数；追猎和游荡调用方仍会扣移动时间并传同一位置给移动显示。父类存行动状态、是否看见敌人和目标，不存此计数，新造后读档会重新开始计。[父类](actors/mobs/Crab#L14-L53) [蟹的覆盖](G#L520-L534,getCloser:536-548,description:575-578) [调用和存读](actors/mobs/Mob#L891-L897,L926-L937,moveSprite,storeInBundle,restoreFromBundle)

只有 `enemySeen` 为真且来源是法杖、闪电陷阱的 `Electricity` 对象或角色实例才仅提示、显示格挡；其余（包括其他来源、空来源或尚未发现敌人）照交给父类，不能把所有陷阱和持续效果一律拦掉。格挡也不撤销命中阶段已加的状态。[格挡](G#damage:550-564) [闪电来源](levels/traps/LightningTrap#L26-L30,L60-L62) [命中次序](actors/Char#L138-L160)

### 豺狼弓手不在任务里

第四层下水道单独造一只，找格失败反复重抽；森林设深度 27，怪物表按权重从弓手和森林守护者中选，初建用 `mob`、补怪用 `mutable`，后者的变种替换没有弓手。反射构造异常两者都返回空，森林调用点没做空值保护；初建重抽格，补怪只试一次，英雄活着且位置有效才加进场景。[第四层](levels/SewerLevel#spawnGnoll) [森林](Dungeon#newFieldLevel) [选种](actors/mobs/Bestiary#mob,mutable,L188-L191,L255-L255) [生成与补怪](levels/FieldLevel#createMobs,respawner)

也是游荡豺狼，重设生命、防御、经验、攻击技能和描述；构造即随机造种子、蘑菇分别作为主副掉落。与诡术师一样只在非相邻且射线恰到敌人时能攻击，贴身尝试后退，但不累计连击。基础速度是 `1.5 - trunc(depth/27)`；伤害按正态整数区间抽取，上下限分别是 `1 + trunc(archersKilled/10)` 和 `8 + trunc(archersKilled/5)`，两处 `round` 之前已经是整数。[初始化](G#L581-L604) [攻击与移动](G#attackSkill:607-610,canAttack:612-616,damageRoll,getCloser:624-631,description:673-676) [主副判定](actors/mobs/Mob#L605-L637)

死亡顺序决定什么时候会多抽随机数：[弓手死亡](G#die:633-670)

1. 深度大于 25 先交付三支森林镖；击杀总数自增并用静态提示报新数，再调父类死亡。深度小于 27 另交下水道钥匙，所以 26 会两样都有。两条分支都再爆露珠：九格中只在界内可通行格先抽红、失败再抽黄，自动收集且有未满瓶才灌入并封顶，否则落地。[先后](G#TXT_KILLCOUNT,die:634-649) [露珠](actors/mobs/Mob#explodeDew)
2. 先天狗钥匙，再安全地点书页。各自还没掉过时，钥匙要求已杀天狗且新计数超过 30，书页只要求超过 15，各试十分之一；之后分别重新查未掉过且超过 50 兜底，钥匙仍要求已杀天狗。每次先标记再交付；第 51 次也不能跳过前面的随机判定，成功后不会重复发同一件。[四次判断](G#die:651-669) [掉落记录](Dungeon#L110-L117) [计数重置与存读](Statistics#archersKilled,L36-L36,L77-L77,L98-L98)

## 哪些状态跨层和读档保留

开局分别重置两任务，再初始化神器。两任务共用游戏存档的任务容器；完整加载才读该容器，缺失就分别重置。任务调整来自开局设置并单独存读，统计、日志、生成器另行恢复。[开局](Dungeon#L185-L185,L213-L220) [保存](Dungeon#L935-L935,L976-L984) [恢复](Dungeon#L1083-L1085,L1106-L1120,L1171-L1176)

- 铁匠的静态 `Quest` 在 `blacksmith` 子容器必写 `spawned`，只有已生成才写找砧与否、是否已接、已交、已重铸；节点空或未生成都走任务重置，只清生成和后三项，找砧标志等下次生成覆盖。外层的重铸概率既不在这里重置也不存档，同一运行进程和冷启动不可混为一谈。[字段与键](B#L246-L253,L262-L268) [操作](B#reset:255-260,storeInBundle,restoreFromBundle,spawn,upgradeChance)
- 幽灵的 `sadGhost` 同样先存生成标志，已生成才附类型、接取、处理、深度和两件奖品对象，恢复按武器和甲取回，不重抽。节点空或未生成只清 `spawned` 和两件物品；旧类型、深度与两个进度位靠下次生成覆盖，查询完成时必须保留生成条件。[字段与键](G#L219-L231,L240-L248) [存读与重置](G#storeInBundle:250-269,restoreFromBundle:271-288,reset:233-238,completed,spawn:300-308)

## 网页版怎样拆和验证

以下为移植方案，不改上述规则。

- 在 `src/logic/actors/mobs/npcs/` 保留 `Blacksmith.ts`、`Blacksmith2.ts`、`Ghost.ts` 三个 NPC；同目录单列静态 `BlacksmithQuest.ts`、`GhostQuest.ts`，让关卡和存档调用 `spawn(rooms): Room[]`、`spawn(level): void`、各自的 `reset/storeInBundle/restoreFromBundle` 而不需要先找到角色。`GhostQuest.process(): void`、`completed(): boolean`、`complete(): void` 分开，武器和甲保留可空对象引用；`checksan(): boolean` 留在第一位铁匠，不能从界面刷新时调用。[原地加房](B#spawn) [会消耗物品的查询](B#checksan) [幽灵任务](G#process,completed,complete)
- `src/logic/actors/mobs/` 为 `FetidRat`、`GnollTrickster`、`GreatCrab`、`GnollArcher` 各建同名文件，分别继承鼠、豺狼、蟹、豺狼，保留父类构造中即使随后被覆盖的随机抽取。底层生成器和关卡经 `classOf` 取具体类或任务，纯类型用 `import type`，存档映射稳定登记编号，不用打包后的类名；两份免疫集合独立。幽灵静态文本首次实际用类时再初始化并缓存，避免模块加载早于英雄创建。[父类构造](actors/mobs/Gnoll#L16-L39) [静态文本](G#L70-L80) [弓手另有生成入口](actors/mobs/Bestiary#L188-L191)
- 逻辑从 `src/logic/outside.ts` 取启动时 `connect` 注入的 `Random` 和 `files.newBundle()`；按原调用顺序抽取，用行动时间而非系统时钟，`src/platform/` 提供随机源、声音与同步存档服务。文本和素材编号放 `src/content/`，日志走 `GLog`；逻辑只向外 `notify` 转身、音效、放置、移动和粒子等数据，`src/render/` 画地牢，`src/ui/` 实现窗口并转交声音。可见攻击由 `waitFor` 登记结束处理、`finishWait` 恢复，移动用 `waitForMove`，不因交谈转身另设等待。[动画差别](actors/mobs/Mob#moveSprite,doAttack,onAttackComplete) [移动中等待](actors/Actor#L186-L198)
- `src/logic/questions.ts` 的 `ask` 传角色、槽位与物品标识，逻辑保留活对象；`src/ui/windows/` 仅呈现和回传选择。第一位铁匠初谈的返回也是有效结束，必须执行隐藏后的发放；换层撤销问题不模拟返回。两个锻造窗口分别调用对应的 `verify(first,second): string | null` 和 `upgrade(first,second): void`，取消选物不替换槽位；幽灵取消不领奖，选择后由逻辑执行拾取、死亡与清任务。逻辑不得导入窗口或精灵类。[初谈](B#interact:57-78) [选择](windows/WndBlacksmith2#L93-L110) [领奖](windows/WndSadGhost#selectReward)

建议用固定随机序列、可记录的通知和内存存档验证：

- 第一件零级、第二件二级、余金十个：必升两次且不抽成功率，金全部消失，下次概率仍为 1。另从初始概率、无余金开始，用三级材料让第三次抽到恰等于概率的 0.5，应不升级也不减概率；按 Java 单精度逐次舍入，避免临界值变成小于。另测调整模式暗金 1 和 2，后者强化后余 1、材料仍在。[概率](B#upgradeChance,upgrade:173-198) [第二位门槛](C#interact,upgrade)
- 强制选格连续失败，分别检查砧未放但仍发镐、首次幽灵对话没有接取、催促十次后位置不变。不要把这些分支和关卡生成时无限重试统一成一种重试策略。[砧](B#placeItem,interact:66-74) [幽灵](G#spawn:294-298,interact:152-166,interact:189-196)
- 连击两次后存读，诡术师保留连击，巨蟹尝试两次后存读却不会立即空走。将弓手计数设为 9、深度设为 4，伤害下限仍为 1，速度仍为 1.5，不可先做浮点除法再四舍五入。[计数和移动](G#storeInBundle:506-510,restoreFromBundle:512-516,getCloser:536-548) [弓手](G#L594-L594,damageRoll)
