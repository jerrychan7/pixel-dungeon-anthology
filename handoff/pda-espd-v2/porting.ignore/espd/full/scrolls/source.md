# 卷轴：认出种类、选物和施放效果

## 从背包取出的是哪一张

[Scroll](S/Scroll#Scroll:17-17,AC_READ,actions,TIME_TO_READ) 可以堆叠，默认动作和追加到物品菜单的动作都是阅读；从[快捷动作](items/Item#execute:138-140)传默认值，或从[物品窗口](windows/WndItem#L59)传按钮动作，最后都进 [execute](S/Scroll#execute,TXT_BLINDED,TXT_CURSED,doRead)。不是阅读就交回[物品的丢弃和投掷分支](items/Item#execute:122-136)；阅读先查失明，再查受诅咒的魔法书充能状态，任一阻止都只提示，不取物、不耗时。除咒卷轴只豁免第二项。[动作初始化](S/Scroll#L63-L66) [阅读判断](S/Scroll#execute:104-116)

允许阅读才写 `Item.curUser`，再把 `detach(backpack)` 的返回值写进 `Item.curItem`，但调用 `doRead()` 的仍是原对象。[调用次序](S/Scroll#execute:113-117) [共享字段](items/Item#curUser,curItem) 只剩一张时先将快捷栏变占位符，再按对象身份从包或子包移出，即便没找到也返回自身；多张则先减量、刷新快捷栏，再用同类无参构造和存档复制取出一张并执行脱离回调。[取一张](items/Item#detach:204-238,detachAll) 数量非正或复制异常返回空，后者不恢复数量；入口没有空值保护，立即生效的卷轴仍能执行，而选物回调解引用空的 `curItem` 会失败。[读取当前卷轴](S/InventoryScroll#itemSelector)

通常用 [spendAndNext](actors/hero/Hero#spendAndNext,spend:459-464) 按 `TIME_TO_READ` 请求一单位时间：先忙碌，交给时间冻结或正常计时，再由 [next](actors/Actor#next) 仅在自己正行动时释放调度。不要把音效完成当作恢复信号。[解除隐形](actors/buffs/Invisibility#dispel) 针对全局英雄，还会先让斗篷隐身执行一次再移除，并移除时间冻结。因此[立即阅读](S/ScrollOfRecharging#doRead)先解除再花时间，和[选物成功](S/InventoryScroll#itemSelector)先花时间再解除，在冻结中可能有不同结果。

## 同一种卷轴共享什么

开局由[地牢](Dungeon#L193,L990,L1077,L1130)初始化，全局保存时写入，读档在还原英雄前恢复。[类序列、符文、图片和管理器](S/Scroll#scrolls,runes,images,handler,initLabels,save,restore)按固定类序列配对；新局每类从剩余符文抽一个下标，连同同位置图片一起移走，不是洗两次牌。[分配](items/ItemStatusHandler#ItemStatusHandler:35-46) [构造与重同步](S/Scroll#Scroll:84-87,syncVisuals,rune)按实际类取图和符文，遗骨物品也会[再同步](Bones#L183)。

[存档](items/ItemStatusHandler#save,restore)按 Java 类字符串加后缀写图片、符文、已知标记；恢复按类逐个处理，版本大于 4 且有符文键才沿用旧搭配，从余表分别按值删除，否则当场重抽但仍可继承旧的已知标记。不能改成先保留全部旧搭配再给新类抽签，也不能把图片值当下标。[恢复构造](items/ItemStatusHandler#ItemStatusHandler:49-59)

[isKnown、isIdentified 与 setKnown](S/Scroll#isKnown,isIdentified,setKnown,ownedByBook)看类，不看单件等级。非书本所有且未知时才登记并更新快捷栏；[know](items/ItemStatusHandler#know,isKnown)在只剩一种未知时自动补入最后一种，直接读档添加则没有这一步。[identify](S/Scroll#identify)还会[标记单件等级和诅咒已知并返回自身](items/Item#identify)，不同于法师预知鉴定、盗贼预知地图时只调 `setKnown`，也不同于测试模式批量鉴定后入包。[职业及测试入口](actors/hero/HeroClass#initMage:189-189,initRogue:228-228,playtest:269-283)

[图鉴](windows/WndCatalogus#L109-L125)分别取[已知、未知](S/Scroll#getKnown,getUnknown,allKnown)，前者是原集合，后者是新算的差集；全知只比较集合大小和类数。[集合来源](items/ItemStatusHandler#known,unknown) 未知时[名字和说明](S/Scroll#name,info)带符文，已知用真名和各自的 `desc`；[角标](S/Scroll#initials:19-19,initials:183-185)未知返回空，已知可为零，[背包](windows/WndBag#L353-L355)和[快捷栏](ui/QuickSlotButton#L148-L150)都读它。卷轴本身[不可升级，默认按每张 15 计价](S/Scroll#isUpgradable,price)。

[两组生成权重](items/Generator#L197-L225)与符文表用途不同：普通组升级、灌注、再生权重为零，第二组非零；不能按普通随机表推断没有实物。[生成关卡](levels/Level#L200-L217)可单独安排升级和灌注，[商店](levels/rooms/special/ShopRoom#L169-L172)放鉴定、除咒、再生或地图以及普通随机卷轴，[图书室](levels/rooms/special/LibraryRoom#L70-L72)可先找预留奖励，[变形井](actors/blobs/WaterOfTransmutation#changeScroll)在升级和灌注间互换，其他反复从普通组抽到异类，[吞噬井](actors/blobs/WaterOfUpgradeEating#affectItem,eatStandard)按普通物品转成黄色升级物或随机种子。

[卷轴筒](items/bags/ScrollHolder#L32)可以收卷轴；[普通层放置](levels/RegularLevel#L320-L326)避开明暗火陷阱，不等于防火：[燃烧](actors/buffs/Burning#L59-L67,L82-L87)从英雄背包取一张或处理盗贼携物，[地面堆](items/Heap#L257-L260)直接移除卷轴对象。各类初始化的 `consumedValue` 不是售价：[冰霜](items/artifacts/RingOfFrost#L176-L202)和[解离](items/artifacts/RingOfDisintegration#L278-L304)两件神器只吃已鉴定卷轴，累计分数、耗时并取一张，严格超过当前门槛且等级不足十才升级一次。另有[魔法书吸收](items/artifacts/UnstableSpellbook#L262-L287)，要求已鉴定且匹配候选前两项之一，移除该候选、取一张并升级书，都不执行阅读。

## 魔法书造出的卷轴和取消选择

[魔法书阅读](items/artifacts/UnstableSpellbook#execute:88-155)先检查失明、装备、余量、诅咒，通过后立即扣一次充能并刷新快捷栏。低于 30 级抽普通组，30 到 44 级抽第二组，两者遇空重抽，对鉴定、地图、除咒还做二分之一重抽，低档另有升级和灌注重抽条件；这两档写 `ownedByBook=true`。45 级起从第二组抽两种不同的卷轴，鉴定和地图仍有二分之一重抽，除咒改五分之一，第二张先排除同类；按名字二选一，**两张都未写所有权标志**。[两档赋值与二选一回调](items/artifacts/UnstableSpellbook#execute:113-155)

书传自己[本地化的动作字符串](items/artifacts/UnstableSpellbook#AC_READ)，须与[卷轴动作](S/Scroll#AC_READ,execute)按内容相等才进入阅读；不等则走普通物品分支，不能凭调用者强制施放。匹配时单张临时物即使不在包内也可成为当前卷轴，所以高档选出的未知卷轴能登记种类，已知的选物卷轴甚至可能在取消后进包；低档不登记也不退物。[未找到仍返回自身](items/Item#detachAll) [登记条件](S/Scroll#setKnown) [取消分支](S/InventoryScroll#itemSelector)

[InventoryScroll](S/InventoryScroll#InventoryScroll,inventoryTitle,mode,doRead,identifiedByUse) 默认标题和模式为普通选物、全部物品，具体类改写。读之前未知就尝试登记并将共享 `identifiedByUse` 置真，即使书阻止了登记；已知则置假。[场景](scenes/GameScene#selectItem)先取消选格，这些模式走上次背包选择，等待输入，不先耗时。[窗口](windows/WndBag#onBackPressed,L435-L449)返回键送空；点击已不在包中也未装备的物品只关窗，不等于返回；有效选择先关窗再回传物品。

- 选中时，[共享监听器](S/InventoryScroll#itemSelector,onItemSelected)在取出的卷轴上调用子类，之后耗时交回调度、播阅读声、解除隐形；子类正常提前返回也会走完。成功不清 `identifiedByUse`，下次读时覆盖。
- 送空且是书所有就什么也不做；否则原来已知则[尝试回收](items/Item#collect:149-188)，按子包接收、同类堆叠、空位依次处理，满包提示失败，监听器不另行掉落。[取消](S/InventoryScroll#itemSelector)
- 原来未知且非书所有才[以当前名字询问](S/InventoryScroll#confirmCancelation,TXT_WARNING,TXT_YES,TXT_NO)：返回键无效，第一项耗时、清标志，不退物也不播阅读声或解除隐形；第二项用原模式标题重新选，不再取卷或重算已知。其他索引没有动作。

## 选物后改的是哪个对象

[窗口筛选](windows/WndBag#L396-L416)在回调之前。鉴定看 `!isIdentified()`，灌注只给近战武器、回旋镖或护甲，升级要求可升级且未强化时等级小于 15，强化后不限此值；不要把露珠的另一套限制搬来。

- [鉴定](S/ScrollOfIdentify#ScrollOfIdentify,L12-L20,onItemSelected,desc,price)用 `UNIDENTIFED`，在英雄上方显示鉴定效果，再调目标自己的 `identify()`，最后用变化后的物品记日志；已知单价 30，未知回落默认。若选中另一种卷轴，会再走[按种类登记](S/Scroll#identify)。
- [灌注](S/ScrollOfMagicalInfusion#ScrollOfMagicalInfusion,L17-L25,TXT_INFUSE,onItemSelected,desc)先以全局英雄对目标除咒，再给武器或护甲传布尔真，按升级后的名字提示并在使用者处显示上升效果。[近战](items/weapon/melee/MeleeWeapon#upgrade:43-48)和[回旋镖](items/weapon/missiles/Boomerang#upgrade:40-47)各改攻击参数，然后[武器](items/weapon/Weapon#upgrade:183-193)有附魔走进阶、否则附魔；[护甲](items/armor/Armor#upgrade:148-157)随机刻印、提高防御并降低力量要求，最后都交父类升级。灌注不覆盖默认价。
- [升级](S/ScrollOfUpgrade#ScrollOfUpgrade,L16-L24,onItemSelected,upgrade,desc,price)不论是否已知单价都是 100。先除咒，再看神器当前等级：低于自身上限或已达 50 就提示、另造普通升级卷轴[尝试收进全局英雄背包](items/Item#collect:190-192)并返回，除咒不撤销。神器[默认不可升级](items/artifacts/Artifact#isUpgradable)，但[魔法书](items/artifacts/UnstableSpellbook#isUpgradable)覆盖为可升级，不能删掉这条路径。允许时 `upgradeTweaks` 开启就调十次，否则一次，显示效果后仅把超过 50 的神器等级写回 50，不回滚其他副作用。[按次数逐次调用](items/Item#upgrade:326-332)
- [多重升级](S/ScrollOfMultiUpgrade#ScrollOfMultiUpgrade,L13-L20,onItemSelected,upgrade,desc)也先除咒，但只实际升级一次，循环五次的是粒子效果；没有神器判断和十次开关。它不在[符文表](S/Scroll#scrolls)或[两组生成表](items/Generator#L197-L225)中，若按正常初始化的管理器直接构造，将在[同步图片](S/Scroll#syncVisuals)时因[空值拆成整数](items/ItemStatusHandler#image)失败。上述回调是方法语义，不代表正常流程能造出它。

[升级粒子](S/ScrollOfUpgrade#upgrade)也被[铁匠](actors/mobs/npcs/Blacksmith#L166)、[魔弹法杖](items/wands/WandOfMagicMissile#L122,L139,L145)和[短剑](items/weapon/melee/ShortSword#L94,L100)单独调用，不应在这里升级物品；[红](items/consumables/UpgradeBlobRed#L76)、[紫](items/consumables/UpgradeBlobViolet#L75)、[黄](items/consumables/UpgradeBlobYellow#L75)三种升级物只借用不能升级的提示。拾取时[英雄](actors/hero/Hero#L781-L788)特别判断已知的升级或灌注，[念动力法杖](items/wands/WandOfTelekinesis#L148-L153)也会查升级卷轴；[剥夺陷阱](levels/traps/FleecingTrap#L61-L67)对这两种的多张堆叠另作判断，不能用售价代替实际类型。

## 除咒和充能不要求先选物

[除咒](S/ScrollOfRemoveCurse#ScrollOfRemoveCurse,L22-L26,TXT_PROCCED,TXT_NOT_PROCCED,doRead,desc,price)闪光、读声、解除隐形后，先传背包顶层快照，再传武器、护甲和四个杂项槽；第二次调用在逻辑或左侧，第一次成功也照做。然后无条件解除虚弱，按两次是否至少一次成功提示，登记并耗时；只解虚弱仍是未净化提示。已知单价 30，否则默认。[装备单独净化](actors/hero/Belongings#uncurseEquipped)则仅传装备，不解虚弱。

[uncurse(hero, ...items)](S/ScrollOfRemoveCurse#uncurse)跳过空项；只对被诅咒的项调自身除咒，随后等级仍负时按负值绝对值的两倍逐次升级，最后检查是否真的不再被诅咒。传入袋子时，无论袋子是否被诅咒，都再检查直接内容，不递归更深；一次调用内任一成功才在传入英雄处发一次粒子并返回真。[基础物品](items/Item#uncurse,upgrade:314-332)清诅咒，普通升级还标记诅咒已知、增加等级并更新快捷栏。例：普通受诅咒物品为 −2，先升四次至 +2，再接受普通升级才是 +3；无诅咒的 −2 不会这样翻转。

[充能](S/ScrollOfRecharging#ScrollOfRecharging,L15-L19,doRead,charge,desc,price)先调用[所属物品的 charge(true)](actors/hero/Belongings#charge)，遍历时只把不满的法杖充满、更新各自快捷栏，返回改变的法杖数而非充入点数。总有能量粒子、阅读声、解除隐形和同一提示，正数时另显充能图标，随后登记耗时；已知单价 40，否则默认。静态 `charge(hero)` 只发粒子：[食物](items/food/Food#L63-L65)、[无味果](items/food/Blandfruit#L167-L168)、[丰饶之角](items/artifacts/HornOfPlenty#L86-L87)、[随机法杖](items/wands/RandomWand#L211-L212)另调背包充能，[英雄攻击](actors/hero/Hero#L1213-L1221)则可自己给单杖加一次。
