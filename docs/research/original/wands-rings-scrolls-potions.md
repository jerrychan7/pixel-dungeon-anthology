# 法杖、戒指、卷轴、药水调研

本文覆盖 `Wand`（含内部类 `Charger`）、`Ring`（含内部类 `RingBuff`）、`RingOfElements`（含内部类 `Resistance`）、`Scroll`、`InventoryScroll`、`Potion`。具体的法杖、戒指、卷轴、药水各自是别的单元。

这四类物品开局时随机分配外观，未鉴定时只看得到外观。分配和记录由 `ItemStatusHandler` 做，它不在这个单元里，第一节写清怎样用它。

## 外观随机：怎样用 ItemStatusHandler

- 四个基类各有一个静态的 `handler`，和三张表：参加随机的类、外观的名字、外观的图。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#handler,wands,woods,images) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#handler,rings,gems,images) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#handler,scrolls,runes,images) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#handler,potions,colors,images) 每一类物品的三张表长度相同，名字和图按下标对应。
- 开新游戏时，`initLabels`、`initColors`、`initWoods`、`initGems` 依次用这三张表造新的 `handler`。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#initLabels) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#initColors) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#initWoods) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#initGems) 必须在造第一件物品之前调用，因为构造函数就要查外观。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:107-110)
- 分配时按类的顺序，每个类取一个随机下标，从剩下的名字和图里同时取走这一项，所以名字和图总是配对。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler:36-59)
- `save` 把每个类的图、名字、是否已知写进存档，键名用类的文本拼成。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#save) `restore` 用同样的三张表和存档造 `handler`；存档里没有的类从剩下的外观里随机分一个。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#restore) 四个基类的 `save`、`restore` 只是转交。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#save,restore) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#save,restore) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#save,restore) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#save,restore) 读档时先恢复它们，再恢复英雄和物品。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:469-472)
- 查询都按物品的类，不按对象：`image`、`label`、`isKnown`。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#image,label,isKnown) 所以鉴定一瓶药水以后，同类的全部变成已知。
- `know` 把类记成已知；记完以后只剩一个未知的，那一个也自动变成已知。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#know) `known` 返回内部的集合本身，`unknown` 返回新建的集合。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#known,unknown)
- 物品自己把外观的名字和图各存一份，构造时取得，不写进存档。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand,wood) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#Ring,gem) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#Scroll,rune) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#Potion,color:88-88)

## Wand：法杖

法杖是抽象类，继承 `KindOfWeapon`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand)

### 构造和动作

- `maxCharges` 的初始值来自 `initialCharges()`，`curCharges` 等于它。子类可以覆盖 `initialCharges`，魔弹法杖就是这样，因此父类构造时会调用到子类的方法。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#maxCharges,curCharges,initialCharges) [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#initialCharges)
- 构造函数查外观时吞掉所有异常：魔弹法杖不在表里，查图得到 `null`，拆成整数时抛空指针，`image` 和 `wood` 保持原值，再由子类的初始化块设图。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand:131-136) 魔弹法杖同时把 `isKnown` 覆盖成总是真，`setKnown` 覆盖成什么也不做。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#isKnown,setKnown)
- 默认动作是施放。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_ZAP,L110-L112) `actions` 在还有充能、或者不知道有没有充能时加上施放；不是法师就去掉装备和卸下。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions)

### 施放

`execute` 收到施放动作时，把 `curUser`、`curItem` 设好，让玩家选格子，监听者是静态的 `zapper`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#execute,zapper) 选好以后依次是：[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#zapper)

1. 没选格子（取消）什么也不做；选了自己所在的格子只提示。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:415-420) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#TXT_SELF_TARGET)
2. 调用 `setKnown`。这一步在检查充能之前，所以没有充能的空放也会鉴定出是哪种法杖。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:424-424)
3. 用 `Ballistica.cast` 算出实际打到的格子，`hitChars` 决定遇到角色要不要停；然后播放英雄施放的动作，把目标告诉快捷栏。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:426-429) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#hitChars) 瓦解、雪崩、触及三种法杖把 `hitChars` 设成假。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#L38-L41) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#L45-L48) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#L47-L50)
4. 有充能：英雄设为忙，调用 `fx` 播放飞行效果；效果结束后回调里先 `onZap` 再 `wandUsed`。`fx` 调用返回以后立刻解除隐形，不等飞行结束。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:431-443)
5. 没有充能：花掉一次施放的时间，提示空放，把 `levelKnown` 设成真，刷新快捷栏。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:445-452) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#TIME_TO_ZAP,TXT_FIZZLES)

- `fx` 默认放蓝色飞弹和声音，`onZap` 是抽象方法，由子类写效果。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#fx,onZap) 子类的 `fx` 有三种写法，接口要都能支持：
  - 多数子类换一种飞弹，飞到以后回调。闪现法杖同时把英雄的精灵设成不可见，到 `onZap` 再恢复。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#fx,onZap:48-48)
  - 瓦解法杖画一条光线，然后马上调用回调，所以 `onZap`、`wandUsed` 都在解除隐形之前执行完。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#fx)
  - 闪电法杖在 `fx` 里就算完伤害，再播放闪电，播完回调；`onZap` 只检查使用者有没有死。[WandOfLightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfLightning.java#fx,onZap)
- `onZap` 会读 `Ballistica.trace` 和 `Ballistica.distance`，那是第 3 步留下的静态结果，要保证等待动画的期间没有别的代码再算一次弹道。瓦解和雪崩两种法杖还会把 `Ballistica.distance` 改小，所以这两项是类的静态字段，见[全局状态](../../architecture/logic-core.md#全局状态)。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#onZap:51-51) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap:57-57) [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:55-60) [Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace,distance)
- `wandUsed`：充能减 1；还没有完全鉴定时把 `usagesToKnow` 减 1，减到 0 就鉴定并提示，否则只刷新快捷栏；然后消耗耐久，花掉施放的时间并结束回合。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wandUsed) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#usagesToKnow,USAGES_TO_KNOW,TXT_IDENTIFY)

### 充能

- 充能由 `Charger` 做，它是非静态内部类，继承 `Buff`，挂在持有者身上，直接改外层法杖的 `curCharges`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Charger,charger) 每次行动加一点充能，满了就不加，然后按 `delay` 安排下一次。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#act,delay)
- 间隔的基准是 `TIME_TO_CHARGE`；持有者是法师时除以“1 加有效等级”的平方根。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#TIME_TO_CHARGE) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#delay:488-493) 这里把 `target` 直接转成英雄，所以只能挂在英雄身上。`attachTo` 总是返回真，不管父类的结果。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#attachTo)
- 开始充能的入口是 `charge`，已经有 `charger` 时什么也不做。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge) 调用它的有三处：装备时的 `activate`；放进背包时的 `collect`，条件是容器有主人；法杖套整个放进背包时，对里面的每根法杖调用。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#activate,collect) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#collect)
- 停止充能的入口是 `stopCharging`，它卸下 `charger` 并清成 `null`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#stopCharging) 调用它的有：从背包取出和卸下时的 `onDetach`；法杖套被取出时，对里面的每根法杖调用。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onDetach,doUnequip) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#onDetach)
- 装备法杖时，先从背包取出，停止充能，再由 `activate` 重新开始。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:49-54) 卸下时在父类的卸下流程之前就停止，收回背包时再开始。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#doUnequip)
- `power` 是施放时用的强度：正在充能时，加上持有者身上力量之戒的等级，结果不低于 0；没有 `charger` 时只返回有效等级，可以是负数。只取找到的第一个力量之戒，戴两个也只算一个。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#power)

### 等级、鉴定、存档

- `upgrade` 和 `degrade` 之后用 `updateLevel` 重算 `maxCharges`：初始充能加等级，上限 9；`curCharges` 不超过它。升级另外送一点充能。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#upgrade,degrade,updateLevel)
- 当近战武器用时，`min`、`max` 按“有效等级除以 3，取整再加 1”当作阶数来算。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#min,max) 法杖没有覆盖 `proc`，所以近战不推进鉴定，一般也不消耗耐久。例外是战斗法师：充能已满时调用 `use`，消耗耐久，可能损坏；没满、并且这一击有伤害时加一点充能。两种情况都再把当前充能数加进伤害。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:817-832)
- 完全鉴定要四个条件：等级、诅咒、种类、充能数都已知。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#isIdentified,isKnown,curChargeKnown) `identify` 四个都设上。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#identify) `setKnown` 每次都检查徽章，即使早就已知。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#setKnown) 徽章用 `allKnown` 判断。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#allKnown)
- 显示：[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#name,toString,info,status) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#TXT_WOOD,TXT_DAMAGE,TXT_WEAPON) `status` 在等级未知时是 `null`，等级已知而充能数未知时用问号代替。
- `random` 有一半概率升一级，升了以后再有百分之十五升第二级，不会降级，也不带诅咒。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#random) 其余：[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#maxDurability,price)
- 存 `usagesToKnow`、两个充能数和 `curChargeKnown`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#storeInBundle) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#UNFAMILIRIARITY,MAX_CHARGES,CUR_CHARGES,CUR_CHARGE_KNOWN) 恢复时父类重放升级会改动充能，随后被存下来的值覆盖。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#restoreFromBundle) `charger` 不由法杖存。它跟着英雄的状态列表写进存档，读回来是 `null`；法杖放回背包或武器格时重新造一个，充能进度从头算，见[存档容器调研](bundle.md#bundlable能存进存档的对象)。

## Ring：戒指

`Ring` 不是抽象类，但只由子类使用。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#Ring) 两个戒指格是英雄的 `ring1`、`ring2`。

### 戴上和摘下

- 还有空格时，`doEquip` 先把自己放进空格（优先 `ring1`），再从背包取出，调用 `activate` 挂上效果，设 `cursedKnown`，被诅咒时放特效并提示，最后花掉 `TIME_TO_EQUIP`，返回真。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:151-172) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#TIME_TO_EQUIP)
- 两格都满时弹窗口让玩家选摘哪一个，立即返回假。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:125-149) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#TXT_UNEQUIP_TITLE,TXT_UNEQUIP_MESSAGE) 选好以后：先把新戒指从背包取出，给旧戒指腾位置；摘下旧的，成功就再调用一次 `doEquip`，失败（被诅咒）就把新戒指收回背包。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#onSelect:138-145) 关掉窗口等于不做。
- 第二次的 `doEquip` 是虚调用，会走到子类的覆盖。侦测之戒靠这一点，在真正戴上以后才搜索一次。[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#doEquip)
- `doUnequip` 成功以后清空所在的格子，从英雄身上去掉效果。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doUnequip) `isEquipped`、`actions` 见源码。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#isEquipped,actions)

### 效果

- 受保护的方法 `buff()` 由子类覆盖，每次返回一个新的效果对象，基类返回 `null`。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#buff:326-328) 同名的字段 `buff` 存现在挂着的那一个。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#buff:53-53) `activate` 造一个新的挂到角色身上。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#activate)
- `RingBuff` 是公开的非静态内部类，构造时把戒指的有效等级抄进自己的 `level`，以后不会跟着变。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#RingBuff,level) 所以等级或损坏状态变化时要换一个新的：`fix` 和 `getBroken` 都调用 `renewBuff`，它卸下旧的，给同一个角色挂上新的。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#renewBuff,getBroken,fix) 升级和降级都会调用 `fix`，因此也会换。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#upgrade:265-274) 直接用 `level(int)` 设等级不会换。
- `attachTo`：盗贼戴上未知的戒指时，立刻知道种类并提示。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#attachTo) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#TXT_KNOWN)
- `act` 每回合执行一次：没有完全鉴定时把 `ticksToKnow` 减 1，减到 0 就鉴定并提示，提示里先写未鉴定时的名字；然后消耗戒指的耐久。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#act) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#ticksToKnow,TICKS_TO_KNOW,TXT_IDENTIFY) 消耗耐久时可能损坏，从而在执行途中卸下自己、挂上新的，之后的 `spend` 作用在已经卸下的对象上，没有影响。新挂上的效果从当前时刻开始算，所以刚戴上时第一次 `act` 马上就会执行，不等一个回合；中途换了效果时，新的也在同一时刻再执行一次，没有完全鉴定的戒指因此多减一次 `ticksToKnow`。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:211-213,add:219-231)
- 别的类按效果的类来查，再读 `level`：命中、闪避、急速、潜行、回血、饱食都是把同类效果的等级加起来；侦测取最高的正等级，再加上全部负等级；[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:258-262,spend,stealth,search:1299-1309) 力量、抗性、草药、议价、荆棘只看有没有，或只取一个。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#power:213-214) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resistances,defenseProc:848-854)

### 等级和耐久

- `effectiveLevel` 在损坏时是 1，不是 `Item` 的 0。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#effectiveLevel) `maxDurability` 在 1 级及以下返回最大整数，等于不会坏。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#maxDurability)
- `random` 改 1 或 2 级：三成概率降级并带诅咒，否则升级。没有 0 级的结果。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#random) 其余：[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#price)

### 鉴定、显示、存档

- `syncGem` 重新查一次外观，构造时调用。另一处调用是从遗骨里取出戒指：遗骨存在静态字段里，可能是上一局的对象，外观是上一局的。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#syncGem) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:115-117)
- `isKnown` 公开，`setKnown` 受保护，`isIdentified`、`identify` 在父类基础上加上种类。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#isKnown,setKnown,isIdentified,identify) 未知时名字和说明用宝石拼成；子类覆盖 `desc`，未知时返回父类的。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#name,desc,info,toString)
- `allKnown` 判断的是“已知的个数正好等于总数减 2”，因为议价和荆棘两种戒指不会随机生成。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#allKnown)
- 只多存 `ticksToKnow`。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#storeInBundle,restoreFromBundle,UNFAMILIRIARITY) 效果和 `Charger` 一样，写得进、读不回；读档后由英雄的 `Belongings` 对 `ring1`、`ring2` 调用 `activate` 重新挂上。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:86-94)

### RingOfElements：元素之戒

- 初始化块设名字，覆盖 `buff` 和 `desc`。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#RingOfElements,buff,desc,L33-L35)
- 效果是 `Resistance`。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#Resistance) `resistances` 每次调用都重新取随机数，成功返回 `FULL` 这组类，否则返回空集合 `EMPTY`；0 级及以下不会成功。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#EMPTY,FULL) 英雄受伤时先看伤害来源是不是免疫，不免疫才调用一次 `resistances`，所以免疫时不取这个随机数。来源的类正好在集合里时，伤害改成 0 到原值之间的随机数。比较的是类本身，子类不算。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264)
- `durationFactor` 是负面状态持续时间的倍率，负等级时是 1，等级越高越短。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#durationFactor) 中毒、灼烧、麻痹、虚弱、眩晕、缓慢、冰冻、魅惑各自的 `duration` 或 `durationFactor` 方法用它，都写成“有戒指就乘，没有就不变”。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#duration) [Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#durationFactor)

## Scroll：卷轴

- 抽象类，初始化块设成可堆叠、默认动作是阅读。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#Scroll,L75-L78) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#AC_READ,actions)
- `execute`：失明时只提示；否则从背包取出一张放进静态的 `curItem`，调用 `doRead`。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#TXT_BLINDED) 数量大于 1 时取出来的是新造的对象，而 `doRead` 仍在原来那一叠上执行，两者不是同一个对象。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:216-228)
- `doRead` 由子类写。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#doRead) 多数子类在效果之后调用 `readAnimation`，它花掉阅读的时间、把英雄设为忙、播放阅读动作；动作播完，英雄才结束回合。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#readAnimation,TIME_TO_READ) [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#read) [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#doRead)
- 种类已知就算完全鉴定，不能升级。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#isIdentified,isUpgradable) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#isKnown,setKnown,identify) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#name,info,price)
- `getKnown`、`getUnknown` 给图鉴窗口列清单，`allKnown` 给徽章用。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#getKnown,getUnknown,allKnown) [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#updateList)
- `ScrollOfWipeOut` 名字像卷轴，但直接继承 `Item`，自己写了一份阅读流程，不参加外观随机。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#execute)

### InventoryScroll：要选一件物品的卷轴

- 抽象类，子类设 `inventoryTitle` 和 `mode`（能选哪些物品），实现 `onItemSelected`。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#InventoryScroll,inventoryTitle,mode,onItemSelected) 有鉴定、升级、附魔三种。
- `doRead`：种类未知就先设为已知，并把静态的 `identifiedByUse` 设成真，否则设成假；然后打开背包让玩家选。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead,identifiedByUse)
- 选择的结果由静态的 `itemSelector` 处理：[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#itemSelector)
  - 选了物品：依次是效果、阅读动作、声音、解除隐形。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:74-80)
  - 没选，而且是靠这次阅读才知道种类：弹窗口确认，因为玩家已经得到了信息。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:82-84) 选“是”就白白用掉卷轴、花掉阅读的时间；选“否”重新打开背包。这个窗口不能用返回键关掉。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#confirmCancelation) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#TXT_WARNING,TXT_YES,TXT_NO)
  - 没选，种类早就已知：把卷轴收回背包，不花时间。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:86-88)

## Potion：药水

- 不是抽象类，但只由子类使用；可堆叠，默认动作是饮用。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#Potion,L90-L93) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#AC_DRINK,actions)
- 饮用：已知是有害的三种（液火、毒气、麻痹）时先确认，其余直接喝。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#execute) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#TXT_HARMFUL,TXT_R_U_SURE_DRINK,TXT_YES,TXT_NO) 投掷反过来：已知是有益的七种时先确认，再走 `Item` 选格子的流程。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#doThrow) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#TXT_BENEFICIAL,TXT_R_U_SURE_THROW) 净化和冰冻两种都不确认。
- `drink` 的顺序：从背包取出，花时间，设为忙，对自己脚下的格子调用 `onThrow`，再放声音和饮用动作；动作播完才结束回合。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#drink,TIME_TO_DRINK) 效果在动画之前就生效了。
- `onThrow` 按落点分三种：英雄所在的格子，调用 `apply`；井或者深坑，按普通物品落下；其他格子，调用 `shatter`。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#onThrow) 所以扔到自己脚下等于喝掉。
- `apply` 默认是在脚下打碎，有益的药水覆盖它；`shatter` 默认只在看得见时提示、放声音和溅射，没有别的效果，毒气、麻痹、液火、冰冻四种覆盖它；净化药水两个都覆盖。[PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter) [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter,apply)[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#apply,shatter) [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter) `shatter` 是公开的，掉进坑里的药水到下一层时由场景直接调用。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:274-287)
- `splash` 从物品贴图上取一个像素的颜色来放溅射。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#splash) `color()` 返回外观的颜色名。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#color:241-243)
- `identify` 只设种类，没有调用父类，所以它不会设 `levelKnown` 和 `cursedKnown`；卷轴的 `identify` 调用了父类。背包里药水的 `cursedKnown` 会被知识之井设成真。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#observe:155-157)[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#identify) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#identify) 完全鉴定只看种类。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#isIdentified,isKnown,setKnown)
- 其余和卷轴一样：[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#name,info,isUpgradable,price) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#getKnown,getUnknown,allKnown)

## 谁在用这些类

- **读写充能**：英雄的 `Belongings` 给全部法杖充能或放能，直接改 `curCharges`；[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#charge,discharge) 战斗法师的攻击也直接改。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:818-831)
- **只为鉴定而造的对象**：开局时 `new PotionOfStrength().setKnown()` 这类写法只是借对象找到类；[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior:141-141,initMage:152-152,initRogue:164-164) 徽章用 `new RingOfHaggler().isKnown()`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRingOfHaggler) 所以外部要能调用 `setKnown`、`isKnown`。
- **盗贼开局**直接给 `ring1` 赋值，再调用 `activate`。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue:157-160) 复活时对武器和两个戒指再调用一次 `activate`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:181-197) 英雄死的时候身上的状态已经全部卸下，所以戒指的效果不会重复。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove)
- **嬗变之井**用 `level(0)` 清掉等级再重放，戒指和法杖都这样。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeRing,changeWand) 升级卷轴和附魔卷轴互换，力量药水换成神力药水，都不取随机数。神力药水换出来的还是神力药水：它继承力量药水，先被 `instanceof PotionOfStrength` 判断命中，换成力量药水的分支走不到，井水照样用掉。其余的卷轴和药水反复随机生成，直到类和原来不同。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeScroll,changePotion)
- **按类型判断**：灼烧和地上的火烧掉 `Scroll`，两种专用的包按类型收物品。禁卷轴的挑战模式里，落地的卷轴和卷轴筒换成金币，升级卷轴除外。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:553-559) [WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#grab)
- **子类覆盖的成员**：法杖覆盖 `onZap`、`fx`、`desc`，魔弹法杖另外覆盖 `actions`、`execute`、`isKnown`、`setKnown`、`initialCharges`；戒指覆盖 `buff`、`desc`，议价和荆棘另外覆盖 `random`、`doPickUp`、`isUpgradable`、`use`，侦测之戒另外覆盖 `doEquip`；卷轴覆盖 `doRead` 或 `onItemSelected`、`desc`、`price`；药水覆盖 `apply` 或 `shatter`、`desc`、`price`。[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#random,use)
- **静态可变状态**：四个 `handler`，`InventoryScroll.identifiedByUse`，`Item` 的 `curUser`、`curItem`。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#identifiedByUse) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#curUser,curItem) `zapper` 和 `itemSelector` 是共用的静态监听者，靠 `curItem` 找到是哪一件，所以等玩家选择的期间不能有别的代码改 `curItem`。
- **异常**：只有 `Wand` 的构造函数靠捕获异常工作。戒指、卷轴、药水的类不在表里时，构造会抛空指针。

## 对外提供的接口

改名的原因见[武器与护甲调研](weapons-and-armor.md#对外提供的接口)。四个基类还要覆盖 `Item` 的 `category`，法杖和戒指另外覆盖 `degradationKind`，见[物品基类调研](items-base.md)。`Ring`、`RingBuff`、`Potion` 从不直接造对象，所以写成抽象类。

```ts
// src/logic/items/wands/Wand.ts
abstract class Wand extends KindOfWeapon {
  static readonly AC_ZAP: 'ZAP';
  static register(classes: readonly (new () => Wand)[]): void; // 次序和原版的 wands 一致
  static initWoods(): void;
  static save(bundle: Bundle): void;
  static restore(bundle: Bundle): void;
  static allKnown(): boolean;
  maxCharges: number;
  curCharges: number;
  protected charger: Charger | null;
  protected hitChars: boolean;
  min(): number;
  max(): number;
  protected abstract onZap(cell: number): void;
  protected fx(cell: number, callback: () => void): void;
  protected wandUsed(): void;
  protected updateLevel(): void;
  protected initialCharges(): number;
  charge(owner: Char): void;
  stopCharging(): void;
  power(): number;
  isKnown(): boolean; // 原版是受保护的
  setKnown(): void;
}
class Charger extends Buff {
  constructor(wand: Wand);
}

// src/logic/items/rings/Ring.ts
abstract class Ring extends EquipableItem {
  static register(classes: readonly (new () => Ring)[]): void;
  static initGems(): void;
  static save(bundle: Bundle): void;
  static restore(bundle: Bundle): void;
  static allKnown(): boolean;
  protected buffValue: RingBuff | null; // 原版的字段 buff
  protected buff(): RingBuff | null; // 每次造一个新的
  isEquipped(hero: Hero): boolean;
  doEquip(hero: Hero): boolean;
  doUnequip(hero: Hero, collect: boolean, single?: boolean): boolean;
  activate(ch: Char): void;
  syncGem(): void;
  isKnown(): boolean;
  setKnown(): void; // 原版是受保护的；RingBuff 不再是内部类，要能调用
}
abstract class RingBuff extends Buff {
  level: number;
  constructor(ring: Ring);
}

// src/logic/items/rings/RingOfElements.ts
class Resistance extends RingBuff {
  resistances(): ReadonlySet<unknown>;
  durationFactor(): number;
}

// src/logic/items/scrolls/Scroll.ts
abstract class Scroll extends Item {
  static readonly AC_READ: 'READ';
  protected static readonly TIME_TO_READ: number;
  static register(classes: readonly (new () => Scroll)[]): void;
  static initLabels(): void;
  static save(bundle: Bundle): void;
  static restore(bundle: Bundle): void;
  static getKnown(): ReadonlySet<new () => Scroll>;
  static getUnknown(): ReadonlySet<new () => Scroll>;
  static allKnown(): boolean;
  protected abstract doRead(): void;
  protected readAnimation(): void;
  isKnown(): boolean;
  setKnown(): void;
}

// src/logic/items/scrolls/InventoryScroll.ts
abstract class InventoryScroll extends Scroll {
  protected inventoryTitle: string;
  protected mode: BagMode; // 原版 WndBag.Mode，声明在逻辑的对外接口里
  protected doRead(): void;
  protected abstract onItemSelected(item: Item): void;
}

// src/logic/items/potions/Potion.ts
abstract class Potion extends Item {
  static readonly AC_DRINK: 'DRINK';
  static register(classes: readonly (new () => Potion)[]): void;
  static initColors(): void;
  static save(bundle: Bundle): void;
  static restore(bundle: Bundle): void;
  static getKnown(): ReadonlySet<new () => Potion>;
  static getUnknown(): ReadonlySet<new () => Potion>;
  static allKnown(): boolean;
  protected isHarmful(): boolean; // 代替 execute 里的 instanceof
  protected isBeneficial(): boolean; // 代替 doThrow 里的 instanceof
  protected apply(hero: Hero): void;
  shatter(cell: number): void;
  protected color(): string;
  protected splash(cell: number): void;
  isKnown(): boolean;
  setKnown(): void;
}
```

### 依赖别的类的哪些成员

| 类 | 用到的成员 |
|---|---|
| `ItemStatusHandler` | 两个构造方式、`has(item)`（新增，查这个类在不在表里）、`save`、`image`、`label`、`isKnown`、`know`、`known`、`unknown` |
| `Item`（按原版的名字） | `actions`、`execute`、`doThrow`、`onThrow`、`onDetach`、`collect`、`detach`、`level`、`effectiveLevel`、`isBroken`、`getBroken`、`fix`、`use`、`upgrade`、`degrade`、`identify`、`isIdentified`、`considerState`、`updateQuickslot`、`desc`、`name`、`image`、`quantity`、`stackable`、`defaultAction`、`levelKnown`、`cursed`、`cursedKnown`、静态的 `curUser` 和 `curItem` |
| `EquipableItem`、`KindOfWeapon` | `doUnequip`、`equipCursed`、`activate`、动作名 |
| `Bag` | `owner` |
| `Hero` | `belongings` 的 `ring1`、`ring2`、`backpack`，`heroClass`、`pos`、`buff`、`remove`、`spend`、`spendAndNext`、`busy` |
| `Char`、`Buff`、`Actor` | `Char.buff`、`Buff.target`、`attachTo`、`detach`、`act`、`spend`、`TICK`、`Actor.findChar` |
| `Invisibility`、`Blindness`、`Power` | `dispel`，和按类查找，都用 `classOf` 取 |
| `Ballistica` | `cast`；子类另外读静态字段 `trace`，读写静态字段 `distance` |
| `Dungeon`、`LevelGrid`、`Terrain` | `hero`、`visible`、`level.map`，`LevelGrid.pit`，`WELL` |
| `Badges` | 四个 `validateAll…Identified`、`validateItemLevelAquired` |
| 随机数 | `Int`、`Float` |

## 画面和界面的调用

| 位置 | 要通知或询问什么 | 要不要等 |
|---|---|---|
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#execute:169-169) | 让玩家选格子，带提示文字 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#prompt) | 等；取消时得到 `null` |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:427-427) | 英雄朝目标做施放动作 | 不等 |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:429-429) | 快捷栏记住目标角色，可能是 `null` | 不等 |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#fx) | 从英雄飞到目标格的飞弹，种类由子类定；声音 | 等飞到，再做 `onZap` 和 `wandUsed` |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#identify:239-239,upgrade:302-302,degrade:312-312,wandUsed:356-356,onSelect:451-451) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#act:480-480) | 快捷栏里的充能数变了 | 不等 |
| [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#fx:57-57,onZap:48-48) | 闪现法杖飞行前把英雄的精灵隐藏，飞到以后显示。两个通知必须成对，中间不能提前返回，否则英雄一直看不见 | 隐藏和显示之间等飞弹飞到 |
| [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:130-147) | 问摘哪个戒指：标题、正文、两个戒指的名字 | 等；关掉等于不做 |
| [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip:163-167) | 诅咒特效和日志 | 不等 |
| [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#readAnimation:131-131) | 英雄的阅读动作 | 逻辑不在这里继续，但动作播完要通知英雄结束回合 |
| [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead:47-47) | 打开背包选物品：筛选条件、标题 | 等；没选得到 `null` |
| [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#confirmCancelation:51-65) | 确认放弃卷轴，两个选项 | 等；必须选一项，不能关掉 |
| [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:79-79) | 阅读的声音 | 不等 |
| [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#execute:131-140) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#doThrow:165-174) | 确认饮用、确认投掷 | 等；关掉等于不做 |
| [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#drink:189-191) | 饮用的声音和动作 | 动作播完要通知英雄结束回合 |
| [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#shatter:217-219) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#splash) | 打碎的日志、声音、溅射。通知里写格子、物品的图、粒子个数，取像素颜色由画面做 | 不等 |

日志照旧用 `GLog`，表里没有逐条列。

等待的几处，原版都是把“接着做什么”写在回调里。网页版的做法见[游戏逻辑怎样调用画面、界面和平台](logic-to-view-calls.md)：函数留在逻辑里，发出去的只有编号和普通数据，画面放完动画、玩家做出选择以后带着编号回来。对应关系是：选格子、选物品、窗口分别是三种问题，飞弹是带等待编号的事件，阅读和饮用是带等待编号的动作。提问用 `ask`，等待用 `waitFor`，写法见[通知画面](../../architecture/logic-core.md#通知画面)。

`fx` 的参数仍然是逻辑内部的函数，因为子类有三种用法，其中瓦解法杖在 `fx` 返回之前就调用它。[WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#fx:105-105) 不能改成返回 `Promise`：那样后面的代码会推迟执行，先后就变了。

## 网页版放在哪里、怎么拆

放置依据是[架构骨架](../../architecture/boundaries.md#目录骨架)。六个类都是游戏逻辑，文件和 Java 一对一：`src/logic/items/wands/Wand.ts`，`src/logic/items/rings/Ring.ts`，`src/logic/items/rings/RingOfElements.ts`，`src/logic/items/scrolls/Scroll.ts`，`src/logic/items/scrolls/InventoryScroll.ts`，`src/logic/items/potions/Potion.ts`。

- `Charger` 和 `Wand` 放同一个文件，`RingBuff` 和 `Ring` 放同一个文件，`Resistance` 和 `RingOfElements` 放同一个文件。TypeScript 没有非静态内部类，改成普通的类，构造时传入外层的法杖或戒指。`Charger` 直接改法杖的 `curCharges`，要用 `updateQuickslot` 和有效等级，`RingBuff` 要用 `ticksToKnow`；后者在原版是私有字段，把“减 1 并判断要不要鉴定”写成戒指的一个方法，由 `RingBuff.act` 调用。
- `Charger` 和每一种 `RingBuff` 的子类，都要用 `Bundle.addClassWithoutRestore` 登记，读回来得到 `null`。用 `addClass` 登记会让效果重复挂上。
- 四张类的表改成 `register` 收一个数组，次序和原版相同，见[类表和编号](../../architecture/logic-core.md#类表和编号)。外观的名字和图是内容数据，放 `src/content/`，每种外观把两样写成一项。`Potion` 里的 `instanceof` 换成 `isHarmful` 和 `isBeneficial`，默认返回假，由子类覆盖。力量药水覆盖以后，继承它的神力药水也是真，和原版一致。[PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight)
- `Wand`、`Ring`、`Scroll`、`InventoryScroll`、`Potion` 都是[循环 import](../../architecture/logic-core.md#循环-import) 一节说的底层文件，用到 `RingOfPower` 的效果 `Power`、`Blindness`、`Invisibility` 时用 `classOf` 取。`RingOfElements` 没有子类，直接 import 具体的类。
- 判断佩戴者是不是英雄用 `isHero()`。`Charger` 只能挂在英雄身上，不是英雄就抛错。
- `ItemStatusHandler` 的键名用 `idOfClass` 查到的编号拼，见[类表和编号](../../architecture/logic-core.md#类表和编号)。
- 魔弹法杖不在表里这件事，不用捕获异常来处理。先用 `handler.has(this)` 问有没有这个类，没有就保持 `image` 的默认值，`wood` 留空。其他查不到的情况照样抛错。
- 选物品的筛选条件在原版写在背包窗口里，它判断的是规则，放在 `src/logic/items/bag-mode.ts`，界面调用它。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:384-395)

## 容易写错的地方

- `Map` 查不到时得到 `undefined`，不会报错。`image`、`label` 查不到要抛错，否则物品会带着 `undefined` 的图继续跑。[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#image,label)
- 施放的先后：设种类已知、算弹道、施放动作、检查充能、`fx`、解除隐形。`setKnown` 在检查充能之前。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:424-443)
- 充能在 `onZap` 之后才减，不是一开始就减。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#onSelect:437-440) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wandUsed:351-351)
- `!isIdentified() && --usagesToKnow <= 0` 只在没有完全鉴定时才减。戒指的 `ticksToKnow` 也一样。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#wandUsed:352-352) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#act:370-370)
- `Wand` 的 `min`、`max` 里的除法都是整数除法，每一步分别截断。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#min:333-333,max:340-341)
- `maxCharges` 和 `curCharges` 的初始值要在构造时调用子类覆盖过的 `initialCharges`。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#maxCharges,curCharges) 子类如果用自己的字段来返回这个值，那时字段还没有赋值；要像原版那样直接返回常量。
- 戒指损坏以后有效等级是 1。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#effectiveLevel) `RingBuff.level` 是挂上时抄下来的值，不能改成每次现查。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#RingBuff:351-353)
- `Ring.fix` 先修好再换效果；`getBroken` 在损坏之后调用。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#fix,getBroken) 恢复存档时会调用 `fix`，这时 `buff` 是 `null`，什么也不做。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#renewBuff:214-214)
- 戒指选好摘哪个以后，先取出新的再摘旧的，背包满的时候才放得下。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#onSelect:138-141) 之后的 `doEquip` 要写成 `this.doEquip`，不能写成直接调用 `Ring` 自己的那一份。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#onSelect:142-142)
- 投掷武器的窗口相反，选好以后要调用父类的 `doEquip`；药水确认投掷以后调用父类的 `doThrow`。写成 `this` 会再弹一次窗口。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#onSelect:94-94) [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#onSelect:170-170)
- `InventoryScroll` 选中以后要在 `curItem` 上调用，不是在 `doRead` 所在的对象上。`price`、`quantity` 在两者之间不同。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:76-77)
- `identifiedByUse` 在选“是”以后设回假，选物品以后不设回；下一次 `doRead` 会重新设。[InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect:55-58) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead:40-45)
- 药水 `onThrow` 比的是 `Dungeon.hero` 的位置，不是 `curUser`。[Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#onThrow:196-198)
- `Ring.allKnown` 用的是等于，不是大于等于。[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#allKnown)
- `resistances` 每次调用都重新取随机数，不能缓存结果，也不能多调用一次；等级加 3 不大于 0 时不取随机数。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances)
- `FULL` 里的类来自角色、状态、关卡几个包，其中有的反过来用到戒指。所以用 [`classSet`](../../architecture/logic-core.md#免疫和抗性) 写。`EMPTY` 是空集合，可以直接建。只有这两个集合是固定的，返回哪一个仍然每次重新抽。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#FULL)

## 原版行为有问题的地方

先照原版移植，要改的话单独提交。

- 想卸下被诅咒的法杖时，法杖先停止充能，再发现卸不下来，之后仍拿在手里却不再充能，`power` 也不再加上力量之戒的等级。丢弃、投掷、换上别的武器都会先卸下，结果一样。读档会重新开始充能。法杖自己随机生成时不带诅咒，诅咒来自遗骨，或者嬗变之井照抄原来那根的诅咒。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:103-105) [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWand:163-165) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doDrop,cast) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#doUnequip) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:77-80)
- 英雄死亡时全部状态被卸下，但法杖的 `charger` 字段没有清空。用安卡复活以后，对手里的法杖调用 `activate`，因为 `charger` 不是 `null` 而什么也不做，这根法杖不再充能，直到卸下后重新开始充能，或者读档重新造出对象。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#resurrect:181-184)
- 武僧把手里的法杖打落时直接清空武器格，没有停止充能，法杖掉在地上还在充能。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#attackProc:93-95)
- 遗骨把物品对象留在静态字段里。同一次运行里接着玩下一局、又取到它时，拿到的是上一局的对象，带着上一局的状态；重新启动以后从文件恢复的没有这些问题。网页版总是从文件恢复，见[物品来自内存还是文件](belongings-and-records.md#物品来自内存还是文件)。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#leave:43-57,get:98-119)
  - 法杖的 `charger` 不是 `null`，指着上一局的英雄，所以捡起来不会充能，`power` 查的也是上一局的英雄；要等它从背包取出、停止充能以后才恢复。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#charge,power) 它的图和名字也是上一局的外观，因为只给戒指重新查了外观。
  - 戒指的 `buff` 同样没有清空。遗骨给它降级时会调用 `fix`，于是造一个新效果挂到上一局的英雄身上，并加进全局的行动者集合；它在这一层里每回合照样执行，消耗戒指的耐久、推进鉴定，换层清空行动者时才消失。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#get:106-110) [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#renewBuff) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:151-152)
  - 网页版的避免办法：`Bones` 不保留物品对象，`leave` 只写存档，`get` 总是从存档恢复出新对象，相当于原版重新启动以后的行为。网页版已经这样改了，`Ring` 和 `Wand` 不用为此加特殊处理。
- 嬗变之井换法杖时，新法杖随机升过级的话，`level(0)` 不会重算 `maxCharges`；原来的法杖是 0 级时不再升级，结果是 0 级法杖带着多出来的充能上限。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWand:155-161)
- 已知的卷轴在等待选物品时已经从背包取出，这时存档，卷轴就丢了。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#execute:115-116) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#doRead:47-47)
- 神力药水扔进嬗变之井，换出来的还是神力药水，井水白白用掉。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changePotion:201-207) [PotionOfMight.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMight.java#PotionOfMight)
