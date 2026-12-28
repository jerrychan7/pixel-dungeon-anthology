## 实例的等级、鉴定与显示

[普通物品](I#uncurse,reinforce,reinforced,isReinforced,isEquipped,isUpgradable)默认没装备、可升级；祛咒只清诅咒，加固只置标志，两者返回自身。[背包选择](windows/WndBag#L396-L405)不是只看可升级：普通升级模式对未加固者还有等级上限，[红色强化材料](items/consumables/UpgradeBlobRed#L84-L87)也会按剩余空间限制升级数，加固者不受这项限制。[单次升级](I#upgrade:314-323)先祛咒，再设诅咒已知、等级加一、刷新快捷栏；[单次降级](I#degrade:334-338)只减等级。两者都返回自身。[多次升](I#upgrade:326-331)或[降](I#degrade:341-346)按正次数逐次虚调用并返回原对象，非正数不反向操作。例如[转化法杖](actors/blobs/WaterOfTransmutation#changeWand:215-229)把新杖清至零再传旧等级给升级，有负等级也不会因此降级；[升级卷轴](items/scrolls/ScrollOfUpgrade#onItemSelected)则可按设置单次或十次升级，神器还另有拒绝并补卷、限制最终等级的分支。[铁匠重铸](actors/mobs/npcs/Blacksmith#upgrade:166-167)另调[激发](I#evoke)让英雄发出粒子，不是升级本身必有的效果。

[鉴定](I#identify,visiblyCursed,visiblyUpgraded)只把两种已知标志设真并返回自身；是否显咒要同时有咒且已知，等级未知时可见等级为零。[物品格](ui/ItemSlot#L159-L197)取状态和可见等级，还会用特定武器充能、钥匙深度或瓶子容量覆盖部分文字。[初始数量](I#quantity:58-58,quantity:428-429,quantity:432-434,status)是一，读取返回原数，写入不限制数值并返回自己；恰好一件状态为空引用，其他显示十进制数。[转成字符串](I#toString,TXT_TO_STRING,TXT_TO_STRING_X,TXT_TO_STRING_LVL,TXT_TO_STRING_LVL_X)却只在多于一件时带数量，已知非零等级才带正负号，两条件独立组合，名字用可覆盖的显示名。

[名字和图像](I#name:54-54,name:404-405,trueName,image:55-55,image:412-413,glowing)默认从字段读，发光为空，`trueName` 不经显示名覆盖。[资料](I#info,desc,price,random)默认返回空描述，售价为零，随机初始化直接返回自己；[生成器](items/Generator#random:411-418)按类无参构造后调用随机初始化，跟造占位不同。[戒指](R#random)可直接写负等级和诅咒，不能改成升级流程。[消耗价值](I#consumedValue)默认零，[升级卷轴](items/scrolls/ScrollOfUpgrade#L19-L23)另设；[冰霜](items/artifacts/RingOfFrost#L174-L201)和[解离](items/artifacts/RingOfDisintegration#L276-L300)两件神器选已鉴定卷轴时直接加该值、扣时并取一张，累计严格超过按等级算的阈值且未到上限才升级，不按售价算。

[复活保留和遗骨候选](I#unique,bones)是独立标志。复活时[遍历背包快照](actors/hero/Belongings#resurrect:176-188)，钥匙先单独处理，本层的取走；其他独特物品保留，其余未装备者整件移除。[选遗骨](Bones#L87-L110)检查能否进入遗骨，堆叠数量还可重取；[取遗骨](Bones#L169-L185)可给可升级物品加已知诅咒、按深度降级并隐藏等级，随后[同步外观](I#syncVisuals)，基类无操作，三类随机外观物品重查本局映射。

### 为什么读档不能直接写等级

[写入](I#storeInBundle,QUANTITY,LEVEL,LEVEL_KNOWN,CURSED,REINFORCED,CURSED_KNOWN,QUICKSLOT)保存数量、等级、等级已知、诅咒、加固和诅咒已知；快捷栏中有这个对象才存位置。名称、能否进遗骨、消耗价值等不由这段保存。[恢复](I#restoreFromBundle:487-501)先读数量和两个已知标志，再从对象当前等级按存入值的正负回放升级或降级，最后写回诅咒及加固，**不再写回诅咒已知**。例如基类正一级、诅咒真但未知，读后仍有咒却变得已知。又如[法杖升降](items/wands/Wand#upgrade,degrade)会重算容量，升级还补充电量；[子类恢复](items/wands/Wand#restoreFromBundle)在父类完成后再读保存的容量、电量等，直接赋等级会跳过中途效果。

[读槽位](I#OLDSLOT,restoreFromBundle:503-511)只在全局英雄为空时做，旧键 `quickslot` 只要存在就进零号，优先于 `quickslotpos`。这与[载入英雄前清空引用](Dungeon#loadGame:1129-1130)配套，正常游戏里拆堆也会调用恢复，但不会把复制品放进原槽。[占位](QuickSlot#storePlaceholders,restorePlaceholders)另以有序列表和布尔位置数组保存；[袋子读档](items/bags/Bag#restoreFromBundle)逐个收取非空对象，仍能触发合并、排序、替换和子类钩子。[存档容器](~Bundle#get:85-103,getCollection:175-188,getBoolean,getInt)按保存类名和别名构造、恢复，异常返回空；集合读到这种空对象仍可继续，数组结构异常则返回已经读到的部分，缺整数或布尔量按零或假读。

## 为什么同一局里外观不变

[新局](Dungeon#init:193-201)依次初始化卷轴、药水、戒指，随后重置快捷栏；[保存](Dungeon#saveGame:990-992)同序写入，[读档](Dungeon#loadGame:1058-1081)先读版本并重置快捷栏，三组映射都恢复后才恢复占位。这也是无参构造物品之前必须完成的准备：[卷轴](S#initLabels,save,restore,syncVisuals,L84-L87)、[药水](P#initColors,save,restore,syncVisuals,L106-L109)、[戒指](R#initGems,save,restore,syncVisuals,L80-L83)各自有静态处理器，实例构造时就向它取图号和符文、颜色或宝石。

- [三参构造](H#ItemStatusHandler:21-46,items,images,labels,known:19-19)保留类型数组，建两张空映射和已知集合，复制标签和图号为两个候选列表。按类型顺序，每次以剩余标签数调用[整数随机](~Random#Int:25-26)，同一索引在两表各取一项并删除；不是两次抽取，也不要求用尽所有候选，例如[戒指的宝石有富余](R#rings,gems,images)。[图号、标签、已知判断](H#image,label,isKnown)按对象实际类精确查找，不沿继承链找。未登记类的标签可为空，图号拆箱会失败；候选不足时即使零上界随机返回零也无法读取空列表。
- [写映射](H#save,PFX_IMAGE,PFX_LABEL,PFX_KNOWN)按类型数组遍历，用 Java 类的 `toString()`（普通类为 `class ` 加完整类名）拼 `_image`、`_label`、`_known`，不是实例名。[四参构造](H#ItemStatusHandler:49-58)直接建空表并[依次恢复](H#restore:76-118)。版本严格大于四且有该类标签键时，直接采用存储标签和图号，分别按值删除首个匹配候选，找不到就不删；不检查图号键是否存在。其他情况从当前剩余候选同索引随机配对。两路均能保留真值的已知键，不经主动识别。没有先给后来出现的旧物品预留外观，因此前面缺键的类可能抽到后面旧类的标签，后者照用，出现重复。
- [主动识别](H#know)先加入实际类，集合大小恰为类型数减一时，再按原数组顺序加首个未知类并停止。读档直接加集合不会补最后一种。[已知](H#known:147-148)返回原集合，[未知](H#unknown)每次从数组重新求差。[图鉴](windows/WndCatalogus#L109-L128,ListItem:141-156)通过[药水](P#getKnown,getUnknown)和[卷轴](S#getKnown,getUnknown)先列已知再列未知，组内没有按名称排序；尝试构造，已识别显示实际图和显示名，未识别显示占位图却用真名，构造或显示异常被忽略。
- [药水](P#setKnown,identify,name:249-250,info,allKnown)来自果实时不新增认识，否则新识别才刷新快捷栏；鉴定只尝试认种类，未知时按颜色显示。[卷轴](S#setKnown,identify,isIdentified,allKnown)来自书时也不新增认识，鉴定仍调父类但判断只看种类。两类的全知检查都比数组长度。[戒指](R#setKnown,identify,isIdentified,allKnown)鉴定兼做种类和实例鉴定，判断也需要两者；其全知检查却是等于总数减二，不是大于等于。正常逐种识别时，从剩两种再识别一种会自动补最后一种，反而不再满足该检查。

## 网页版怎样拆和验证

以下是移植建议，不假定其他变体共用实现。

- `src/logic/items/Item.ts` 保留实例、共享使用者和物品、排序比较器、收取拆分、选格和投掷完成后的规则。`Hero`、`Bag` 等仅作类型时用 `import type`，判断袋子、回旋武器等子类时在方法里从 `classOf` 取构造器，不能让父类运行时导入子类。全局写入统一用 `Item`，判空用 `curItemOrNull`、`curUserOrNull`、`Dungeon.heroOrNull`；不用子类静态赋值遮蔽父类。[读卷轴再选物](S#execute:114-116)要验证取得的是拆出的那一件。
- 把同名字段改为 `quantityValue`、`imageValue`、`nameValue`，保留查询方法与真名的区别。`collect(): boolean` 调 `collectInto(bag): boolean`，`execute(hero)` 调 `executeAction(hero, action)`，子类覆盖后者；`detach(bag | null)` 和 `detachCount(bag, count)` 都返回 `Item | null`，`detachAll(bag)` 返回 `Item`。批量用 `upgradeBy`、`degradeBy` 调无参虚方法，别把[布尔参数的武器升级](items/weapon/Weapon#upgrade:183-194)混进来。验证两件带属性果实拆一件，[子类保存和恢复](items/food/Blandfruit#storeInBundle,restoreFromBundle:304-308)使拆出物重新建立药水属性而不是与原物浅拷贝共享。
- `src/logic/items/ItemStatusHandler.ts` 只接收具体类数组、标签、图号和可选存档输入，区分新建与恢复入口，提供按实例查图号、标签、认识与否、登记认识及返回两种类集合的方法。用构造器作映射键，登记表另存稳定 Java 类名用于存档；`knownValue` 存集合，不能把 `known()` 和 `unknown()` 都改为副本。文本和图号表归 `src/content/`。随机由 `src/logic/outside.ts` 注入的 `Random` 提供，临时副本用 `files.newBundle()`，实际文件读写由 `src/platform/` 实现，物品不读墙上时钟。
- 由 `src/ui/` 接入自动收取设置、背包、快捷栏与问题回答；规则用 `ask` 请求选格，`notify` 发拾取、瞄准、飞行、掉落、粒子和声音数据，日志走 `GLog`。`src/render/` 处理格子和精灵，声音交平台。去程先用 `waitFor` 登记逻辑续步，动画完成只送一次 `finishWait`；无画面测试也要显式完成。选格前取消应无扣时；放飞后、回调前堆数不变；有不匹配标记且撞到别的角色，标记已消失但延迟不减半。让目标在途中离格，检查[落点再次查人](items/weapon/missiles/MissileWeapon#onThrow:47-56)，而非攻击发射时保存的对象。
- 用相同存档分别给版本四和五：前者每类随机一次；后者只在缺标签时随机，图号为较大编号时要按值找再删，不能直接当数组下标，也不能把找不到返回的 `-1` 传给 `splice` 删最后一项。[恢复顺序](H#restore:81-117)可用两类、第一类缺键且固定抽中第二类旧标签来验证；旧键为假的物品另带非零新槽位时也应进零号。[旧槽位检查](I#restoreFromBundle:504-510)判断的是键存在，不是值真假。
