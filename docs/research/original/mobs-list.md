# 普通怪物调研

本文覆盖 `actors.mobs` 包里除 `Mob`、`Bestiary` 和五个首领以外的二十八种怪物。`Mob` 的回合、状态、死亡、掉落、存档见[怪物与任务角色调研](mobs-and-npcs.md)，攻击和受伤的结算次序见[角色、回合和状态调研](actors-and-buffs.md#攻击)，首领见[首领调研](bosses.md)。下面只写每种怪物和 `Mob` 不同的地方。

## 二十八种怪物共同的写法

- 名字、图、生命、闪避、经验、经验等级上限、掉落都在实例初始化块里赋值，数值看源码。没有写 `EXP`、`maxLvl` 的，用 `Mob` 的默认值。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#EXP,maxLvl)
- 命中、伤害、护甲各是一个方法。伤害除了另外说明的，都是一次 `NormalIntRange`，也就是取两个随机数。[Random.java](/pd.ignore/original/PD-classes/com/watabou/utils/Random.java#NormalIntRange)
- 有特殊免疫或者抗性的，类里有静态集合 `IMMUNITIES`、`RESISTANCES`，方法原样返回它。集合里装的是状态、气体、法杖、卷轴、附魔的类；怎么比较见[受伤和死亡](actors-and-buffs.md#受伤和死亡)。
- `defenseVerb` 是没打中时显示的词，`description` 是说明文字。没有覆盖说明文字的变种沿用父类的。
- 下文写「命中后」的，都是指覆盖了 `attackProc`。它在扣血之前调用，参数是减过护甲、还没有经过对方 `defenseProc` 的伤害，可能是 0。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:146-151)

下文说的「变种」指 `Bestiary.mutable` 换出来的五种：`Albino`、`Bandit`、`Shielded`、`Senior`、`Acidic`。[Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mutable:41-53) 它们都在父类的 `die` 之后调用 `Badges.validateRare( this )`，那里用 `instanceof` 认是哪一种。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRare)

## 下水道

### Rat：老鼠

- 数值和说明。[Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#Rat,L27-L35,damageRoll,attackSkill,dr,description)
- `die` 先调用幽灵任务的 `processSewersKill`，再调用父类。[Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#die) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill) 任务可能在这时取随机数、掉出玫瑰，或者造出腐臭老鼠；这时老鼠自己还占着格子。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill:301-319)

### Albino：白化老鼠

- 继承 `Rat`，只改名字、图和生命。[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#Albino,L29-L34)
- 命中后取 `Random.Int( 2 )`，是 0 就给对方流血，程度等于这次的伤害。不调用父类。[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#attackProc) 已经在流血的，程度直接改成新的值，可能变小。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#set) 伤害是 0 时也会挂上，下一次轮到流血行动时自己消失。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act:67-83)
- `die` 调用父类，再判定徽章，所以也推进幽灵任务。[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#die)

### Gnoll：豺狼人斥候

- 数值和说明。掉落物写的是金币的类。[Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#Gnoll,L28-L40,damageRoll,attackSkill,dr,description)
- `die` 和老鼠一样。[Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#die)

### Crab：下水道螃蟹

- 数值和说明，走路快一倍。掉落物是造怪物时就造好的一块神秘的肉。[Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#Crab,L28-L41,damageRoll,attackSkill,dr,defenseVerb,description)
- `die` 和老鼠一样。[Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#die)

### Swarm：蝇群

- 数值和说明，会飞。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#Swarm,L40-L50,damageRoll,attackSkill,defenseVerb,description)
- `defenseProc` 分裂自己。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc) 次序是：
  1. 现在的生命至少要比这次的伤害多 2，否则不分裂。
  2. 在上下左右四格里找能走、没有角色的。没有就不分裂。
  3. `split` 造出新的一群，代数加一；自己在燃烧，新的也燃烧；自己中了毒，新的也中毒，时长是固定的。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#split) 状态在新的一群加入关卡之前就挂上，这时它还没有图。
  4. 新的生命是扣掉伤害后剩余的一半，整数除法；位置用 `Random.element` 在空位里取一个；状态是追击。
  5. 位置上是关着的门就打开它。[Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#enter)
  6. 以 `SPLIT_DELAY` 的延迟加入关卡，再用延迟 -1 加一个推开的动画。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#SPLIT_DELAY) [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act)
  7. 自己减去新的一群的生命，然后原样返回伤害。扣血在这之后由 `Char.attack` 做。
- 只有走 `Char.attack` 的攻击才会让它分裂，法杖、气体、萨满的闪电都不会，因为它们直接调用 `damage`。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:94-99)
- 不调用父类的 `defenseProc`，所以没有刺客的偷袭加成。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseProc)
- `dropLoot` 整个换掉：取 `Random.Int( 5 * (代数 + 1) )`，是 0 就掉治疗药水。代数越大越难掉。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#dropLoot)
- 代数 `generation` 存进存档。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#generation,GENERATION,storeInBundle,restoreFromBundle)

### FetidRat：腐臭老鼠

- 数值和说明，一出现就在游荡。[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#FetidRat,L34-L45,damageRoll,attackSkill,dr,defenseVerb,description) 只由幽灵任务造，位置是 `randomRespawnCell`。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill:310-317)
- `defenseProc` 每次被打中都在自己的格子放麻痹气，伤害是 0 也放，再调用父类。[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#defenseProc) 自己免疫麻痹。[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#IMMUNITIES,immunities)
- `die` 调用父类以后，一定掉一个老鼠头骨，不看英雄等级。[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#die)
- 原版的存档别名里有它旧的类名。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#L110-L112) 网页版没有旧存档，用不到。

### CursePersonification：诅咒化身

- 数值和说明，会飞、走得慢、一开始就追击。生命、闪避、命中用当前深度算。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#CursePersonification,L37-L50,damageRoll,attackSkill,dr,description) 生命存进存档；闪避不存，恢复时按恢复那一刻的深度重算。
- 只由幽灵的诅咒任务造，用 `Ghost.replace` 换掉幽灵。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#onSelect:443-457,replace)
- 每回合先回一点生命，再执行父类的回合。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#act)
- 命中后把对方推开一格：按八个方向找对方在哪一边，再往同一个方向看下一格；能走或者是要避开的格子，并且没有角色，才推。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#attackProc) 次序是先加推开的动画，再改对方的 `pos`，再踩那一格：对方是怪物用 `mobPress`，否则用 `press`。最后调用父类。
  - 推开发生在扣血之前。对方可能已经掉进深渊或者死于陷阱，`Char.attack` 照样往下结算。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:149-151)
  - 对方不在相邻的八格时不推。
- `die` 不调用父类：造一个不动的幽灵，用 `Ghost.replace` 换掉自己。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#die) `replace` 里调用了 `destroy`，所以有经验、计入击杀，但是没有掉落、没有死亡动画，也没有「远处有东西死了」的日志。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy,die)
- 免疫。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#IMMUNITIES,immunities)

## 监狱

### Skeleton：骷髅

- 数值和说明。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#Skeleton,L40-L49,damageRoll,attackSkill,dr,defenseVerb,description,IMMUNITIES,immunities)
- `die` 先调用父类，再炸周围八格。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die) 每个活着的角色：`damageRoll()` 减去 `IntRange( 0, dr / 2 )`，最低是 0，然后直接 `damage`，来源是自己。`dr / 2` 是整数除法。没有角色的格子不取随机数。
  - 炸死旁边的骷髅时，那一只的爆炸在这一只的循环中途执行完，再继续这一只剩下的格子。
  - 声音在循环以后，看得见自己的格子才放。英雄被炸死时，循环结束以后才写死因和日志。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#TXT_HERO_KILLED)
  - 父类先执行，所以英雄先得到经验，可能先升级，再挨炸。
- `dropLoot` 整个换掉：取 `Random.Int( 5 )`，是 0 才掉一件武器。武器随机造三件，留等级最低的；等级相同留先造的。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#dropLoot)

### Thief：疯狂的小偷

- 数值和说明。说明文字在偷到东西以后多一句，带上物品名。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Thief,L41-L55,damageRoll,attackDelay,attackSkill,dr,description,TXT_CARRIES)
- 命中后，身上没有东西、对方是英雄、并且 `steal` 成功，就改成逃跑。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#attackProc)
- `steal` 从英雄身上随机取一件没装备的，写日志，整叠拿走，记在 `item` 里。英雄没有可偷的就返回假。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#steal,item,TXT_STOLE) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped) 取随机数在 `randomUnequipped` 里，日志在拿走之前写。
- 逃跑途中被打中，脚下掉一枚金币。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#defenseProc) [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold:48-50) 不调用父类，没有刺客的偷袭加成。
- `die` 调用父类以后掉出偷来的东西。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#die)
- 换掉了 `FLEEING`：无路可逃时，没有恐惧就在头上显示发怒并改成追击；有恐惧就用父类的，什么也不做。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Fleeing,nowhereToRun)
- 偷来的东西存进存档，没有时不写这个键，因为 `put` 遇到 `null` 什么也不做；恢复时读到的是 `null`。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:228-238)[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#ITEM,storeInBundle,restoreFromBundle)
- 燃烧会从外面读写 `item`：偷的是卷轴就烧掉，改成 `null`。随机挑的是背包最外层的东西，可能偷走整个小包；卷轴筒自己不是卷轴，所以不会烧。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#randomUnequipped) 见[物品基类调研的「外面怎么用」](items-base.md#外面怎么用)。状态不变，仍然在逃。以后被逼得反击时可以再偷。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:100-104)

### Bandit：疯狂的强盗

- 继承 `Thief`，改名字和图。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#Bandit,L33-L36)
- `steal` 在父类成功以后，让英雄失明，时长取 `Random.Int( 5, 12 )`，再更新视野。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#steal)
- `die` 调用父类，再判定徽章。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#die)
- 它重新声明了一个 `item` 字段，没有代码读写它；偷来的东西在 `Thief` 的 `item` 里。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#item)

### Shaman：豺狼人萨满

- 数值和说明。掉落物是物品大类「卷轴」。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#Shaman,L44-L56,damageRoll,attackSkill,dr,description,RESISTANCES,resistances)
- `canAttack` 看弹道能不能到对方，不检查魅惑。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#canAttack) [Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast)
- `doAttack`：距离不超过 1 用普通攻击；否则放闪电。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack) 放闪电的次序：
  1. 放施法动画。
  2. 花 `TIME_TO_ZAP`。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#TIME_TO_ZAP)
  3. 按魔法攻击判断命中。没命中就显示对方的 `defenseVerb`，结束。
  4. 伤害取一次 `Random.Int( 2, 12 )`。对方站在水里、又不会飞，乘 1.5，截断成整数。
  5. 直接 `damage`，来源是闪电陷阱用的那个对象，不是自己。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#LIGHTNING,Electricity) 所以不减护甲，不调用 `attackProc`、`defenseProc`。
  6. 火花、闪白；对方是英雄时震屏，死了就写死因和日志。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#TXT_LIGHTNING_KILLED)
- 伤害在动画放完以前就结算完了，动画放完只调用 `next`。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#call) [ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java#zap)
- 「看不看得见」读的是 `Level.fieldOfView`，此刻是萨满自己的视野。能走到这里，对方一定在视野里，所以结果总是真，`act` 总是返回假。原版「看不见就不等」的那一半不会执行。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:87-90) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:149-153)

## 洞穴

### Bat：吸血蝙蝠

- 数值和说明，会飞，走路快一倍。[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#Bat,L31-L46,damageRoll,attackSkill,dr,defenseVerb,description,RESISTANCES,resistances)
- 命中后回血，数量是这次的伤害和缺少的生命里较小的。没有回血就没有粒子。[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#attackProc) 用的是对方 `defenseProc` 之前的伤害。
- 镐子的 `proc` 用 `instanceof` 认它：打死蝙蝠让镐子沾血，是铁匠任务的一种完成条件。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc)

### Brute：豺狼人暴徒

- 数值和说明，免疫恐惧。掉落物写的是金币的类。[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#Brute,L36-L48,attackSkill,dr,description,IMMUNITIES,immunities)
- 发怒以后伤害换一个范围。[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#damageRoll,enraged)
- `damage` 先调用父类，再判断：还活着、没有发过怒、生命小于上限的四分之一（整数除法），就发怒，花一个 `TICK`。看得见时写日志、显示文字。[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#damage,TXT_ENRAGED) 同一次运行里发怒以后不会恢复。
- `enraged` 不存，恢复时按生命重算。[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#restoreFromBundle)

### Shielded：持盾的暴徒

- 继承 `Brute`，改名字、图、闪避、护甲和 `defenseVerb`。[Shielded.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shielded.java#Shielded,L25-L30,dr,defenseVerb) `die` 调用父类，再判定徽章。[Shielded.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shielded.java#die)

### Spinner：洞穴蜘蛛

- 数值和说明。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Spinner,L36-L50,damageRoll,attackSkill,dr,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- 命中后取 `Random.Int( 2 )`，是 0 就让对方中毒，毒的剩余时间直接设成新值，再取一个随机数；然后自己改成逃跑。对方免疫中毒时自己也逃。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#attackProc) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set,durationFactor)
- 移动时如果在逃跑，先在离开的格子放蛛网，浓度取一次 `Random.Int( 5, 7 )`，再调用父类。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#move) 眩晕使它没有走成时，蛛网也已经放了。自己免疫缠绕。
- `act` 先执行父类的回合，再检查：在逃跑、没有恐惧、看得见对方、对方身上已经没有毒，就改成追击。返回父类的结果。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#act) 看得见的攻击在动画放完时才结算，那时已经过了这次检查，下一回合再查；看不见的攻击当场结算，马上就会查到。
- 换掉了 `FLEEING`：无路可逃、没有恐惧时改成追击，不显示文字，和小偷不同。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Fleeing,nowhereToRun)

## 矮人城

### Elemental：火元素

- 数值和说明，会飞。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#Elemental,L36-L50,damageRoll,attackSkill,dr,description) 免疫里的 `Fire` 是附魔，不是地上的火。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#IMMUNITIES,immunities,L30)
- 命中后取 `Random.Int( 2 )`，是 0 就点燃对方，已经在烧的重新计时。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#attackProc)
- `add` 遇到冰冻时，先受一次伤害，来源是这个冰冻，再把冰冻挂上。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add) 遇到燃烧就回血的那一段不会执行，恢复存档时冰冻会出错，这两件事见[挂上和去掉](actors-and-buffs.md#挂上和去掉)和[存档和恢复](actors-and-buffs.md#存档和恢复)。这次伤害打死它时，冰冻仍然挂到已经死去的角色身上。

### Monk：矮人武僧

- 数值和说明，攻击只花一半时间。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#Monk,L39-L51,damageRoll,attackSkill,attackDelay,dr,defenseVerb,description,IMMUNITIES,immunities)
- `die` 先调用小恶魔任务的 `process`，再调用父类。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#die) [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#process)
- 命中后先取 `Random.Int( 6 )`，再看对方是不是英雄。都满足时，英雄拿着武器、不是指虎、没有被诅咒，就打落它：直接把武器格设成 `null`，掉在英雄脚下，写日志。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#attackProc,TXT_DISARM) 不经过卸下装备的方法。

### Senior：高阶武僧

- 继承 `Monk`，改名字、图和伤害。[Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#Senior,L29-L32,damageRoll)
- 命中后先取 `Random.Int( 10 )`，是 0 就麻痹对方，再调用父类的打落武器。[Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#attackProc)
- `die` 调用父类，再判定徽章。[Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#die) 它也是 `Monk`，所以也掉小恶魔任务的徽记。[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#process:237-238)

### Golem：魔像

- 数值和说明，攻击花的时间更长。[Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#Golem,L33-L42,damageRoll,attackSkill,attackDelay,dr,defenseVerb,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- `die` 和武僧一样。[Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#die)

### Warlock：矮人术士

- 数值和说明。掉落物是物品大类「药水」。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#Warlock,L44-L56,damageRoll,attackSkill,dr,description,RESISTANCES,resistances)
- `canAttack` 和萨满一样。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#canAttack)
- `doAttack`：相邻用普通攻击；否则放暗影弹。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#doAttack) 「看不看得见」的判断和萨满一样总是真，所以当场结算的那一半不会执行。
- 和萨满不同，时间和伤害都在暗影弹飞到以后才结算：`onZapComplete` 调用 `zap`，再调用 `next`。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#onZapComplete) [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap) `zap` 依次：花 `TIME_TO_ZAP`；按魔法攻击判断命中；对方是英雄时再取 `Random.Int( 2 )`，是 0 就虚弱；伤害取一次 `Random.Int( 12, 18 )`，只用一个随机数，取不到上界，不是 `damageRoll`；直接 `damage`，来源是自己；英雄死了就写死因和日志。没命中显示 `defenseVerb`。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap,TIME_TO_ZAP,TXT_SHADOWBOLT_KILLED)
- `call` 没有代码使用，精灵用的是自己的回调。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#call)
- 元素之戒按类认它的伤害。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#L58-L60)

### Succubus：魅魔

- 数值和说明。视野和照明的距离一样，比默认的短。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#Succubus,L45-L58,damageRoll,attackSkill,dr,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- 命中后取 `Random.Int( 3 )`，是 0 就魅惑对方，时长再取一次 `IntRange( 3, 7 )`，乘对方的抗性系数；已经被魅惑的，时长累加。然后把魅惑的来源设成自己的编号，放粒子和声音。声音不看可不可见。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc)
- `getCloser`：目标格在自己的视野里、距离大于 2、`delay` 不大于 0 时闪现，还掉一步的时间，返回真。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#getCloser) 状态的代码接着又花一步的时间，合起来不花时间，所以马上再行动一次。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:520-524) 否则 `delay` 减一，再走普通的一步。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#delay,BLINK_DELAY)
  - 被缠住时也能闪现。
  - 游荡时目的地在视野里也会闪现。
- `blink` 用穿过目标格的弹道，直到碰上角色或者墙；关着的门和高草挡视线，也停，并且停在那一格上。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#blink) [Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#cast:73-92) 碰上角色就停在它前一格；目标格上没有人时，会越过目标格，一直飞到墙边、门上或者高草上。落地用 `WandOfBlink.appear`，会踩格子。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear)
- `delay` 不存，恢复以后马上可以闪现。

## 恶魔大厅

### Eye：邪眼

- 数值和说明，会飞，视野和魅魔一样短。没有覆盖 `damageRoll`，伤害写在 `attack` 里。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#Eye,L45-L60,dr,attackSkill,attackDelay,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- `canAttack` 算一条穿过一切角色的弹道，直到墙为止，关着的门和高草也挡住它、算在线内；，把终点记在 `hitCell`，再看对方在不在这条线上。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#canAttack,hitCell)
- `doAttack` 先花时间，再看整条线上有没有英雄看得见的格子。有就朝 `hitCell` 放攻击动画，返回假；没有就当场结算。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack)
- `attack` 不调用父类，对线上的每个角色都结算，包括同伴，自己站的格子不算。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack) 每个角色：按魔法攻击判断命中；取伤害，直接 `damage`；看得见那一格时闪白、放粒子；英雄死了就写死因和日志，然后继续后面的角色。没命中显示 `defenseVerb`。总是返回真。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#TXT_DEATHGAZE_KILLED)
- `attack` 读的是 `Ballistica.trace` 和 `Ballistica.distance`，也就是 `canAttack` 留下的静态结果，中间隔着整段动画。
- 元素之戒按类认它的伤害。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#L58-L60)

### Scorpio：蝎子

- 数值和说明。视野和照明的距离一样，比默认的短。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#Scorpio,L38-L51,damageRoll,attackSkill,dr,description,RESISTANCES,resistances)
- `canAttack` 要求不相邻，并且弹道能到。相邻时不能攻击。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#canAttack)
- `getCloser` 在追击时改成远离：看得见对方才走 `getFurther`，看不见返回假。别的状态用父类的。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#getCloser) 返回假时，状态的代码花一个 `TICK`，改成游荡，另选目的地。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:526-532) `getFurther` 不检查缠住，所以被缠住也能后退，这一点所有怪物逃跑时都一样。
- 命中后取 `Random.Int( 2 )`，是 0 就让对方残废。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#attackProc)
- `dropLoot` 整个换掉：先取 `Random.Int( 8 )`，是 0 掉治疗药水；不是再取 `Random.Int( 6 )`，是 0 掉神秘的肉。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#dropLoot) 初始化块里的 `loot`、`lootChance` 没有用。

### Acidic：酸液蝎子

- 继承 `Scorpio`，改名字和图。[Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#Acidic,L27-L30)
- `defenseProc` 取 `IntRange( 0, damage )`，大于 0 就反弹给攻击者，来源是自己，再调用父类。[Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#defenseProc) 反弹发生在自己扣血之前。投掷武器打中它也反弹。
- `die` 调用父类，再判定徽章。[Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#die)

## 不按深度出现的

### Mimic：宝箱怪

- 名字、图、说明、免疫。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#Mimic,L46-L49,description,IMMUNITIES,immunities)
- `adjustStats` 按等级算生命上限、经验、闪避，并把 `enemySeen` 设成真，使它还没行动时闪避就有效。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#adjustStats,level,attackSkill) 它不改当前生命。经验的算式从左到右做整数运算；闪避是命中的一半，整数除法。
- 伤害的范围用生命上限算，两端都是整数除法。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#damageRoll)
- 命中后，对方是英雄，并且 `Random.Int( 3 )` 是 0，就偷金币：数量取一次 `Random.Int( 金币 / 10, 金币 / 2 )`，大于 0 才扣，掉在英雄脚下。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#attackProc)
- `die` 调用父类以后，逐件掉出箱子里的东西。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#die,items) `reset` 改成游荡并留下。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#reset)
- 存物品和等级；恢复时用等级重算。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#ITEMS,LEVEL,storeInBundle,restoreFromBundle)
- `spawnAt` 在一格上造宝箱怪。[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt)
  1. 格子上有角色时，先找八邻里能走或要避开、没有角色的格子。找不到返回 `null`。找到就随机取一个，把那个角色推过去，踩那一格。
  2. 复制物品列表，按当前深度定等级，生命设满，状态是追击，以延迟 1 加入。
  3. 让图转向英雄；看得见时放粒子和声音。
- 调用它的有四处：打开、烧到、冻到伪装的箱子，和挑战卷轴。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:109-116,burn:204-211,freeze:253-259) [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:49-57) 烧和冻在拿到返回值以后，再给它挂上燃烧、冰冻。四处都处理 `null`。

### Wraith：怨灵

- 数值和说明，会飞，生命是 1，没有经验。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#Wraith,L41-L49,damageRoll,attackSkill,defenseVerb,description,IMMUNITIES,immunities)
- `adjustStats` 按等级算闪避，也把 `enemySeen` 设成真。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#adjustStats,level) 等级存进存档，恢复时重算。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#LEVEL,storeInBundle,restoreFromBundle) `reset` 和宝箱怪一样。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#reset)
- `spawnAt`：格子能走、没有角色才造，否则返回 `null`。等级是当前深度，状态是追击，以 `SPAWN_DELAY` 的延迟加入，图淡入。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAt,SPAWN_DELAY) `spawnAround` 对上下左右四格各试一次。[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAround)
- 只有物品堆用它们：打开墓碑，在英雄四周造；打开有诅咒物品的骸骨，在骸骨的格子造，造不出来就改为伤害英雄。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:117-132)

### Piranha：巨型食人鱼

- 名字、图、说明、免疫，走路快一倍，没有经验。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#Piranha:36-36,L38-L45,description,IMMUNITIES,immunities) 构造器按当前深度算生命和闪避，伤害、命中、护甲也用深度。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#Piranha:47-52,damageRoll,attackSkill,dr)
- `act` 先看脚下是不是水，不是就 `die( null )`，返回真，不执行父类的回合，也不更新视野。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#act)
- 走近和逃开都把「能走的格子」换成水。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getCloser,getFurther) 走近检查缠住，逃开不检查。对手在岸上不相邻时找不到路，就按 `Mob` 的规则改成游荡；游荡的目的地多半也不在水里。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomDestination)
- 它自己走不出水面：发狂、暴怒时 `Dungeon.findPath` 会加上要避开的格子，但水池房间里的基座和门不是水，也不属于要避开的，仍然走不上去。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:620-628) [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint) 会离开水的是眩晕，`Char.move` 把落点换成随机的邻格；还有被弹开、被换位。下一回合就死。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481) [Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#proc) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish)
- `die` 先掉一块神秘的肉，再调用父类，再加食人鱼的计数、判定徽章。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#die) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validatePiranhasKilled) `reset` 返回真，状态不变。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#reset)
- 只由水池房间造。[PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:74-81)

### Statue：活动的雕像

- 名字、图、说明、抗性和免疫，没有经验，一开始不动。说明文字里带武器名。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:37-37,L39-L45,description,RESISTANCES,resistances,IMMUNITIES,immunities)
- 构造器随机造武器，直到是近战武器、等级不是负数；鉴定它，再附魔；然后按深度算生命和闪避。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue:49-61,weapon) 命中、伤害、攻击时间都来自武器，护甲是深度。命中乘完武器的系数以后截断成整数。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#attackSkill,damageRoll,attackDelay,dr)
- 武器存进存档。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#WEAPON,storeInBundle,restoreFromBundle) 恢复时构造器也会执行一遍，随机造出的武器随后被存档里的换掉。
- 每回合，英雄看得见它就记进日志簿，再执行父类的回合。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#act) `destroy` 先从日志簿去掉。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#destroy)
- 不动的时候不会发现英雄。受伤时先从不动改成追击，再调用父类，伤害是 0 也一样。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#damage) 不理会召唤。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#beckon) `reset` 改回不动并留下。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#reset)
- 命中后调用武器的 `proc`，不用它的结果。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#attackProc) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#proc)
- `die` 先掉武器，再调用父类。[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#die)
- 只由雕像房间造。[StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint:66-69)

## 在类以外按类判断、造对象的地方

| 谁 | 怎么用 |
|---|---|
| [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mobClass,mutable) | 按深度的对照表，变种的对照 |
| [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRare) | `instanceof` 认五个变种 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill,onSelect:443-457) | 造 `FetidRat`、`CursePersonification` |
| [Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#process) | `instanceof` 认 `Monk`、`Golem` |
| [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:100-104) | `instanceof Thief`，读写 `item` |
| [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc) | `instanceof Bat` |
| [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#L52-L61) | 集合里有 `Warlock`、`Eye` 的类 |
| [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open,burn,freeze) [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead) | `Mimic.spawnAt`；`Heap` 还用 `Wraith` 的两个方法 |
| [StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#paint) [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint) | 直接造 `Statue`、`Piranha`，放进关卡并占住格子；这时关卡还没有交给 `Dungeon` |
| [ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java#zap) [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap) | 把角色转成 `Shaman`、`Warlock`，动画放完以后调用它们的方法 |
| [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#L110-L112) | `FetidRat` 旧的类名，存档别名 |

## 容易写错的地方

- 随机数和条件的先后不统一。武僧先取随机数再看是不是英雄；宝箱怪和术士先看是不是英雄，不是就不取。[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#attackProc:88-88) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#attackProc:83-83) [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap:101-101)
- `Bandit` 不能再声明 `item`。TypeScript 里它和父类的是同一个属性，重新声明会把父类设好的值变成 `undefined`。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#item)
- `die` 里自己的事在父类之前还是之后，各不相同，关系到经验、掉落的先后和格子上有没有自己：

  | 在父类之前 | 在父类之后 |
  |---|---|
  | `Rat`、`Gnoll`、`Crab`、`Monk`、`Golem` 的任务；`Statue` 掉武器；`Piranha` 掉肉 | 变种的徽章；`FetidRat`、`Thief`、`Mimic` 掉东西；`Skeleton` 爆炸；`Piranha` 计数 |

- `Mob.die` 里掉落要看英雄等级，写在 `die` 里的掉落不看。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:362-364)
- 掉进深渊的只调用 `destroy`，写在 `die` 里的全部不执行：骷髅不爆炸，小偷、宝箱怪、雕像、腐臭老鼠身上的东西没有了。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)
- `Albino`、`Bat`、`Elemental`、`Scorpio`、`Spinner`、`Succubus`、`Thief`、`Monk`、`Statue` 的 `attackProc` 不调用父类，`Swarm`、`Thief` 的 `defenseProc` 也不调用。后者影响刺客的偷袭加成，补上就变了行为。
- 整数除法：蝇群分出的生命、骷髅爆炸时减半的护甲、暴徒发怒的界线、宝箱怪的六处：伤害的两端、经验、闪避、偷金币的两端。萨满在水里的伤害和雕像的命中是先乘小数再截断。
- 骷髅选武器用严格小于，取最低的，不是最高的。[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#dropLoot:86-92)
- 骷髅爆炸时 `findChar` 查的是按格子记的表。自己已经在父类的 `die` 里清掉，所以连环爆炸不会再炸到先死的那只。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#destroy)
- 蝇群的新一群在挂状态时还没有图、没有位置，不能要求 `sprite` 存在。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#split) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:356-356)
- 推开角色的两处（`CursePersonification`、`Mimic.spawnAt`）直接改 `pos`，不改按格子查角色的表，不关身后的门，也不更新视野。先加动画、再改位置、最后踩格子，动画的起点和终点在改位置之前就定了。
- `Brute.damage` 花时间是在别人的回合里，把自己的下一次行动往后推。[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#damage:81-81)
- 冰冻打死火元素以后，`add` 还要继续，不能提前返回。[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add:84-88)
- 邪眼等动画的时候，别的代码不能再算弹道，否则结算的就是另一条线。除了规则代码，快捷栏的自动瞄准也调用 `Ballistica.cast`。[QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#useTargeting)
- 术士的时间在动画放完以后才花，萨满和邪眼在开始时花，普通攻击在开始动画之后花。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap:98-98) [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:92-92) [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack:95-95) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#doAttack:280-280)
- 魅魔闪现以后仍然返回真，状态的代码会再放一次移动。不能把「还掉时间」省成「不花时间」，因为踩到陷阱可能改变速度，两次算出的时间会不同；`delay` 只在没有闪现的那次减一。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#getCloser:81-89)
- 食人鱼的 `die` 会收到 `null`。[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#act:57-57)
- 构造时读当前深度的有 `CursePersonification`、`Piranha`、`Statue`；行动中也读的还有它们的伤害、命中或者护甲。恢复存档时，深度要在造怪物之前设好。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#loadGame:522-522)

## 原版的行为问题

移植时照原版写，要改的话单独提交：

- 英雄被酸液蝎子反弹的伤害打死时，没有代码写死因：蝎子不是 `Hero.Doom`，反弹以后也不检查。这一局因此不进排行榜，存档照样删掉。[Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#defenseProc:35-38) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#reallyDie:1218-1222) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail)
- 腐臭老鼠掉进深渊时没有头骨，任务又已经算处理过，这一局的老鼠任务就完不成。[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#processSewersKill:313-316) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#mobFall)
- 英雄漂浮着被诅咒化身推到深渊上，或者被宝箱怪挤到深渊上，照样掉下去，因为直接调用了 `press`，它不看会不会飞。[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#attackProc:83-83) [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:147-147) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:624-627) 走路时原版会先看。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move:1229-1237)
- 灭绝卷轴先复制怪物列表，再逐个 `die`。骷髅的爆炸可能先炸死列表后面的怪物，轮到它时再死一次，经验、击杀数和掉落都算两次。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-93) [Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die:62-71)
- 目标格看得见、距离大于 2、但上面没有人时，魅魔会越过它。对手刚离开或者隐身的位置、游荡的目的地都可能这样。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#blink:95-95)
- 魅魔被缠住也能闪现；蝎子被缠住也能后退。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#getCloser:79-83) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#getCloser)
- 暴徒发怒以后回血到界线以上，存档再读就不再发怒。能让它回血的只有阳光草，而且要一直停在那一格，例如麻痹或者睡着时。[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#act)[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#restoreFromBundle:55-55)
- `Bandit.item`、`Warlock.call`、蝎子的 `loot` 没有用处。

## 分成几组移植

都要等 `Mob` 和它用到的状态、气体、物品先做好。组和组之间互不引用，可以同时写；组内有继承的先做父类。反过来引用怪物的几处要等对应的怪物写好才能接上，接上以前类型检查和测试不会全过：`Burning` 引用 `Thief`，`Heap` 引用 `Mimic`、`Wraith`，`RingOfElements` 引用 `Warlock`、`Eye` 和尤格的燃烧之拳，`Pickaxe` 引用 `Bat`，`Badges` 引用五个变种。

| 组 | 文件 | 另外需要 |
|---|---|---|
| 下水道和幽灵任务 | `Rat`、`Albino`、`Gnoll`、`Crab`、`FetidRat`、`CursePersonification`，6 个 | 附魔 `Death`、幽灵任务。`Ghost` 又要造后两种，适合同一个人做 |
| 蝇群和监狱的近战怪物 | `Swarm`、`Skeleton`、`Thief`、`Bandit`，4 个 | `Generator`、`Door`、附魔 `Death` |
| 萨满和洞穴 | `Shaman`、`Bat`、`Brute`、`Shielded`、`Spinner`，5 个 | `Ballistica`、`LightningTrap`、`Generator` 的物品大类、附魔 `Leech` |
| 矮人城 | `Elemental`、`Monk`、`Senior`、`Golem`、`Warlock`，5 个 | `Ballistica`、小恶魔任务、`Generator` 的物品大类、附魔 `Fire` 和 `Death` |
| 恶魔大厅 | `Succubus`、`Eye`、`Scorpio`、`Acidic`，4 个 | `Ballistica`、`WandOfBlink.appear`、附魔 `Death` 和 `Leech` |
| 特殊的 | `Mimic`、`Wraith`、`Piranha`、`Statue`，4 个 | `Generator`、随机附魔、附魔 `Death` 和 `Leech`、日志簿 |

## 网页版要处理的地方

只列事实，写法见[游戏逻辑的代码怎么写](../../architecture/logic-core.md)。

### 要等画面的

普通攻击以外有三处，完整的表见[全部要等的地方](logic-to-view-calls.md#全部要等的地方)：

- `Eye`：射线经过的格子看得见时，等攻击放完再结算。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#doAttack:105-111)
- `Shaman`：闪电放完调用 `next`。[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#call)
- `Warlock`：暗影弹飞到以后花时间、结算、`next`。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#onZapComplete)

没有一处要等玩家选择。

### 只通知、不等的

| 谁 | 通知什么 |
|---|---|
| `Bat`、`Elemental` | 回血的粒子 [Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#attackProc:75-75) |
| `Brute`、`Thief` | 头上的文字 [Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#damage:84-84) [Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#nowhereToRun:153-153) |
| `Eye` | 每个打中的格子闪白、紫色粒子，个数是随机数；没命中的文字 [Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#attack:129-139) |
| `Warlock` | 没命中的文字 [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap:113-115) |
| `Shaman` | 火花、闪白、震屏、没命中的文字 [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack:101-115) |
| `Succubus` | 心形粒子、声音；闪现的淡入、光点、声音 [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc:70-71) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) |
| `Skeleton` | 骨头的声音 [Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die:73-75) |
| `Mimic` | 转向英雄、星星、声音 [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt:162-167) |
| `Wraith` | 淡入、黑色粒子 [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAt:118-121) |
| `CursePersonification`、`Swarm`、`Mimic` | 用 `Pushing` 推开。它是行动者，让世界停住 [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing) |

`Eye` 的粒子个数是在规则代码里取的随机数，只在看得见时取。

### 会引回父类的 import

- 被继承的是 `Rat`、`Thief`、`Brute`、`Monk`、`Scorpio`，它们运行时用到的东西不能绕回变种。
- `Badges` 认得五个变种，变种又都调用 `Badges`；凡是引到 `Badges` 的都会绕回来，例如 `Dungeon`、`Hero`、`Ghost`、`Imp`。[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateRare)
- `Rat` 引用 `Ghost`，`Monk` 引用 `Imp`，`Thief` 引用 `Hero`、`Gold`、`RingOfHaggler`，`Brute` 引用 `Gold`、`Terror`，`Scorpio` 引用几种状态、`PotionOfHealing`、`MysteryMeat`、`Leech`。
- `Burning` 引用 `Thief`，`Heap` 引用 `Mimic` 和 `Wraith`，`RingOfElements` 引用 `Warlock` 和 `Eye`，`Pickaxe` 引用 `Bat`。

### 加载时取别的类的静态字段

- 全部 `IMMUNITIES` 和 `RESISTANCES`，里面是状态、气体、法杖、卷轴、附魔的类。
- 初始化块里 `new` 出来的掉落物，在造怪物时执行，不是加载时：`Bat`、`Scorpio`、`Crab`、`Spinner`、`Elemental`、`Monk`、`Succubus`、`Eye`。

### 藏在画面里的规则

- 术士的结算由精灵的回调触发。[WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap:58-64)
- 蝎子不相邻时放完抬手动作还要等飞镖飞到，才调用 `onAttackComplete`。[ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#attack,onComplete)
- 邪眼的射线在攻击放完以后才画，画的时候再看两端可不可见，不影响规则。[EyeSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/EyeSprite.java#onComplete)
