# 各种具体状态调研

本文覆盖 `actors/buffs` 包里除 `Buff`、`FlavourBuff`、`Burning`、`Frost` 以外的 29 个类。状态怎么挂上、怎么去掉、怎么计时，`affect`、`prolong`、`append` 有什么区别，见[角色、回合和状态调研](actors-and-buffs.md#状态)，这里不重复。

下文说「到期就消失」，指继承 `FlavourBuff`、没有改写 `act`。说「挂上当时就行动一次」，指用不带时长的 `affect` 挂上：状态的时间就是现在，这次行动结束后，它在同一时刻就轮到。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:70-77) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:219-230)

## 几个类共同的规则

### 图标和名字

`icon` 返回图标编号，英雄的状态栏、怪物说明窗口和英雄窗口都读它，是 `NONE` 就不显示。[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#layout:110-121) [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#L129) [WndInfoMob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoMob.java#L69) [WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#buffSlot) `toString` 返回英文名字，界面里只有英雄窗口读；规则里只有腐蚀黏液写死亡日志时读自己的。[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#buffSlot:196-196) [Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#act:49-49) 察觉、睡眠、加速、恢复没有改写这两个方法，所以从不显示。

除了饥饿，每个状态的图标和名字都是固定的：

| 类 | 图标和名字 | 类 | 图标和名字 |
|---|---|---|---|
| 狂乱 | [Amok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Amok.java#icon,toString) | 树皮 | [Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#icon,toString) |
| 流血 | [Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#icon,toString) | 失明 | [Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#icon,toString) |
| 魅惑 | [Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#icon,toString) | 连击 | [Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#icon,toString) |
| 残废 | [Cripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Cripple.java#icon,toString) | 狂怒 | [Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#icon,toString) |
| 气体免疫 | [GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#icon,toString) | 隐身 | [Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#icon,toString) |
| 漂浮 | [Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#icon,toString) | 照明 | [Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#icon,toString) |
| 心灵视野 | [MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#icon,toString) | 腐蚀黏液 | [Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#icon,toString) |
| 麻痹 | [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#icon,toString) | 中毒 | [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#icon,toString) |
| 暴怒 | [Rage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Rage.java#icon,toString) | 缠绕 | [Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#icon,toString) |
| 阴影 | [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#icon,toString) | 减速 | [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#icon,toString) |
| 狙击标记 | [SnipersMark.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/SnipersMark.java#icon,toString) | 恐惧 | [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#icon,toString) |
| 眩晕 | [Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#icon,toString) | 虚弱 | [Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#icon,toString) |

挂上时头上显示的文字、日志、打断动作不在这些类里，由 `Char.add`、`Hero.add`、`Mob.add` 按类判断。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add)

### 元素戒指缩短时长

减速、麻痹、眩晕、虚弱各有一个静态方法 `duration`：目标有元素戒指的效果时，用它的系数乘以类里的 `DURATION`，没有时就是 `DURATION`。[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#duration,DURATION) [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#duration,DURATION) [Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#duration,DURATION) [Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#duration,DURATION) 魅惑和中毒的 `durationFactor` 只返回系数，没有戒指时是 1，由调用方去乘。[Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#durationFactor) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#durationFactor)

- 系数由戒指的等级算出，等级是负数时是 1，所以被诅咒的戒指不会让时长变长。[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#durationFactor)
- 用 `buff` 查戒指效果，只取第一个。戴两枚元素戒指时，第二枚不起作用。
- 缩短是调用方的事，状态自己不管。很多调用方直接写固定的时长，不经过这些方法，戒指对它们没有用，见各类的说明。
- 参数里先算时长、再挂状态，所以时长里的随机数在挂上之前取。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc:69-69)

### 记住另一个角色的编号

魅惑、恐惧、狙击标记各有一个公开字段 `object`，存对方的 `id()`，写进存档的键是 `OBJECT`。[Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#object,OBJECT,storeInBundle,restoreFromBundle) [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#object,OBJECT,storeInBundle,restoreFromBundle) [SnipersMark.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/SnipersMark.java#object,OBJECT,storeInBundle,restoreFromBundle)

- 都是调用方先挂上、再写 `object`。已经有同类状态时，时长叠加或者延长，`object` 换成新的那个，所以一个角色同时只记得一个对象。
- 赋值号左边的 `affect` 先执行，右边的 `id()` 后执行。`id()` 可能在这时才分配编号，先后不要换。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#L48) [Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:47-52)
- 编号在不同关卡里会重复，见[编号](actors-and-buffs.md#编号)。英雄身上的魅惑和狙击标记会带到下一层，可能对上另一只怪物。

### 去掉时更新视野

失明、察觉、心灵视野、照明、阴影在 `detach` 里调用 `Dungeon.observe`。它算的总是英雄的视野，不管状态挂在谁身上，还会把全局的 `Level.fieldOfView` 改成英雄的。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#observe) 怪物的失明到期或者怪物带着失明死亡，也会这样。

失明、心灵视野、察觉都是先去掉自己、再更新视野。先更新的话，`Level.updateFieldOfView` 还查得到这个状态，结果是错的。[Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#detach) [MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#detach) [Awareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Awareness.java#detach) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-868) 这三个挂上时都不更新视野，由调用方接着调用。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#steal:42-43) [PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#apply) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:68-69)

### 目标死亡以后

角色死亡时，身上的状态逐个 `detach`，见[受伤和死亡](actors-and-buffs.md#受伤和死亡)。因此：

- 流血、中毒、腐蚀黏液、饥饿在自己的 `act` 里杀死目标时，自己已经先被去掉了，方法还会继续往下执行：花时间、减时长，可能再去掉一次。这些都没有作用，也不能报错。
- 目标死亡、逐个去掉状态之后又挂上来的新状态不会被去掉，留在回合里，目标是死去的角色。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove) 有「目标已经死了」分支的类靠它在下一次行动时去掉自己；到期就消失的类没有这个分支，要等到期。

已知有两种情况会给死去的角色挂状态：

- 死亡时去掉[漂浮](#漂浮-levitation)，踩中脚下的陷阱。毒陷阱挂上中毒，下一次行动就去掉；夹子陷阱挂上流血和残废，残废要等到期。[PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#trigger) [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger)
- 荆棘戒指先把攻击者反伤致死，同一次防御里，护甲上的爱慕刻印接着触发，给死去的攻击者挂上魅惑，要等到期。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#defenseProc:848-863) [Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:43-47)

## 只影响怪物的状态

### 狂乱 Amok

到期就消失，自己没有别的行为。[Amok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Amok.java#Amok) 作用在别处：`Mob.add` 让怪物转为追击，`chooseEnemy` 让它挑别的怪物打，寻路时允许走进通常会避开的格子。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add:199-203,chooseEnemy:158-172) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:624-625) 逃跑的寻路不看狂乱。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#flee:645-645)

只有狂乱法杖会挂，时长随法杖的能力增加，重复命中时叠加；打中英雄自己时改挂眩晕。[WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#onZap) 挂上时头上显示两次文字，一次来自 `Char.add`，一次来自 `Mob.add`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#add:362-364) 去掉以后对手不会马上换回英雄，见[挑对手](mobs-and-npcs.md#挑对手)。

### 暴怒 Rage

到期就消失。[Rage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Rage.java#Rage) 唯一的作用是寻路时允许走进通常会避开的格子，和狂乱一样。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath:624-625) 它没有显示文字，也不改变怪物的状态；让怪物赶过来的是同一张卷轴里的 `beckon`。只有挑战卷轴会挂，对象是英雄看得见的怪物，时长是它到英雄的距离，重复读时叠加。[ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead:42-47)

### 恐惧 Terror

到期就消失。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#Terror) 时长是 `DURATION`，不受元素戒指影响。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#DURATION) 挂它的是恐惧卷轴和恐惧附魔，都用 `affect`，时长叠加；附魔打中英雄时改挂眩晕。[ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead:46-53) [Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#proc)

- 挂上时怪物转为逃跑，去掉时转为追击并显示文字，都在 `Mob` 里。怪物用 `object` 找到要躲开的角色，把它当成对手；找不到时用原来的对手。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy:174-180) 已经有恐惧时只加时长，不会再次改成逃跑。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add:204-205,remove) 怪物死亡时也会经过这里。
- `recover` 由怪物受伤时调用，在扣血之前，伤害是 0 也调用。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#damage) 剩余时间小于 `DURATION` 才去掉。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover) 恐惧附魔在扣血之前生效，这一击刚挂上的恐惧，剩余时间正好等于 `DURATION`，所以不会被这一击自己打断。时长叠加到超过 `DURATION` 的，在降到它以下之前打不断。
- 小偷和蜘蛛没有路可逃时，没有恐惧才反击；蜘蛛每回合也查它，决定要不要从逃跑转回追击。[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#nowhereToRun) [Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#act:71-75,nowhereToRun)

### 睡眠 Sleep

没有自己的成员，除了 `SWS`：怪物睡着时，下一次行动至少推迟这么久，由 `Mob.add` 读取。[Sleep.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Sleep.java#Sleep,SWS) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#add:206-211)

催眠卷轴挂它时没有给时长，所以这个状态在挂上的同一时刻就到期消失。[ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead:46-54) 真正留下来的是 `Mob.add` 改的两样东西：怪物的 `state` 变成睡着，行动推迟。去掉时什么也不还原。不要因为「一挂上就消失」而给它加时长，也不要在去掉时叫醒怪物。

卷轴挂完以后再查一次，查得到才计数，免疫的怪物因此不计入。原本就睡着的怪物会再次挂上，也计数。

## 限制行动的状态

### 麻痹 Paralysis

到期就消失。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#Paralysis) 挂上成功后把目标的 `paralysed` 设成真。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#attachTo) 去掉时先去掉自己，再调用 `unfreeze`：麻痹和冰冻都没有了才把标志改回来。先后换过来，`unfreeze` 会查到自己，目标永远动不了。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#detach,unfreeze) 冰冻的 `detach` 也调用 `unfreeze`。[Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#detach)

- 受伤可能提前解除，规则在 `Char.damage` 里。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:266-273)
- 按 `duration` 算时长的只有麻痹气体。[ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#L36) 炸弹、箭毒飞镖、雪崩法杖、战士护甲、麻痹附魔、DM-300、国王的亡灵、高阶武僧都给固定或随机的时长，元素戒指没有用。全部用 `prolong`，不叠加。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#L78) [CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#proc) [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#L76) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#L112) [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#proc) [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move) [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#attackProc:278-278) [Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#L42)
- 神秘的肉让英雄腿麻时，挂的是缠绕，时长却用 `Paralysis.duration`。[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute:53-56)
- 武器附魔里有同名的 `Paralysis`、`Poison`、`Slow`，是另外的类。附魔的文件里用完整的包名区分。

### 缠绕 Roots

到期就消失。[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#Roots) 目标在飞时 `attachTo` 直接返回假，不查免疫，也不挂上。[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#attachTo) 去掉时先把 `rooted` 设成假，再去掉自己。[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#detach)

`rooted` 只在三处检查：英雄、怪物和食人鱼的 `getCloser`，为真就不走，英雄还会震动镜头。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#getCloser:910-913) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getCloser:230-232) [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getCloser:96-98) 怪物后退用的 `getFurther` 不检查，所以逃跑的怪物、追击时往后退的蝎子，被缠住也照样能走。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#getFurther,act:554-557) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#getCloser)

 挂它的有蛛网、再生的草、腐莓、缠绕刻印、法师护甲、神秘的肉，都用 `prolong`。[Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#L43) [Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#L63) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate) [Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#proc) [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial) 蛛网和再生的草每回合给一个回合的时长，角色站在里面就一直续上。没有类里定义的时长，都由调用方给。

### 残废 Cripple

到期就消失，时长是 `DURATION`，不受元素戒指影响。[Cripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Cripple.java#Cripple,DURATION) 作用在 `Char.speed` 里：速度减半。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#speed) 挂它的有蝎子、标枪、夹子陷阱、掉进深渊，都用 `prolong`。[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#attackProc) [Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#proc) [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger) [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand)

### 减速 Slow

到期就消失。[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#Slow) 作用在 `Char.spend` 里：花的时间加倍；挂上之前已经花掉的时间不变。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend) 减速法杖用 `affect`，时长叠加；神秘的肉和减速附魔用 `prolong`，附魔的时长随机，不看元素戒指。[WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap) [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute:61-64) [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#proc)

### 加速 Speed

到期就消失，有一个时长常量。[Speed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Speed.java#Speed,DURATION) `Char.spend` 会查它，花的时间减半。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend:309-311) 但是原版没有任何地方挂它，也没有人读 `DURATION`。仍然要移植，`Char` 要用这个类。

### 眩晕 Vertigo

到期就消失。[Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#Vertigo) 作用在 `Char.move` 里：往相邻的格子走时，改成随机的一个邻格。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-480) 混乱气体用 `prolong`；狂乱法杖和恐惧附魔打中英雄时用 `affect`，时长叠加。[ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#L36) [WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#onZap:43-44) [Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#proc:45-46) `DURATION` 是公开的，外面没有人用。

### 魅惑 Charm

到期就消失。[Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#Charm) 被魅惑的角色不能攻击 `object` 指的那一个，近战前用 `isCharmedBy` 检查。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#isCharmedBy) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actAttack:775-775) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#canAttack) 时长叠加。

- 魅魔打中时按概率挂。[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc)
- 爱慕刻印让攻击双方互相魅惑。取随机数的次序是：是否触发、攻击者的时长、防守者的缩短系数。攻击者先挂，防守者后挂。`duration *= …` 对 `int` 变量赋值，结果截断；乘元素戒指的系数时不截断。[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#proc:41-54)

## 持续扣血的状态

### 流血 Bleeding

直接继承 `Buff`，挂上当时就行动一次。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#Bleeding) `level` 是流血的程度，存进存档。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#level,LEVEL,storeInBundle,restoreFromBundle) `set` 直接覆盖，新的比旧的轻也覆盖。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#set)

每回合：[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act)

1. 把 `level` 换成 `Random.Int( level / 2, level )`。上限取不到，所以程度每回合至少减 1；`level / 2` 是整数除法。`level` 是 0 时也取一个随机数。
2. 结果大于 0：目标受到这么多伤害，来源是流血自己；精灵看得见时溅血；目标是英雄并且死了，记死因、写日志；最后花一个回合。
3. 结果是 0：去掉自己，不花时间。

- 程度的初值是那一击的伤害，或者陷阱算出的伤害，可能是 0，这时挂上以后马上消失。[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#attackProc) [Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#proc) [GrippingTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/GrippingTrap.java#trigger:33-34)
- 溅血的数量按「10 乘程度，再除以血量上限」算，全是整数，最多 10，可能是 0。
- 它没有实现 `Hero.Doom`，死因在 `damage` 返回以后才记。

### 中毒 Poison

直接继承 `Buff`，实现 `Hero.Doom`，挂上当时就行动一次。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#Poison) `left` 是剩余时长，存进存档。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#left,LEFT,storeInBundle,restoreFromBundle) `set` 直接覆盖，新的更短也覆盖。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set) 所以每处挂上以后都要接着调用 `set`；没调用的话 `left` 是 0，只行动一次。

每回合：先按现在的 `left` 算伤害（除以 3，截断，加 1），扣血，花一个回合，再把 `left` 减去一个回合，小于等于 0 就去掉自己。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#act) 越往后越轻。它自己不取随机数，`Char.damage` 会取：[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-268)

- 英雄戴着元素戒指时，每次受伤都先为抗性取一个随机数，不看伤害是什么来源，流血、腐蚀黏液、饥饿也一样；抗性集合里有中毒时，再取一个决定伤害。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#resistances) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#resistances) 戒指的负等级很低时，前一个不取。
- 目标麻痹时，再取两个判断能不能解除。

其他：

- 挂它的有蜘蛛、毒陷阱、悲伤苔、中毒法杖、中毒附魔、神秘的肉，都在时长上乘 `durationFactor`。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#attackProc) [PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#trigger) [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#activate) [WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#L41) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Poison.java#proc) [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute:57-60) 蝇群分裂时，新的一只得到固定的短时长。[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#split)
- 神秘的肉写的是「系数乘血量上限除以 5」，系数是小数，所以整个式子是小数除法，不截断。陷阱和悲伤苔里的「深度除以 2」是整数除法。
- 这个类同时出现在免疫集合和抗性集合里：免疫时挂不上；有抗性时能挂上，伤害随机减少。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#IMMUNITIES) [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#RESISTANCES) [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#FULL)
- 蜘蛛用它判断对手是不是还在中毒，决定回头追击。[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#act:71-75)
- `onDeath` 先记徽章，再记死因，最后写日志。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#onDeath)

### 腐蚀黏液 Ooze

直接继承 `Buff`，挂上当时就行动一次。[Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#Ooze) 每回合受到固定的 `damage` 点伤害，没有时限，洗掉才停。[Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#act,damage) `damage` 是公开字段，但没有人改，也不存。

- 先扣血，再看脚下是不是水，是就去掉自己。站在水里被黏上，也至少扣一次血。飞在水上也能洗掉，这和燃烧不同。[Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#act:53-55) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:117-122)
- 英雄死了时，在 `damage` 返回以后记死因，日志里写的是状态自己的名字。[Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#act:47-50,TXT_HERO_KILLED)
- 目标已经死了、脚下又不是水时，`act` 既不花时间也不去掉自己，却返回真。目标是怪物时 `process` 会一直循环下去。正常流程走不到，因为死亡时状态已经去掉。
- 挂它的是黏液怪和腐烂之拳，用不带时长的 `affect`，已经有时没有变化。[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#attackProc) [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#attackProc:228-235)
- 治疗药水和冻肉片能去掉中毒、残废、虚弱、流血，不去掉它。[PotionOfHealing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfHealing.java#heal) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute:58-64)

## 视野和隐藏

### 失明 Blindness

到期就消失。[Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#Blindness) 有它的角色只看得见紧挨着的格子。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-798) 英雄失明时不能读卷轴和精通之书。[Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#L111) [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#L68) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#execute:66-69) 挂它的有疯狂强盗、灵能冲击卷轴、盗贼护甲，都用 `prolong`，时长由调用方给，不看元素戒指。[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#steal) [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead:45-53) [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#L95)

灵能冲击卷轴对每只怪物先取失明的时长，再取伤害；最后才让英雄失明并更新视野。

### 察觉 Awareness

到期就消失，时长是 `DURATION`。[Awareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Awareness.java#Awareness,DURATION) 有它时看得见每堆物品和周围一圈。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:855-868) 只有知晓之井会挂。[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero) 它和英雄的 `awareness` 字段没有关系，那是搜索的概率。

### 心灵视野 MindVision

到期就消失，时长是 `DURATION`。[MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#MindVision,DURATION) 有它时看得见每只怪物和周围一圈，自己周围 `distance` 格以内也看得穿墙。[MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#distance) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:800-838) `distance` 是公开字段，没有人改，也不存。只有心灵视野药水会挂，时长叠加。[PotionOfMindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfMindVision.java#apply)

### 照明 Light

到期就消失，时长是 `DURATION`，视野至少是 `DISTANCE`。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#Light,DURATION,DISTANCE)

- 挂上成功后，关卡存在时，把目标的 `viewDistance` 设成关卡的视野和 `DISTANCE` 里较大的一个，再更新视野；关卡是 `null` 时跳过，读存档时就是这样。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo) 换关和读档以后，由 `switchLevel` 重新计算。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#switchLevel:268-269)
- 去掉时先改 `viewDistance`、更新视野，再去掉自己，这里不检查关卡是不是 `null`。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#detach)
- 火把用 `affect`，时长叠加；燃烧每回合用 `prolong` 续上略长于一个回合的照明，不会缩短火把的。[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#execute) [Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:71-73)
- 恶魔之眼、魅魔、蝎子在自己的初始值里读 `DISTANCE`，它们没有这个状态。[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#L51) [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#L51) [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#L44)
- 光环由英雄自己的 `add` 和 `remove` 处理。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#add:1112-1114,remove)

### 隐身 Invisibility

到期就消失，时长是 `DURATION`。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#Invisibility,DURATION) `invisible` 是层数：挂上成功后加一，去掉时先减一、再去掉自己，因为 `Char.remove` 要看减过以后的层数。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#attachTo,detach) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#remove:428-429) 怪物看不见层数大于 0 的对手。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:149-151) 闪现时按层数决定要不要播放淡入。[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#L67)

挂它的有隐身药水、幻影鱼、冻肉片，都用 `affect`，时长叠加。[PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#apply) [PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#execute) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute:50-53)

`dispel` 是静态方法，只管英雄：身上有隐身，并且附近有敌人时，去掉一个。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#dispel)

- 查的是 `Invisibility`，阴影是它的子类，也会被查到。两个都有时，只去掉先找到的那一个，英雄仍然隐身。
- 「附近有敌人」用的是英雄上一次行动开始时记下的数量，不重新计算。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#checkVisibleMobs,visibleEnemies:900-902)
- 英雄攻击结束后、使用法杖、读各种卷轴、战士护甲跳跃时调用。法杖在光束飞出去时就调用，这时还没有命中；充能不够时不调用。选物品的卷轴选好以后才调用。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onAttackComplete) [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#L433-L443) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#onSelect:98-98) 投掷武器用 `shoot` 直接攻击，不经过 `onAttackComplete`，所以不会解除隐身。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#shoot)

### 阴影 Shadows

继承 `Invisibility`，站在花园的枝叶（`Foliage`，一种气体）里时得到。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows) [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve:62-65) 除了隐身，它还让英雄只看得见紧挨着的格子，并且让饥饿变慢。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView:793-793) [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:104-104)

- 它不是到期就消失，改写了 `act`：花两个回合，`left` 减 1；减完小于等于 0，或者附近有敌人，就去掉自己。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#act) `left` 是次数，不是时间，存进存档。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#left,LEFT,storeInBundle,restoreFromBundle)
- `prolong` 没有参数，把 `left` 设成固定的次数，和 `Buff` 的静态方法 `prolong` 不是一回事。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#prolong) 枝叶每回合对站在里面的英雄调用它，所以离开以后还能维持一小段时间。枝叶只在英雄活着、附近没有敌人时挂。
- 挂上成功后先播放声音，再更新视野。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#attachTo) 读存档时也会播放声音；更新视野因为没有关卡而跳过。
- 去掉时先由父类减层数、去掉自己，再更新视野。[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#detach)
- 暗影戒指里的 `RingOfShadows.Shadows` 是另一个类，只提供隐蔽值。[RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#Shadows)
- 原版启动时把旧类名 `buffs.Rejuvenation` 登记成它的别名。网页版没有用旧类名写过的存档，不用移植，见[存档容器调研](bundle.md)。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#L56-L58)

### 漂浮 Levitation

到期就消失，时长是 `DURATION`。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#Levitation,DURATION) 只有漂浮药水会挂，时长叠加。[PotionOfLevitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLevitation.java#apply) 挂上成功后把 `flying` 设成真，再去掉缠绕。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#attachTo)

去掉时先把 `flying` 设成假，再对脚下的格子调用 `Level.press`，最后才去掉自己。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#detach) 所以英雄会掉进坑里、踩中陷阱、碰到植物，这时漂浮还在身上。英雄死亡时去掉漂浮，也会走到这里：

- 脚下是坑时，`heroFall` 看到英雄已经死了，只把精灵藏起来，不换关。[Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall)
- 脚下是陷阱或者植物时，照样对死去的英雄触发。毒陷阱会给他挂上中毒，这时正在遍历的是复制出来的数组，新挂的不会被去掉，要靠中毒的 `act` 去掉自己。[PoisonTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/PoisonTrap.java#trigger) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onRemove)
- 陷阱在触发以后才改成已失效。漂浮到期踩中闪电陷阱、当场死亡时，死亡过程又会去掉一次漂浮，于是再踩一次同一个陷阱。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:668-673,press:708-715)

## 只属于英雄的状态

### 树皮 Barkskin

直接继承 `Buff`，挂上当时就行动一次。[Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#Barkskin) `level` 加到英雄的防御上，每回合减 1，减到 0 就去掉自己。[Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#act) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#dr) 新挂上时当时就减 1，所以轮到别人行动时，起作用的等级是设定值减 1。已经有树皮、等级被提高时，设定值全额有效，到它下一次行动才减。

`level` 有两个重载：没有参数的返回当前值，有参数的只在新值更大时才改。[Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#level:24-24,level:44-46,level:48-52) 它们和字段同名。守林人踩到植物或高草时得到，吃冻肉片也可能得到。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate) [HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample:65-69) [FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#execute:54-57)

### 连击 Combo

直接继承 `Buff`，`act` 就是去掉自己，效果和到期就消失一样。[Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#Combo,act) 角斗士用近战武器打中时，由 `Hero.attackProc` 用 `affect` 取得，再调用 `hit`，返回值加到伤害上。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:811-816) 没打中不会调用，次数不变，只是不续时间；连击断不断，看剩余时间够不够等到下一次打中。攻击耗时短的时候，例如用指虎、有急速戒指，落空一次不一定断。[Knuckles.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Knuckles.java#Knuckles) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend)

`hit` 先把 `count` 加一：[Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#hit,count)

- 不到 3 次：用 `postpone` 续时间，不加伤害。
- 3 次起：查徽章，写日志 `TXT_COMBO`，续时间，返回「伤害乘以（次数减 2）再除以 5」，截断。[Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#hit:45-51,TXT_COMBO) [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#validateMasteryCombo)

次数越多，续的时间越短，攻击耗时不变时迟早续不上。次数很多时算出来是负数，`postpone` 不会把时间往前移，不用另外处理。续时间不受减速影响，而英雄花的时间受影响。

### 狂怒 Fury

直接继承 `Buff`，挂上当时就行动一次。[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#Fury) 每回合检查：血量大于上限乘 `LEVEL` 就去掉自己，然后花一个回合。[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#act,LEVEL) 有它时英雄的伤害乘 1.5 再截断。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damageRoll:325-325)

挂上的条件写在三个调用处，都是狂战士并且血量小于等于上限乘 `LEVEL`：受伤以后，选子职业时，战士护甲跳跃扣血以后。受伤那一处还要求血量大于 0。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damage:873-875) [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose:143-145) [WarriorArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/WarriorArmor.java#onSelect:93-96) 法师和盗贼的护甲技能也扣血，但穿不了，不需要检查。

### 狙击标记 SnipersMark

到期就消失。[SnipersMark.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/SnipersMark.java#SnipersMark) 英雄用投掷武器打中时挂上，时长略长于一次攻击。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc:833-836) 下一次扔投掷武器、并且落点上有角色时才检查标记：是同一个角色，投掷耗时减半；不管是不是，标记都用掉。扔药水、种子、炸弹等别的物品，不检查也不用掉。用掉时直接调用英雄的 `remove`，不经过 `detach`。[Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:554-567) 战斗法师也会得到，见[英雄的行为问题](hero.md#原版的行为问题)。

### 气体免疫 GasesImmunity

到期就消失，时长是 `DURATION`。[GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#GasesImmunity,DURATION) 有它时，英雄的 `immunities()` 返回静态集合 `IMMUNITIES`：麻痹、毒气、眩晕。[GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#IMMUNITIES) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#immunities) 只有净化药水会挂，用 `prolong`。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#apply)

- 免疫是按状态的类判断的，不看来源，所以炸弹的麻痹、恐惧附魔的眩晕也挂不上。
- 已经在身上的眩晕不会去掉。读存档时，如果气体免疫先恢复，后面的眩晕就挂不上。原版用 `HashSet`，先后不固定；网页版按放入的先后，眩晕一定在前，不会丢。
- 毒气仍然会调用 `damage`，伤害变成 0，其余步骤照做，例如去掉冰冻、停止休息。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#damage) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:253-264)

### 虚弱 Weakness

到期就消失。[Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#Weakness) 挂上成功后把英雄的 `weakened` 设成真，再让每根还有充能的法杖少一格。[Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#attachTo) [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#discharge) 力量因此减 2。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#STR:182-184) 去掉时先去掉自己，再把 `weakened` 设成假。[Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#detach)

- 目标被直接转成 `Hero`，挂到别的角色身上会抛错。只有术士会挂，它先检查对手是不是英雄。[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#zap:100-103)
- 术士用 `prolong`，已经虚弱时只延长时间，不再放掉充能。
- 读存档时 `attachTo` 也会执行，这时背包还是空的，所以不会多放一次，见[容易写错的地方](hero.md#容易写错的地方)。
- 去掉它的有治疗药水、冻肉片、解除诅咒卷轴。[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:55-55)

### 恢复 Regeneration

直接继承 `Buff`。[Regeneration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Regeneration.java#Regeneration) 由 `Hero.live` 挂上，新英雄和复活后各挂一次。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#live) 每次行动：血量没满、又没有饿坏，加 1；然后把所有治愈戒指的等级加起来，按 1.2 的次方缩短下一次的间隔，基准是 `REGENERATION_DELAY`。[Regeneration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Regeneration.java#act,REGENERATION_DELAY)

- 血量满了或者饿坏了也照样花时间，不会攒着。
- 直接改 `HP`，不显示数字。等级之和是负数时间隔变长，但不会停。
- 目标死了就停用自己，不去掉。

### 饥饿 Hunger

直接继承 `Buff`，实现 `Hero.Doom`，和恢复一起由 `Hero.live` 挂上。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#Hunger) `level` 越大越饿，存进存档。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#level,LEVEL,storeInBundle,restoreFromBundle) 到 `HUNGRY` 是饿了，到 `STARVING` 是饿坏了。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#HUNGRY,STARVING,isStarving) 食物的能量、升降楼梯和挖矿的消耗也用这两个常量算。[Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#energy) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actDescend:711-714,actAscend:750-753) [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#L118-L122)

每次行动：[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act)

1. 已经饿坏：先取一个随机数，概率不中就没事；中了以后，血量大于 1 或者没有麻痹时，写日志，受 1 点伤害，打断动作。随机数总是取，不管后一个条件。血量只剩 1 又被麻痹时不会饿死。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:65-72)
2. 没有饿坏：`level` 加上 `STEP`，减去所有饱食戒指的等级之和。这次到了 `STARVING`，写日志并打断动作；否则这次刚到 `HUNGRY`，只写日志。两种情况都刷新状态栏。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:73-101,STEP,TXT_HUNGRY,TXT_STARVING)
3. 花时间：基准是 `STEP`，盗贼乘 1.2，有阴影再乘 1.5。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:103-104) 每次加的饥饿不变，只是间隔变长。
4. 目标死了就停用自己。

- `satisfy` 减去给的能量，参数可以是负数，表示变饿。结果限制在 0 到 `STARVING` 之间，再刷新状态栏。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#satisfy)
- `act` 里不限制范围：饱食戒指的等级之和大于 `STEP` 时，`level` 可以一直减到负数；最后一步也可以超过 `STARVING`。
- `satisfy` 不写日志。升降楼梯等消耗让 `level` 越过 `HUNGRY` 时，饿了的提示不会出现，因为 `act` 只在自己越过时才写。达到 `STARVING` 时，饿坏的提示只是推迟：`act` 从此走第一步，等到第一次扣血时一起写。这一次也没有主动打断动作，要等到扣血。
- 图标随 `level` 变：不饿时没有，饿了和饿坏了各一个。名字只分是不是饿坏。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#icon,toString) 图标变了但状态没有增减，所以要主动刷新。`act` 里因为戒指而从饿了降回不饿时没有刷新，图标会留到下一次刷新。
- 代谢刻印触发时扣饱食度换血量，饿坏时不触发。[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#proc:43-57) 术士得到经验、喝健康之井的水也调用 `satisfy`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp:1057-1057) [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero)
- `onDeath` 先记徽章，再记死因，最后写日志。[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#onDeath,TXT_DEATH)

## 存档

除了 `Actor` 存的时间和编号，另外存字段的只有：流血的 `level`、饥饿的 `level`、中毒的 `left`、阴影的 `left`，以及魅惑、恐惧、狙击标记的 `object`。整数的用 `getInt` 读，小数的用 `getFloat` 读。

有自己的字段却没有存的：

- 树皮的 `level`：读回来是 0，第一次行动就消失。
- 连击的 `count`：读回来从 0 重新数，剩余时间还在。
- 腐蚀黏液的 `damage` 和心灵视野的 `distance`：没有人改过，读回来是初始值，没有影响。

## 原版的行为问题

移植时照原版写，要改的话单独提交：

- **阴影和隐身混在一起。** 躲在阴影里时喝隐身药水，`affect` 查 `Invisibility`，得到的是阴影，于是不新建隐身，而是把时长加到阴影上。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#Invisibility) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows) [Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#affect:79-83) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#buff) 结果是阴影在这段时间里不行动：离开枝叶、附近有敌人都不会自己消失，英雄也一直只看得见紧挨着的格子。反过来，先隐身再走进枝叶，两个都会有。
- **读存档会丢掉树皮，连击次数归零。** 见上一节。
- **漂浮和闪电陷阱会多记一次死因。** 闪电陷阱只要看到英雄死了就记死因，没有安卡时，每记一次就往排行榜提交一次。[LightningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/LightningTrap.java#trigger:42-49) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#fail) 分两种情况：
  - 漂浮在陷阱上方时死于别的原因：死亡时去掉漂浮，先记一次闪电陷阱，再记真正的死因。
  - 漂浮到期、落下来踩中陷阱当场死亡：两次记的都是闪电陷阱。陷阱的伤害小于当前血量，只有血量正好是 1 时例外，所以只有这时才会发生。
- **流血可以被更轻的一击覆盖，中毒可以被更短的覆盖。** `set` 不比较大小。[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#set) [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#set)
- **饿了的提示会漏掉，图标会过时。** 见[饥饿](#饥饿-hunger)。
- **加速没有任何来源。** 见[加速](#加速-speed)。

## 容易写错的地方

- `attachTo` 的副作用只在父类返回真以后才做；目标免疫时什么也不改。
- 各类 `detach` 里「先去掉自己」还是「先改标志」不统一，要逐个照抄。麻痹、虚弱、失明、心灵视野、察觉先调用父类；隐身、漂浮、缠绕、照明先改标志；阴影两头都有。
- `buff( Invisibility )` 要能查到阴影，`Shadows` 必须真的继承 `Invisibility`。查 `Paralysis` 时不能查到附魔里同名的类。
- 恐惧的 `recover` 比较的是「现在加时长，再减现在」和时长。现在的时刻是小数时，舍入会让结果略小于时长，刚挂上的恐惧就被同一击打断。原版的单精度也有这个问题，出现的时刻和双精度不同。[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#recover) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#cooldown)
- 中毒的时长有元素戒指时是小数，双精度和单精度累减的结果可能差最后一位，个别等级会多一次或少一次扣血。按[技术选型](../../architecture/tech-stack.md)接受；测试里用整数的时长。[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#act:68-73)
- 阴影的 `act` 先减 `left` 再判断，两个条件用「或」连接；附近有敌人时 `left` 也已经减过。
- 流血先换 `level` 再扣血，扣的是新值。
- 狂怒的 `act` 去掉自己以后还会花时间，多花的没有作用。
- 连击的返回值整个算完再截断，乘法在前、除法在后。
- 饥饿第一次行动在新游戏的时刻 0，所以开局就加一次。
- `Fury.LEVEL` 和 `Combo.TXT_COMBO` 在原版里没有 `final`，但没有人改，可以当常量写。[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#LEVEL) [Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#TXT_COMBO)

## 网页版要处理的地方

写法照[游戏逻辑的代码怎么写](../../architecture/logic-core.md)，这里只写这 29 个类各自的情况。它们都是[游戏逻辑](../../architecture/boundaries.md#游戏逻辑)，和 Java 文件一对一，放在 `src/logic/actors/buffs/`。

### 能直接 import 什么

- 除了 `Invisibility`，其余 28 个类没有子类，也没有父类的文件要 import 它们，所以不是[底层文件](../../architecture/logic-core.md#循环-import)，用到 `Hero`、`RingOfElements`、`Frost` 等都直接 import，不用 `classOf`。只当类型用的写 `import type`。
- `Invisibility` 被 `Shadows` 继承，是底层文件。它用到的 `Dungeon` 也是底层文件，可以 import；敌人数量通过 `Dungeon.hero` 这个对象取，不用 import `Hero`。[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#dispel)
- `Paralysis` 和 `Frost` 互相 import，都只在方法里用，没有问题。[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#unfreeze) [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#detach)

反过来，底层文件用到这些类时要从[登记表](../../architecture/logic-core.md#登记表)取，所以下面的要登记：

| 谁用 | 用到的类 |
|---|---|
| `Char` [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend,speed,isCharmedBy,damage,add,remove,updateSpriteState,move) | 减速、加速、残废、魅惑、麻痹、中毒、狂乱、心灵视野、恐惧、缠绕、流血、眩晕、睡眠、漂浮、隐身、阴影、照明 |
| `Mob` [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy,add,remove,damage) | 狂乱、恐惧、睡眠 |
| `Dungeon` [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#findPath) | 狂乱、暴怒 |
| `Level` [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#updateFieldOfView) | 失明、阴影、心灵视野、察觉 |
| `Item` [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast) | 狙击标记 |
| `Plant`、`HighGrass` [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate) [HighGrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/HighGrass.java#trample) | 树皮 |
| `Chasm` [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroLand) | 残废 |
| `Wand`、`Scroll` 和选物品的卷轴 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#L443) [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#L111) [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#L80) | 隐身、失明 |

有子类的怪物，免疫和抗性集合里用到的状态也要登记，见[免疫和抗性](../../architecture/logic-core.md#免疫和抗性)。

### 静态集合

只有 `GasesImmunity.IMMUNITIES`，里面是 `Paralysis`、`ToxicGas`、`Vertigo`，用 `classSet` 写在模块顶层。原版是公开的，`Hero.immunities` 要用，所以要导出。[GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#IMMUNITIES) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#immunities) `ToxicGas` 会经过 `Hero` 引回 `GasesImmunity`，`classSet` 推迟到第一次调用才取类，不受影响。

### 名字

- 树皮的字段 `level` 和方法同名，字段叫 `levelValue`；两个 `level` 是参数个数不同的重载，读的保留 `level()`，写的只会提高等级，另取名 `raiseLevel(value)`。规则见[字段和方法同名](../../architecture/logic-core.md#字段和方法同名)、[重载](../../architecture/logic-core.md#重载)。存档里不存这个字段。
- `Shadows` 的实例方法 `prolong` 和继承来的静态方法 `prolong` 同名，TypeScript 里两者不冲突，不改名。
- `Roots.detach`、`Weakness.detach`、`Roots.TICK` 是通过子类使用父类的静态成员，写成 `Buff.detach`、`Actor.TICK` 结果一样。[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#attachTo:32-32) [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead:55-55) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate:39-39)
- `Paralysis`、`Poison`、`Slow` 和武器附魔同名，`Shadows` 和暗影戒指的内部类同名，`Sleep` 和头顶图标的内部类同名。import 时的改名见[同名的类](../../architecture/logic-core.md#同名的类)。编号是 `actors.buffs.` 加类名，例如 `actors.buffs.Poison`，和 `items.weapon.enchantments.Poison` 不会重复，见[类表和编号](../../architecture/logic-core.md#类表和编号)。
- 存档键名和私有的时长写成模块顶层的 `const`，见[私有常量](../../architecture/logic-core.md#私有常量)。公开的 `DURATION`、`DISTANCE`、`SWS`、`LEVEL`、`HUNGRY`、`STARVING` 仍是静态成员，只有眩晕和加速的 `DURATION` 没有人在外面用。

### 通知画面

没有要等画面或玩家的地方，所有 `act` 都返回真，马上继续。直接调用画面、界面和声音的只有：

| 位置 | 改成什么 |
|---|---|
| [Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#act:70-73) | `splash` 事件，方向较窄，颜色是角色血的颜色。精灵可不可见由画面判断，逻辑不读 |
| [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#attachTo:49-49) | `sound` 事件 |
| [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#act:97-99,satisfy:123-123) | `heroBuffsChanged` 事件 |
| 每个 `icon` | 图标编号写在界面类里，是内容数据，放到逻辑能 import 的地方 [BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#L35-L67) |

腐蚀黏液读的 `Level.water` 写成 `LevelGrid.water`，见[几个大类怎么拆](../../architecture/logic-core.md#几个大类怎么拆)。照明的 `attachTo` 判断关卡是不是 `null`，要用 `Dungeon.levelOrNull`；直接读 `Dungeon.level` 会抛错。[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#attachTo:32-32) 见[全局状态](../../architecture/logic-core.md#全局状态)。

## 可以并行移植的小组

前提是 `Actor`、`Char`、`Buff`、`FlavourBuff` 和图标编号已经有了。「还需要什么」只列运行时用到的，不含日志和存档容器。

| 组 | 类 | 文件数 | 还需要什么 |
|---|---|---|---|
| 1 | 狂乱、暴怒、残废、睡眠、加速、缠绕、恐惧、狙击标记 | 8 | 没有 |
| 2 | 魅惑、减速、眩晕、麻痹、虚弱、中毒 | 6 | 都要元素戒指的效果。麻痹要冰冻。虚弱要英雄的 `weakened` 和 `Belongings.discharge`。中毒要 `Badges`、`Dungeon.fail`、死因文字。元素戒指会引到燃烧，燃烧要第 3 组的照明 |
| 3 | 失明、察觉、心灵视野、照明、隐身、阴影、漂浮 | 7 | `Dungeon.observe`。隐身和阴影要英雄的 `visibleEnemies`，阴影还要声音事件，并在隐身之后。漂浮要第 1 组的缠绕和 `Level.press` |
| 4 | 树皮、狂怒、连击、流血、腐蚀黏液、恢复 | 6 | 树皮、狂怒没有。连击要 `Badges`。流血和腐蚀黏液要 `Dungeon`、死因文字，流血还要溅血事件，腐蚀黏液还要 `LevelGrid.water`。恢复要治愈戒指的效果和英雄的 `isStarving`，后者要第 5 组的饥饿 |
| 5 | 饥饿、气体免疫 | 2 | 饥饿要第 3 组的阴影、饱食戒指的效果、`Hero`、`HeroClass`、`Badges`、`Dungeon.fail`、死因文字。气体免疫要第 2 组的麻痹、眩晕，和毒气 |

第 1 组和第 4 组的树皮、狂怒可以最先做。
