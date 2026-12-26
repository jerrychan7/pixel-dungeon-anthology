# 附魔和刻印调研

本文覆盖 `items/weapon/enchantments` 里的附魔和 `items/armor/glyphs` 里的刻印。基类 `Weapon.Enchantment`、`Armor.Glyph`，抽取的权重，怎么加上和去掉，存档，写在[武器与护甲调研](weapons-and-armor.md)。状态（`Buff`）的 `affect`、`prolong` 有什么区别，写在[角色、回合和状态调研](actors-and-buffs.md#挂上和去掉)。

## 在一次攻击里的位置

一次打中依次是：攻击者的 `attackProc`（里面执行附魔），被攻击者的 `defenseProc`（里面执行刻印），最后才扣这一击的血。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:146-151) 由此得到几件事：

- 传给附魔的伤害已经减去防御，可能是 0。传给刻印的伤害还减去了泥土护甲吸收的部分。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-863)
- 附魔自己造成的伤害先于这一击。它可能先把对方打死，这时 `defenseProc` 和后面的扣血照样执行；扣血看到生命不大于 0 就直接返回。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:253-255)
- 附魔的返回值表示有没有触发，原版没有代码用它。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:63-65) 刻印返回改过的伤害，会用到；十一种里只有粘滞改伤害，其他原样返回。
- 附魔的攻击者是英雄或者雕像。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:806-809) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#attackProc) 刻印只有一处调用，在英雄的 `defenseProc` 里，所以穿戴者 `defender` 总是英雄。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:861-863)
- 施法和射线直接扣血，不经过 `attack`，不会触发刻印。

## 共同的写法

- 等级取物品的 `effectiveLevel()`，也就是损坏时算 0；多数再取和 0 的较大值。例外有：友爱另外限制了上限，移位没有取较大值，自动修复和两种不看等级的附魔不用等级。
- 触发条件多数写成 `Random.Int(等级 + n) >= n - 1`，等级越高越容易触发，取一次随机数。
- 要求贴身的刻印写成“贴身，并且随机数满足”。Java 先算左边，不贴身时**不取**随机数。
- 每个类都是一个显示名字的格式串，加一个发光颜色的静态对象；`name` 把武器或护甲的名字填进格式串。没有颜色的用基类的白色，下面会写明。
- 除电击以外，附魔和刻印的对象里没有数据；全部都不往存档里写东西，存的只是“是哪一种”。
- 造成伤害时，来源传的是附魔或刻印对象自己（电的传另一个对象）。怪物的免疫和抗性按来源的类查，所以来源不能换成别的。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264) 免疫时伤害变成 0，不看抗性。扣血时另外会取的随机数，依次是：
  1. 受伤的是英雄、戴着元素之戒、又不免疫这个来源时，查抗性本身先取一次，决定这次有没有抗性，不管来源在不在抗性的表里。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resistances) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances) 戒指等级不大于负 3 时 `Random.Int` 的上限不是正数，不取。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#Int:37-39) 影响电击、潜能、繁殖、粘滞每回合扣的血，和雕像的附魔。
  2. 来源在抗性的表里时，再取一次，决定剩多少伤害。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:262-263)
  3. 目标被麻痹时，比较 `Random.Int(伤害)` 和 `Random.Int(当前生命)`，前者不小于后者就解除麻痹。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-268) 伤害大于 0 时取两次；伤害是 0 时只取后一次，后一次恰好得到 0 也会解除。

## 附魔

### Fire：烈焰

成员：[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#Fire,TXT_BLAZING,ORANGE,glowing,name)

触发以后：先取一次随机数，一半的可能点燃对方；再取一次，造成 1 到“等级加 1”之间的伤害；最后放火星，数量随等级增加。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#proc) 伤害的来源是附魔，火元素免疫它。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#L99-L103) 点燃和伤害是分开的，没点燃也有伤害。

### Poison：剧毒

成员：[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Poison.java#Poison,TXT_VENOMOUS,PURPLE,glowing,name)

触发以后用 `set` 设置中毒的时长，等于抗性系数乘以“等级加 1”。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Poison.java#proc) 直接覆盖，不取较大值，所以会把别处来的更长的中毒变短。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set)

### Death：残酷

成员：[Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#Death,TXT_GRIM,BLACK,glowing,name)

- 触发以后造成等于对方当前生命的伤害，放特效；对方死了、攻击者又是英雄，检查徽章；有抗性的怪物，只有随机数正好取到最大值时才会死，也算。[Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#proc) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//Badges.java#validateGrimWeapon) 触发条件的常数项和别的不同，0 级也不是“n 分之一”。[Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#proc:42-42)
- 有抗性的怪物，伤害变成 0 到当前生命之间的随机数，不一定死。它们是软泥怪、天狗、DM-300、矮人国王、尤格的两只拳头、邪眼、术士、雕像。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#RESISTANCES) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#RESISTANCES) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#RESISTANCES) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#RESISTANCES) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#RESISTANCES) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#RESISTANCES) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#RESISTANCES) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#RESISTANCES)
- 免疫的怪物，伤害是 0，但仍算触发，照样放特效。它们是骷髅、怨灵、诅咒化身、矮人国王召唤的亡灵、尤格本体。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#IMMUNITIES) [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#IMMUNITIES) [CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#IMMUNITIES) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#L318-L322) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#L168-L171)
- 雕像拿着它也能直接杀死英雄。这时来源不是会自己记死因的类，死因由后面的 `Char.attack` 按“被怪物打死”记。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:167-185)

### Paralysis：震晕

成员：[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#Paralysis,TXT_STUNNING,YELLOW,glowing,name)

触发以后用 `prolong` 麻痹对方，时长再取一次随机小数，上限随等级增加，不看元素之戒的减免。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#proc) 这一击接着扣血，可能马上打掉刚加上的麻痹：伤害大于 0 时再取两次随机数，伤害是 0 时只取一次，也可能恰好解除。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-273)

### Slow：寒冷

成员：[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#Slow,TXT_CHILLING,BLUE,glowing,name)

和震晕相同，只是换成减速，触发的 `n` 不同。[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#proc)

### Leech：吸血

成员：[Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#Leech,TXT_VAMPIRIC,RED,glowing,name)

- 没有触发条件。先算上限：伤害乘以“等级加 2”，再除以“等级加 6”，先乘后除，整数除法。每次都取一次随机数，在 0 到上限之间，再和攻击者缺的生命取较小值；大于 0 才回血并返回真。[Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc)
- 攻击者满血时也要取这个随机数。

### Shock：电击

没有发光颜色，用基类的白色。成员：[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#Shock,TXT_SHOCKING,name)

- 触发以后，把攻击者放进“已经打过”的列表和折线的第一个点，再从对方开始放电，最后把折线交给画面。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#proc:43-55) 起始伤害是 `Random.Int(1, 伤害 / 2)`。
- `hit` 是递归：伤害小于 1 就停；记下这个角色，扣血，站在水里又没有飞的加倍，放特效，记下位置；再看周围八格里还没打过的角色，有就随机选一个，伤害重新取一次，在“一半”到“原值减 1”之间。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit) 传下去的是没有加倍的值。伤害降到 1 时下一次一定得到 0，所以会停。
- 不分敌友，攻击者自己除外。英雄打怪时旁边的店主也会挨电。
- 伤害来源是闪电陷阱的那个静态对象，不是附魔自己，所以按“电”查抗性。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LIGHTNING,Electricity)
- 取随机数的次序：触发、起始伤害，之后每传一个是“选谁”、“多少伤害”，中间夹着扣血自己取的。选谁用的集合是 `HashSet`，原版的遍历次序不固定；网页版按八个方向的次序放进去，概率一样。
- `affected`、`points`、`nPoints` 三个字段只在一次触发里有用，每次开头重置。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#affected,points,nPoints) 不写进存档。
- 旧附魔 `Piercing`、`Swing` 登记过别名，对应到它；网页版不用移植。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon//PixelDungeon.java#PixelDungeon:96-101)

### Instability：不稳定

没有发光颜色，用基类的白色。每次打中都随机造一个附魔，让它执行，返回它的结果。[Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#Instability,TXT_UNSTABLE,proc,name) 抽取按同一张权重表，可能抽到自己，那时再抽一次。取随机数的次序是：抽取一次或几次，再加抽到的那种自己取的。伤害来源是抽到的那个新对象。

### Horror：恐惧

成员：[Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#Horror,TXT_ELDRITCH,GREY,glowing,name)

触发以后分两种：对方是英雄，加眩晕，时长看元素之戒；对方不是英雄，加恐惧，时长固定，并记下攻击者的编号。[Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#proc) 两种都用带时长的 `affect`，已经有的时候时间累加，不是取较大值。只有雕像打英雄时走第一种。`id()` 第一次调用时会分配编号，见[编号](actors-and-buffs.md#编号)。

### Luck：幸运

成员：[Luck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Luck.java#Luck,TXT_LUCKY,GREEN,glowing,name)

- 没有触发条件。让攻击者重新掷“等级加 1”次伤害，第 i 次的结果减去 i，和原来的伤害一起取最大；比原来大时，把多出来的部分作为单独一次伤害打出去。[Luck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Luck.java#proc)
- 拿来比较的原伤害已经减去防御，重掷的没有减，所以防御越高，它补上的越多。
- 每次重掷取的随机数由攻击者决定：英雄要看武器和力量，[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#damageRoll) 狂怒时再乘 1.5 并截断；[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damageRoll) 雕像固定用武器的范围。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#damageRoll)

### Tempering：回火

成员：[Tempering.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Tempering.java#Tempering,TXT_TEMPERED,GRAY,glowing,name)

每次打中都恢复武器一点耐久，总是返回真，不取随机数。[Tempering.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Tempering.java#proc) 它执行以后，武器自己再消耗一点，[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc:63-75) 等级不大于 0 时本来就不消耗。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:301-301) 等级大于 0 时，满耐久的第一次打中恢复不了、只消耗，变成满值减一；以后每次先加一再减一，打完都停在满值减一。武器在加上附魔时不会是坏的，因为附魔卷轴随后会修好它；[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#onItemSelected) 已经用坏的武器遇到回火，只有不稳定附魔抽到它的时候，后果见[下文](#原版行为有问题的地方)。

## 刻印

### Affection：友爱

成员：[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#Affection,TXT_AFFECTION,PINK,glowing,name)

1. 等级限制在 0 到一个上限之间，再除以 2 放进触发条件；要求贴身。[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:41-43)
2. 取基础时长。攻击者被魅惑，对象记成穿戴者，时长是抗性系数乘以它。[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:45-48)
3. 再取一次随机小数，把时长缩短并截断成整数，穿戴者被魅惑，对象记成攻击者。[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:50-53)

两次都用带时长的 `affect`，已经被魅惑时时间累加。

### AntiEntropy：反熵

成员：[AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#AntiEntropy,TXT_ANTI_ENTROPY,BLUE,glowing,name)

要求贴身。触发以后，用 `prolong` 冰冻攻击者，时长乘一个随机小数；再点燃穿戴者自己。[AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#proc) 随机小数在加状态之前取。

攻击者是火元素时，加上冰冻之前先对自己造成伤害，这个伤害多取两次随机数，火元素可能当场死。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-87) 之后的步骤照样执行：冰冻仍会挂上，雪花照放，穿戴者照样着火。

### AutoRepair：自动修复

成员：[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#AutoRepair,TXT_AUTO_REPAIR,GRAY,glowing,name)

金币不少于护甲的阶数时，扣掉这么多金币，恢复护甲一点耐久。[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#proc) 不看护甲是不是已经满耐久，满的时候也扣。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#polish) 之后护甲自己再消耗一点耐久。[Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#proc:187-204) 不取随机数。

### Bounce：弹开

没有发光颜色，用基类的白色。成员：[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#Bounce,TXT_BOUNCE,name)

- 要求贴身。触发以后，算出攻击者在穿戴者的哪个方向，再沿同方向往外推一格。那一格要能走或者是要避开的地形，并且没有角色，否则什么也不发生。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:39-58)
- 加入一个“推动”行动者，时间比现在早一个单位，所以下一个就轮到它；它播放滑动，等放完。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:47-47) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act)
- 直接改 `attacker.pos`，不调用 `move`，[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:49-49) 所以不会关上原来那一格的门，也不受定身影响。改完以后，按格子查角色的表还是旧的，要到下一次选行动者时才重建。[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:176-188) 在同一次攻击剩下的部分里，用 `findChar` 查新的格子查不到它。
- 然后让怪物踩那一格，推进深渊就掉下去，推到陷阱上就触发。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:50-55) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress) 攻击者不是怪物的分支走不到，因为攻击英雄的都是怪物。
- 循环只是为了从位置差找到方向，找到就停。

### Displacement：移位

成员：[Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#Displacement,TXT_DISPLACEMENT,BLUE,glowing,name)

- 首领层不起作用。[Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#proc:40-42)
- 没有触发条件，每次被打中都尝试。尝试的次数随等级增加，等级是负数时按最少的算；[Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#proc:44-45) 每次取一个全图的随机格子，看得见、能走、没有角色就传过去，踩格子，更新视野，停止。[Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#proc:46-56) 传送用 `WandOfBlink.appear`，里面调用英雄的 `move`，不飞时已经踩过一次，所以一共踩两次；飞着时只有后一次。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:60-65) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1237) 英雄眩晕、选中的格子又相邻时，实际会走到随机的一格，或者不动，精灵和第二次踩格子仍按选中的格子，见[各种法杖、弹道和视野投影调研](wands-list.md#原版行为的问题)。选中的格子有传送叶时，第一次踩就把英雄传走，第二次踩的仍是选中的格子。 全图多数格子看不见，所以尝试次数少时常常失败。
- 传走以后这一击仍然扣血。不看定身。

### Entanglement：缠绕

成员：[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#Entanglement,TXT_ENTANGLEMENT,GREEN,glowing,name)

- 触发的概率固定，和等级无关，也不要求贴身。[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:44-44)
- 定住穿戴者自己，时长随等级缩短；再给一层泥土护甲，厚度随等级增加，已有更厚的就不变。[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:46-47) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#level:110-114)
- 泥土护甲的吸收在刻印之前执行，所以这次给的从下一击开始才有用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:856-863) 穿戴者一换格子它就消失。[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#act:92-98)
- 飞着的时候定身加不上，泥土护甲照样有。[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#attachTo)

### Metabolism：代谢

成员：[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#Metabolism,TXT_METABOLISM,RED,glowing,name)

- 触发以后，取一次随机数作为回血量，和缺的生命取较小值。大于 0、并且没有饿到极点时，增加饥饿，回血，飘字。[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc) 满血时随机数也要取。
- 参数是负的能量，表示更饿；`satisfy` 把饥饿限制在极点以内。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#satisfy) 这里饿到了某一级，不会写“你饿了”的日志，那句写在饥饿自己的行动里。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:80-99)
- 回血在这一击扣血之前。

### Multiplicity：繁殖

成员：[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#Multiplicity,TXT_MULTIPLICITY,PINK,glowing,name)

1. 不要求贴身。触发以后，收集穿戴者周围能站的空格；一个都没有时什么也不发生。[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:46-57)
2. 造一个镜像，复制英雄的外观、命中、伤害，[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#duplicate) 加入场景，再出现在随机选的一格。[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:58-61)
3. 穿戴者受到 1 到六分之一最大生命的伤害，来源是刻印自己；检查是不是死了。[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:63-64)

取随机数的次序：触发，复制时掷英雄的伤害，选格子，自己受的伤害，最后是扣血自己取的，见[共同的写法](#共同的写法)。

### Potential：潜能

成员：[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#Potential,TXT_POTENTIAL,BLUE,glowing,name)

- 要求贴身。触发以后，攻击者先受到 1 到这一击伤害之间的电击；再在 1 到刚才那个数之间取一次，穿戴者受到；检查是不是死了，震屏，画闪电。[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc) 第二次的上限是攻击者的抗性生效之前的数。
- 来源是闪电陷阱的静态对象。

### Stench：恶臭

要求贴身。触发以后，在攻击者的格子放一团毒气。[Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#Stench,TXT_STENCH,GREEN,proc,glowing,name) 毒气会扩散，穿戴者自己也会中。

### Viscosity：粘滞

成员：[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#Viscosity,TXT_VISCOSITY,PURPLE,glowing,name)

伤害是 0 时直接返回，不取随机数。触发以后，把这一击的全部伤害记进穿戴者身上的“推迟的伤害”，飘字，返回 0；没触发就原样返回。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#proc)

嵌套类 `DeferedDamage` 是一个状态，每回合扣一点血。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#DeferedDamage) 类名和显示的文字都把 deferred 拼成了 `Defered`。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#toString)

- `proc` 自己造对象并挂上，没有用 `affect`。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#proc:53-58) 挂上时推迟一个单位，下一回合才开始扣；没有挂上就返回假。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#attachTo) 读档时会再挂一次，也会经过这一步，见[存档和恢复](actors-and-buffs.md#存档和恢复)。
- `prolong` 把新的伤害加到总数上。它和 `Buff` 的静态方法重名，意思不同。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#prolong) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#prolong)
- 行动：目标活着时扣 1 点，来源是这个状态；英雄因此死了，就自己记死因、写日志、检查徽章；然后花时间，总数减 1，减到 0 就去掉。目标已经死了就去掉。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#act)
- 存 `damage` 一项。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#damage,DAMAGE,storeInBundle,restoreFromBundle) 图标由 `icon` 给出。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#icon)
- 扣这 1 点时不再经过护甲和刻印。

## 谁会用到它们

- 两张抽取的表和权重。[Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchants,chances) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#glyphs,chances)
- 附魔卷轴给武器随机换附魔、给护甲随机换刻印；[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#onItemSelected) 雕像的武器一定有附魔；[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:56-57) 嬗变之井给换出来的武器重新附魔。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#changeWeapon:115-117)
- 按类登记抗性和免疫的怪物，只用到了烈焰、残酷、吸血三种附魔。烈焰只有火元素用，吸血的登记没有作用，见[下文](#原版行为有问题的地方)。别的地方写的 `Poison`、`Paralysis` 都是状态，`Fire` 是火这种气体。例如 [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#L184-L188)。
- `DeferedDamage` 只有粘滞用。

## 画面和界面的调用

事件的写法见[游戏逻辑怎样调用画面、界面和平台](logic-to-view-calls.md#建议的接口)。除弹开以外都不等。

| 位置 | 要通知什么 |
|---|---|
| [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#proc:49-49) [Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#proc:45-45) | 对方身上的火星、黑影 |
| [Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc:48-49) [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:54-55) | 回血的粒子，飘出回了多少 |
| [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:83-84) [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#proc:53-53) | 每个挨电的角色身上的火花、闪白；最后一条折线，经过的格子按次序排 |
| [Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:48-48,proc:53-53) | 两边身上的心 |
| [AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#proc:48-51) | 攻击者那一格的雪花，穿戴者身上的火星 |
| [Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:47-47) | 攻击者从一格滑到另一格；世界要等它滑完 |
| [Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#proc:50-52) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:60-61) | 角色出现在某格；后者先要把镜像加进场景 |
| [Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:48-49) | 脚下的泥土，震屏 |
| [Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc:51-56) | 震屏，两点之间的闪电 |
| [Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#proc:44-44) | 新的一团毒气 |
| [Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#proc:60-60) | 飘出推迟了多少 |
| [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:51-51) | 英雄的状态图标要刷新。`satisfy` 里已经刷新过一次 |

发光颜色由物品显示时来读，不是通知。

## 网页版放在哪里、怎么拆

- 都是游戏逻辑，文件和 Java 一对一，放在 `src/logic/items/weapon/enchantments/` 和 `src/logic/items/armor/glyphs/`。`DeferedDamage` 和 `Viscosity` 放同一个文件，单独导出。
- 两张表的权重是内容数据，编号和权重写在一起。编号对应的类写成以编号为键的对象，交给 `Enchantment.register`、`Glyph.register`，漏掉一种时类型检查报错，见[类表和编号](../../architecture/logic-core.md#类表和编号)；不稳定附魔调用 `Enchantment.random`，不 import 别的附魔。[Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#proc) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#random:251-258)
- 类名重复：附魔 `Fire`、`Poison`、`Paralysis`、`Slow` 和气体、状态里的同名，`Earthroot` 里的嵌套类 `Armor` 和护甲同名。类名照原版，同一个文件里用到两个时，import 时改名，见[同名的类](../../architecture/logic-core.md#同名的类)。登记进存档的编号不能只用类名，要能区分它们。
- 发光颜色每种一个静态常量，不要每次调用 `glowing` 都造新的。它是普通数据，写法见[武器与护甲调研](weapons-and-armor.md#对外提供的接口)。

依赖别的类的成员：

| 类 | 用到的成员 |
|---|---|
| `Armor`、`Weapon` | `Armor.tier`、`Weapon.Enchantment.random` |
| `Char` | `pos`、`HP`、`HT`、`flying`、`damage`、`damageRoll`、`isAlive`、`buff`、`id` |
| `Actor` | `findChar`、`addDelayed` |
| `Buff` | `affect`、`prolong`、`attachTo`、`detach`，和行动者的 `spend`、`postpone` |
| 状态 | `Burning.reignite`、`Poison.set`、`Poison.durationFactor`、`Vertigo.duration`、`Terror.object`、`Terror.DURATION`、`Charm.object`、`Charm.durationFactor`、`Frost.duration`、`Hunger.satisfy`、`Hunger.isStarving`、`Hunger.STARVING`、`Earthroot.Armor.level` |
| `Level`、`Dungeon` | `adjacent`、`NEIGHBOURS8`、`LENGTH`、`passable`、`avoid`、`water`、`press`、`mobPress`，`hero`、`gold`、`depth`、`visible`、`bossLevel`、`observe`、`fail` |
| 别的 | `Pushing`、气体 `ToxicGas`、`Mob`、`MirrorImage.duplicate`、`WandOfBlink.appear`、`LightningTrap.LIGHTNING`、`Blob.seed`、`Item.polish`、`Item.effectiveLevel`、`Glyph.checkOwner`、`Badges.validateGrimWeapon`、`Badges.validateDeathFromGlyph` |

## 容易写错的地方

- 电击的起始伤害 `Random.Int(1, 伤害 / 2)`，伤害是 0 或 1 时上限比下限小。Java 向零截断，结果是 1；用 `Math.floor` 会得到 0，电击就不触发。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#proc:51-51) 移植好的 `Random.Int` 是向零截断的，上限要先 `Math.trunc`。潜能在伤害是 0 时同理，两次都得到 1。[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#proc:45-47)
- 要整数除法的还有：吸血的上限，[Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc:42-42) 友爱、代谢、繁殖里“等级除以 2”，[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:43-43) [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:41-41) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:46-46) 缠绕的“等级除以 5”，[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:46-46) 代谢和繁殖里按最大生命算的上限，[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:43-43) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:63-63) 电击每次传递的一半。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:97-97) 移植好的 `Random` 收到小数会抛错，除以 5 那处不经过 `Random`，不会报错。
- 友爱里 `duration *= 随机小数` 的左边是整数，Java 自动截断。[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:50-50)
- `Random.Int(1, x)` 取不到 `x`，`Random.IntRange(1, x)` 取得到，两种都用到了。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#proc:47-47) [Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc:43-43) [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:43-43) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:63-63)
- 满血时吸血和代谢仍要取随机数，不能先判断满血就返回。[Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc:43-45) [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:43-44)
- 粘滞在取随机数之前先判断伤害是不是 0。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#proc:45-51)
- 选格子和选传电目标的参数是集合，用 `elementOfCollection`。[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:61-61) [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:97-97) 参数的求值次序是先选谁、再取伤害。
- 时长累加的用 `affect`，取较大值的用 `prolong`，不能互换。累加的是友爱和恐惧；[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:47-52) [Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#proc:45-49) 取较大值的是震晕、寒冷、反熵的冰冻、缠绕的定身。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#proc:42-43) [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#proc:42-43) [AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#proc:47-47) [Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:46-46)
- 给免疫的目标加状态时，`affect` 和 `prolong` 返回一个没有挂上的对象，后面的 `reignite`、`set`、`object = …` 仍要能执行，不能返回 `null`。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#append:54-62)
- 电击的折线数组在事件里要复制，并且只取前 `nPoints` 个。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#proc:53-53)
- 弹开以后不要顺手更新“格子对应角色”的表，也不要改成调用 `move`。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:49-49)
- 缠绕在等级很高时，定身时长会是 0 或负数。`prolong` 仍然把定身挂上，它在下一次行动时去掉，不能提前返回。[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc:46-46) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#postpone)
- 粘滞的行动里，先花时间，再减总数、判断去掉。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#act:134-138) 总数减的是字段，方法 `prolong` 的参数和字段同名。[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#prolong:108-110)

- 恐惧附魔加上恐惧以后，同一击接着扣血，会经过 `Terror.recover`：剩余时间小于 `DURATION` 就去掉恐惧。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#damage:312-312) [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover) 刚加上的恐惧剩余时间正好等于 `DURATION`，靠严格小于才留得住，写成小于等于就总会被去掉。剩余时间是“现在加时长，再减现在”算出来的，[Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#cooldown) 现在的时间不是能精确表示的小数时，结果可能比时长略小，恐惧就在同一击里消失，怪物改回追击。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#remove:218-221) 原版的单精度有这个现象，网页版用双精度计时也有，只是发生在不同的时刻；用急速的步长连续累加试算，两种精度下都是百分之一左右的时刻会这样。按[技术选型](../../architecture/tech-stack.md)接受，不要加容差。测试里把时间定成整数，结果才确定。

## 原版行为有问题的地方

先照原版移植，要改的话单独提交。

- 荆棘之戒在刻印之前反伤，可能先把攻击者打死。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-854) 刻印照样执行。弹开不查攻击者的死活，会把已经死的怪物推走；推进深渊时再销毁它一次，击杀数和经验算两次。[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc:39-52) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:727-730) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:330-350)
- 不稳定附魔的武器用坏以后，抽到回火时先把耐久恢复到 1，随后的消耗又把它用完；等级已知时会再提示一次“坏了”，再放一次声音和特效。[Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#proc) [Tempering.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Tempering.java#proc) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:301-326)

- 蝙蝠、邪眼、魅魔、蝎子登记了对吸血的抗性，雕像登记了免疫，都没有作用：吸血只给攻击者回血，从来不作为伤害的来源。[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#L88-L90) [Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#L151-L159) [Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#proc)
- 雕像的附魔已经打死英雄以后，刻印仍会执行。这时繁殖或潜能触发，`checkOwner` 看到英雄死了，就认为是刻印害死的，记下 `killerGlyph`，检查刻印致死的徽章，后面也就不登记死因。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:149-151) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#checkOwner) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:168-176) 被这两种刻印害死时不登记死因，见[英雄调研](hero.md#原版的行为问题)。
- 金币不够时，带自动修复的护甲照样会用坏。之后又有了金币，每次挨打先把耐久恢复到 1，随后的消耗又把它用完；等级已知时，每次都再提示一次“坏了”，再放一次声音和特效。[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#proc) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:300-327) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#polish)
- 自动修复在护甲满耐久、或者等级不大于 0 根本不消耗耐久时，照样扣金币。职业护甲等级一直是 0，每次挨打都白扣。[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#proc:35-38) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:301-301)
- 电击的折线数组长度固定。连着传的角色太多，写到数组外面，Java 抛异常；TypeScript 直接写下标会把数组加长，网页版用 `setAt` 写，越界时同样抛错。数组除了攻击者还能放 19 个，要写到第 20 个被电的角色才越界。传下去的伤害每次至少减 1，所以还要求起始伤害至少是 20。[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#points) [Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#hit:86-86)

## 可以并行移植的小组

武器和护甲的基类、用到的状态和气体移植好以后，下面各组互不依赖：

| 组 | 类 | 文件数 | 还依赖什么 |
|---|---|---|---|
| 1 | 附魔 `Fire`、`Poison`、`Paralysis`、`Slow`、`Horror` | 5 | 状态 `Burning`、`Poison`、`Paralysis`、`Slow`、`Vertigo`、`Terror` |
| 2 | `Death`、`Leech`、`Luck`、`Tempering`、`Instability` | 5 | 徽章。不稳定附魔的测试要先登记别的附魔 |
| 3 | `Shock`、`Potential` | 2 | `LightningTrap` |
| 4 | `Affection`、`AntiEntropy`、`Entanglement`、`Metabolism`、`Stench`、`AutoRepair`、`Viscosity` | 7 | `Charm`、`Frost`、`Burning`、`Roots`、`Earthroot.Armor`、`Hunger`，气体 `ToxicGas` |
| 5 | `Displacement`、`Multiplicity` | 2 | `WandOfBlink.appear`；繁殖还要 `MirrorImage` |
| 6 | `Bounce` | 1 | `Pushing`、`Mob`、`Level.mobPress` |

两张抽取表要各自的十一种都有才能登记，由最后做完的一组加上。怪物的抗性和免疫要用到 `Fire`、`Death`、`Leech` 三种附魔，做怪物之前要先有它们。
