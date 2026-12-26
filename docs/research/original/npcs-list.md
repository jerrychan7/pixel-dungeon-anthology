# 店主、铁匠、法杖匠、蜜蜂等角色调研

本文覆盖 `actors.mobs.npcs` 包里除 `NPC`、`Ghost`、`Imp` 以外的全部类：`Shopkeeper`、`ImpShopkeeper`、`Blacksmith`、`Wandmaker`、`MirrorImage`、`RatKing`、`Bee`。父类 `Mob`、`NPC` 的机制和幽灵、小恶魔的任务见[怪物与任务角色调研](mobs-and-npcs.md)。买卖、领奖、重铸写在窗口里的那一半见[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)。

## 七个类的共同点

- 都继承 `NPC`，构造时生命是 1、经验是 0、不敌对、状态是不动，各自再改。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#L28-L34) 不敌对的角色死掉不算击杀，经验是 0 也不给经验。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#destroy:332-349) 都没有掉落物。
- 英雄点一个看得见的角色时，只要它是 `NPC`，动作就是对话，不是攻击，蜜蜂和镜像也一样。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:974-980) 走到相邻处以后先让英雄准备好，再转身，再调用 `interact`。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actInteract:506-511) 所以 `interact` 里花时间的，要自己把英雄设回忙碌。
- 近战打不到它们，投掷武器、法杖、气体、火和陷阱可以。铁匠、法杖匠、鼠王不受伤，也加不上状态；店主一受伤或者被加状态就逃走；镜像和蜜蜂照常受伤。
- 灭绝卷轴对首领以外的全部怪物直接调用 `die`，不经过 `damage`，所以铁匠、法杖匠、店主、鼠王都会死。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-93)
- 英雄在普通层复活时，`reset` 返回真的留下：店主、铁匠、法杖匠、鼠王。蜜蜂和镜像没有覆盖它，会消失。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#reset)

| 类 | 谁造它 | 初始状态 | 自己存什么 |
|---|---|---|---|
| `Shopkeeper` | 商店房间 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper) | 不动 | 没有 |
| `ImpShopkeeper` | 同上，第二十一层 | 不动 | 没有 |
| `Blacksmith` | 铁匠房间 [BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:53-58) | 不动 | 任务另存 |
| `Wandmaker` | 任务的 `spawn` [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:185-190) | 不动 | 任务另存 |
| `RatKing` | 鼠王房间 [RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:60-62) | 睡着 | 没有，状态由 `Mob` 存 |
| `MirrorImage` | 镜像卷轴、分身刻印 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:52-63) [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:57-65) | 追击 | 三个数 |
| `Bee` | 蜂蜜罐摔碎 [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:100-113) | 游荡 | 等级 |

两个旧类名在启动时登记成别名：`Shopkeeper` 和 `MirrorImage` 以前在别的包里。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:65-67,PixelDungeon:72-74) 网页版读不读旧存档由[存档容器](bundle.md)决定。

## Shopkeeper：店主

- 名字和图。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#Shopkeeper,L33-L36) 说明文字。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#description)
- 每回合把脚下的物品扔到旁边，转向英雄，花一个单位时间，返回真。不调用父类的 `act`，所以不更新视野、不挑对手、不走状态。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#act)
- 对话只是打开收购用的选物品窗口。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#interact) 买货不通过店主，英雄直接点货物。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actBuy)
- `sell` 打开窗口并返回它。选中一件以后，监听器先重新打开一次选物品窗口，再在上面打开交易窗口，并把前者交给后者。没有选就关掉时什么也不做。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell,itemSelector,onSelect:90-95) 它是静态方法，不依赖哪个店主，交易窗口关掉时也调用它。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide)
- 受伤和加状态都变成逃走，不看伤害是多少，状态也不会加上。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#damage,add) 因为自己没有状态要存，读档时也就不会因为恢复状态而逃走。
- `flee`：先逐堆销毁本层还在出售的货物，再移除自己，最后让图消失、在自己那一格放粒子。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#flee) 遍历的是复制出来的列表，途中删除物品堆没有问题。[SparseArray.java](/pd.ignore/original/PD-classes/com/watabou/utils/SparseArray.java#values) 一次攻击既造成伤害又加状态时，会连续逃两次；第二次已经没有货物，也不在关卡里，规则上没有新的结果，只是再放一次粒子。不能因为已经移除就抛错。 买走以后放回地上的物品是普通物品堆，不会被销毁。
- 它的闪避是 0：字段没有设，又从来看不见对手，投掷武器一定打中。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseSkill:292-294) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#hit) 逃走以后 `Char.attack` 剩下的部分照样执行，会写出打败它的日志。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:151-190)
- 英雄复活时留下。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#reset)

### 出现

- 第六、十一、十六层必有商店：入口房间旁边要有一间只连着一条路、长宽都够的房间，没有就重新生成整层。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#shopOnLevel) [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#build:118-132)
- 位置随机，避开有物品堆的格子。放进关卡时没有占住格子。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:156-163) 货物的种类见 [ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#range)。
- 只有关卡的类是 `LastShopLevel` 时造 `ImpShopkeeper`，并把它周围的特殊地板换成水。[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#placeShopkeeper:161-172)

### 取随机数

这个类自己不取。`throwItem` 在脚下有物品时取一次或者多次。[NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem)

## ImpShopkeeper：小恶魔的商店

- 继承 `Shopkeeper`，对话、受伤、加状态、复活时留下都一样。名字、图、说明不同。[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#ImpShopkeeper,L32-L35,description)
- 英雄第一次看得见它时打招呼，只喊一次，然后执行父类的回合。[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#act,seenBefore,TXT_GREETINGS) `seenBefore` 不存，读档或者离开再回来又会喊。
- `flee` 整个重写，没有调用父类的。规则部分一样，区别只在画面：先在自己身上放烟再消失，不在格子上放粒子。[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#flee)
- 只出现在第二十一层，条件是小恶魔的任务已经完成。[LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#build:113-117) 这一层在第一次到达时生成，之后再完成任务也不会补上商店。那个完成标记会从上一局残留，见[原版的行为问题](mobs-and-npcs.md#原版的行为问题)。

## Blacksmith：铁匠

### 铁匠自己

- 名字和图，说明文字。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#Blacksmith,L70-L73,description)
- 每回合扔掉脚下的物品，再执行父类的回合。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#act) 父类照常更新视野、把英雄选成对手，但状态是不动，结果只是花时间。
- 几乎打不中，不受伤，加不上状态，复活时留下。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#defenseSkill,damage,add,reset:239-242) 没有覆盖 `defenseVerb`，躲开时显示默认的字，和幽灵、法杖匠不同。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#defenseVerb)
- `tell` 打开只有文字的窗口。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#tell)

### 任务的进度

静态字段：出没出现、是哪一种（真是蝙蝠血，假是黑金）、接没接、完成没有、重铸过没有。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#Quest,spawned,alternative,given,completed,reforged)

- `reset` 清掉四个，不清种类。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#reset:260-265) 开新局时调用；读档时没有任务数据、没有这个子容器，或者数据里没出现过，也调用。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init:127-130,loadGame:488-499) [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#restoreFromBundle)
- `spawn` 在矿洞的普通层分配房间类型时调用，参数是全部房间。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn) [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType) 十二层起，每层按 `15 - 深度` 分之一的机会，第十四层机会是百分之百。
- 抽中以后，按房间集合的遍历顺序，把第一间长宽都大于 4 的普通房间改成铁匠房间，再随机种类。一间都没有时什么也不设，下一层再抽。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn:308-321)
- 铁匠本人由画房间的代码放：房间里面离墙至少一格、没有物品堆的格子，并占住格子。[BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#paint:53-58)

### 接受、完成、重铸

`interact` 先转向英雄，再按进度分支：[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact)

1. **没接。** 打开说明窗口，文字按种类选，没有按钮。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:88-90,TXT_GOLD_1,TXT_BLOOD_1) 打开窗口以后马上记进日志簿，不等玩家关掉。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:107-107) 玩家关掉窗口时才算接下：设「已接」，清「完成」，造一把镐子放进背包，花掉捡起的时间，写一条得到物品的日志；放不下就掉在英雄脚下，不花时间。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#onBackPressed:92-104)
2. **接了，没完成。** 蝙蝠血：没有镐子、镐子没沾血，各说一句。黑金：没有镐子、黑金不到 15 块，各说一句。先查镐子，后查另一样。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:112-117,interact:130-135,TXT2,TXT3,TXT4) 齐了就：镐子拿在手里时先卸下，花掉卸下的时间；从背包取走镐子；黑金任务再取走**全部**黑金，超过 15 块的也不退；说话；设「完成」，清「重铸过」。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:118-125,interact:137-145,TXT_COMPLETED)
3. **完成，没重铸过。** 打开重铸窗口。可以关掉再来。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:149-151)
4. **重铸过。** 赶人。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:153-156,TXT_GET_LOST)

镐子怎么沾血：用它攻击蝙蝠，并且这一下的伤害不小于蝙蝠剩下的生命。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#proc) 黑金靠镐子的挖矿动作得到，只在十一到十五层能挖。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute:85-130) 这里的伤害是减去护甲以后的。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:146-149)

找镐子和黑金用 `getItem`，它先查装备，再查背包和里面的小包。[Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItem,iterator)

### 重铸的规则

`verify` 按下面的次序检查两件物品，返回第一条不满足的理由，都满足返回 `null`：[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#verify)

1. 不是同一件；
2. 类完全相同，不看父类；
3. 都已经完全鉴定；
4. 都没被诅咒；
5. 等级都不小于 0；
6. 都能升级。

不检查有没有损坏。能选哪些物品由窗口限制，检查在选满两件时做，见[重铸](rules-in-windows-and-scenes.md#铁匠重铸)。

`upgrade` 的次序：[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade)

1. 等级高的留下，相等时留第一件。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:195-202)
2. 声音和两种光点。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:204-206)
3. 留下的那件穿在身上时先卸下、放进背包，花掉卸下的时间；背包满了掉在英雄脚下。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:208-210) [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#doUnequip:75-93)
4. 升一级。这是普通的 `upgrade()`，武器的附魔、护甲的刻印可能因此消失，要取随机数。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:211-211) [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#upgrade:150-163) [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#upgrade:154-170)
5. 写日志，名字取升级以后的。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:212-212,TXT_LOOKS_BETTER)
6. 花两个单位时间，再检查物品等级徽章。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:213-214)
7. 另一件穿在身上时卸下、不放进背包，再花卸下的时间；然后从背包里整件去掉。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:216-219)
8. 设「重铸过」，从日志簿去掉铁匠。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:221-223)

留下的那件不会自动穿回去。

### 存档

写进 `blacksmith` 子容器。没出现过时只写「出现过」这一项。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#NODE,SPAWNED,ALTERNATIVE,GIVEN,COMPLETED,REFORGED,storeInBundle) 镐子上的血由镐子自己存。[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#storeInBundle,restoreFromBundle)

### 取随机数

`spawn`：没出现过并且深度够时取一次；找到房间再取一次定种类。对话不取。重铸时只有升级那一步可能取。

## Wandmaker：法杖匠

### 法杖匠自己

- 名字和图，说明文字。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Wandmaker,L57-L60,description) 每回合扔掉脚下的物品，再执行父类的回合。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#act)
- 几乎打不中，不受伤，加不上状态，复活时留下。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#defenseSkill,defenseVerb,damage,add,reset:86-89)
- `interact` 转向英雄，交给当前任务的处理者。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:92-95) `tell` 先填格式再打开只有文字的窗口。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#tell)

### 任务的进度

- 静态字段：种类、出没出现、接没接、两根奖励。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Quest,type,spawned,given,wand1,wand2)
- 种类有四个，各带一个处理者。`ILLEGAL` 只用来认出旧存档。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Type,ILLEGAL,BERRY,DUST,FISH,handler)
- `reset` 只清「出现过」和两根奖励，时机和铁匠一样。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#reset:127-132)
- `complete` 清掉奖励，从日志簿去掉法杖匠。「出现过」和「已接」留着，所以不会再出现。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#complete)

### 出现

`spawn` 在监狱的普通层放完怪物以后调用，参数是入口房间。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn) [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs) 英雄在普通层复活、重置关卡时也会再调用。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#reset) 从存档读出来的关卡没有恢复入口房间，这时抽中会抛空指针，见[关卡与房间调研](levels-and-rooms.md)。次序和随机数：

1. 没出现过、深度大于 6，按 `10 - 深度` 分之一的机会，第九层一定出现。取一次。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:183-183)
2. 在入口房间里挑格子，挑到楼梯或告示牌就重挑，每次取两个随机数。不检查有没有别的角色。放进关卡，占住格子。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:185-190) [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#random:101-105)
3. 三种任务里取一种。取到鱼时数全图的水，**水超过全图的十六分之一**就不要鱼，再取一次随机数，在另外两种里选。没有水也可能是鱼。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:193-212)
4. 清「已接」。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:214-214)
5. 第一根从五种攻击用的法杖里取一种，造出来，调用 `random`，再升一级。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:216-233)
6. 第二根从五种别的法杖里取一种，同样处理。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:235-252)

`Wand.random` 先取一个随机数，一半的机会升一级，升了再取一个决定要不要再升。[Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#random) 所以两根的等级至少是 1。

### 接受和催促

处理者是抽象类，有两段文字和两个抽象方法：找英雄身上的任务物品，把任务物品放进关卡。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#QuestHandler,txtQuest1,txtQuest2,checkItem:289-289,placeItem:290-290)

- **没接：** 先说明，然后**马上**算接下，不等玩家关窗口，再放任务物品，再记进日志簿。和铁匠不同。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:279-286)
- **接了：** 找到任务物品就打开领奖窗口，否则催促，催促的话里带英雄职业或者专精的名字。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:270-277) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#className)

| 种类 | 找什么 | 放在哪里 | 位置 |
|---|---|---|---|
| 腐莓 | 腐莓种子 | 随机挑一格，有物品堆就重挑，种下一株腐莓 | [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#berryQuest,checkItem:304-307,placeItem:309-316) |
| 尸尘 | 尸尘 | 看不见的骷髅堆里随机挑一堆，放在最上面；一堆都没有，就随机挑没有物品堆的格子，新放一堆并改成骷髅 | [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#dustQuest,checkItem:330-333,placeItem:335-356) |
| 幻影鱼 | 幻影鱼 | 在全图随机取格子，最多一百次，第一次取到水就放下，并把那一堆改成隐藏；都不是水，就放在随机的没有物品堆的格子上，不隐藏 | [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#fishQuest,checkItem:370-373,placeItem:375-395) |

任务物品自己的行为：

- 腐莓被踩以后放毒气、掉出种子、缠住踩的角色。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate) 种子放进背包时叫来全层的怪物，`NPC` 不理会；生成和读档途中没有关卡，不触发。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect)
- 尸尘是被诅咒的物品，打开装着它的骷髅堆会引出怨灵。[CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#L25-L33) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open:120-132)
- 隐藏的鱼要主动搜索才找得到。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search:1360-1366) 鱼可以吃掉换隐身，吃掉就交不了任务，也不会再有。[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#execute)

### 奖励

窗口给两个选项，选好以后：取走一件任务物品，鉴定选中的法杖，放进背包，放不下就掉在法杖匠脚下，道别，移除自己，调用 `complete`。没选的那根就没了。逐步的次序见[领奖](rules-in-windows-and-scenes.md#领奖)。这里直接调用 `destroy` 和死亡动画，不调用 `die`，和幽灵不同。[WndWandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndWandmaker.java#onSelect)

### 存档

写进 `wandmaker` 子容器：种类的名字、「已接」、两根奖励。没出现过时只写「出现过」。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#NODE,SPAWNED,TYPE,GIVEN,WAND1,WAND2,storeInBundle) 完成以后奖励是 `null`，不写进去。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#put:228-238)

读的时候种类的键不存在就得到 `ILLEGAL`，这时按旧的 `ALTERNATIVE` 字段定成尸尘或者腐莓。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#ALTERNATIVE,restoreFromBundle) 没出现过时调用 `reset`。

## RatKing：鼠王

- 名字、图，初始状态是睡着；说明文字。[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#RatKing,L28-L33,description)
- 几乎打不中，不受伤，加不上状态，没有对手，复活时留下。[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#defenseSkill,damage,add,chooseEnemy,reset) 首领层复活时整层重新生成，实际用不到最后这一条。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#resurrect:285-289)
- 没有对手就永远不会自己醒：睡着的状态要看得见对手才判断。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:430-458)
- 第一次说话：转向英雄，显示感叹号，说自己没睡，改成游荡。以后说话只有一句抱怨。判断的依据是现在的状态是不是睡着。[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#interact)
- 醒了以后每次走半个单位时间，直接返回固定的速度，不受减速影响。[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#speed) 游荡时会踩陷阱、开门，但不受伤。
- 醒没醒由 `Mob` 存的状态决定，读档以后不变。
- 只出现在第五层：出口房间旁边有合适的房间时，挑一间改成鼠王房间；没有就不出现。[SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#build:119-130) 房间里的箱子和唯一一个宝箱怪由画房间的代码放。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint,addChest) 放鼠王时没有占住格子，也不检查那一格有没有箱子；箱子都贴着墙放，鼠王的格子离墙至少一格。[RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#paint:42-50,paint:60-62)
- 它不扔脚下的东西，因为没有调用 `throwItem`。

## MirrorImage：镜像

### 数值

- 名字、图，初始状态是追击。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#MirrorImage,L36-L41) 说明文字。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#description)
- `duplicate` 在造出来时抄英雄的护甲等级、命中，并当场掷一次英雄的伤害记下来，以后每次攻击都用这个固定值。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#duplicate,tier,attack,damage,attackSkill,damageRoll) 算命中时把英雄自己当目标传进去，距离是 0，不会触发投掷武器贴身减半。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackSkill:256-273)
- 生命是 1，闪避字段是 0，被攻击一定中，受到大于 0 的伤害就死。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#defenseSkill:292-294)
- 对毒气和燃烧免疫。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#IMMUNITIES,immunities) 燃烧加不上，来自毒气的伤害变成 0。伤害的来源不是这两个类时照样受伤，例如火焰箭法杖直接打中。[Buff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#attachTo) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#damage:259-264)

### 行动

- `chooseEnemy`：现在的对手活着就不换；没有或者死了，就从自己看得见的敌对怪物里随机挑一个，一个都没有返回 `null`。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#chooseEnemy) 覆盖以后发狂和恐惧不影响挑谁。不检查隐身和能不能走到。
- 没有对手时，追击状态走不动，花一个单位时间改成游荡，之后按 `Mob` 的规则游荡和发现敌人，不跟着英雄。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:508-533)
- 打中一次就消失：`attackProc` 里先移除自己、放死亡动画，返回伤害；`Char.attack` 接着才让对手受伤。没打中就留着。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#attackProc) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack:149-151) 这时伤害的来源是一个已经死了的角色。
- 怪物默认的对手是英雄，不会主动打镜像。只有发狂的会。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#chooseEnemy)

### 换位

`interact` 和蜜蜂的代码相同，次序不能换：[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact)

1. 记下自己的格子；自己的图移到英雄的格子，再调用自己的 `move`。
2. 英雄的图移到自己原来的格子，这时英雄的位置还没改，更新视野和搜索用的是旧位置；再调用英雄的 `move`。
3. 英雄花掉走一步的时间，设成忙碌。

不检查英雄有没有被缠住。双方的 `move` 都可能因为眩晕走到别处。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:476-481)

### 图

`sprite` 在父类造好的图上按 `tier` 换护甲。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#sprite) 图被关联到角色时又换一次。[MirrorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MirrorSprite.java#link)

### 造它的两处

| | 镜像卷轴 | 分身刻印 |
|---|---|---|
| 位置 | 使用者周围能走或「避开」、没有角色的格子 | 挨打者周围同样的格子 |
| 个数 | 最多三个，格子不够就少几个 | 触发时一个 |
| 每个取随机数的次序 | 先抽格子，再掷伤害 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead:54-62) | 先掷伤害，再抽格子，再掷自己受的伤 [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#proc:57-65) |

两处都是先 `GameScene.add`，再用 `WandOfBlink.appear` 放到格子上。加进去的时候位置还是 0，所以 0 号格会被临时登记成有角色，到下一次 `Actor.process` 才清掉；放下去走的是 `move`，会踩到格子。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:473-478) [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear:60-65) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#process:176-188)

### 存档

存护甲等级、命中、伤害三个数。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#TIER,ATTACK,DAMAGE,storeInBundle,restoreFromBundle) 对手不存，读档后重新挑。

## Bee：蜜蜂

### 数值

- 名字、图、视野距离，会飞；游荡状态换成自己的，并重新给 `state` 赋值。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Bee,L34-L44) 说明文字。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#description)
- `spawn` 按等级算生命上限和闪避，不设当前生命。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#spawn,level) 蜂蜜罐用当前深度当等级，再自己把生命补满。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:101-104)
- 命中等于闪避字段，伤害按生命上限算，两次整数除法，两个随机数取中间偏多的分布。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#attackSkill,damageRoll) 对中毒免疫。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#IMMUNITIES,immunities)

### 寿命

每次 `act` 开头扣一点生命，扣到 0 就死，否则执行父类的回合。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#act:88-96) 扣的是**行动次数**，不是时间：游荡变成追击的那次行动不花时间，马上再轮到它，又扣一点；攻击和走路变快、变慢也改变能活多久。被麻痹时也扣。死因传的是 `null`，英雄看不见时会报告远处有东西死了。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#die:366-368)

### 行动

- `chooseEnemy` 和镜像的代码相同。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#chooseEnemy)
- 打中怪物时，让对方改成对付自己。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#attackProc) [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#aggro)
- 自己的游荡状态：[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Wandering,act:152-175,status)
  - 看得见对手就显示感叹号，改成追击，记下对手位置，返回真，不花时间，也不取随机数。
  - 否则往英雄那里走一步，花走路的时间；走不动，例如已经在英雄旁边，就花一个单位时间。
- 追丢以后由 `Mob` 的追击状态改回 `WANDERING`，用的是换过的那个。但是对手还活着就不换，它会跟着英雄，直到再次看见原来那个对手，期间不理会别的怪物。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act:526-532)
- 换位和镜像相同。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#interact) 蜜蜂会飞，不踩格子，但会开门。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:489-491)

### 造它的地方

只有蜂蜜罐。罐子落在有角色的格子时，从上下左右能走、没有角色的格子里随机挑一个；一个都没有就没有蜜蜂，罐子照样用掉。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:85-98) 加进关卡以后再加一个「推开」的行动者。[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter:106-107)

### 存档

只存等级。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#LEVEL,storeInBundle) 读的时候先由父类读出生命，再调用 `spawn` 重算生命上限和闪避，当前生命不变。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#restoreFromBundle) 当前状态存的是 `Mob` 的标记，读出来对应到换过的游荡状态。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#restoreFromBundle:106-117)

## 容易写错的地方

- 店主的 `act` 不能调用父类的。铁匠和法杖匠的要调用。
- 店主的 `damage` 不能先判断伤害大于 0；`add` 不能先把状态加上再逃。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#damage,add)
- 小恶魔店主的 `flee` 不能写成「调用父类的再加烟」：父类会多放一次粒子。[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#flee)
- 铁匠在关窗口时算接下，法杖匠在开窗口时就算接下，两边都是先记日志簿或者先放物品，后等玩家。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:86-107) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:279-286)
- 日志簿按「种类加当前层」去重，铁匠重复对话不会记两条。[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#add)
- 铁匠的种类和两个机会的取随机数次序：没有合适的房间时，第二个随机数不取。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn:306-315)
- 房间是 `HashSet`，原版的「第一间」取决于哈希顺序，每次运行都不同。网页版按放入的顺序，固定种子时结果可以重复。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#initRooms:150-150) 蜜蜂和镜像挑对手也是从 `HashSet` 里随机，同样按放入的顺序。
- 蜜蜂和镜像只有在候选不空时才取随机数，只有一个候选也要取。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#chooseEnemy:108-108) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#chooseEnemy:104-104)
- 重铸先卸下、再升级。戒指穿着时升级和卸下以后升级，身上的效果不同。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:208-211)
- 重铸里等级比较是严格大于，相等时留第一件。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade:196-196)
- 法杖匠数水用的是 `Level.water`，这时已经按新关卡算好；放怪物在算标志数组之后。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:203-209) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#create:204-207)
- 法杖匠判断水多不多用整数除法，比较是严格大于。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#spawn:205-205)
- 四种 `ILLEGAL`、`BERRY`、`DUST`、`FISH` 的次序不能换，`getEnum` 读不到时取第一个。[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#getEnum) 处理者要在种类表之前建好，和[幽灵](mobs-and-npcs.md#容易写错的地方)一样。
- 放尸尘和幻影鱼时先放下、再改物品堆的类型。`drop` 返回的物品堆才是要改的那一堆，落点有锁着的箱子时会换到旁边的格子。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:352-354,placeItem:381-383) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:582-589)
- 镜像的命中和伤害在造的时候定下，不能改成攻击时再问英雄。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#duplicate)
- 镜像的三个字段和方法、父类的字段容易同名：`attack`、`damage` 在 `Char` 里是方法。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#attack,damage)
- 蜜蜂的 `defenseSkill` 在读档以后要由 `spawn` 重算，不能只读等级。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#restoreFromBundle)

## 原版的行为问题

移植时照原版写，要改的话单独提交：

- 法杖匠放任务物品时，`randomRespawnCell` 连续十次找不到位置会返回 -1，三处都没有检查：-1 号格没有物品堆，循环结束，接着程序崩溃。这时已经标成「已接」。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:311-315,placeItem:347-352,placeItem:388-393) 尸尘和幻影鱼走 `Level.drop`，读地图时越界。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-561) 种子不同：`Seed.couch` 里的越界被捕获，返回 `null`；`Level.plant` 接着把 `null` 放进 -1 号格，到画面造植物的图时才抛空指针。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:606-609) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addPlantSprite) 网页版在 `Level.plant` 当场抛错，不能把空植物存进关卡。
- 幻影鱼落在已有物品堆的水格时，整堆都变成隐藏，原来看得见的物品也要搜索才找得到。[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#placeItem:378-385)
- 任务物品只有一份。鱼被吃掉、种子被煮掉以后，任务做不完，法杖匠一直在。
- 十二到十四层都没有长宽大于 4 的普通房间时，这一局没有铁匠。[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#spawn:308-321)
- 灭绝卷轴杀死店主走的是 `die`，不是 `flee`，货物不销毁；卷轴接着把全部正在出售的物品堆改成普通物品堆，整间店可以白拿。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-102)
- 灭绝卷轴杀死铁匠或法杖匠以后，日志簿里的记录一直留着，任务做不完。[ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead:88-93)
- 英雄站在货物上，用换位法杖和店主换位，店主就站到货物上，下一回合把货物扔到旁边。[WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#onZap:64-68) [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#finish:71-73) [NPC.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/NPC.java#throwItem) 旁边是空格时成为普通物品堆，可以白拿。旁边是同一种能堆叠的货物时合成一件，仍然要买；是别的货物时那一堆有两件，点它变成捡东西，扔上去的那件可以白拿，剩下的那件仍然要买。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#drop:167-187) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:988-992) 传送法杖做不到：普通层只会传到普通房间，不会传到商店里；第二十一层总是找不到位置。[RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#randomRespawnCell) [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#randomRespawnCell)
- 英雄站在开着的门上和镜像或蜜蜂换位：镜像先走进来，英雄离开时把门关上，结果镜像站在关着的门里。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact:129-133) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#move:483-485) [Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#leave)
- 被缠住的英雄仍然可以和镜像、蜜蜂换位。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#interact)

## 可以并行移植的小组

`NPC` 移植好以后，下面四组互不依赖。每组的任务物品可以先用假的代替，也可以和它一起做。

| 组 | 文件 | 一起看的 |
|---|---|---|
| 商店 | `Shopkeeper`、`ImpShopkeeper`，后者继承前者 | 买卖的规则，依赖 `Gold`、`Heap`、议价戒指的状态 |
| 铁匠 | `Blacksmith` | `Pickaxe`、`DarkGold`，重铸的规则 |
| 法杖匠 | `Wandmaker` | `CorpseDust`、`PhantomFish`、`Rotberry`，十种法杖 |
| 蜜蜂、镜像、鼠王 | 三个文件互不依赖 | 蜜蜂和镜像的 `chooseEnemy`、`interact` 代码相同 |

## 网页版要处理的地方

写法由[游戏逻辑的代码怎么写](../../architecture/logic-core.md)统一定，这里只列事实。

等玩家的地方：

| 出处 | 要问什么 | 不选就关掉时 |
|---|---|---|
| [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell) | 选一件要卖的物品 | 结束 |
| [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:88-105) | 说明，没有选项 | **算接下任务** |
| [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#interact:151-151) | 选两件重铸 | 什么也不发生 |
| [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#tell) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#tell) | 只说话，没有选项 | 什么也不发生 |
| [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#interact:274-274) | 选两根法杖中的一根 | 可以再来 |

等画面的地方：没有自己新加的。蜜蜂和镜像的攻击、移动、换位沿用 `Mob` 和英雄的约定；蜂蜜罐用到推开。

读画面的地方：店主、鼠王、铁匠、法杖匠转身直接用图，图一定存在。镜像的图要知道护甲等级。[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#sprite)

静态字段和加载时取别的类：

- 铁匠和法杖匠的任务进度是可变的静态字段，开新局不会全部清掉：铁匠的种类，法杖匠的种类和「已接」。它们在 `spawn` 或者接受时重新赋值，用到之前一定已经写过。
- 店主的监听器、法杖匠的三个处理者、种类表，都在加载类时建立。[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#itemSelector) [Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#Type,berryQuest,dustQuest,fishQuest)
- 蜜蜂的免疫集合用到中毒，镜像的用到毒气和燃烧。[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#IMMUNITIES) [MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#IMMUNITIES)

会引回父类的 import：

- 店主和铁匠用到交易窗口、背包窗口、重铸窗口，这些窗口又用到店主和铁匠。规则搬进逻辑以后，只剩规则之间的引用。[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#hide:161-164) [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#onSelect:110-124)
- 法杖匠用到十种法杖、三种任务物品和监狱关卡；监狱关卡又调用它的 `spawn`。[PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#createMobs) 铁匠和矿洞关卡也是这样。[CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#assignRoomType)
- `Hero` 按 `NPC` 判断动作。[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle:976-976) 传进来的角色先判断是不是 `Mob`。
- 存任务进度的是 `Dungeon`，它用到铁匠和法杖匠。[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame:389-394)

藏在界面里的规则：出售、领法杖、重铸前的检查、铁匠任务的接受，见[写在窗口和场景里的规则](rules-in-windows-and-scenes.md)。
