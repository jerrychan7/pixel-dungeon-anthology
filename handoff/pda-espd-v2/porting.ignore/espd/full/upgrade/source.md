# 简单发芽：装备加固、升级和改造用的消耗品

加固只改 `reinforced`，不加等级；升级胶团才按这个标志决定升几次。给护甲换刻印改的是原对象，做成职业护甲却是换一个新对象，不能沿用同一个「修改装备」操作。[铁匠](~/actors/mobs/npcs/Blacksmith2.java#upgrade)、[红胶团](~/items/consumables/UpgradeBlobRed.java#upgrade)、[刻印](~/items/armor/Armor.java#L294-L317)、[职业护甲](~/items/armor/ClassArmor.java#L30-L55)

## 谁发起选择，什么时候才扣物品

十种物品都继承 `Item`，自身不能升级、始终视为已鉴定；名称和图标在构造时设置，详情由 `info` 取消息。四种加固材料和护甲套件标为 `unique`，沿用不可堆叠、价格零的默认值。其余五种可堆叠、标有 `bones`，刻笔和三色胶团的总价为数量乘 30，配重石乘 40。[物品初值与价格](~/items/Item.java#L51-L72,price)；各类的设置和查询如下：

- [护甲材料](~/items/consumables/AdamantArmor.java#L8-L15,isUpgradable,isIdentified,info)、[戒指材料](~/items/consumables/AdamantRing.java#L8-L15,isUpgradable,isIdentified,info)、[法杖材料](~/items/consumables/AdamantWand.java#L8-L15,isUpgradable,isIdentified,info)、[武器材料](~/items/consumables/AdamantWeapon.java#L8-L15,isUpgradable,isIdentified,info) 只区分具体类型、图标和消息，不提供主动加固按钮。
- [套件](~/items/consumables/ArmorKit.java#L20-L34,isUpgradable,isIdentified,info)、[刻笔](~/items/consumables/Stylus.java#L18-L38,isUpgradable,isIdentified,info,price)、[配重石](~/items/consumables/Weightstone.java#L22-L39,isUpgradable,isIdentified,info,price) 各自保存选择提示、结果文本、动作及耗时；只有刻笔还把刻印设成默认动作。
- [红](~/items/consumables/UpgradeBlobRed.java#L17-L36,isUpgradable,isIdentified,price,info)、[紫](~/items/consumables/UpgradeBlobViolet.java#L17-L35,isUpgradable,isIdentified,price,info)、[黄](~/items/consumables/UpgradeBlobYellow.java#L17-L35,isUpgradable,isIdentified,price,info) 各有升级次数、名称和图标，但紫、黄的提示、动作、成功日志和详情均查红色的消息，不按自身类型取详情。

[物品窗口](~/windows/WndItem.java#L54-L61) 遍历 `actions(hero)`，按钮原样传回动作字符串，执行后关窗。六种主动用品在[丢下、投掷](~/items/Item.java#actions,doDrop,doThrow)后追加自己的动作；执行时用 Java `==` 比引用，命中只写共享的 `curUser` 并打开选择，不写 `curItem`。否则交给[父类](~/items/Item.java#L122-L140,curUser)，它写两者并用 `equals` 判断丢下或投掷。不要把同文不同对象的动作也当作命中；默认动作为空时硬调单参执行会在父类解引用空值，正常[快捷栏选择](~/windows/WndBag.java#L405-L405)要求默认动作非空，[点击快捷栏](~/ui/QuickSlotButton.java#L84-L84)才走单参入口。[套件](~/items/consumables/ArmorKit.java#actions,execute)、[刻笔](~/items/consumables/Stylus.java#actions,execute)、[配重石](~/items/consumables/Weightstone.java#actions,execute)、[红](~/items/consumables/UpgradeBlobRed.java#actions,execute)、[紫](~/items/consumables/UpgradeBlobViolet.java#actions,execute)、[黄](~/items/consumables/UpgradeBlobYellow.java#actions,execute)

[选择入口](~/scenes/GameScene.java#selectItem)先取消选格，本单元的模式都走 `lastBag`。无名物品禁用；按返回键传 `null`，点击已离开包且不在装备栏的对象只关闭窗口，正常点击则先关闭再传对象。[背包](~/windows/WndBag.java#onBackPressed,L387-L407,L435-L443) 各实例的监听器忽略空值，否则对套件和刻笔直接转为护甲，配重石转为武器再开窗，胶团直接接收物品；没有重复验证类型，错误类型不能当作取消。[套件](~/items/consumables/ArmorKit.java#itemSelector)、[刻笔](~/items/consumables/Stylus.java#itemSelector)、[配重石](~/items/consumables/Weightstone.java#itemSelector)、[红](~/items/consumables/UpgradeBlobRed.java#itemSelector)、[紫](~/items/consumables/UpgradeBlobViolet.java#itemSelector)、[黄](~/items/consumables/UpgradeBlobYellow.java#itemSelector)

实际使用都先从当前使用者的包中 `detach` 一件，不检查返回值。数量非正返回空；仅一件时可堆叠物先在快捷栏留占位，再按对象身份递归移除；多件先减数量、刷新快捷栏，再用同类构造和存档复制出一件，复制抛出异常返回空而不撤销扣除。[拆出一件](~/items/Item.java#L204-L238,detachAll) 收集时已在包中即成功，否则优先交给愿接收的子包，再按运行时类合堆，最后才试新槽位；满包提示失败，不会自动落地。[收集](~/items/Item.java#L149-L192,isSimilar)

## 加固材料从哪里来，铁匠如何使用

[蟹王](~/actors/mobs/CrabKing.java#L88-L88)给护甲材料，[骷髅王](~/actors/mobs/SkeletonKing.java#L90-L90)给武器材料，[盗贼王](~/actors/mobs/ThiefKing.java#L64-L64)和[天狗](~/actors/mobs/TenguDen.java#L73-L73)各给戒指材料，后者这种材料还可进[护符链](~/items/bags/AnkhChain.java#grab)。这些死亡奖励和[矮人王墓的套件](~/actors/mobs/DwarfKingTomb.java#L107-L109)都传死亡位置给[自动拾取](~/items/Item.java#autocollect,doPickUp)：关闭时掉在该位置，开启时先尝试收取，成功调用 `spendAndNext(0)` 并提示，失败掉在英雄脚下。法杖材料不同：[制杖师交奖](~/windows/WndWandmaker.java#L74-L98)先比较提交物与查得对象是否同一件，未诅咒的尸尘或数量大于一的腐莓种子才额外在制杖师处掉一份，随后对非空提交物先拆一件再移除整堆。

[转化井](~/actors/blobs/WaterOfTransmutation.java#L94-L105,changeAdamant)把任一材料换成新材料：每次 `Random.Int(4)` 依次对应甲、戒、杖、武器，默认杖；同类就重抽，非空结果移除井的日志标记。这里和下文吞升级的井共用[井水处理](~/actors/blobs/WellWater.java#affect,affectHero)：英雄未受影响时取堆顶，换成不同对象则原堆多件减一再放新品，单件直接替换，刷新精灵并清空井水；返回空则反复抽八邻格直到可通行或标为 `avoid`，将 `pickUp()` 结果抛过去，返回失败且不清水。

1. [铁匠交互](~/actors/mobs/npcs/Blacksmith2.java#interact,checkAdamant,tell)用[随身物品查找](~/actors/hero/Belongings.java#getItem)确认任一种材料。没有先提示缺材料；有材料但无暗金或数量不足则提示缺金。普通需至少 50，开启 `questTweaks` 时 0 不足、恰好 1 落到最后的缺材料提示、至少 2 才开窗；交互返回假。
2. [第一格](~/windows/WndBag.java#L401-L403)限未加固且可升级，第二格限四种材料。[窗口](~/windows/WndBlacksmith2.java#L55-L86,itemSelector)取消不改已选项，两格齐全才调用[校验](~/actors/mobs/npcs/Blacksmith2.java#verify)，依次拒绝同一对象、第一件未鉴定、诅咒、已加固、负等级、不可升级或极速戒指。护甲、戒指、杖各配对应材料，武器材料只配近战或回旋镖；不匹配也返回消息。仅返回空才启用确认，否则显示消息并禁用。
3. [确认](~/actors/mobs/npcs/Blacksmith2.java#upgrade)不再校验，先写加固标志；普通扣材料，调整任务时保留并提示。重新查暗金，仍超过对应门槛才扣 50 或 1；[按数量拆分](~/items/Item.java#L240-L272)从多件堆直接减，故普通恰好 50 会先留零件堆，再由铁匠复查后整堆移除。即使金不足跳过扣金，仍打印成功并 `spendAndNext(2)`，没有等待操作动画的环节。[英雄](~/actors/hero/Hero.java#spendAndNext)

## 刻笔与套件都选护甲，但只有套件换对象

[非首领层](~/levels/Level.java#L187-L208)在[刻笔判定](~/Dungeon.java#asNeeded)中以已安排数量加一的 12 倍为随机上界，小于深度才加入待生成列表并计数；[商店](~/levels/rooms/special/ShopRoom.java#L231-L250)的十路稀有品抽取默认分支也产生刻笔。两种用品都用 [ARMOR](~/windows/WndBag.java#L407-L407)，不排除职业甲、未鉴定或诅咒甲。

- [刻笔](~/items/consumables/Stylus.java#inscribe)扣除后以旧名提示，再调[无参刻印](~/items/armor/Armor.java#L307-L317)。按权重构造新刻印，与旧刻印同类则重抽；[构造异常](~/items/armor/Armor.java#L382-L389)返回空，后续 `getClass()` 将出错，此时笔已扣但未耗时。正常交给[带参刻印](~/items/armor/Armor.java#L294-L305)，无变有才给防御加一份阶数，有换有不加，有变无才减。随后启动原地操作、中心紫粒子和燃烧声，再耗时并置忙。
- [套件](~/items/consumables/ArmorKit.java#upgrade)先发中心套件粒子、耗时并置忙，再以旧名提示。[转换](~/items/armor/ClassArmor.java#L18-L55)按战士、盗贼、法师、女猎手新建对应职业甲，没有兜底；只复制力量要求和防御，再传旧刻印对象给带参刻印，不复制等级、诅咒和加固。新甲[阶数为六且初始无刻印](~/items/armor/Armor.java#L45-L60)，故旧甲有刻印还会在复制的防御上再加六。旧甲正是装备栏对象才直接换引用、更新英雄外观；否则从包中拆旧甲、收新甲，失败没有补掉落。最后启动操作、播放唤起声。新甲[特殊动作](~/items/armor/ClassArmor.java#L74-L81)在已装备、生命至少三且非推箱关才追加到动作表。

## 配重石的第二次选择

[商店](~/levels/rooms/special/ShopRoom.java#L193-L199)深度六同时放重生十字架和配重石，其他深度二选一。[武器过滤](~/windows/WndBag.java#L406-L406)允许近战、回旋镖和 `JupitersWraith`，不是任意投掷物，也不同于铁匠配对。

[配重窗口](~/items/consumables/Weightstone.java#L111-L122,L124-L136)以武器作标题，按窗口宽度和两侧边距排多行说明，虽保存 `TXT_CHOICE` 又重新取了一次消息。[按钮](~/items/consumables/Weightstone.java#L138-L178,onSelect:181-182)按轻、重、取消的顺序向下排列，等宽等高，跳过当前配重，按取消按钮下沿取整再加边距定高；按索引选择的空方法不负责提交。取消只关闭，轻、重都是先关窗，再向[外层应用方法](~/items/consumables/Weightstone.java#apply)传原武器及真、假，扣石后覆盖 `imbue`，用外层成功文本而非内层按钮文本提示，执行操作、播放挥空声，再耗时置忙。

[英雄伤害和攻击间隔](~/actors/hero/Hero.java#L364-L374,L440-L444)会调用武器的方法。[基础武器](~/items/weapon/Weapon.java#L53-L57,speedFactor,L180-L180)默认无配重，轻、重分别用 0.667、1.667 乘基础延迟，再应用狂怒和力量不足修正；伤害返回前分别乘 0.7、1.5 并用 `Math.round` 取整，不是改命中率。配重随[武器存读](~/items/weapon/Weapon.java#L83-L97)，[转化武器](~/actors/blobs/WaterOfTransmutation.java#L158-L158)也复制它。

## 三色升级胶团如何生成和使用

[吞升级的井](~/actors/blobs/WaterOfUpgradeEating.java#affectItem,eatUpgradable,eatStandard)先问能否升级。能则每次重新抽 `Random.Float()`，依次和等级整除 10、5、3 的商作严格小于比较，首次命中给紫、红、黄，否则随机 `SEEDRICH`。因此等级 4 要抽三次才出黄，不是第一次就有四成概率出紫；负等级也走完三次。不可升级的卷轴、药水、刻笔只抽一次，小于 0.1 给黄，否则同样走种子生成；其余返回空，包括胶团本身。

[背包筛选](~/windows/WndBag.java#L398-L398)要求可升级，且未加固时低于 15，已加固则不限级；[查询](~/items/Item.java#isReinforced)返回 `reinforced`。神器[基类](~/items/artifacts/Artifact.java#isUpgradable)返回假，但如[血杯](~/items/artifacts/ChaliceOfBlood.java#L33-L34,isUpgradable)、[沙漏](~/items/artifacts/TimekeepersHourglass.java#L36-L37,isUpgradable)都返回真且初始加固，所以神器分支实际可达。

[红](~/items/consumables/UpgradeBlobRed.java#upgrade)、[紫](~/items/consumables/UpgradeBlobViolet.java#upgrade)、[黄](~/items/consumables/UpgradeBlobYellow.java#upgrade)均先扣一件。若为神器且等级低于自身 `levelCap` 或已达 50，提示无法升级，新建同色一件用无参 `collect()` 交给全局英雄，失败不补掉落，立即返回，不耗时、不启动动画。否则以升级前名称提示；已加固分别传 3、5、1，未加固传该数与 `15 - level` 的较小者。50 只是神器操作前的判断，不逐级检查。随后原地操作、上升粒子、耗时、置忙。

[批量升级](~/items/Item.java#L314-L332)对正数逐次分派无参升级，非正不循环；基础操作解除诅咒、标明诅咒已知、加级并刷新快捷栏。不能直接加等级：[护甲](~/items/armor/Armor.java#L144-L158)每次增防降力量要求，[法杖](~/items/wands/Wand.java#L218-L227)更新上限后补一充能且不越上限，[戒指](~/items/rings/Ring.java#L121-L135)有状态时先卸再重建并尝试挂回原主人，[沙漏](~/items/artifacts/TimekeepersHourglass.java#L125-L127)还增加充能上限。

## 网页版接口与验证建议

- 建议在 `src/logic/items/consumables/` 下将四种材料合写在 `Adamant.ts`，保留四个独立构造器和存档登记名，以便按类型配对、重抽和查找。三色合写在 `UpgradeBlob.ts`，共用接收目标、次数和退款构造器的函数，保留具体物品类；`ArmorKit.ts`、`Stylus.ts`、`Weightstone.ts` 各写一种，因为替换、原位修改和二次确认的时序不同。底层物品用登记表 `classOf` 找具体类型，纯类型依赖用 `import type`，不让父类反向导入子类。
- 逻辑提供 `actions(hero)` 返回有序动作列表，`execute(hero, action)` 不返回操作结果，向界面请求模式、提示和一次性 `Item | null` 回调。保留动作对象身份而非按译文匹配，回调绑定原消耗品，使用者按共享字段读取。`src/ui/` 下的背包和配重窗只显示逻辑给的候选，后者回传轻、重或取消；铁匠由逻辑提供 `verify` 返回错误消息或空、`upgrade` 执行扣款，井水返回替代品或空。随机数用逻辑注入的游戏随机源，不在界面预抽。
- 逻辑按上述次序通知日志、声音、粒子和操作动画。六种成功动作的耗时参数均为 2，不是直接给时钟加 2：[沙漏冻结](~/actors/hero/Hero.java#spend,busy)可接管时间，否则[角色](~/actors/Char.java#L317-L332)按减速、寒冷、加速等折算；忙只清 `ready`。[操作播放与完成](~/sprites/CharSprite.java#operate,L427-L443)在没有优先动画回调时回到闲置并通知[英雄](~/actors/hero/Hero.java#L1805-L1841)，普通改造不走开门开箱分支，清动作后由[角色](~/actors/Char.java#onOperateComplete)调用 [next](~/actors/Actor.java#next)，仅当前行动者是自己才释放。画面应异步回报完成，不能在发出动画请求时同步恢复，也不能再额外推进一次。
- 由逻辑构造存档数据、平台负责读写，不保存窗口闭包。[物品](~/items/Item.java#L474-L509)先恢复数量和已知标志，按等级正负回放升级或降级，再恢复诅咒和加固，英雄尚空才恢复快捷栏；[护甲](~/items/armor/Armor.java#L67-L79)随后恢复刻印，[职业甲](~/items/armor/ClassArmor.java#L60-L72)最后用保存的力量要求和防御覆盖。测试带刻印防御 20 的旧甲转换后应为 26，读档仍为 26，不能因重复刻印变成 32。
- 用固定随机序列验证等级 4 入井后的下一次抽样位置，TypeScript 必须向零截断整数除法；用 14 级普通护甲吃紫验证只升级一次，用 49 级加固血杯吃紫验证越过 50，再用一份验证退款且不耗时。另测轻武器二次选择只能加重或取消，取消保持库存和时钟；测试同名不同对象的两件甲时只替换被选中的一件。以上用例分别对应[井水](~/actors/blobs/WaterOfUpgradeEating.java#eatUpgradable)、[紫胶团](~/items/consumables/UpgradeBlobViolet.java#upgrade)、[配重](~/items/consumables/Weightstone.java#L138-L178)和[套件](~/items/consumables/ArmorKit.java#upgrade)。
