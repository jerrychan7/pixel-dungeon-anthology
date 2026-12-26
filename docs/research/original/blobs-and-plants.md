# 气体、火和植物调研

本文覆盖 `actors.blobs` 包的 `Blob`、`Fire`、`WellWater`，和 `plants` 包的 `Plant`（包括里面的种子类 `Seed`）。这里的 `Fire` 是地上烧着的火，不是 `items.weapon.enchantments` 包里同名的武器附魔。

`Blob` 是铺在地图上、每个格子有一个浓度的东西：毒气、火、蛛网、井水、花园的光都是它的子类。每一层、每一种最多有一个对象，一个对象管整张地图。

## Blob：按格子记浓度

### 数据

- `Blob` 继承 `Actor`，和角色、怪物排在同一个行动列表里。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#Blob:30-30) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#init)
- `cur` 是每个格子现在的浓度，`off` 是算下一回合时写结果的数组，`volume` 是全部浓度的总和。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#cur,off,volume) 构造时两个数组都建成整张地图那么大、全是 0，总和是 0。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#Blob:43-49)
- `WIDTH`、`HEIGHT`、`LENGTH` 直接取关卡的地图大小。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#WIDTH,HEIGHT,LENGTH)
- `emitter` 是画面上发粒子的对象。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#emitter)

### 每回合做什么

`act` 花掉一个回合，总和大于 0 时：先把总和清零，调用 `evolve` 从 `cur` 算出 `off`、同时把新的总和加出来，再交换两个数组。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act) 它总是返回真，表示不用等画面。总和是 0 时什么也不算，但对象仍然留在行动列表和关卡里，不会被删掉。

`Blob` 自己的 `evolve` 是气体扩散：[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve)

- 只算最外一圈以内的格子。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:140-145)
- 实心的格子浓度变成 0。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:172-174)
- 其他格子：把自己和上下左右不是实心的格子的浓度加起来，除以参与的格子数，取整数，再减一。加起来还不到格子数时是 0。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:146-171)

全图最高的浓度每回合至少少一，所以气体总会消失。但总量不守恒：每个格子除以的是它自己周围能通过的格子数，窄路和死角参与的格子少，分到的比例大，总量可能反而变多。计算时读的都是 `cur`，写的都是 `off`，结果和遍历的次序无关。

### 放进去和拿掉

- 实例方法 `seed` 给一个格子加浓度，`clear` 把一个格子清成 0，都同时改总和。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:179-182) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#clear) `clear` 只有冰冻效果灭火时用。[Freezing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Freezing.java#affect:40-42)
- 静态方法 `seed` 按类在当前关卡里找这种东西，没有就造一个放进去，再调用实例的 `seed`，返回这个对象。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:194-211) 出错时写日志、返回 `null`。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:207-210)
- 静态 `seed` 只把对象放进关卡，没有放进行动列表。调用方都把返回值再交给 `GameScene.add`，由它加进行动列表，并让画面开始发粒子；已经在列表里的不会重复加。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459) [Actor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Actor.java#add:219-223)
- `tileDesc` 返回查看格子时的说明，默认是 `null`。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#tileDesc) 查看窗口对每一种在这个格子上有浓度、说明不是 `null` 的东西加一行。[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell:67-74)

### 存档

- 总和大于 0 时才存，只存第一个有浓度的格子到最后一个之间的那一段，和起点的格子号。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#storeInBundle) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#trim) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#CUR,START)
- 恢复时把这一段放回原处，总和重新加出来。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#restoreFromBundle:86-98)
- 恢复方法的后半段处理旧版本较小的地图，不移植，因为网页版没有旧存档。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#restoreFromBundle:100-110)
- 关卡恢复时按对象的类放回映射。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:269-273)

## 子类覆盖了哪些

| 子类 | `evolve` | 实例 `seed` | 其他 |
|---|---|---|---|
| 毒气、麻痹气、眩晕气 [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve) [ParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ParalyticGas.java#evolve) [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#evolve) | 先调用父类的扩散，再作用于站在里面的角色 | 不覆盖 | 毒气实现 `Hero.Doom`；这一层有麻痹气时再逐格比较，见下面 |
| 再生 [Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve) | 先扩散；还有剩余时长草、缠住角色 | 不覆盖 | 没有说明文字 |
| 火 | 完全重写 | 不累加 | 见下一节 |
| 蛛网 [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#evolve) | 完全重写，不扩散，每回合减一 | 取较大的值 [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#seed) | |
| 花园的光 [Foliage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Foliage.java#evolve) | 完全重写，不扩散也不减少；把灰烬变成草，让光里的英雄隐蔽 | 不覆盖 | |
| 炼金锅、祭坛的火 [Alchemy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Alchemy.java#evolve,seed,restoreFromBundle) [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve,seed,restoreFromBundle) | 只管一个格子 | 移到新的格子 | 和井水一样另记一个 `pos`；炼金锅没有说明文字 |
| 井水 | 只管一个格子 | 移到新的格子 | 见下面一节 |

除了 `WellWater` 自己，全部子类都覆盖了 `use`；有说明文字的覆盖了 `tileDesc`。没有子类覆盖 `act`、`clear`、`storeInBundle`。

子类在调用父类的 `evolve` 以后，`cur` 里仍然是扩散前的浓度，扩散后的在 `off` 里，因为数组要到 `evolve` 返回以后才交换。三种气体按 `cur` 作用于角色；再生两个都用。[Regrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Regrowth.java#evolve:41-49)

毒气扩散完，如果这一层有麻痹气，就逐格比较两者的 `cur`：[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:53-71)

- 麻痹气不少于毒气时，把毒气这一格清成 0，毒气的总和减去这一格原来的浓度。但清的是毒气马上要换下去的旧数组，扩散后的结果在 `off` 里没有动，所以毒气实际没有被清掉，只是总和被多减了。
- 毒气更多时，把麻痹气这一格清成 0，麻痹气的总和跟着减。这一半是真的清掉了。

毒气的总和被多减以后，可能变成 0 或者负数，而格子里还有浓度。这时 `act` 不再计算，毒气停在原地：不伤人、不扩散、不发粒子、不存档，查看格子时却还有说明，直到又有毒气加进来、总和重新大于 0。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act:118-127) [BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit:44-46) [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#storeInBundle:58-58)

类以外直接读写数组和总和的还有两处：净化药水逐格清掉毒气和麻痹气，粒子读浓度决定在哪里发。[PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter:66-79) [BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit)

## Fire：地上的火

`Fire` 的 `evolve` 逐格判断：[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve)

- **正在烧的格子**：先烧到这里的角色和物品，再减一。减到 0、并且这个格子能烧时，烧毁这一格地形，并通知画面更新。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:47-62)
- **没有在烧的格子**：能烧、并且上下左右有一格在烧，就着火，浓度是固定的 4，并立即烧到这里的角色和物品。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:64-71)
- 这一回合烧毁过地形时，最后更新一次视野。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:79-81)

所以火只向能烧的格子蔓延；放在不能烧的格子上的火，烧完自己的回合数就灭。

`burn` 给角色挂上燃烧效果，已经有的就重新计时；有物品堆就让它烧。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#burn) 物品堆会烧掉卷轴、蒸发露水、烤熟肉，还会惊醒装成箱子的宝箱怪。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burn) 反过来，燃烧的角色站在能烧的格子上时，每回合在脚下放火。[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act:110-112)

`Fire` 的 `seed` 只在格子没有烧时起作用，已经在烧的不变。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#seed) `use` 设定粒子，`tileDesc` 给出说明。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#use,tileDesc) 类声明见 [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#Fire)。

## WellWater：井水

`WellWater` 是三种井的共同父类，只有一个格子有水，格子号记在 `pos` 里。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#WellWater,pos)

- `seed` 清掉原来的格子，换到新的格子。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#seed) `pos` 不存档，恢复时找第一个有浓度的格子。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#restoreFromBundle)
- `evolve` 不扩散也不减少。英雄看得见井时，把这种井记进日志。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#evolve)
- `affectCell` 在有人踩到或者有东西掉到井上时由关卡调用：依次看生命、感知、嬗变三种水，在这个格子上、还有水、并且起了作用的，就把井变成空井，结束。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:693-695)
- `affect` 决定起不起作用：[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect)
  1. 英雄在井上，并且 `affectHero` 返回真，水用完。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:67-70)
  2. 否则井上有物品时，拿最上面的一件问 `affectItem`。返回 `null` 表示没有作用，把这件物品弹到旁边随机一个能走或者属于「避开」的格子上。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:95-105)
  3. 返回原来那件表示只改了它自己；返回新的一件时，原来的多于一件就减一、把新的放上去，只有一件就替换。然后水用完。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:77-93)
- `affectHero` 默认返回假，`affectItem` 默认返回 `null`，由三种水覆盖。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectHero,affectItem) 嬗变之水没有覆盖 `affectHero`，所以英雄走上去没有作用。[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem) [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero,affectItem) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero,affectItem)
- 上一条说的是 1.9.1。1.9.2a 的嬗变之水覆盖了 `affectHero`，英雄走上去会喝，见[喝嬗变之井](version-1-9-2a.md#喝嬗变之井)。

弹开物品时又会往地上放物品，放下时会触发那一格的踩踏。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595) 所以 `affect` 执行途中，陷阱、植物等都可能被触发。

生成关卡时不走静态的 `seed`，而是自己造对象放进关卡；已经有同一种水时，把它移过去。[MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#paint:44-56) 祭坛、花园、炼金室也是自己造。[AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#paint:51-56) [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-58) [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:52-54) 这时 `Dungeon.level` 还是 `null`，静态的 `seed` 用不了。

## Plant：植物

### 触发

- 关卡处理踩踏时，格子上有植物就调用 `activate`，传入踩的角色。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:717-720) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress:782-785) 是物品落在上面时，传入的角色是 `null`。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:593-595)
- `activate` 在踩的是专精为守望者的英雄时给树皮护甲，然后枯萎。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate) 全部子类都覆盖它：先调用父类的，再做自己的效果。[Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#activate) [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#activate) [Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#activate) [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#activate) [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#activate) [Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#activate) [Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#activate) [Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#activate)
- `wither` 先从关卡里拿掉自己，再让画面上的植物消失、撒叶子。当前英雄是守望者时，不管是谁踩的，各有一定机会掉一颗种子、掉一滴露水。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither) 没有子类覆盖它。在已有植物的格子上再种时，关卡也先让旧的枯萎。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant)

植物有名字、图标编号、位置和画面对象。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#Plant,plantName:45-45,image,pos,sprite) 名字和图标由子类在构造时设定。[Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#L34-L37) `desc` 是说明，默认 `null`，子类都覆盖。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#desc) 存档只存位置，其他的靠类恢复。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#storeInBundle,restoreFromBundle,POS)

### 种子

`Seed` 是能堆叠的物品，默认动作是扔。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#Seed) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#L103-L106)

- `plantClass` 是种出来的植物的类，`plantName` 是植物的名字，`alchemyClass` 是炼金得到的药水的类，都由子类设定。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#plantClass,plantName:109-109,alchemyClass) 炼金时按种子的数量随机挑一颗，用它的 `alchemyClass` 造药水；是 `null` 时随机造一种。[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:318-334)
- `actions` 在普通物品的动作上加「种下」。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#actions,AC_PLANT)
- `execute` 处理「种下」：花掉时间，让英雄进入忙的状态，从背包里分出一颗，种在脚下，播放动作；其他动作交给父类。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute,TIME_TO_PLANT)
- `onThrow` 落地时：炼金锅和坑按普通物品处理，其他地方种下。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#onThrow)
- `couch` 由关卡种植时调用：格子看得见时放声音，造出植物，设好位置。出错时返回 `null`。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch)
- 不能升级，总是已鉴定，价格按数量算。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#isUpgradable,isIdentified,price) `info` 用模板拼出说明。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#info,TXT_INFO)

种在脚下时不会马上触发，因为种植不调用踩踏。

子类的种子只在构造时设定这几个字段，并覆盖 `desc`。例外是腐莓的种子，它还覆盖了 `collect`，捡起来时会吼叫、引来怪物。[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect)

认种子的地方都用 `instanceof`：炼金锅只收种子，种子袋只装种子，嬗变之水换一颗别的种子，背包窗口筛选种子。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#drop:561-567) [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute:290-298) [SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#grab) [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem:53-54) 物品生成器按 `Seed` 这个类给种子归类。[Generator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Generator.java#SEED)

## 对外提供的接口

### 提供给别的文件

```ts
// src/logic/actors/blobs/Blob.ts
export declare abstract class Blob extends Actor {
  volume: number;
  cur: number[];
  protected off: number[];

  // 找到或造出当前关卡里的这一种，加浓度。只放进关卡，不放进行动列表。
  // 开头检查 cell 在不在地图内，不在就抛错。
  static seed<T extends Blob>(cell: number, amount: number, type: new () => T): T;

  seed(cell: number, amount: number): void;
  clear(cell: number): void;
  tileDesc(): string | null;
  act(): boolean;
  protected evolve(): void;
}

// src/logic/actors/blobs/Fire.ts
export declare class Fire extends Blob {}

// src/logic/actors/blobs/WellWater.ts
export declare abstract class WellWater extends Blob {
  protected pos: number;
  static affectCell(cell: number): void;
  protected affect(): boolean;
  protected affectHero(hero: Hero): boolean;
  protected affectItem(item: Item): Item | null;
}

// src/logic/plants/Plant.ts
export declare abstract class Plant implements Bundlable {
  plantName: string;
  image: number;
  pos: number;
  // 踩的是物品时，ch 是 null。
  activate(ch: Char | null): void;
  wither(): void;
  desc(): string | null;
  storeInBundle(bundle: Bundle): void;
  restoreFromBundle(bundle: Bundle): void;
}

// 对应原版的 Plant.Seed，和 Plant 放在同一个文件里。
export declare abstract class Seed extends Item {
  static readonly AC_PLANT: string;
  protected plantClass: new () => Plant;
  protected plantName: string;
  alchemyClass: (new () => Item) | null;
  category(): ItemCategory; // 返回 'SEED'
  // 开头检查 pos 在不在地图内，不在就抛错。
  couch(pos: number): Plant;
}
```

- 原版的 `Blob.WIDTH` 这几个尺寸不再声明，直接用 `LevelGrid` 的。
- 原版的 `GameScene.add( Blob.seed( … ) )` 写成 `GameScene.addBlob(Blob.seed(…))`，见[GameScene 的规则部分](../../architecture/logic-core.md#gamescene-的规则部分)。漏掉 `addBlob`，气体就停在原地不动，直到换层。
- **去重放在逻辑这边，由 `GameScene.addBlob` 做。** 它先看这个对象在不在行动列表里：在，就什么也不做；不在，就加进去，画面开着时再发 `blobAdded`。画面开着时，行动列表里的气体正好就是画面已经有的：换层时先全部加进列表，画面再从关卡读出全部。所以画面收到 `blobAdded` 可以直接新建，不用自己查重。原版看的是 `emitter` 是不是 `null`。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addBlobSprite)
- 关卡用 `Map` 存这些对象，键是类。按类取一律用 `Dungeon.level.blobOf(Fire)`，取不到时是 `null`，见[类当键和参数](../../architecture/logic-core.md#类当键和参数)。放进去用 `blobs.set`。

- 原版的构造函数里，`Blob` 是 `protected`，外面只能造子类。网页版的静态 `seed` 和 `couch` 不吞异常：原版返回 `null` 以后，紧接着的调用方也会抛空指针，直接抛错更容易找到原因。格子号越界时，原版靠数组越界的异常走到同一条路；TypeScript 不会报错，会把数组加长，所以要显式检查。
- `category` 代替原版按 `Seed` 这个类归类的代码，见[物品基类的调研](items-base.md)。漏了覆盖不会报错，种子会被归到杂项，背包里的次序就错了，所以要有一条测试。
- 嵌套的种子类改成单独导出的类，叫 `Seed`；子类的种子加上植物的名字，例如 `FirebloomSeed`，否则在一个文件里导入几种种子时会重名。

### 反过来依赖别的类的哪些成员

签名以各自的调研文档为准。标着 `classOf` 的要从登记表取，见[逻辑的代码怎么写](../../architecture/logic-core.md#登记表)。

| 哪个文件用 | 用到什么 |
|---|---|
| `Blob.ts` | `Actor` 的 `TICK`、`spend`；`LevelGrid` 的尺寸和 `solid`；`Dungeon.level` 的 `blobOf`、`blobs`；`BArray.not` |
| `Fire.ts` | `LevelGrid` 的尺寸和 `flamable`；`Actor.findChar`；`Buff.affect` 和 `Burning.reignite`；`Dungeon.level` 的 `map`、`destroy`、`heaps`；`Dungeon.visible`、`Dungeon.observe`；物品堆的 `burn`；`GameScene.updateMap`、`discoverTile` |
| `WellWater.ts` | `LevelGrid` 的 `NEIGHBOURS8`、`passable`、`avoid`；`Dungeon.hero.pos`、`Dungeon.visible`；`Dungeon.level` 的 `blobOf`、`heaps`、`drop`、`set`；物品堆的 `peek`、`pickUp`、`drop`、`replace`、`changed`、`dropped`；物品的 `quantity`、`setQuantity`；`Journal.add`；`Terrain.EMPTY_WELL`；`Random`；`GameScene.updateMap`；`classOf` 取三种井水 |
| `Plant.ts` | 角色的 `isHero`、`HT`；英雄的 `subClass`、`pos`、`spend`、`busy`、`belongings.backpack`、`sprite.operate`；`Buff.affect`；`LevelGrid.pit`；`Dungeon.level` 的 `map`、`uproot`、`drop`、`plant`；`Dungeon.visible`；`Generator.randomOf`；父类 `Item` 的 `actions`、`execute`、`onThrow`、`detach`；`Terrain.ALCHEMY`；`Random`；`Utils.indefinite`；`notify`；`classOf` 取 `Barkskin`、`Dewdrop` |

`Blob`、`WellWater`、`Plant` 都有子类，所以它们的文件都受[循环 import](../../architecture/logic-core.md#循环-import)的规则限制。`Fire` 没有子类，可以直接 import `Burning`。

## 画面和界面的调用

除了种下的动作，全部是通知，不等结果。

| 位置 | 原版做什么 | 改成什么 | 等结果吗 |
|---|---|---|---|
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:454-459) | 第一次出现时造一个发粒子的对象 | `GameScene.addBlob` 发 `blobAdded`，带种类的编号，已经去掉重复的；画面自己每帧读浓度和 `visible` | 不等 |
| [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#use) [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#use) | 每一种设定自己的粒子和频率 | 移到画面：按种类的编号查粒子设定。逻辑里没有 `emitter` 和 `use` | 不适用 |
| [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:58-61) [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell:141-141) | 重画一格；看得见时让旧地形淡出 | `GameScene.updateMap(cell)` 和 `GameScene.discoverTile(cell, oldTile)` | 不等 |
| [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:90-90) | 刷新物品堆的图 | 物品堆的 `changed()` | 不等 |
| [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:101-101) | 物品从井里跳到旁边 | 物品堆的 `dropped(pos)` | 不等 |
| [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero:50-50) [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectItem:88-88) | 井上出现鉴定的光，加在 `emitter` 所在的那一组里 | 事件 `identified`，位置是井的格子；逻辑不再需要 `emitter` | 不等 |
| [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:64-67) | 植物淡出，看得见时撒叶子 | 事件 `plantRemoved`，带格子号；看不看得见由画面判断 | 不等 |
| [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:71-74) | 掉落的物品跳一下 | 物品堆的 `dropped()`，起点是它自己的格子；原版起点和自己相同时就是原地跳一下。[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop:130-134) | 不等 |
| [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant:609-609) | 出现植物的图 | `GameScene.addPlant(plant)` | 不等 |
| [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch:148-150) | 看得见时放声音 | 事件 `sound`，由逻辑判断看不看得见 | 不等 |
| [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute:137-137) | 英雄做出操作的动作 | `hero.sprite.operate(hero.pos)` | **等** |
| [Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:207-210) | 写安卓日志 | 不要，直接抛错 | 不适用 |

种下以后英雄处于忙的状态，这一回合要等动作播完，画面回调 `onOperateComplete`，再由它调用 `next`，行动才会继续。[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#onComplete) [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#onOperateComplete) 测试里由假画面交还编号。物品已经在通知之前种好了，等的只是时间。

原版在没有游戏画面时，这几个通知什么也不做，生成关卡和换层途中就是这样。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#updateMap,discoverTile) 网页版用 `GameScene.isOpen` 表示这一点。所以画面要能在创建时从关卡读出已有的全部气体和植物，不能只靠通知。[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:149-152) [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create:182-185)

事件的字段见[建议的接口](logic-to-view-calls.md#建议的接口)，怎么等见[要等画面放完的地方](../../architecture/logic-core.md#要等画面放完的地方)。

## 存取文件

这几个类不直接读写文件，只实现 `storeInBundle` 和 `restoreFromBundle`，跟着关卡文件走，所以浏览器存储是不是异步和它们无关。

每个具体的子类都要登记编号，包括每一种植物和每一种种子。`Blob`、`WellWater`、`Plant`、`Seed` 自己不会被造出来，不用登记。[存档容器](bundle.md#网页版放在哪里怎么拆)遇到没登记的类会抛错。关卡恢复气体和植物时不检查 `null`，漏登记读取用的编号会抛错。[Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#restoreFromBundle:249-256,restoreFromBundle:269-273)

## 放在哪里、怎么拆

| 目标 | 内容 |
|---|---|
| `src/logic/actors/blobs/Blob.ts`、`Fire.ts`、`WellWater.ts` | 除了 `use`、`emitter` 以外的全部 |
| `src/logic/plants/Plant.ts` | `Plant` 和 `Seed`，除了 `sprite` |
| `src/render/` 下发粒子的文件 | 各种气体的 `use`，和 `BlobEmitter` 一起移植，文件头写明对应哪几个 `use` |

`WellWater` 里判断是哪一种井的三个 `instanceof` 照原样写，三个类用 `classOf` 取，`affectCell` 里也一样。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#evolve:53-59,affectCell:131-131)

## 容易写错的地方

- 先调用 `evolve`，再交换数组；`evolve` 里读 `cur`、写 `off`。子类在父类的 `evolve` 之后读 `cur`，得到的是旧浓度，不要「修正」成新的。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act:120-125) [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#evolve)
- 交换的是 `cur` 和 `off` 这两个字段。不能在 `evolve` 以外留着 `cur` 的引用，下一回合它就变成 `off` 了；画面也要每帧重新读字段。[BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit:48-48)
- `off` 里有上上回合的旧值，`evolve` 必须给每个要算的格子都赋值，包括 0。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:172-174) [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:69-75)
- 扩散先除、取整，再减一，不是先减再除。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:168-168)
- 两种遍历范围不同：扩散跳过最外一圈，火从第二行第二格连续数到倒数第二行的倒数第二格，中间各行最左、最右的格子也算。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#evolve:140-145) [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:38-43)
- 火读的是 `LevelGrid.flamable` 这个数组本身，烧毁地形会当场改它。不要先复制一份。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:36-36,evolve:52-56)
- 火先烧到角色和物品，再减浓度、毁地形，这个次序照抄。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:47-62)
- 火烧毁地形前要先记下旧地形，画面淡出要用。[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#evolve:54-55)
- 三种 `seed` 的规则不同：气体累加，火已经在烧就不变，井水先清旧格子。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#seed:179-182) [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#seed) [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#seed)
- `evolve` 途中可能再次对同一个对象调用 `seed`：毒气毒死怪物，怪物掉的东西压到隐藏的毒气陷阱，陷阱又放毒气。[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#dropLoot) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press:633-638) [ToxicTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/ToxicTrap.java#trigger) 原版这时加进的是即将换下去的 `cur`，这些浓度会丢掉，总和却加上了，到下一回合重新求和才对。照原样写。
- 不要加「总和等于各格之和」的断言，也不要在读取时重新求和来改正：毒气碰到麻痹气时，原版的总和本来就会不对。`act` 的条件是总和大于 0，0 和负数都不算。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#act:118-118) [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:60-69)
- 存档只存一段，恢复时加上起点。总和大于 0、但所有格子都是 0 时存的是空数组，恢复不能出错。[Blob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Blob.java#storeInBundle:60-74)
- 井水的 `affect` 里，英雄的判断失败以后还要接着看物品，不是直接结束。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:67-72)
- 判断有没有换成新物品，比较的是不是同一个对象。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:79-79)
- 弹开物品的循环要一直取随机数，直到找到合适的格子。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect:98-100)
- 三种水的检查次序是生命、感知、嬗变，而生成时的数组是另一种次序，两个都不能改。[WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affectCell:131-131) [MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#WATERS)
- `wither` 要先把自己从关卡里拿掉，再掉东西。掉东西会触发同一格的踩踏，没拿掉就会再枯萎一次、再掉一次。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:62-75)
- 种子和露水各取一次随机数，不管第一次中没中。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:69-76)
- 给树皮护甲时除以 3 要取整。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate:55-55)
- `activate` 里第一个判断看的是踩的角色，`wither` 里看的是当前英雄，不是同一个。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#activate:54-54) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:69-69)
- 植物的 `activate` 可能收到 `null`，子类里对角色的效果都要先判断。[Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#activate)
- 「种下」这条路没有设置当前使用者和当前物品，因为没有走到父类的 `execute`。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute:131-137) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#execute:129-132)
- 分出一颗种子得到的可能是新造的对象，要对返回的那个调用 `onThrow`。[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#execute:135-135) [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#detach)

## 原版行为的问题

移植时照原样写，要改的话放到单独的提交里。

- 生成花园时最多种两株植物，两次随机到同一格时，第二次要先让第一株枯萎，而这时 `Dungeon.level` 还是 `null`，抛空指针。[GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:41-46) [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#plant) [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#wither:62-62) [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#newLevel:151-151) 异常被调用画师的代码捕获，关卡照常生成，只是后面放光的几行没有执行，这个花园没有光。[Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#paint:81-87) [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#paint:49-58) 见[关卡的调研](levels-and-rooms.md)。
- 毒气碰到麻痹气时，毒气没有被清掉，总和却被多减，可能停在原地不再起作用，见[「子类覆盖了哪些」](#子类覆盖了哪些)。[ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#evolve:60-69)
