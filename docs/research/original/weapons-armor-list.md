# 具体的武器和护甲调研

本文覆盖 `items/weapon/melee` 里除 `MeleeWeapon` 以外的近战武器，`items/weapon/missiles` 里除 `MissileWeapon` 以外的投掷武器，`items/armor` 里除 `Armor`、`ClassArmor` 以外的护甲。升级、附魔、伤害、耐久、装备流程写在[武器与护甲调研](weapons-and-armor.md)，背包、投掷、造物品写在[物品基类调研](items-base.md)，这里只写每个类和基类不同的地方。

## 近战武器

### 只有数值和文字不同的十种

每个类有三样东西：实例初始化块里的名字和图编号，无参构造里传给父类的阶数、命中倍率、攻击耗时，以及 `desc` 的文字。没有自己的字段，不取随机数，不存自己的数据。力量要求、伤害、价格都由父类从这三个数算出来。

- 匕首：[Dagger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Dagger.java#Dagger,desc)
- 指虎，类名 `Knuckles`，显示的名字是 `knuckleduster`：[Knuckles.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Knuckles.java#Knuckles,desc)
- 长棍：[Quarterstaff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Quarterstaff.java#Quarterstaff,desc)
- 长矛：[Spear.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Spear.java#Spear,desc)
- 剑：[Sword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Sword.java#Sword,desc)
- 硬头锤：[Mace.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Mace.java#Mace,desc)
- 长剑：[Longsword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Longsword.java#Longsword,desc)
- 战斧：[BattleAxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/BattleAxe.java#BattleAxe,desc)
- 战锤：[WarHammer.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/WarHammer.java#WarHammer,desc) 它的最大伤害必须按单精度算，见[武器与护甲调研](weapons-and-armor.md#容易写错的地方)。
- 长刀：[Glaive.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Glaive.java#Glaive,desc)

命中倍率和攻击耗时不只影响命中和速度：父类算 0 级最大伤害时除以命中倍率、乘以耗时，所以抄错一个数，伤害也跟着错。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#max0)

### ShortSword：短剑

和基类不同的有三处：

- 构造函数在父类算完以后把 `STR` 改成自己的值，比同阶武器的典型力量高；[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#ShortSword) `max0` 直接返回固定值，不用父类的公式。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#max0) 等级未知时说明文字用的是典型力量，不是这个 `STR`。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#info)
- 等级大于 0 时多一个动作“重铸”：毁掉这把短剑，把另一件武器升一级。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#actions,AC_REFORGE) 短剑多少级都只换来一级。
- 其余是名字、图和说明。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#desc)

重铸的步骤：

1. 点了动作，先把短剑拿走。装备着的，记下 `equipped`，直接把武器格设成 `null`，不经过 `doUnequip`，所以不检查诅咒、不花时间、不刷新快捷栏；在背包里的用 `detach` 取出。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:78-84) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#equipped)
2. 记下 `curUser`，请玩家从背包里选一件武器。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:86-88) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#TXT_SELECT_WEAPON) 这条路没有调用父类的 `execute`，所以 `curItem` 不变。能选的是近战武器和回旋镖，规则写在背包窗口里。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:389-389) 短剑自己已经拿走，不会出现。
3. 选了近战武器：放声音和两种特效，写日志，然后 `safeUpgrade`，花时间，检查徽章。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#itemSelector:106-117) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#TXT_REFORGED,TIME_TO_REFORGE) 日志在升级之前写，名字是升级前的。`safeUpgrade` 保留附魔，升级时还会解除诅咒、修好耐久。[MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#safeUpgrade) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#upgrade:265-274)
4. 选了回旋镖：提示不行，然后和取消一样处理。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#itemSelector:119-123) [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#TXT_NOT_BOOMERANG)
5. 取消，或者选了回旋镖：短剑放回原处，不花时间。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#itemSelector:125-129) 关掉窗口时回答是 `null`；[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onBackPressed) 切换背包标签不算回答，监听者跟着传给新窗口。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onClick:225-228)

- 全程不取随机数。`equipped` 只在选物品期间有用，不写进存档。
- 谁会用到：战士开局拿它。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior) 物品生成器的表里有它，权重是 0，所以不会随机出现。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L129-L148) 嬗变之井没有给它对应的武器，不能嬗变。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon:76-104)

## 投掷武器

除回旋镖外，每个类都有两个构造函数：无参的等于数量为 1，带一个整数的直接设数量。[Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#Dart) 拆分堆叠和物品生成器都用无参的那个。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach:221-224) [Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#randomWeapon:260-261)

这六种还有共同的几点：

- `min`、`max` 是固定值，和等级无关，因为它们不能升级。
- `random` 取一次随机数，决定数量，不调用父类，不改等级。`Random.Int(a, b)` 取不到上限 `b`。
- `price` 是单价乘数量，不看等级和诅咒。
- 不存自己的数据。

### Dart：飞镖

没有特殊效果，`STR` 用武器的默认值。[Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#Dart,min,max,desc,random,price) 战士和盗贼开局各有一叠，快捷栏放的是这个类，不是某一件。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior:137-139) [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initRogue:158-162) 生成器里权重是 0。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L129-L148) 蝎子的攻击动画借用它的图，不涉及规则。[ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#attack)

### Shuriken：手里剑

只改了 `STR` 和 `DLY`，攻击耗时比别的短；没有特殊效果。[Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#Shuriken,min,max,desc,random,price) 女猎手护甲的技能和天狗的动画造一件，只为了取图。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:56-56) [TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java#attack)

### CurareDart：箭毒镖

- `proc` 先用 `prolong` 麻痹对方，再调用父类。[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#proc) 时长是固定的 `DURATION`，不看元素之戒的减免。[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#DURATION)
- `proc` 在扣血之前执行。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:149-151) 扣血时发现目标被麻痹，会比较 `Random.Int(伤害)` 和 `Random.Int(当前生命)`，前者不小于后者就解除，所以这一击自己就可能把刚加上的麻痹打掉。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-273) 伤害大于 0 时取两个随机数；伤害是 0 时前一个直接得到 0，不取随机数，[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39) 只取后一个，后一个恰好也是 0 时照样解除。
- 其余成员：[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#CurareDart,min,max,desc,random,price)

### IncendiaryDart：燃烧飞镖

- 覆盖了整个 `onThrow`。落点没有别的角色时：那一格可燃，就生成一团火，飞镖用掉；不可燃，按普通物品落地。[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#onThrow:63-69)
- 落点有角色时射击。没打中就落在那一格，地面可燃也不点火；它直接放下物品，没有调用 `miss`。[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#onThrow:70-74)
- `proc` 先点燃对方，再调用父类。[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#proc) 对方免疫燃烧时，`affect` 返回一个没有挂上的状态，`reignite` 只改这个对象，没有效果。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:54-62)
- 拿在手里当近战武器打中时也走 `proc`，同样点燃。
- 其余成员：[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#IncendiaryDart,min,max,desc,random,price)

### Javelin：标枪

`proc` 先调用父类，再用 `prolong` 让对方残废，时长是 `Cripple` 的常量。[Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#proc) [Cripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Cripple.java#DURATION) 其余成员：[Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#Javelin,min,max,desc,random,price)

### Tamahawk：飞斧

- 类名是 `Tamahawk`，显示的名字是 `tomahawk`，两处拼写不同，都照原样。[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#Tamahawk)
- `proc` 先调用父类，再让对方流血，流血的强度设成 `damage`。[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#proc) 传进来的是减去防御以后的伤害，还没有经过对方的 `defenseProc`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:147-150)
- 强度是直接覆盖，不是取大的：后一次打得轻，会把前一次更重的流血变轻。伤害是 0 时也会挂上，强度是 0，它下次行动时就去掉，去掉之前仍要取一次随机数。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#set) [Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act:67-83)
- 其余成员：[Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#min,max,desc,random,price)

### Boomerang：回旋镖

不可堆叠、可以升级，没有特殊的构造函数。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#Boomerang,desc)

- `min`、`max` 随等级增加，耐久用完时按 0 级算。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#min,max) 升级不减 `STR`，和近战武器不同。`maxDurability` 的公式和 `Weapon` 一样，系数更大。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#maxDurability) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#maxDurability)
- 无参的 `upgrade` 等于 `upgrade(false)`；带参的先按武器的规则处理附魔、升级，再刷新快捷栏。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#upgrade:53-56) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#upgrade:58-65) [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#isUpgradable) 它是唯一能附魔的投掷武器，因为附魔卷轴的窗口只放行近战武器、回旋镖和护甲。[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:391-391)
- 没有覆盖 `random` 和 `price`，所以随机时什么也不变，价格是 0，不能卖给商店。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#random) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#price) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#item:386-386)

飞出去再回来：

1. `cast` 先记下扔的时候是不是装备着，再调用父类。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#cast,throwEquiped) 父类会先卸下它，花一次卸下的时间；被诅咒时卸不下来，这次投掷就不发生。[EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#cast)
2. 飞到以后，落点没有别的角色时按普通物品落在那里，**不会**飞回来。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#onThrow:58-60)
3. 打中时在 `proc` 里飞回：先做父类的事（附魔、鉴定计数、耐久），再确认攻击者是英雄、并且英雄正在用这一件投掷。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#proc) 拿在手里近战时 `rangedWeapon` 是 `null`，不飞回；也不会消耗掉，因为父类只消耗可堆叠的。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#proc:78-78)
4. 没打中时在 `miss` 里飞回，拥有者用 `curUser`。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#miss)
5. `circleBack` 先放飞回的动画，再立刻归还物品，不等动画。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:87-96) 扔之前装备着的，直接放回武器格，并花负的装备时间，抵消第 1 步的那次。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:90-92) 否则收进背包，背包满了落在脚下。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:93-96)

- 归还发生在扣血之前，因为 `proc` 在扣血之前。
- 不取自己的随机数。`throwEquiped` 不写进存档；飞行途中退出游戏会丢失装备着的那件，见[物品基类调研](items-base.md#原版行为的问题)。
- 谁会用到：女猎手开局拿它，快捷栏放的是这一件；[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHuntress) 短剑重铸和背包窗口按类判断它，见上文。生成器权重是 0。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L129-L148)
- 换了名字的旧类 `RangersBoomerang` 登记过别名，网页版不用移植。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//PixelDungeon.java#PixelDungeon:82-84)

## 普通护甲

五个类只有名字、图、阶数和说明，规则都在 `Armor`。不取随机数，不存自己的数据。

- 布甲：[ClothArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClothArmor.java#ClothArmor,desc)
- 皮甲：[LeatherArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/LeatherArmor.java#LeatherArmor,desc)
- 锁甲：[MailArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MailArmor.java#MailArmor,desc)
- 鳞甲：[ScaleArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ScaleArmor.java#ScaleArmor,desc)
- 板甲：[PlateArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/PlateArmor.java#PlateArmor,desc)

布甲是每个职业开局穿的；[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initCommon) 开了禁用护甲的挑战时，幽灵的奖励是降一级的布甲。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#L282-L283) 商店按深度卖其余四种，板甲不一定有。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)

## 职业护甲

四个类都继承 `ClassArmor`，由护甲工具包按职业造出来。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#upgrade:44-61) 名字、图、说明、技能名不同，共同的地方有：

- `special` 返回技能名，这个常量同时是动作名和菜单上的文字。
- `doEquip` 先看英雄的职业。不对就提示并返回假，不花时间；对的话走父类的流程。正常玩只会造出本职业的，拿到别的职业的护甲是从遗骸里：上一局的护甲可能留下来。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//Bones.java#leave:44-57)
- 代价是当前生命的三分之一，按整数除法。直接减 `HP`，不经过 `damage`，所以不查免疫和抗性。不会因此死掉，因为只扣三分之一，至少剩 1。`execute` 要求生命不少于 3，保证的是至少扣 1 点。[ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#execute)
- 不存自己的数据。

| 类 | 技能 | 选格子 | 什么时候扣血 | 花的时间 |
|---|---|---|---|---|
| `WarriorArmor` | 跳过去，震晕周围 | 要 | 选定以后，跳之前 | 落地以后 `LEAP_TIME` |
| `RogueArmor` | 致盲看得见的怪，瞬移 | 要 | 选定并检查通过以后 | 一个回合 |
| `MageArmor` | 点燃并定住看得见的怪 | 不要 | 效果之后 | 一个回合 |
| `HuntressArmor` | 向每个看得见的怪飞一把刀 | 不要 | 刀都飞出去以后，击中之前 | 最后一把击中以后，一次攻击的时间 |

### WarriorArmor：英勇跳跃

成员：[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#WarriorArmor,special,AC_SPECIAL,doSpecial,doEquip,TXT_NOT_WARRIOR,desc)

选中一格以后的步骤写在静态的监听者里。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper)

1. 取消，或者选了自己站的格子，什么也不做。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:86-86)
2. 用弹道算落点，碰到角色就停。落点有角色、又不是自己的格子时，退回弹道上的前一格。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:88-91) 弹道的 `trace` 和 `distance` 是共用的静态数据，要在下一次 `cast` 之前读。[Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#trace,distance) 贴着敌人或者贴着墙往那边跳时，落点就是原地，照样扣血、震晕、花时间。
3. 扣血。狂战士血量不高于暴怒线时加上暴怒。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:93-96) 平时暴怒在 `Hero.damage` 里加，这里没有经过它，所以要单独判断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damage:873-875)
4. 解除隐身，英雄设成忙，播放跳跃，等落地。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:98-102)
5. 落地：移动、踩格子、更新视野；周围八格里除英雄以外的角色全部麻痹，不分敌友；放特效；花时间。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:105-119) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#LEAP_TIME,SHOCK_TIME) 这两个常量没有写 `final`，但没有代码改它们。

- 规则代码自己不取随机数。`move` 里有：英雄眩晕、并且只跳一格时，实际走到的格子是随机的，那一格站不了时根本不动。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481) 不飞时 `move` 先踩英雄实际所在的格子，然后再踩原定的 `dest`；麻痹的是 `curUser.pos` 周围，精灵停在 `dest`。`dest` 和 `curUser.pos` 可能不同，不能合并。
- 落点有传送叶时也会不同：`move` 里第一次踩格子就把英雄传走，[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate:45-48) 第二次踩的仍是原落点，麻痹的是传送以后所在位置的周围。
- 被定身（`rooted`）时也能跳，没有检查。

### RogueArmor：烟雾弹

成员：[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#RogueArmor,special,AC_SPECIAL,doSpecial,doEquip,TXT_NOT_ROGUE,desc)

监听者也是静态的，步骤是：[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter)

1. 取消就什么也不做。选的格子要在视野里、可以走或者是要避开的地形、没有角色，否则提示，不扣血、不花时间。[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:81-89) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#TXT_FOV) 选自己站的格子也算有角色。
2. 扣血。[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:91-91)
3. 视野里的每个怪物：致盲，状态改成游荡，放特效。[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:93-99) 不看是不是敌人：睡着的、站着不动的雕像也改成游荡。
4. 出现在目标格，放特效，踩格子，更新视野，花时间。[RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:101-107) 视野的判断必须在这之前做完，`observe` 会改写它。
   - 出现用的是 `WandOfBlink.appear`，里面调用英雄的 `move`。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:60-65) 英雄眩晕、目标格又相邻时，实际会走到随机的一格，或者不动，精灵和第二次踩格子仍按选定的格子，见[各种法杖、弹道和视野投影调研](wands-list.md#原版行为的问题)。这时多取一次随机数。
   - 目标格有传送叶时，第一次踩格子就把英雄传走，第二次踩的和放烟的仍是选定的格子。

- 不解除隐身，和战士不同。

### MageArmor：熔岩之地

成员：[MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#MageArmor,special,AC_SPECIAL,desc,doEquip,TXT_NOT_MAGE)

- 视野里的每个怪物：先点燃，再定身 3 个回合。[MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial:61-66) 飞着的怪物定不住，免疫燃烧的点不着，规则在各自的状态里。[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#attachTo)
- 之后扣血、花时间、播放操作动作、设成忙。[MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial:68-72) 动作放完时由英雄的 `onOperateComplete` 交还回合。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) 视野里一个怪物也没有时同样扣血和花时间，和女猎手不同。
- 不取随机数，不解除隐身。

### HuntressArmor：幽灵之刃

成员：[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#HuntressArmor,special,AC_SPECIAL,desc,doEquip,TXT_NOT_HUNTRESS)

1. 对视野里的每个怪物，各造一个回调，放一把飞刀，把“回调对应哪个怪物”记进 `targets`。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:58-77) [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#targets)
2. 一个都没有时提示并返回，不扣血、不花时间。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:79-82) [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#TXT_NO_ENEMIES)
3. 扣血，播放动作，设成忙。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:84-87)
4. 每把刀飞到时，英雄对那个怪物做一次完整的攻击，再从 `targets` 里去掉；最后一把飞到时才花一次攻击的时间。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:63-68)

- 攻击时没有设 `rangedWeapon`，用的是手里的武器：命中、伤害、附魔、耐久都按近战算，女猎手投掷时的加成没有。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:806-809) 手里没有武器时按空手算。造出来的手里剑只提供图。
- 女猎手可以把投掷武器装备成近战武器。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#actions) 这时技能每打中一次就消耗一个；用掉最后一个时卸下武器，多花一次卸下的时间，后面的刀按空手算，最后花的攻击时间也按空手算。[MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#proc:77-84) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)
- 随机数在每把刀飞到时才取，次序由飞行距离决定，近的先到。
- 一把刀的附魔可能先把另一个目标打死，例如电击。后到的刀仍然攻击已经死的怪物：命中判定、随机数照旧，扣血时直接返回，但“打败了”的日志会再写一次。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:253-255) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-189)
- 不解除隐身：解除写在平时攻击动画放完的地方，这里不经过。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete)
- `targets` 不写进存档。

## 谁在外面按类使用它们

- **武僧**打掉武器时，手里是指虎就不打。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#attackProc:93-93)
- **幽灵**的武器奖励抽四次，每次抽到投掷武器就重抽，直到不是为止；重抽的次数不固定，每次都要取随机数。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#L271-L280)
- **嬗变之井**按类两两互换：指虎和匕首、长矛和长棍、剑和硬头锤、长剑和战斧、长刀和战锤；其他武器返回 `null`，不变。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon:76-104)
- **商店**按深度直接造近战武器和护甲。前三家各取一次随机数，在长棍和长矛、剑和硬头锤、长剑和战斧里选一种，另外固定卖一件护甲；最深的一家取一次随机数，在长刀、战锤、板甲里只卖一件。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)
- **物品生成器**的武器表和护甲表，权重是 0 的有短剑、飞镖、回旋镖。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#L129-L156)
- **开局装备**。[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initWarrior,initMage,initRogue,initHuntress,initCommon)
- **鼠王的房间**造出投掷武器时把数量改成 1，造出别的就随机降级。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#addChest:77-82)
- **遗骸**按能不能堆叠处理：回旋镖不可堆叠，会带上诅咒并降级，等级变成未知；别的投掷武器原样留下。[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//Bones.java#get:103-113)

## 画面和界面的调用

事件和问题的写法见[游戏逻辑怎样调用画面、界面和平台](logic-to-view-calls.md#建议的接口)。

| 位置 | 要通知或询问什么 | 要不要等 |
|---|---|---|
| [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:88-88) | 选一件物品，范围是 `weapon` | 等，可以取消；取消时必须把短剑放回去 |
| [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#itemSelector:108-110) | 声音；英雄身上“升级”和“激发”两种粒子 | 不等 |
| [IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#onThrow:66-66) | 新的一团火 | 不等 |
| [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:87-88) | 从落点飞回英雄的飞行物，图和发光取自 `curItem` | 不等 |
| [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#doSpecial) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#doSpecial) | 选一格，提示文字由监听者给出 | 等，可以取消 |
| [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:102-102) | 跳跃动画 | 等落地 |
| [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:116-117) | 落点的灰尘，震屏 | 不等 |
| [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:97-103) | 怪物身上的光点、出现、落点的烟、声音 | 不等 |
| [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial:71-75) | 操作动作、英雄身上的火光、声音 | 等动作放完 |
| [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:72-73) | 每个目标一把飞刀 | 等，全部飞到才结束这一回合 |
| [HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:86-86) | 抬手动作 | 不等 |

飞行物的画面按图编号决定转不转、转多快：飞镖、燃烧飞镖、箭毒镖、标枪不转，朝着飞行方向；手里剑和回旋镖转得快；飞斧和其他的转得慢。[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#reset:59-68) 这段用的是数字，对应的名字在切图编号里。[ItemSpriteSheet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSpriteSheet.java#DART,INCENDIARY_DART,CURARE_DART,JAVELIN,SHURIKEN,BOOMERANG) 它属于画面，移植这些武器时不用管。

## 网页版放在哪里、怎么拆

- 都是游戏逻辑，文件和 Java 一对一，放在 `src/logic/items/weapon/melee/`、`src/logic/items/weapon/missiles/`、`src/logic/items/armor/`，文件名用类名。
- 基类文件不能 import 这些类。四种职业护甲用 `ClassArmor.register` 登记，全部物品登记到“编号对应到类”的表里，见[武器与护甲调研](weapons-and-armor.md#网页版放在哪里怎么拆)和[物品基类调研](items-base.md#不能互相-import)。
- 投掷武器的两个构造函数合成一个，参数默认是 1。`detach` 用无参构造造新对象，所以参数必须可以不传。
- 成员名按基类定下的改：`upgrade(boolean)` 是 `upgradeWithEnchantment`，`maxDurability(int)` 是 `maxDurabilityAt`，`name`、`image`、`quantity` 三个字段是 `nameValue`、`imageValue`、`quantityValue`。
- 监听者写成普通方法：发出问题时，把“得到回答以后做什么”留在逻辑里。原版三处监听者里，战士和盗贼的是静态的，只用 `curUser`；短剑的要用到自己和 `equipped`。
- “哪些物品能选”的规则从背包窗口搬进逻辑，它要认识 `MeleeWeapon`、`Boomerang`、`Armor`，放在不被这些类 import 的文件里。
- 短剑为了放特效 import 了升级卷轴，只用到一行。[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#upgrade) 网页版直接发同样的事件，不用 import。

## 容易写错的地方

- 实例初始化块在父类构造函数之后、自己的构造函数体之前执行。网页版的子类字段不能重新声明，在构造函数里先 `super`，再赋值。燃烧飞镖等的 `STR` 是在初始化块里设的，[IncendiaryDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/IncendiaryDart.java#L35-L40) 短剑的在构造函数里设。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#ShortSword)
- 短剑的动作等级条件看真实等级 `level()`，不看等级是否已知，也不看是否损坏。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#actions:68-70)
- 短剑重铸的三个出口（选中、选了回旋镖、取消）里，后两个都要放回去。漏掉时短剑凭空消失。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#itemSelector:119-130)
- 投掷武器的 `proc` 次序各不相同：箭毒镖和燃烧飞镖先挂状态再调用父类，标枪和飞斧反过来。[CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#proc) [Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#proc)
- 回旋镖的 `min` 写成“损坏时取一个值，否则取一个值加等级”，Java 里加法先于条件运算，照抄时不要改变结合。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#min:40-40)
- 回旋镖的 `upgrade` 里要调用父类带参数的那个；网页版分成两个名字以后，`upgradeWithEnchantment` 末尾才刷新快捷栏。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#upgrade:59-65)
- 花负的时间要能通过：`spend` 不能因为参数是负数而抛错。[Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#circleBack:92-92)
- 职业护甲扣血写成 `HP -= Math.trunc(HP / 3)`。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:93-93)
- 战士和盗贼移动以后又单独踩一次格子，两次的格子可能不同，见上文眩晕和传送叶的情况。英雄的 `move` 在没有飞的时候已经踩过一次，[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1238) 第二次一般没有效果，因为陷阱已经失效、草已经倒下。飞着的时候只有第二次，所以飞着跳到陷阱上也会触发，跳到深渊上也会掉下去。[WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#leaper:105-106) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:101-104) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627) 两次都要保留。没有飞着跳进深渊时，掉落会触发两次；原版重复切换场景没有影响，网页版处理“离开这一层”时要能承受连续两次。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall:71-80)
- 法师和盗贼遍历怪物时，怪物会从正在遍历的集合里消失，原因见下一节。网页版先复制一份再遍历。
- `targets` 用回调对象当键，只用到“还剩几个”和“这把刀是谁的”。网页版可以直接用闭包记住怪物，再用一个计数器，结果一样。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:61-70)

## 原版行为有问题的地方

先照原版移植，要改的话单独提交。

- 法师和盗贼的技能对看得见的店主也生效。店主被加上状态就逃走，把自己从怪物集合里删掉，[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#add,flee) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:328-328) 而技能正在遍历这个集合。[MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial:61-64) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#teleporter:93-95) Java 的 `HashSet` 遇到这种情况，下一次取元素时抛异常；店主正好是最后一个时不抛。网页版没有这个异常，店主逃走，技能继续。
- 短剑重铸等玩家选择时，短剑既不在背包里，也不在武器格里。这时切出游戏会存档，进程随后被杀掉，短剑就丢了。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:78-88) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause)
- 装备着的短剑被诅咒时，重铸能把它脱下来，因为没有检查诅咒。正等级又被诅咒的短剑来自遗骸。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#execute:78-80) [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//Bones.java#get:103-111) 同一把短剑的等级还是未知的，但菜单里有没有“重铸”已经说明它的等级是不是大于 0。[ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#actions:68-70)
- 女猎手的技能会攻击视野里的任何角色，包括店主和自己的镜像。[HuntressArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/HuntressArmor.java#doSpecial:58-59)

## 可以并行移植的小组

武器和护甲的基类、用到的状态移植好以后，下面各组互不依赖：

| 组 | 类 | 文件数 | 还依赖什么 |
|---|---|---|---|
| 1 | 十种只有数值和文字的近战武器 | 10 | 无 |
| 2 | `Boomerang`、`ShortSword`。短剑要判断是不是回旋镖，先做回旋镖 | 2 | 选物品的问题、徽章 |
| 3 | `Dart`、`CurareDart`、`IncendiaryDart`、`Javelin`、`Tamahawk` | 5 | `Paralysis`、`Burning`、`Cripple`、`Bleeding`，气体 `Fire` |
| 4 | 五种普通护甲 | 5 | 无 |
| 5 | `Shuriken`、`HuntressArmor`。护甲的技能要造手里剑，先做手里剑 | 2 | `Mob` |
| 6 | `WarriorArmor` | 1 | `Ballistica`、`Fury`、`Invisibility`、`Paralysis` |
| 7 | `RogueArmor` | 1 | `WandOfBlink.appear`、`Blindness`、`Mob` |
| 8 | `MageArmor` | 1 | `Burning`、`Roots`、`Mob` |

职业护甲的登记表要四种都有才能登记，由最后做完的一组加上。
