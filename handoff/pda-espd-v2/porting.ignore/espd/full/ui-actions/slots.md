## 快捷键为什么有两层，第二次点向哪里

[QuickSlotButton](ui/QuickSlotButton#QuickSlotButton:28-28,instance,slotNum,slot,QuickSlotButton:44-50,select)是外层按钮兼背包监听器；构造时按整数槽号从逻辑的[四槽数组](QuickSlot#L21-L42)取物，先显示后按号登记，不是[排行窗口的同名按钮](windows/WndRanking#L338-L348)。[内层物品格](ui/QuickSlotButton#createChildren:69-101)按下改变图标明度，松开还原，长按转给外层；[外层点击与长按](ui/QuickSlotButton#TXT_SELECT_ITEM,onClick:190-192,onLongClick:195-199)通常以快捷模式和选择提示打开[最近的包](scenes/GameScene#L754-L768)，长按已放露珠瓶的槽则传**新瓶**和原编号开[露珠瓶窗口](windows/WndDewVial#L36-L52,L62-L125)，可改使用模式或改选别物，后者仍写回原编号。长按返回真，不再执行短按。

[快捷模式按默认动作筛选](windows/WndBag#L399-L409)，[点选时](windows/WndBag#L434-L449)若已不在包中且未装备只关窗，否则有监听就先关窗再回调；[返回](windows/WndBag#L225-L231)可回传空值。[按钮的选择回调](ui/QuickSlotButton#onSelect)忽略空值，否则[先清同一物品原槽再写入](QuickSlot#setSlot,getSlot,clearItem)，再[逐号刷新非空实例](ui/QuickSlotButton#refresh,item:213-216)。不仅换槽刷新：[物品更新](items/Item#updateQuickslot)、[战斗法师给槽中魔杖补充能量](actors/hero/Hero#L1208-L1221)、[怪物死亡和两种露珠散落](actors/mobs/Mob#L639-L639,L759-L759,L795-L795)、[踩草产物](levels/features/HighGrass#L58-L66)、[捕露植物](plants/Dewcatcher#L97-L107)、[瓶窗改选](windows/WndDewVial#L40-L48)和[背包长按](windows/WndBag#L452-L461)也会刷新，调用时不检查场景是否已建齐。

[格内绘制](ui/QuickSlotButton#TXT_CHARGE,L103-L168)空物停用并隐藏图和文字、移除消耗品角标；有物显示图及发光，左上通常写状态，遗物近战武器和 `JupitersWraith` 改写充能百分比。非骷髅钥匙会写右上深度，但[显示参数](ui/ItemSlot#showParams)把右上文字移出，不能因为设置了文字就在网页显示。可见升级非零时右下按正负着色，等级已知显数值，未知显诅咒标记，零则清文字；先移旧图，再按卷轴或药剂的非空缩写编号和图标开关切不同图集行，最后重排。[外层布局](ui/QuickSlotButton#layout)让格子填满并对齐按钮准星。

[启停](ui/QuickSlotButton#enable,enableSlot)分两层：外层停用也停内层；外层开启或[重画物品](ui/QuickSlotButton#L213-L216)都重查[非空且数量大于零](QuickSlot#isNonePlaceholder)，再[改内格活动位和各图文透明度](ui/ItemSlot#enable)。零数量占位符虽有图却让外层接手；忙时刷新可能重启内格，但仍受父链制约。[消耗与再收集](items/Item#L167-L178,L210-L221,L246-L257,L274-L279)可替换相似物、转占位或清除；[逻辑槽](QuickSlot#replaceSimilar,convertToPlaceholder,storePlaceholders,restorePlaceholders)按顺序保存占位物和对应位置布尔数组，恢复时顺着真位逐件填入；[实物](items/Item#L482-L484,L503-L511)自己存编号，仅英雄为空时恢复，旧字段优先放零号。[新局和加载](Dungeon#L200-L201,L1064-L1081)先重置逻辑和按钮，加载另还原占位；[销毁任一按钮](ui/QuickSlotButton#destroy,reset)也会换掉整张实例表并清旧目标，**并不**重置瞄准布尔值或移除准星。

### 先记住角色，再决定射向的格

[英雄检查敌人](actors/hero/Hero#L1304-L1345)按本层怪物遍历顺序收集视野内敌对者，和上次列表比较来判断是否出现新敌；自动选快捷目标才排除心灵视野名单且要求能瞄准，取距离严格更近者，同距离保留先遇到的。只有找到候选且旧目标为空、死亡或不在 `Dungeon.visible` 才替换；找不到不会清旧值。[记录目标](ui/QuickSlotButton#lastTarget,target)忽略英雄本人，其余包括空值都写入并交[血条](ui/HealthIndicator#target:35-41,update)，后者只保留活角色，显示还要求精灵可见。

[自动瞄准](ui/QuickSlotButton#autoAim)先向目标格作一次投射物试射，碰撞格等于目标格就返回目标格，否则按[由当前宽度构造的偏移表](~utils/PathFinder#L60-L65)顺序（覆盖五乘五，包含零）逐个试，不预先夹紧格号。返回首个**撞到目标的瞄准格**，不一定是碰撞格，全失败返回 −1。[投射物](mechanics/Ballistica#L21-L36,L77-L111)在目标、角色或地形处记录首次碰撞，不可通过且不可避让的地形先取前一格，继续生成路径不覆盖初次碰撞，没记到才取末格。

1. [内格首次点击](ui/QuickSlotButton#L71-L85)重新取物，要求目标的物品先[尝试显示准星](ui/QuickSlotButton#crossB,crossM,targeting,useTargeting)，不论成功与否都调用[单参执行再派发默认动作](items/Item#L138-L140)。旧目标非空、活着且可见才置瞄准为真，还要在[行动者角色集合](actors/Actor#L264-L276,L301-L301)中才把地图准星加到精灵父组、定位到目标格并显示居中的按钮准星。若已不在集合，只清目标，不把刚置真的标志改回去；若此时再次点内格而无人先取消，会向 [autoAim](ui/QuickSlotButton#L249-L251)传空而失败。
2. [每个按钮创建准星](ui/QuickSlotButton#L171-L176)都覆盖静态引用，按钮准星作为子图加入当时按钮，地图准星复制图像；[逆序创建](ui/Toolbar#L95-L103)使最终共享引用来自零号，不是每个槽独立一套。[瞄准中点击任何可用内格](ui/QuickSlotButton#L72-L79)按此刻目标重算，−1 时仍提交目标当前格，否则提交瞄准格；经[场景转发](scenes/GameScene#handleCell,selectCell)给当前[选格监听](scenes/CellSelector#select)，不会执行第二个物品。[取消](ui/QuickSlotButton#cancel)仅在瞄准中隐藏按钮准星、移除地图准星、清标志，保留旧目标；除[场景就绪](scenes/GameScene#ready)，[信标](items/artifacts/LloydsBeacon#L122-L137)未装备或充能不足也提示并直接取消，成功才换监听。
3. [投掷武器](items/weapon/missiles/MissileWeapon#L31-L32)经[投掷选择](items/Item#doThrow,L122-L135)到[投出](items/Item#L514-L548)，按实际碰撞角色记目标，可为空；转忙后等飞行动画回调才拆物、处理落点、按修正后的延迟让出。[魔杖](items/wands/Wand#L64-L65,L97-L109,L351-L398)另设使用者和当前物品，监听忽略空格或已不是魔杖的物品，按杖自身碰撞规则重算，瞄准或撞到自己则提示返回。优先记瞄准格角色，没有才记碰撞处；在检查充能**之前**已经记住。足够则转忙、特效回调中生效并结算，发动后驱散隐形；不够仍耗时让出并提示失败。
