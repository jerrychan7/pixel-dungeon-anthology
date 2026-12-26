# 武器与护甲调研

本文覆盖 `KindOfWeapon`、`Weapon`（含嵌套类 `Enchantment` 和枚举 `Imbue`）、`MeleeWeapon`、`MissileWeapon`、`Armor`（含嵌套类 `Glyph`）、`ClassArmor`。具体的武器、护甲、附魔、刻印各自是别的单元，这里只写它们依赖什么。附魔指武器上的 `Enchantment`，刻印指护甲上的 `Glyph`。

继承关系：`Item` → `EquipableItem` → `KindOfWeapon` → `Weapon` → `MeleeWeapon`、`MissileWeapon`；`EquipableItem` → `Armor` → `ClassArmor`。法杖也继承 `KindOfWeapon`，但不继承 `Weapon`，所以能拿在武器格里，却没有力量要求和附魔，见[法杖、戒指、卷轴、药水调研](wands-rings-scrolls-potions.md)。

## KindOfWeapon：能放进武器格的东西

- 抽象类。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#KindOfWeapon) `actions` 在父类的动作后面加一项：已经装备时加“卸下”，否则加“装备”。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#actions) 是否装备看英雄的武器格里是不是同一个对象。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#isEquipped)
- `doEquip` 的顺序：先用 `detachAll` 把自己整叠从背包取出，再卸下原来的武器；武器格空出来以后放进去、调用 `activate`、刷新快捷栏、把 `cursedKnown` 设为真，被诅咒时放诅咒特效并提示，最后花掉 `TIME_TO_EQUIP` 的时间，返回真。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:46-65) [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#TIME_TO_EQUIP,TXT_EQUIP_CURSED)
- 原来的武器卸不下来（被诅咒）时，把自己收回背包，返回假。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:67-71)
- `doUnequip` 先调用父类，成功以后才把武器格清空。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doUnequip) 父类的步骤是：被诅咒就提示并返回假；按 `single` 决定用 `spendAndNext` 还是 `spend` 花时间；要收回背包而背包放不下时，丢在英雄脚下。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:75-93) 所以收回背包时，武器格里还是这件武器。
- 换武器时，卸下旧武器走的是 `single` 为真的那个重载，花一次时间；装上新的再花一次。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:51-51) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:95-97)
- 其余方法是给子类的默认实现：`activate` 什么也不做，`min`、`max` 是抽象方法，`damageRoll` 用 `NormalIntRange` 在两者之间取偏向中间的随机整数，`acuracyFactor` 和 `speedFactor` 返回 1，`proc` 什么也不做。[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#activate,min,max,damageRoll,acuracyFactor,speedFactor,proc) `acuracyFactor` 是原版的拼写。

## Weapon：力量、附魔、鉴定

- 抽象类。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#Weapon) 三个公开字段 `STR`、`ACU`、`DLY` 分别是力量要求、命中倍率、攻击耗时。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#STR,ACU,DLY) 公开字段 `imbue` 是磨刀石加的调整，三种取值：无、加快、提高命中。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#Imbue,NONE,SPEED,ACCURACY,imbue)

### 命中、速度、伤害

- 超重值等于 `STR` 减英雄的力量。`acuracyFactor` 在超重时把 `ACU` 除以 1.5 的“超重值”次方，再乘上 `imbue` 的倍率。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#acuracyFactor) 投掷武器另外修正超重值：战士加 3，更不准；女猎手减 2。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#acuracyFactor:105-115)
- `speedFactor` 返回的是攻击耗时，越大越慢：超重时把 `DLY` 乘以 1.2 的“超重值”次方，再乘上 `imbue` 的倍率。投掷武器只对女猎手减 2，战士没有修正，和命中不同。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#speedFactor)
- `damageRoll` 先取基础伤害，再在满足条件时加上 0 到“英雄力量超出 `STR` 的部分”之间的随机整数。条件是“正在用投掷武器”和“是女猎手”两者同真或同假：女猎手只有投掷时加，其他职业只有近战时加。力量没有超出时不取这个随机数。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#damageRoll)

### 击中以后

`proc` 依次做三件事：[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:60-76)

1. 有附魔时调用附魔的 `proc`。附魔的返回值被丢掉，武器的 `proc` 自己也没有返回值，所以附魔不能修改这一击的伤害，只能另外造成伤害或施加效果。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:63-65)
2. 等级未知时把 `hitsToKnow` 减 1，减到 0 就鉴定等级、提示、检查徽章。这里先把 `levelKnown` 设为真再拼提示文字，所以文字里带着等级和力量。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:67-73) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#hitsToKnow,HITS_TO_KNOW,TXT_IDENTIFY) 只设 `levelKnown`，不设 `cursedKnown`。
3. 调用 `use` 消耗耐久。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:75-75)

### 附魔的加上和去掉

- `enchantment` 是受保护的字段，`isEnchanted` 看它是不是 `null`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchantment,isEnchanted) 有参的 `enchant` 直接替换附魔，传 `null` 表示去掉。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchant:200-203) 无参的 `enchant` 反复随机抽取，直到和现在的附魔不是同一个类。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchant:205-214)
- `upgrade(enchant)` 在有附魔、又没有要求保留时，可能把附魔抹掉：取 0 到“升级前的等级减 1”之间的随机数，大于 0 就抹掉并提示。等级是 0、负数或 1 时一定保留；等级 n 时抹掉的概率是 n 分之 n 减 1。没有附魔、又要求附魔时，随机附魔一次。最后调用 `Item` 的升级。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#TXT_INCOMPATIBLE)
- `name` 在有附魔时由附魔改写名字。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#name:175-178) `glowing` 返回附魔的发光颜色，没有附魔时是 `null`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#glowing:220-223) `toString` 在等级已知时加上力量，耐久用完时加上 broken。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#toString,TXT_TO_STRING,TXT_BROKEN)
- `random` 有四成概率改变等级：改 1 到 3 级，每多一级的概率是三分之一；再各一半概率升级，或者降级并带上诅咒。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#random:180-198)
- `maxDurability` 随等级升高而减少，15 级起就是最低值。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#maxDurability)

### 存档

存 `hitsToKnow`、`enchantment`、`imbue`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#storeInBundle:82-88) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#UNFAMILIRIARITY,ENCHANTMENT,IMBUE) 读的时候 `hitsToKnow` 是 0 就换成初始值，`imbue` 的键不存在时得到 `NONE`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#restoreFromBundle:90-98) `STR` 不存：恢复时先用构造函数得到初始值，`Item` 再按存下来的等级逐级调用升级或降级，由 `MeleeWeapon` 的覆盖把 `STR` 改到位。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#restoreFromBundle:527-532) 这时附魔还没有恢复，所以重放升级时不会抹掉附魔，也不取随机数。

### Enchantment：附魔的基类

- 抽象的静态嵌套类，能存进存档；默认没有自己的数据可存。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#Enchantment) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#restoreFromBundle:239-241,storeInBundle:243-245)
- 子类必须实现 `proc`，参数是武器、攻击者、被攻击者、伤害，返回有没有触发。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:233-233) 默认不改名字，发白光。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#name:235-237,glowing:247-249)
- `random` 按 `chances` 的权重从 `enchants` 里抽一个类，用无参构造造对象；出任何异常返回 `null`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#random:251-258) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchants,chances)
- 不稳定附魔每次触发时调用 `random` 抽一个附魔替它触发，可能抽到自己这一类，那时会再抽。[Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#proc)

## MeleeWeapon：近战武器

- 由阶数、`ACU`、`DLY` 构造，`STR` 设成 `typicalSTR` 的结果。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#MeleeWeapon,tier,typicalSTR) 子类的构造函数可以随后再改 `STR`，例如短剑，这时 `typicalSTR` 和初始的 `STR` 不同。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#ShortSword:54-58)
- `min0`、`max0` 是 0 级时的伤害范围，子类可以覆盖。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#min0,max0) `min` 每级加 1，`max` 每级加阶数；耐久用完时按 0 级算。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#min,max) 等级可以是负数，这时伤害范围也变小。
- 每升一级 `STR` 减 1，每降一级加 1。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#upgrade:64-67,degrade) 无参的 `upgrade` 等于 `upgrade(false)`，并且标成 `final`。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#upgrade:59-62) `safeUpgrade` 是保留附魔的升级，只有短剑的重铸用它。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#safeUpgrade) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#onSelect:114-114)
- `random` 先做父类的随机，再以“10 加等级”分之一的概率附魔；等级可以低到负 3，分母仍是正数。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#random)
- `price` 是 20 乘以 2 的“阶数减 1”次方，有附魔时乘 1.5，再按状态调整。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#price)
- `info` 拼说明文字。平均伤害用整数除法算；等级未知时用 `min0`、`max0` 和典型力量，不泄露真实数值；力量不足和过剩的两段只在武器直接放在背包最外层、并且等级已知时出现。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#info)

## MissileWeapon：投掷武器

- 抽象类。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#MissileWeapon) 实例初始化块设成可堆叠、等级已知、默认动作是投掷。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#L40-L44) `actions` 只给女猎手和盗贼保留“装备”和“卸下”。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#actions)
- `onThrow`：落点没有别的角色时按普通物品落地；有的话让英雄用它射击，没打中再调用 `miss`，`miss` 默认也是落地。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#onThrow,miss) 打中以后这一件不再出现，因为投出去之前已经从背包里取出来了。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:570-577)
- `proc` 先做父类的三件事。当成近战武器使用、并且可堆叠时，每打中一次消耗一件：剩一件时用 `doUnequip(hero, false, false)` 卸下而不收回背包，这会额外花一次卸下的时间；多于一件时用 `detach(null)` 减一。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#proc) 数量大于 1 时 `detach` 不碰背包参数，所以能传 `null`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:216-228) `attacker` 直接强转成英雄，因为会调用武器 `proc` 的只有英雄和雕像，而雕像只拿近战武器。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:52-54)
- `doEquip` 先弹出确认窗口，立即返回假；玩家选了第一项才调用父类的装备流程。选第二项或者按返回，什么也不发生，也不花时间。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#doEquip) [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#TXT_MISSILES,TXT_YES,TXT_NO,TXT_R_U_SURE)
- `random` 不改等级，`isUpgradable` 返回假，`isIdentified` 总是真。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#random,isUpgradable,isIdentified) `info` 只写平均伤害、力量和是否拿在手里。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#info)
- 回旋镖是例外：不可堆叠、可以升级，覆盖了 `proc`、`miss`、`cast`，飞出去以后自己回来。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#Boomerang,isUpgradable,proc,miss,cast)

## Armor：护甲

- 不是抽象类，但没有无参构造，只由子类使用。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#Armor) `tier`、`STR`、`glyph` 是公开字段。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#tier,STR,glyph) `STR` 初始等于 `typicalSTR`。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#typicalSTR)
- `actions`、`isEquipped` 和武器一样，换成护甲格。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#actions,isEquipped)
- `doEquip` 和武器的差别：用 `detach` 而不是 `detachAll`；卸旧护甲时 `single` 是假，只累加时间，不结束回合；没有 `activate`，也不直接刷新快捷栏；换好以后通知英雄的精灵换外观；诅咒提示里写 `toString()`，带等级和力量，武器写的是 `name()`。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#doEquip) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#TXT_EQUIP_CURSED)
- `time2equip` 是 2 除以英雄的速度。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#time2equip) 英雄的速度又取决于身上护甲是否超重。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#speed) 卸下时先算时间再清空护甲格，按旧护甲算；穿上时已经放进护甲格，按新护甲算。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#doEquip:98-108,doUnequip:126-131)
- `DR` 等于阶数乘以“2 加有效等级，有刻印再加 1”，可以是负数；英雄取它时不低于 0。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#DR) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#dr:308-308) 实际减伤是攻击结算时在 0 到防御值之间取的随机数。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:143-147) 护甲超重降低英雄的闪避和速度，这部分写在英雄里。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseSkill:287-303)
- 升级和武器相同：无参等于 `upgrade(false)`，可能抹掉刻印，`STR` 减 1。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#upgrade) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#TXT_INCOMPATIBLE) `degrade` 让 `STR` 加 1。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#degrade) 护甲的 `safeUpgrade` 在原版没有调用。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#safeUpgrade)
- `proc` 有返回值，和武器不同：刻印可以改伤害，返回改过的值。之后同样计数鉴定、消耗耐久。鉴定的提示用警告色，武器用普通颜色。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:187-204) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#hitsToKnow,HITS_TO_KNOW,TXT_IDENTIFY) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:70-70)
- 有参的 `inscribe` 替换刻印，无参的随机换一个不同类的。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#inscribe:306-309) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#inscribe:311-320) `isInscribed` 在原版没有调用。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#isInscribed)
- `random` 先按和武器一样的办法改等级，再以十分之一的概率刻印；这个概率和等级无关。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#random:264-287)
- 其余成员：`maxDurability`、`toString`、`name`、`info`、`typicalDR`、`price`、`glowing`。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#maxDurability,toString,TXT_TO_STRING,TXT_BROKEN) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#name:211-214,glowing:326-329) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#info,typicalDR,price)
- 存 `hitsToKnow` 和 `glyph`，读的规则和武器一样。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#storeInBundle:68-73,restoreFromBundle:75-82) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#UNFAMILIRIARITY,GLYPH)

### Glyph：刻印的基类

- 抽象的静态嵌套类，结构和 `Enchantment` 相同；区别是 `proc` 返回改过的伤害。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#Glyph) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:340-340,name:342-344,glowing:354-356) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#restoreFromBundle:346-348,storeInBundle:350-352)
- `random` 从 `glyphs` 里按 `chances` 抽，现在各项权重相等。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#random:370-377) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#glyphs,chances)
- `checkOwner` 给会伤到穿戴者的刻印用：穿戴者是英雄并且已经死了，就把自己记进英雄的 `killerGlyph`，检查徽章，返回真。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner) 调用它的只有繁殖和潜能两种刻印。[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:63-64) [Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc:50-50)

## ClassArmor：职业护甲

- 抽象类，阶数固定是 6。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#ClassArmor) 实例初始化块把等级和诅咒都设成已知，默认动作设成 `special()` 的结果；这是在父类构造函数里调用子类的方法，子类返回的是静态常量，所以能用。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#L33-L37)
- 静态方法 `upgrade` 由护甲工具包调用：按英雄的职业造出对应的护甲，复制 `STR` 和刻印，把旧护甲当时的 `DR()` 存成固定值。等级不复制，诅咒也不带过来。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#upgrade) [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade:91-91) 旧护甲的 `DR()` 已经包含等级、是否损坏和刻印加的那一份，以后换刻印不会再变。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#DR)
- `STR` 和 `DR` 都写进存档，读的时候在父类恢复之后再覆盖。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#storeInBundle,restoreFromBundle,ARMOR_STR,ARMOR_DR)
- `actions` 在生命不少于 3、并且穿在身上时加上特殊技能。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#actions) `execute` 再检查一遍，不满足时提示原因；满足时记下 `curUser`，调用 `doSpecial`。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#execute) [ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#TXT_LOW_HEALTH,TXT_NOT_EQUIPPED) 扣血和花时间由各职业的 `doSpecial` 自己做。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#special,doSpecial) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#onSelect:86-121)
- 不能升级，总是已鉴定，价格是 0，有默认说明。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#isUpgradable,isIdentified,price,desc) 等级一直是 0，所以耐久也不会减少。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:300-301)

## 谁在用这些类

- **英雄**通过 `KindOfWeapon` 类型使用武器：正在投掷时用 `rangedWeapon`，否则用武器格里的。命中、伤害、攻击耗时、击中效果四处都这样选。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:267-272,damageRoll:318-324,attackDelay,attackProc:806-809) 投掷时 `shoot` 先设 `rangedWeapon`，攻击完再清空，武器的 `damageRoll`、`proc` 靠它区分投掷和近战。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#shoot) `rangedWeapon` 没有清空时抛错，后面的攻击都会算错。
- **雕像**绕过 `damageRoll`、`acuracyFactor`、`speedFactor`，直接读 `min`、`max`、`ACU`、`DLY`，因为那几个方法要英雄当参数。`proc` 的攻击者因此可能不是英雄。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#damageRoll,attackSkill,attackDelay,attackProc)
- **直接改武器格的代码**不经过 `doUnequip`：武僧打掉武器、短剑重铸、魔弹法杖拆解、回旋镖飞回、开局发装备。[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute:88-91,onSelect:143-145) [Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#attackProc:93-97) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:78-84) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:90-93) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior) 护甲格由护甲工具包和开局直接改。[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade:92-102) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon) 读档时直接赋值，再对武器调用 `activate`。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#restoreFromBundle:79-84)
- **直接改字段**：磨刀石改 `imbue`；[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply) 幽灵的奖励排除投掷武器，留下等级高的；[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#spawn:273-279) 物品生成器读 `STR` 挑更合适的一件；[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomArmor,randomWeapon) 物品格读 `STR` 和 `typicalSTR`；[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#item:131-150) 英雄读护甲的 `tier` 选外观；[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#tier) 自动修复刻印读 `tier` 算花多少金币。[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#proc)
- **按类创建**：`enchants`、`glyphs` 两张表，物品生成器的表，拆分堆叠时的 `getClass().newInstance()`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:221-228) 投掷武器因此必须能不带参数构造，造出来的数量是 1。
- **嬗变之井**把近战武器换成同阶的另一种：重放等级，原来有附魔的随机附魔，再复制三个状态字段。必须先重放等级再复制状态字段，因为 `upgrade` 会清掉 `cursed`，并把 `cursedKnown` 设为真。短剑没有对应的另一种，井对它不起作用。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon:106-125)
- **`doEquip` 的返回值**：装备动作不看返回值，看它的只有覆盖它又调用父类的子类。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#execute:36-37) 因此投掷武器先返回假、以后才真正装备，不会出错。
- **子类覆盖的成员**：近战武器覆盖 `max0`、`desc`、`actions`、`execute`；投掷武器覆盖 `min`、`max`、`proc`、`onThrow`、`miss`、`cast`、`upgrade`、`isUpgradable`、`maxDurability`、`random`、`price`、`desc`；职业护甲覆盖 `special`、`doSpecial`、`doEquip`、`desc`。鹤嘴锄直接继承 `Weapon`，覆盖 `proc` 时没有调用父类，所以不消耗耐久。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc) 附魔和刻印覆盖 `proc`、`name`、`glowing`。
- 这几个类里没有可变的静态状态，没有具名的非静态内部类。投掷武器的 `doEquip` 里有一个匿名的窗口子类，它要用外层的武器，改成留在逻辑里的函数。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#doEquip:89-98) `curUser` 是 `Item` 的静态字段。

## 对外提供的接口

改名的规则见[名字和类型](../../architecture/logic-core.md#名字和类型)：几个重载里参数最少的保留原名，字段和方法同名时字段加 `Value`。`Armor`、`MeleeWeapon` 在原版不是抽象类，但从不直接造对象，所以写成抽象类。继承自 `Item` 的成员用[物品基类调研](items-base.md)定下的名字，例如 `upgradeBy`、`degradeBy`、`setLevel`、`maxDurabilityAt`、`nameValue`。覆盖父类而签名不变的方法，下面不重复列。

```ts
// src/logic/items/KindOfWeapon.ts
abstract class KindOfWeapon extends EquipableItem {
  protected static readonly TIME_TO_EQUIP: number;
  doEquip(hero: Hero): boolean;
  doUnequip(hero: Hero, collect: boolean, single?: boolean): boolean; // single 默认 true
  isEquipped(hero: Hero): boolean;
  activate(hero: Hero): void;
  abstract min(): number;
  abstract max(): number;
  damageRoll(owner: Hero): number;
  acuracyFactor(hero: Hero): number;
  speedFactor(hero: Hero): number;
  proc(attacker: Char, defender: Char, damage: number): void;
}

// src/logic/items/weapon/Weapon.ts
type WeaponImbue = 'NONE' | 'SPEED' | 'ACCURACY';
abstract class Weapon extends KindOfWeapon {
  STR: number;
  ACU: number;
  DLY: number;
  imbue: WeaponImbue;
  protected enchantment: Enchantment | null;
  protected isMissile(): boolean; // 代替 instanceof MissileWeapon
  category(): Category; // 'WEAPON'
  protected degradationKind(): DegradationKind; // 'weapon'
  upgradeWithEnchantment(enchant: boolean): this; // 原版 upgrade(boolean)
  enchant(): this; // 随机换一个
  enchantWith(ench: Enchantment | null): this; // 原版 enchant(Enchantment)
  isEnchanted(): boolean;
}
abstract class Enchantment implements Bundlable {
  abstract proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean;
  name(weaponName: string): string;
  glowing(): Glowing;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
  static register(classes: Readonly<Record<EnchantmentId, new () => Enchantment>>): void;
  static random(): Enchantment;
}

// src/logic/items/weapon/melee/MeleeWeapon.ts
abstract class MeleeWeapon extends Weapon {
  constructor(tier: number, acu: number, dly: number);
  protected min0(): number;
  protected max0(): number;
  min(): number;
  max(): number;
  safeUpgrade(): this;
  typicalSTR(): number;
}

// src/logic/items/weapon/missiles/MissileWeapon.ts
abstract class MissileWeapon extends Weapon {
  onThrow(cell: number): void;
  protected miss(cell: number): void;
  protected throwDelay(user: Hero, enemy: Char | null): number; // 原版在 Item.cast 里
}

// src/logic/items/armor/Armor.ts
abstract class Armor extends EquipableItem {
  tier: number;
  STR: number;
  glyph: Glyph | null;
  constructor(tier: number);
  category(): Category; // 'ARMOR'
  protected degradationKind(): DegradationKind; // 'armor'
  DR(): number;
  proc(attacker: Char, defender: Char, damage: number): number;
  upgradeWithGlyph(inscribe: boolean): this; // 原版 upgrade(boolean)
  safeUpgrade(): this;
  inscribe(): this; // 随机换一个
  inscribeWith(glyph: Glyph | null): this; // 原版 inscribe(Glyph)
  isInscribed(): boolean;
  typicalSTR(): number;
  typicalDR(): number;
  isEquipped(hero: Hero): boolean;
  doEquip(hero: Hero): boolean;
  doUnequip(hero: Hero, collect: boolean, single?: boolean): boolean;
}
abstract class Glyph implements Bundlable {
  abstract proc(armor: Armor, attacker: Char, defender: Char, damage: number): number;
  name(armorName: string): string;
  glowing(): Glowing;
  checkOwner(owner: Char): boolean;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
  static register(classes: Readonly<Record<GlyphId, new () => Glyph>>): void;
  static random(): Glyph;
}

// src/logic/items/armor/ClassArmor.ts
abstract class ClassArmor extends Armor {
  static register(classes: Readonly<Record<HeroClass, new () => ClassArmor>>): void;
  constructor(); // 阶数固定是 6，职业护甲不带参数构造
  static upgrade(owner: Hero, armor: Armor): ClassArmor;
  abstract special(): string;
  abstract doSpecial(): void;
}
```

`EnchantmentId` 和 `GlyphId` 取自 `src/content/` 里两张权重表的编号，写法见[类表和编号](../../architecture/logic-core.md#类表和编号)。

`Glowing` 是普通数据，只有颜色和周期两项，声明在 `Item.ts` 里；红绿蓝三个分量由画面自己拆。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#Glowing) 默认的白光是颜色 `0xFFFFFF`、周期 0.6。

### 依赖别的类的哪些成员

| 类 | 用到的成员 |
|---|---|
| `Item`（按原版的名字） | `actions`、`execute`、`upgrade`、`degrade`、`level`、`effectiveLevel`、`isBroken`、`visiblyUpgraded`、`use`、`considerState`、`detach`、`detachAll`、`collect`、`onThrow`、`updateQuickslot`、`desc`、`name`、`levelKnown`、`cursed`、`cursedKnown`、`stackable`、`quantity`、`defaultAction`、静态的 `curUser` |
| `EquipableItem` | `AC_EQUIP`、`AC_UNEQUIP`、`equipCursed`、`time2equip`、`doUnequip` |
| `Hero` | `belongings` 的 `weapon`、`armor`、`backpack`，`STR()`、`heroClass`、`HP`、`rangedWeapon`、`killerGlyph`、`shoot`、`speed`、`spend`、`spendAndNext` |
| `Char` | `isAlive` |
| `Actor` | `findChar` |
| `Dungeon` | `hero` |
| `Badges` | `validateItemLevelAquired`、`validateDeathFromGlyph` |
| 随机数 | `Int`、`IntRange`、`NormalIntRange`、`Float`、`chances` |

## 画面和界面的调用

| 位置 | 要通知或询问什么 | 要不要等 |
|---|---|---|
| [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:56-56) | 快捷栏内容变了 | 不等 |
| [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip:59-62) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#doEquip:101-104) | 装备了被诅咒的物品：英雄身上的诅咒粒子和声音，写在 `equipCursed` 里；另发一条坏消息日志 | 不等 |
| [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#doEquip:106-106,doUnequip:129-129) | 英雄的护甲外观变了 | 不等 |
| [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#doEquip:89-98) | 问玩家是不是真的要当近战武器：标题、正文、两个选项 | 等玩家选；选第一项才继续，关掉窗口等于不做 |
| [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:70-71,upgrade:153-153) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:196-197,upgrade:158-158) | 日志，和徽章检查 | 不等 |
| [ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#execute:98-107) | 条件不满足时的日志；技能本身的选格子和跳跃动画在各职业的护甲里 | 这里不等，各职业的 `doSpecial` 要等 |
| [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#glowing:220-223) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#glowing:326-329) | 界面和画面来读，不是通知 | 不等 |

投掷的飞行动画在 `Item.cast` 里，飞到以后才调用 `onThrow`，所以 `MissileWeapon.onThrow` 执行时已经等完了。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:568-577)

## 网页版放在哪里、怎么拆

放置依据是[架构骨架](../../architecture/boundaries.md#目录骨架)。六个类都是游戏逻辑。

- 文件和 Java 一对一：`src/logic/items/KindOfWeapon.ts`，`src/logic/items/weapon/Weapon.ts`，`src/logic/items/weapon/melee/MeleeWeapon.ts`，`src/logic/items/weapon/missiles/MissileWeapon.ts`，`src/logic/items/armor/Armor.ts`，`src/logic/items/armor/ClassArmor.ts`。`Enchantment` 和 `Weapon` 放同一个文件，`Glyph` 和 `Armor` 放同一个文件，各自单独导出。
- 这六个文件都是[循环 import](../../architecture/logic-core.md#循环-import) 一节说的底层文件。原版的父类在下面这些地方用到子类：
  - `enchants`、`glyphs` 两张表和 `ClassArmor.upgrade`。改成父类的 `register`，附魔和刻印的权重表放 `src/content/`，都见[类表和编号](../../architecture/logic-core.md#类表和编号)。测试逐项核对编号、权重和原版一致。
  - `Weapon` 里的 `instanceof MissileWeapon`。改成 `isMissile`，默认返回假，`MissileWeapon` 覆盖成真。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#acuracyFactor:105-105,speedFactor:126-126)
- 每一种附魔和刻印都要用稳定编号登记到存档容器，见[存档容器调研](bundle.md#网页版放在哪里怎么拆)。`imbue` 用 `putEnum` 写。用到的随机数、静态字段的写法见[随机数、时钟和存档](../../architecture/logic-core.md#随机数时钟和存档)和[全局状态](../../architecture/logic-core.md#全局状态)。`checkOwner` 判断英雄用 `isHero()`，`MissileWeapon.proc` 把攻击者当英雄用之前也用它判断，不是英雄就抛错。
- 换外观、刷新快捷栏、问玩家，都走[逻辑的对外接口](logic-to-view-calls.md)。对外接口只传普通数据，所以玩家选完以后要做什么由逻辑自己记着，界面只回答选了第几项。
- `Item` 原来判断自己是哪个子类的代码，改成由这几个类覆盖 `category`、`degradationKind` 和 `throwDelay`。`MissileWeapon` 的 `throwDelay` 乘上 `speedFactor`，再处理狙击标记。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:554-567)

## 容易写错的地方

- 战锤 0 级的最大伤害在原版是 24，用双精度算会得到 25：`1.2f` 比 1.2 略大，单精度算出的商略小于 25，再截断。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#max0) [WarHammer.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/WarHammer.java#WarHammer) 这是逐件武器算过以后唯一不同的一件，`max0` 要按单精度算：`Math.trunc(Math.fround(Math.fround(n / Math.fround(ACU)) * Math.fround(DLY)))`，其中 `n` 是阶数算出的整数。命中也有这种情况：英雄的命中值乘上 `acuracyFactor` 以后截断，某些组合下和原版相差 1。这里按[技术选型](../../architecture/tech-stack.md)接受差异，不处理；只有 `max0` 用 `Math.fround`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:269-269)
- 平均伤害 `(max - min) / 2` 是整数除法，要截断。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#info:103-108) [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#info:123-125) `price *= 1.5` 的结果也截断成整数。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#price:174-177) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#price:299-302)
- `upgrade` 判断抹掉附魔时用升级前的等级。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade:150-163) `MeleeWeapon` 先减 `STR` 再调用父类，`Armor` 先处理刻印再减 `STR`；对结果没有影响，但不要漏掉。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#upgrade:64-67) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#upgrade:154-170)
- 无参的 `upgrade` 在 `Weapon` 里没有覆盖，直接用 `Item` 的，不处理附魔；近战武器和回旋镖自己覆盖成 `upgrade(false)`。`Weapon.upgrade(boolean)` 里要调用 `Item` 的升级，写成 `this.upgrade()` 会无限递归。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade:162-162) [MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#upgrade:59-62) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#upgrade)
- 换附魔时比较的是不是同一个类，不是同一个对象；权重不是 0 的只有一种时会死循环。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchant:207-211) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#inscribe:313-317)
- 加伤条件是两个布尔值相等，不是“并且”。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#damageRoll:140-140)
- `Armor.proc` 要用返回值，`Weapon.proc` 没有返回值。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:187-204)
- `hitsToKnow` 先减再比较，第 20 次（护甲第 10 次）击中时鉴定。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:68-68) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:194-194)
- `ClassArmor` 的私有字段 `DR` 和方法 `DR()` 同名，字段改叫 `DRValue`；存档的键不变。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#DR,ARMOR_DR)
- `ClassArmor` 的 `STR`、`DR` 照原版在父类恢复之后再读。它的等级恒为 0，父类恢复时不会重放升级，所以次序对结果没有影响。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#restoreFromBundle)
- TypeScript 的子类重新声明父类已有的字段而不赋值时，会把父类构造函数设好的值变成 `undefined`。子类只赋值，或者用 `declare`。实例初始化块在父类构造函数之后、自己的构造函数体之前执行，字段的初始值和它顺序相同。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#L40-L44)
- 私有的文本常量写成[模块顶层的常量](../../architecture/logic-core.md#私有常量)。这几个类里有同名的，例如 `Weapon` 和 `Armor` 的 `TXT_BROKEN` 与 `Item` 的 `TXT_BROKEN`。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#TXT_BROKEN) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#TXT_BROKEN) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#TXT_BROKEN)
- `random` 取随机数的次序和次数要照原版，包括提前结束的分支。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#random:180-198) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#random:264-287)

## 原版行为有问题的地方

先照原版移植，要改的话单独提交。

- 英雄的 `killerGlyph` 只会被设上，没有代码清空。被刻印害死、用安卡（`Ankh`）复活以后，再被怪物打死时，攻击结算看到 `killerGlyph` 不是 `null`，就不登记死因，也不提示。`killerGlyph` 不写进存档，读档以后恢复正常，所以只在同一次运行里出问题。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner:361-361) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:170-185)
