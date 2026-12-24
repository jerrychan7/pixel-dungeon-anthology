# 原版从 1.9.1 到 1.9.2a 改了什么

本项目要把已经移植的原版从 1.9.1 直接升到 1.9.2a，不同时保留两套。本文列出要改的地方、每处对应哪些代码、怎样分工。

## 来源和可信程度

- 1.9.2a 的依据是官方安装包 [Pixel_Dungeon-1.9.2a.apk](/upstream/Pixel_Dungeon-1.9.2a.apk)（SHA-256 `711216c9d55abff9b6a5039870c9f77f0ea06e8d374638689dadc1c35feac0c1`）里 `classes.dex` 的字节码和 `assets/` 里的图。安装包从哪里来、许可情况见[许可记录](/docs/licenses.md#原版-192a-的安装包)。官方没有公开 1.9.2a 的源码。
- 官方 1.9.1 的源码在 `pd.ignore/original/pixel-dungeon`。
- 第三方的 libGDX 移植 `pd.ignore/pixel-dungeon-gdx`（钉住的提交见 [upstream.lock.json](/upstream.lock.json)，版本升级在它的提交 `b9d5bb8`）只作参考，读它的 Java 代码比读字节码快。本文里 1.9.2a 的链接都指向它。它和官方不一样的地方，相应条目里都写了，以本文为准。
- 字节码由 [dexdis.py](/scripts/apk/dexdis.py) 反汇编，再由 [compare.py](/scripts/apk/compare.py) 与 1.9.1 源码做机械比较（类和成员、字符串、数值常量、方法调用的次数和次序、大小比较的方向、行号偏移等），有出入的方法逐条读过。这套比较查不出的几类改动后来另做比对查过，见[存疑的地方](#存疑的地方)。

每条里的「固定种子结果」指固定种子比对 [original-baseline.test.ts](/src/logic/original-baseline.test.ts) 里会变的那一份：`levels` 是逐层生成，`turns` 是按固定办法玩一局，别的名字是摆好场面的比对。

### 怎样重跑反汇编和比较

需要 `python3`、`unzip`，以及 `pd.ignore/original/` 下的 `pixel-dungeon` 和 `PD-classes` 两个仓库。在仓库根目录运行：

```sh
scripts/apk/disassemble.sh
scripts/apk/print-method.sh pixeldungeon.actors.Char spend
```

- [disassemble.sh](/scripts/apk/disassemble.sh) 从安装包里取出 `classes.dex`，反汇编到 `plans.ignore/apk-disasm/`（可以用第一个参数换成别的目录）。每个顶层类连同内部类一个 `.txt` 文件，`_compare.txt` 是机械比较的结果。
- [print-method.sh](/scripts/apk/print-method.sh) 打印某个类里匹配的方法。第一个参数是反汇编结果里的文件名（不带 `.txt`），后面是方法名的正则。
- 反汇编和反编译的结果不进版本库。
- `_compare.txt` 里有几处的排列次序每次运行可能不同：开头的匿名类配对各行，以及个别「缺少源数字」列表里的数。内容不变。要让两次结果逐字节相同，得固定 Python 的哈希种子；脚本用 `python3 -I` 运行，这个参数会忽略环境变量 `PYTHONHASHSEED`。

## 减速、法杖平衡与合并

### 减速状态

- 1.9.1：带减速时行动的时间固定按两倍算。时长用 `Slow.duration`，自己查元素戒指。
- 1.9.2a：时间倍率是 `1 / (剩余回合 / 5 + 1)`，剩得越多越慢，快结束时接近正常。元素戒指缩短时长的计算抽成 `Buff.durationFactor`，`Slow.duration` 改为调用它。肉类的减速仍用 `Slow.duration`，代码没改，效果随倍率改变。
- Java：1.9.1 的 [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend)、[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#duration,DURATION)；1.9.2a 的 [Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#spend)、[Slow.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#timeScale,duration)、[Buff.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#durationFactor)；用时长的 [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute)。
- TypeScript：[Char.ts](/src/logic/actors/Char.ts#spend)、[Slow.ts](/src/logic/actors/buffs/Slow.ts)、[Buff.ts](/src/logic/actors/buffs/Buff.ts)。`Buff.ts` 引用元素戒指时注意循环引用。
- 存档：格式不变。读进来的减速按新倍率算。
- 固定种子结果：`slow`；`wands` 和 `enchantments` 里带减速的段落。

### 减速附魔

- 1.9.1：类名 `Slow`。触发后减速 `Random.Float(1, 1.5 + 等级)` 回合，不受元素戒指影响。
- 1.9.2a：类名改为 `Slowness`。触发概率不变（`Random.Int(等级 + 4) >= 3`），时长改为 `Random.Float(1, 等级 + 2) * Slow.durationFactor(目标)`。名字和发光不变。旧存档里的旧类名用别名读成新类。附魔抽取表里它仍在原来的位置。
- Java：1.9.1 的 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#proc)；1.9.2a 的 [Slowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slowness.java#Slowness,BLUE,TXT_CHILLING,proc,glowing,name)、[Weapon.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchants)、[PixelDungeon.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:123-126)。
- TypeScript：[Slowness.ts](/src/logic/items/weapon/enchantments/Slowness.ts)（原来的 `Slow.ts`）、[items-weapon-enchantments.ts](/src/logic/register/items-weapon-enchantments.ts)、[enchantments.ts](/src/content/enchantments.ts)、[en.ts](/src/logic/items/weapon/enchantments/i18n/en.ts) 和同目录各语言；别名用 [Bundle.ts](/src/platform/Bundle.ts#addAlias)。
- 存档：受影响。新编号 `items.weapon.enchantments.Slowness`，旧编号 `items.weapon.enchantments.Slow` 要登记成别名。
- 固定种子结果：`enchantments`（段落标题里的类名和时长都变）。生成出来带这个附魔的武器在记录里类名变化。取随机数的次数不变。

### 减速法杖

- 1.9.1：减速 `Slow.duration(目标) / 3 + 威力` 回合。
- 1.9.2a：减速 `(威力 + 4) * Slow.durationFactor(目标)` 回合。
- Java：1.9.1 的 [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)；1.9.2a 的 [WandOfSlowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)。
- TypeScript：[WandOfSlowness.ts](/src/logic/items/wands/WandOfSlowness.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 雪崩法杖

- 1.9.1：伤害 `Random.Int(2, 6 + (范围 - 距离) * 2)`，和威力无关；麻痹条件 `Random.Int(2 + 距离) == 0`，时长 `Random.IntRange(2, 6)`。
- 1.9.2a：伤害 `Random.Int(2, (范围 + 4 - 距离) * (威力 + 1))`；麻痹条件 `Random.Int(威力 + 2 + 距离) < 威力 + 1`。时长 `Random.IntRange(3, 5)`。取随机数的次数不变。第三方代码的时长仍是 2 到 6，是漏改，按官方写 3 到 5。
- Java：1.9.1 的 [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)；1.9.2a 的 [WandOfAvalanche.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)。
- TypeScript：[WandOfAvalanche.ts](/src/logic/items/wands/WandOfAvalanche.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 火焰法杖

- 1.9.1：伤害 `Random.Int(1, 8 + 威力 * 威力)`。
- 1.9.2a：伤害 `Random.Int(1, (int)(2 * 威力^1.5) + 6)`。
- Java：1.9.1 的 [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)；1.9.2a 的 [WandOfFirebolt.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)。
- TypeScript：[WandOfFirebolt.ts](/src/logic/items/wands/WandOfFirebolt.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 羊群法杖和绵羊

- 1.9.1：召唤 `威力 + 2` 只，存在 `威力 + 3` 回合（另加随机的不到 2 回合）。羊不挡视线。羊的图消失前停在第 0 帧。
- 1.9.2a：召唤 `(威力 + 5) / 2` 只（整数除法），存在 `威力 + 4` 回合。羊挡视线：`Char` 增加字段 `losBlocking`（第三方代码里叫 `blocking`，行为相同），只有羊置为真；算视野时先复制关卡的挡视线表，再把挡视线的角色所在格标上；召唤完和每只羊消失时重新观察。羊消失时要先从本层移除（父类的 `destroy`）再观察，次序反过来那一格还是挡着的。挡视线只影响视野：弹道、寒冰药剂、净化药剂、冰冠花仍读关卡自己的表，不受羊影响，所以不能把羊写进 `LevelGrid.losBlocking`。羊的图总是面朝英雄，消失时冒 4 个羊毛粒子（看得见时），死亡动画用第 4 帧，新的 `sheep.png` 从 64×16 变成 128×16，第 4 帧起全透明；前 4 帧是旧图左右翻过来的。说明里的 `magcially` 改为 `magically`。
- Java：1.9.1 的 [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,Sheep,act,description)、[SheepSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite)、[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)；1.9.2a 的 [WandOfFlock.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,destroy,description)、[Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#blocking)、[ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)、[SheepSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite,die,update)。
- TypeScript：[WandOfFlock.ts](/src/logic/items/wands/WandOfFlock.ts)、[Char.ts](/src/logic/actors/Char.ts)、[ShadowCaster.ts](/src/logic/mechanics/ShadowCaster.ts#castShadow)（它直接读 `LevelGrid.losBlocking`，要改成读合并后的表）、[Level.ts](/src/logic/levels/Level.ts#updateFieldOfView)、[mob-specs.ts](/src/render/sprites/mob-specs.ts)、[mob-sprites.ts](/src/render/sprites/mob-sprites.ts#SheepSprite)、[en.ts](/src/logic/items/wands/i18n/en.ts)；图 `sheep.png` 和它在 [licenses.md](/docs/licenses.md) 里的校验值。
- 存档：格式不变。`losBlocking` 由类决定，不用存。
- 固定种子结果：`wands`；场上有羊时的视野。

### 法杖合并

- 1.9.1：没有这个功能。
- 1.9.2a：身上同一种法杖不止一根时（装备着的和包里的都算），动作里多一个 `MERGE`，加在动作列表的最后（魔弹法杖的 `DISENCHANT` 在它后面，因为子类在父类返回之后才加）。执行时先把这根从身上拿走，让玩家从同一种法杖里选一根。选中以后：放 `SND_EVOKE` 和升级特效，调 `evoke(curUser)`（只在英雄身上放 5 个 `Speck.EVOKE` 光点，不播放施法动画，和分解魔弹法杖时一样）；目标等级取两根里较高的；两项「已鉴定」取两根都已知时才为真；目标再升 1 级；记一条日志，`%s` 是升级以后的 `wand.toString()`，带「+等级」（分解魔弹那句用的是 `name()`，不能照抄）；花 2 回合；核对物品等级徽章。没选时把这根放回原处。如果拿走的是装备着的那根，合并后武器槽空着。分解魔弹法杖用的 `disenchantEquipped` 字段从 `WandOfMagicMissile` 挪到 `Wand`。消耗的是点了 `MERGE` 的那根，留下并升级的是在窗口里选中的那根。消耗掉的那根剩下的充能不会并过去，留下的那根只按平常升级多 1 点。
- Java：[Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE,TIME_TO_MERGE,TXT_MERGED,TXT_SELECT_WAND,disenchantEquipped,mergeItemSelector,Wand,actions,doMerge,execute)、[Belongings.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItems)、[WandOfMagicMissile.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute)；1.9.1 的 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions,execute)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#disenchantEquipped,execute,itemSelector)。
- TypeScript：[Wand.ts](/src/logic/items/wands/Wand.ts)、[WandOfMagicMissile.ts](/src/logic/items/wands/WandOfMagicMissile.ts)（选物品、放回原处的写法可以照用）、[Belongings.ts](/src/logic/actors/hero/Belongings.ts)、[action-label.ts](/src/ui/action-label.ts)、[en.ts](/src/ui/i18n/en.ts)、[en.ts](/src/logic/items/wands/i18n/en.ts)。只让选同一种法杖靠[背包选物品](#背包选物品)里的改动。
- 存档：没有新字段。官方在提问之前就把点了 `MERGE` 的法杖拿走，提问期间存档的话存档里没有它（1.9.1 分解魔弹也是这样）。做 ① 时要确认本项目提问期间会不会存档。
- 固定种子结果：没有现成的场面会变。要新加一个合并的场面。

## 变装和嬗变之井

### 变装状态

- 1.9.1：没有这个状态。
- 1.9.2a：新状态 `Disguise`，持续 100 回合，只改外观。存 `costume`（一个职业）。抽装扮时在四个职业里反复抽，直到既不是英雄自己的职业、也不是当前装扮。挂上和解除时各冒 6 个羊毛粒子（`Speck.WOOL`）；解除后英雄换回原样。只有英雄按装扮的职业取图，护甲档次照旧；镜像仍按英雄自己的职业取图；状态栏头像不变。状态图标是 32 号：`buffs.png` 只多了这一格；`large_buffs.png` 从 256×32 改成 128×128，也就是每行从 16 格变成 8 格，原有图标的编号和画面不变。
- Java：[Disguise.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Disguise.java#Disguise,COSTUME,DURATION,costume,choose,storeInBundle,restoreFromBundle,attachTo,detach,icon,toString)、[HeroSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateTexture,HeroSprite)、[BuffIndicator.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#DISGUISE)。
- TypeScript：新建 `src/logic/actors/buffs/Disguise.ts`，登记在 [actors-buffs.ts](/src/logic/register/actors-buffs.ts)；[BuffIcon.ts](/src/content/BuffIcon.ts)；英雄换图要经过 [CharSprite.ts](/src/logic/actors/CharSprite.ts)、[GameEvent.ts](/src/logic/GameEvent.ts)、[handle-event.ts](/src/render/scenes/handle-event.ts)、[HeroSprite.ts](/src/render/sprites/HeroSprite.ts)，读档和换层时 [GameScene.ts](/src/render/scenes/GameScene.ts) 建英雄精灵也要按装扮取图（建镜像精灵的地方不按装扮，两者共用建精灵的代码时要分开）；[en.ts](/src/logic/actors/buffs/i18n/en.ts)；图 `buffs.png`、`large_buffs.png` 和它们在 [licenses.md](/docs/licenses.md) 里的校验值；[sheets.ts](/src/content/sheets.ts) 里大图标那张的尺寸改为 `[128, 128]`。[info-layout.ts](/src/ui/windows/info-layout.ts#largeBuffRect) 不用改：它写的 16 是一个图标的边长（像素），每行几个按图宽算出来。[info-layout.test.ts](/src/ui/windows/info-layout.test.ts) 里的坐标跟着改。
- 存档：受影响。新编号 `actors.buffs.Disguise`，带字段 `costume`。
- 固定种子结果：只有喝过嬗变之井以后才有。

### 喝嬗变之井

- 1.9.1：英雄走到井上没有反应，井只对扔进去的物品起作用。
- 1.9.2a：英雄走到井上会喝：放 `SND_DRINK`，挂 `Disguise` 100 回合（已经有时时长累加、换一个装扮、换图；这时 `attachTo` 不再执行，没有羊毛粒子），打断英雄当前的动作，记一条日志，从日志簿里删掉这口井，井用掉。
- Java：1.9.1 的 [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect,affectHero)；1.9.2a 的 [WaterOfTransmutation.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#TXT_PROCCED,affectHero)。
- TypeScript：[WaterOfTransmutation.ts](/src/logic/actors/blobs/WaterOfTransmutation.ts)、[WellWater.ts](/src/logic/actors/blobs/WellWater.ts)、[en.ts](/src/logic/actors/blobs/i18n/en.ts)。
- 存档：井用掉以后和扔物品用掉一样。
- 固定种子结果：`turns` 里走到嬗变之井时。`transmutation` 场面只往井里扔物品，不变。

### 换图时画出整张职业图

官方 1.9.2a 换装扮和换回原样时，有时会有一小段时间把整张职业图画在英雄的位置上；走上井喝水的那一步看不到。本项目照原版移植，也是这样；改不改见[原版行为的问题汇总](original-behavior-issues.md)的 C34。

调用链：

1. [Disguise.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Disguise.java#detach)（喝井时是 [WaterOfTransmutation.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectHero)）调用 [HeroSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateTexture)。
2. `updateTexture` 先换贴图。引擎换贴图时把取图范围设成整张图：[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#texture)。整张职业图是 256×128 像素，一帧是 12×15。
3. 接着 `updateArmor` 按护甲重新建各个动画对象，但不播放任何一个。
4. 画面要等到调用 `play`（例如英雄回到等待输入时的 `idle`），或者当前动画换到下一帧，才重新取一帧：[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#play,updateAnimation)。
5. 镜头跟着英雄精灵的中心：[Camera.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Camera.java#update,focusOn)。整张图的中心比一帧的中心偏右 122、偏下 56.5 个游戏像素，镜头跟着跳过去再跳回来。

什么时候看得到，取决于换图以后多久有下一次取帧：

- 走路途中：下一次取帧是跑动动画换帧，每帧 0.05 秒。
- 休息中到期：休息期间不调用 `idle`，下一次取帧是站立动画换帧，每帧 1 秒。
- 麻痹或冰冻着到期：动画停着（[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add)），要等状态解除、动画重新走起来，或者英雄回到等待输入。
- 原地等一回合到期：同一帧里就调用了 `idle`，看不到。
- 走上井喝水：`Hero.getCloser` 先 `move(step)`（喝井、换图、重建动画），紧接着 `sprite.move` 播放新建的跑动动画，`MovieClip.play` 马上重新取帧，看不到。

改法：`updateTexture` 末尾按当前动画的当前帧重新取一次帧。

## 狂战士、献祭之火、镜像和灭绝卷轴

### 狂战士攻击速度

- 1.9.1：攻击耗时只看手里的武器，空手是 1。
- 1.9.2a：子职业是狂战士、八个邻格里的角色多于 1 个时（任何角色都算），耗时乘 `1 - 个数 / 16`。子职业说明前面加一句。
- Java：1.9.1 的 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)；1.9.2a 的 [Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)、[HeroSubClass.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#BERSERKER)。
- TypeScript：[Hero.ts](/src/logic/actors/hero/Hero.ts#attackDelay)、[en.ts](/src/logic/actors/hero/i18n/en.ts)。
- 存档：不变。
- 固定种子结果：`berserker` 场面只有一只怪，结果不变，要加一段两只以上怪贴身的。

### 献祭之火

- 1.9.1：火只给踩在上面的角色打标记。
- 1.9.2a：火每次演化时，让本层除了踩在火上那一个以外的所有怪朝火走来（`beckon`）。这个循环写在「火上有角色」的判断里面，只有角色站在火上时才召怪。第三方代码把它写在判断外面，是错的。带标记的英雄攻击时，把目标也标记 5 回合；这是 `attackProc` 的第一步，在武器的 `proc` 之前，放到后面的话被附魔当场打死的目标就不算献祭。火的粒子多了随机的水平速度。
- Java：1.9.1 的 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve,Marked)、[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#beckon)；1.9.2a 的 [SacrificialFire.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve)、[Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc)、[SacrificialParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java#reset)。
- TypeScript：[SacrificialFire.ts](/src/logic/actors/blobs/SacrificialFire.ts)、[Hero.ts](/src/logic/actors/hero/Hero.ts#attackProc)、[SacrificialParticle.ts](/src/render/effects/particles/SacrificialParticle.ts)（水平速度用画面的随机数）。
- 官方的写法：

  ```java
  off[pos] = volume = cur[pos];
  Char ch = Actor.findChar( pos );
  if (ch != null) {
  	// 1.9.1 原有的：看得见且还没有标记时放粒子和声音，然后标记
  	Buff.prolong( ch, Marked.class, Marked.DURATION );
  	for (Mob mob : Dungeon.level.mobs) {
  		if (mob != ch) mob.beckon( pos );
  	}
  }
  // 之后是原有的：看得见时记进日志簿
  ```

- 存档：不变。
- 固定种子结果：`sacrifice`；`turns` 和 `halls-floors` 里有角色站上献祭之火以后。

### 镜像卷轴

- 1.9.1：每个镜像用传送法杖的 `appear` 出现在英雄旁边。
- 1.9.2a：镜像直接放到目标格，朝向和英雄一致，再加一个 `Mirroring`：从英雄的格子滑到目标格，同时从透明渐渐显出来，开始时放传送的声音和光点。几个镜像是一个接一个滑出来的：每个 `Mirroring` 占住行动次序 0.15 秒，各放一次声音，还没轮到的镜像是全透明的。`WandOfBlink.appear` 本身没有改，复制刻印（`Multiplicity`）召出的镜像仍用它，没有滑动效果。
- Java：1.9.1 的 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead)、[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear)、[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act,Effect)；1.9.2a 的 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead,Mirroring,effect,Effect,update)、[Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#sprite,act,effect,delay)。
- TypeScript：[ScrollOfMirrorImage.ts](/src/logic/items/scrolls/ScrollOfMirrorImage.ts)、[Pushing.ts](/src/logic/effects/Pushing.ts)、[Slide.ts](/src/render/effects/Slide.ts)、[CharSprite.ts](/src/render/sprites/CharSprite.ts#slide)。
- 存档：不变。
- 固定种子结果：`mirror-images`（事件变化）。取随机数的次数预计不变。

### 灭绝卷轴

- 1.9.1：读时全屏闪 `0xFF6644`。卷轴放不进卷轴袋，着火时不会被烧掉。
- 1.9.2a：闪光颜色改为 `0x224477`，英雄身上放 30 个新粒子 `WrathParticle`。卷轴袋收它。英雄着火时随机挑到的未装备物品是它时，有一半机会被烧掉（这个类不是 `Scroll` 的子类，所以单独写了条件）。
- Java：1.9.1 的 [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)、[ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)、[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)；1.9.2a 的 [ScrollOfWipeOut.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)、[ScrollHolder.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)、[Burning.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)、[WrathParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/WrathParticle.java#WrathParticle,FACTORY,reset,update)。
- TypeScript：[ScrollOfWipeOut.ts](/src/logic/items/scrolls/ScrollOfWipeOut.ts)、[ScrollHolder.ts](/src/logic/items/bags/ScrollHolder.ts)、[Burning.ts](/src/logic/actors/buffs/Burning.ts)；新建 `src/render/effects/particles/WrathParticle.ts`，接到 [particle-factory.ts](/src/render/effects/particle-factory.ts)。
- 存档：格式不变。旧存档里背包中的灭绝卷轴不会自己挪进卷轴袋。
- 固定种子结果：`wipe-out`（事件变化）。燃烧时只有挑到灭绝卷轴才多取一次随机数。

## 图鉴、背包和小恶魔窗口

### 图鉴

- 1.9.1：认识的种类点开只看说明。
- 1.9.2a：认识、而且身上有这种物品时，图标左上角写第一叠的数量；点开的是这件物品的物品窗口（带动作按钮，执行动作后图鉴也关掉）。身上没有时和以前一样。
- 网页版和官方不同的一处：英雄没准备好时（走远路、长时间休息），从图鉴打开的物品窗口点动作按钮不起作用，两个窗口都留着；官方会直接执行。原因是网页版的玩家操作在英雄没准备好时不做事，见 [GameInput](/docs/research/logic-to-view-calls.md#两边各实现什么)。
- Java：1.9.1 的 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem,createChildren,layout,onClick)、[WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)；1.9.2a 的 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem,topLeft,createChildren,layout,onClick)、[WndItem.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)（参数类型从 `WndBag` 放宽到 `Window`）。
- TypeScript：[windows.ts](/src/logic/queries/windows.ts#catalogue)、[WndCatalogus.tsx](/src/ui/windows/WndCatalogus.tsx)、[info-windows.ts](/src/ui/info-windows.ts)、[WndItem.tsx](/src/ui/windows/WndItem.tsx)、[game-session.ts](/src/ui/game-session.ts)。
- 存档：不变。
- 固定种子结果：没有。

### 背包选物品

- 1.9.1：选法杖时打开上次看的包或背包，任何法杖都能选。
- 1.9.2a：选法杖时有法杖套就打开法杖套，没有就打开背包。静态字段 `wandClass` 限定只能选哪一种：合并时设成这根法杖的类，分解魔弹时设成空。
- Java：1.9.1 的 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem)、[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastBag,seedPouch,placeItems)；1.9.2a 的 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem)、[WndBag.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndBag.java#wandClass,wandHolster,item)。
- TypeScript：[questions.ts](/src/logic/questions.ts)（问题里带上限定的类，代替静态字段）、[bag-mode.ts](/src/logic/items/bag-mode.ts#isSelectable)、[item-view.ts](/src/logic/queries/item-view.ts)、[game-session.ts](/src/ui/game-session.ts)。
- 存档：不变。
- 固定种子结果：分解魔弹的提问内容如果多了字段，记录提问的比对会变。

### 小恶魔窗口

- 1.9.1：自己的窗口，标题是代币的图和名字，一个按钮；领奖时拿走全部代币。
- 1.9.2a：改成任务窗口 `WndQuest` 的子类，标题换成小恶魔的图和名字，正文和按钮文字不变。改用任务窗口以后，横屏时窗口宽 144，不再固定 120。领奖时只拿走一个代币（官方调用的是 `detach`），其余留在背包里。这和 1.9.1 不同，很可能是作者的失误，但移植不改行为，按官方写只拿走一个。第三方代码在后面的提交 `cfaa4d4` 里自己改回了拿走全部，钉住的提交里是改回后的写法，不要照它。
- Java：1.9.1 的 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,takeReward)；1.9.2a 的 [WndImp.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,imp,tokens,onSelect)。
- TypeScript：[Imp.ts](/src/logic/actors/mobs/npcs/Imp.ts#offerReward,takeReward)（`takeReward` 里的 `detachAll` 改为 `detach`）、[WndDialog.tsx](/src/ui/windows/WndDialog.tsx)。
- 存档：不变。
- 固定种子结果：`imp-quest`（提问内容变化）。

## 换图和恶魔大厅的墙面

### 图片和水面

- 安装包的 `assets/` 里只有 9 张图和 1.9.1 不同，像素和第三方提交 `b9d5bb8` 里的图逐个一致。这一条管其中 6 张，另外三张 `sheep.png`、`buffs.png`、`large_buffs.png` 归在用到它们的条目里。
- `items.png`：只有颜色有细小调整，尺寸、格子和透明度不变。
- 五张地砖图从 256×64 变成 256×128。下半部分大多是上半部分的另一种画法，见[下一条](#地砖的第二套画法)。上半部分也有改动：五张图的 34、46 和 48 到 63 号都变了，另外各有几格重画。
- 48 到 63 号是盖在水面上的水边图块。原来全透明的像素现在盖一层半透明的地面：`tiles0`、`tiles1`、`tiles3` 的不透明度是 20%（alpha 51），`tiles2`、`tiles4` 是 30%（alpha 77）。原来半透明的像素也变得更不透明（例如 128 变成 153）。
- 画的次序和混合方式不用改：水面、涟漪、地砖依次叠上去，1.9.1 就是按透明度混合的（本项目见 [GameScene.ts](/src/render/scenes/GameScene.ts) 和 [gpu.ts](/src/render/webgl2/gpu.ts)）。看得见的变化是水面和涟漪整体被盖暗一层。
- 水面每秒向上滚的像素从 5 个改为 4 个。
- Java：1.9.1 的 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)；1.9.2a 的 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)。
- TypeScript：[GameScene.ts](/src/render/scenes/GameScene.ts)（水面速度）、[sheets.ts](/src/content/sheets.ts)（五张地砖图的尺寸改为 `[256, 128]`）；图片在 `assets/original/pixel-dungeon/`，校验值在 [licenses.md](/docs/licenses.md)。
- 存档：不变。
- 固定种子结果：没有。

### 地砖的第二套画法

第三方代码完全没有这段逻辑（只换了图），照下面的伪代码写。

- 1.9.1：地图上每格画的图块编号就是地形值。
- 1.9.2a：引擎的 `Tilemap` 画每一格时改用 `getTile(pos)` 取编号；`DungeonTilemap` 覆盖它，按格子的位置加 0 或 64。图块表每行 16 格，加 64 就是往下 4 行，即新图的下半部分。

  ```java
  // com.watabou.noosa.Tilemap
  protected int getTile( int pos ) { return data[pos]; }
  // updateVertices() 里原来的 tileset.get( data[pos++] ) 改成
  RectF uv = tileset.get( getTile( pos++ ) );

  // com.watabou.pixeldungeon.DungeonTilemap
  protected static final char[] PT = new char[1024];   // 下表 # 的位置是 64，其余是 0
  @Override
  protected int getTile( int pos ) { return data[pos] + PT[pos]; }
  ```

- `PT` 是写死在代码里的常量表，不是随机生成的，不进存档；所有层、所有局里同一个位置都用同一套。所有地形值都照样加，包括水边图块。`Level.map`、规则和随机数都不受影响。
- 单独取一张地砖图的 `DungeonTilemap.tile(int)` 不加 `PT`。官方只有两处用它：发现暗门、暗陷阱时旧图块淡出（`discover`），和查看格子的窗口（`WndInfoCell`）。这两处保持原样，总是用上半部分。本项目里对应 `discover` 和 [describe-cell.ts](/src/logic/queries/describe-cell.ts) 给窗口的地形值，都不用改。
- `PT` 全表，共 514 个 64。每行是一行地图：左边是 y，接着第一个字符是 x=0，`#` 表示 64，`.` 表示 0；最后是同一行写成 32 位数的值，第 x 位对应 x。

  ```
  0  #.#.#....##.#.########....####.#  0xbc3fd615
   1  .###.#...#.##.....#...####...##.  0x63c41a2e
   2  .#.###.#.###...#..#..#.#..#..#..  0x24a48eba
   3  ###..###.##..###..#.#.##..#.##..  0x34d4e6e7
   4  ...#.#.#.#.#..#..#.###.....#.#.#  0xa83a4aa8
   5  ..#.#..##.#..#....#.#...######..  0x3f142594
   6  #.#####.######..####.##..####.##  0xde6f3f7d
   7  #####.###..###..#.#.###.#.##.#.#  0xad7539df
   8  ##..######.......##..#..#.#.#.##  0xd52603f3
   9  ###.##....##.###......##.#######  0xfec0ec37
  10  ...#.############.##.........#.#  0xa00dffe8
  11  #.##..#..##.##..##.#...#...#.##.  0x688b364d
  12  .....#.###...#..###..#.###..#..#  0x93a723a0
  13  #...#..###..#.##.##........#.###  0xe806d391
  14  .....##.##...#.#.#.#..######.#.#  0xafcaa360
  15  ........#...#......####.#.###.#.  0x5d781100
  16  .######..#...####.###.###.##..##  0xcddde27e
  17  ..##....##.#...#....###..#..#...  0x12708b0c
  18  ##.###...#.##..####..#..#.#.##.#  0xb5279a3b
  19  .#.......#.##..######.#######.##  0xdfdf9a02
  20  #.##.###..#..###.#.#..#.##.##..#  0x9b4ae4ed
  21  #..##.###.###...##.###..###.#...  0x173b1dd9
  22  ..####.#.#.##...#.##.##..##.#...  0x166d1abc
  23  ..####..###..#...##....#........  0x0086273c
  24  ###..###...##..######.#.#....###  0xe15f98e7
  25  .....#...#..###...#...###.###...  0x1dc47220
  26  .....##..##.....#.###.#..#....##  0xc25d0660
  27  .#.#.#.#...##....#...###...##..#  0x98e218aa
  28  .#...##..##.####.###.###.#...#..  0x22eef662
  29  ..#...#.#.########.#####.######.  0x7efbfd44
  30  ...###.#.....##..#....##.#..#...  0x12c260b8
  31  .###.##.###..##...#.#..##.###...  0x1d94676e
  ```

- Java：1.9.1 的 [Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#updateVertices)、[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap,discover,tile)、[WndInfoCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoCell.java#WndInfoCell)。
- TypeScript：[Tilemap.ts](/src/render/noosa/Tilemap.ts#updateVertices)（加 `getTile`）、[DungeonTilemap.ts](/src/render/DungeonTilemap.ts)（覆盖它，放 `PT`）。
- 存档：不变。
- 固定种子结果：没有。

### 恶魔大厅的墙面装饰

- 1.9.1：普通墙有二十分之一的机会变成装饰墙。
- 1.9.2a：改为四分之一。条件里「左边和上边不是装饰墙」短路在前，装饰墙变多以后取随机数的次数会减少。
- Java：1.9.1 的 [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate)；1.9.2a 的 [HallsLevel.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate)。
- TypeScript：[HallsLevel.ts](/src/logic/levels/HallsLevel.ts#decorate)。装饰墙只是静态图块，变多不增加粒子：火星只加在水（冷熔岩）上，见 [level-decorations.ts](/src/render/effects/level-decorations.ts)。
- 存档：已经生成的层不变。
- 固定种子结果：`levels` 和 `halls-floors` 从第 22 层起。

### 特殊房间的初始次序

- 1.9.1：`ARMORY, WEAK_FLOOR, MAGIC_WELL, CRYPT, …`。
- 1.9.2a：`MAGIC_WELL, ARMORY, WEAK_FLOOR, CRYPT, …`，后面不变。第三方代码写成 `MAGIC_WELL, WEAK_FLOOR, ARMORY`，是错的。开新局时这张表会打乱，打乱取随机数的次数不变，但结果跟着初始次序变。
- Java：1.9.1 的 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS,shuffleTypes)；1.9.2a 的 [Room.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS)。
- TypeScript：[Room.ts](/src/logic/levels/Room.ts) 里的 `INITIAL_SPECIALS`。
- 存档：存档里存着打乱后的次序，旧局照旧。
- 固定种子结果：`levels`、`turns`、`imp-quest`、`halls-floors`。摆场面的比对现在先正常生成第 1 层、不重置随机数，所以它们的随机数序列也会跟着变；先让 `arena` 在摆好房间后重置随机数，这些场面就不受影响。

## 不用移植的差异

- 捐赠按钮和捐赠窗口（`DonationButton`、`WndDonated`）、应用内购买（`IAP`）、谷歌游戏服务的连接和徽章云同步（`PixelDungeon`、`Badges`、`WndSettings` 里的部分）：不移植，因为只与安卓平台和谷歌服务有关。徽章的获得条件没有改。只在这些地方出现的句子也不用进词条。
- [Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#act,effect) 把建 `Effect` 抽成方法是为了让 `Mirroring` 覆盖；它多判断的 `sprite.parent != null` 官方也有，影响所有击退效果，归 ③。
- [ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#losBlocking) 预分配数组：复制后再改，不污染关卡的表。移植时只要保证结果一样。
- [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem) 从静态内部类改成内部类。
- 第三方代码里换引擎、反编译带来的写法差异，例如 [DungeonTilemap.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/DungeonTilemap.java) 多的 `import java.util.Arrays`。

## 新增和改动的英文

中文按[译文和译名](../architecture/i18n.md#译文和译名)取。在 Shattered、Easier Sprouted、Remixed Dungeon 里按英文搜过，没有列出译名的就是没有找到现成的，要自己译并登记原因。

| 英文 | 词条键 | 现成中文 |
|---|---|---|
| `The more enemies surround the _Berserker_, the faster he performs his attacks. ` 接原有的 `When severely wounded, …` | `HeroSubClass.berserkerDesc`（[en.ts](/src/logic/actors/hero/i18n/en.ts)） | 后半句沿用现有的，前半句自己译 |
| `This is a magic sheep. … until it magically fades away, …` | `WandOfFlock.sheepInfo`（[en.ts](/src/logic/items/wands/i18n/en.ts)） | Shattered 的 `actors.mobs.npcs.sheep.desc` 和这句英文一字相同：`这是一只魔法绵羊。为什么叫它魔法绵羊？因为你杀不死它。它只会站在那里直到它消失，它会做的事情只有边反刍边对你翻白眼。` 出处要从 Easier Sprouted 换成它 |
| `As you take a sip, you feel something changes in you.` | `WaterOfTransmutation.procced`（[en.ts](/src/logic/actors/blobs/i18n/en.ts)） | 开头可以照 `WaterOfHealth.procced` 的译法 |
| `Disguised as a warrior` | `Disguise.warrior`（[en.ts](/src/logic/actors/buffs/i18n/en.ts)） | 职业名用现有的 |
| `Disguised as a mage` | `Disguise.mage`（同上） | 同上 |
| `Disguised as a rogue` | `Disguise.rogue`（同上） | 同上 |
| `Disguised as a huntress` | `Disguise.huntress`（同上） | 同上 |
| `MERGE` | `ActionLabel.merge`（[en.ts](/src/ui/i18n/en.ts)） | 无 |
| `you merged two your wands to create one %s` | `Wand.merged`（[en.ts](/src/logic/items/wands/i18n/en.ts)） | 无。语法不通，英文照原样 |
| `Select a wand to merge` | `Wand.selectToMerge`（同上） | 无。Remixed Dungeon 的 `WandOfMagicMissile_SelectWand`（`Select a wand to upgrade`）句式相同，可以参照 |
| `chilling %s` | `Slow.name` 改为 `Slowness.name`（[en.ts](/src/logic/items/weapon/enchantments/i18n/en.ts)） | 沿用现有的 |

表里新建的键名是建议。每一条都要在全部语言里补齐，数目见[语言表](../architecture/i18n.md#语言表)。

## 分工和先后

下面是每组要改的文件。源码省略了开头的 `src/`，图片在 `assets/original/pixel-dungeon/`。和源文件放在一起的测试文件归同一组。词条目录指目录里所有语言的文件和出处文件。

| 组 | 要改的文件 |
|---|---|
| ① 减速、法杖平衡与合并 | `logic/actors/Char.ts`、`logic/actors/buffs/Buff.ts`、`logic/actors/buffs/Slow.ts`；`logic/items/weapon/enchantments/` 下的 `Slow.ts`（改名 `Slowness.ts`）和 `i18n/`；`logic/register/items-weapon-enchantments.ts`、`content/enchantments.ts`；`logic/items/wands/` 下的 `Wand.ts`、`WandOfSlowness.ts`、`WandOfAvalanche.ts`、`WandOfFirebolt.ts`、`WandOfFlock.ts`、`WandOfMagicMissile.ts` 和 `i18n/`；`logic/actors/hero/Belongings.ts`、`logic/mechanics/ShadowCaster.ts`、`logic/levels/Level.ts`、`render/sprites/mob-specs.ts`、`render/sprites/mob-sprites.ts`、`ui/action-label.ts`、`ui/i18n/`；图 `sheep.png` |
| ② 变装、嬗变之井 | 新建 `logic/actors/buffs/Disguise.ts`；`logic/register/actors-buffs.ts`、`content/BuffIcon.ts`、`logic/actors/buffs/i18n/`；`logic/actors/blobs/` 下的 `WaterOfTransmutation.ts`、`WellWater.ts` 和 `i18n/`；`logic/actors/CharSprite.ts`、`logic/GameEvent.ts`、`render/scenes/handle-event.ts`、`render/sprites/HeroSprite.ts`、`render/scenes/GameScene.ts`、`content/sheets.ts`、`ui/windows/info-layout.ts`；图 `buffs.png`、`large_buffs.png` |
| ③ 狂战士、献祭之火、镜像和灭绝卷轴 | `logic/actors/hero/Hero.ts`、`logic/actors/hero/i18n/`、`logic/actors/blobs/SacrificialFire.ts`、`render/effects/particles/SacrificialParticle.ts`、`logic/items/scrolls/ScrollOfMirrorImage.ts`、`logic/effects/Pushing.ts`、`render/effects/Slide.ts`、`render/sprites/CharSprite.ts`、`logic/actors/CharSprite.ts`、`logic/GameEvent.ts`、`render/scenes/handle-event.ts`、`logic/items/scrolls/ScrollOfWipeOut.ts`、`logic/items/bags/ScrollHolder.ts`、`logic/actors/buffs/Burning.ts`；新建 `render/effects/particles/WrathParticle.ts`，接到 `render/effects/particle-factory.ts` |
| ④ 图鉴、背包、小恶魔窗口 | `logic/queries/windows.ts`、`logic/queries/item-view.ts`、`ui/windows/WndCatalogus.tsx`、`ui/info-windows.ts`、`ui/windows/WndItem.tsx`、`ui/game-session.ts`、`logic/questions.ts`、`logic/items/bag-mode.ts`、`logic/actors/mobs/npcs/Imp.ts`、`ui/windows/WndDialog.tsx` |
| ⑤ 换图、地砖第二套画法、恶魔大厅的墙面、房间次序 | `render/noosa/Tilemap.ts`、`render/DungeonTilemap.ts`、`render/scenes/GameScene.ts`、`content/sheets.ts`、`logic/levels/HallsLevel.ts`、`logic/levels/Room.ts`；图 `items.png`、`tiles0.png` 到 `tiles4.png` |

每张换掉的图，换图的那一组同时改 [licenses.md](/docs/licenses.md) 里它那一行校验值，否则素材的校验测试不通过。

两组都要改的文件：

- `logic/actors/CharSprite.ts`、`logic/GameEvent.ts`、`render/scenes/handle-event.ts`：②（换装扮的图）和 ③（镜像渐显、新粒子）。
- `content/sheets.ts` 和它的测试：② 改大图标那张的尺寸，⑤ 改五张地砖图的尺寸。
- `render/scenes/GameScene.ts`：② 改建英雄精灵的地方，⑤ 改水面速度。
- `logic/questions.ts`、`ui/game-session.ts`、`logic/items/bag-mode.ts`：④ 改，① 的法杖合并要用。
- `Char.ts`、`Hero.ts`、`Belongings.ts` 各只有一组改。
- 固定种子比对存下的结果：①②③⑤ 和 ④ 的小恶魔都可能改。同时改会冲突，每组合入后由合入的人重新生成。
- `pnpm run i18n` 读全部词条目录：各组改的目录不重叠。

先后：

- 所有组之前：固定种子比对合入并记下 1.9.1 的结果；让 `arena` 重置随机数；按[版本对应关系怎样继续成立](#版本对应关系怎样继续成立)改好词条核对，否则新英文过不了检查；改好 `licenses.md` 和素材说明里「和 1.9.1 提交逐字节相同」的说法，各组以后只改自己那几行校验值。
- ④ 的背包选物品在 ① 的法杖合并之前。可以单独先做这一小项。
- ② 和 ③ 不互相依赖，但同改三个文件，后合的一组变基解决。
- ⑤ 里改关卡生成的两项（墙面装饰、特殊房间次序）放在最后合入：之前各组合入时 `levels` 应当完全不变，容易确认没改错。⑤ 的换图和第二套画法不依赖别组。

## 存疑的地方

- 机械比较查不出哪些改动：已查清，没有漏掉的改动。[compare.py](/scripts/apk/compare.py) 查不出同一个方法里两个数字对调、0 和 1 这类常见常量互换、相等与不等的方向、布尔取反等。复核时另写了一套比对程序（没有入库）：解析 1.9.1 的源码和官方的字节码，把每个方法化成执行步骤和分支，两边从头同步走遍每条路径，比较方法调用和参数、字段和数组的写入、局部变量的赋值、判断的两边和方向、`switch` 分支、返回值和异常处理；另外比较全部字段、常量值、父类、接口和修饰符。覆盖 `classes.dex` 里 949 个 `com.watabou` 类（游戏和引擎）。把本文要移植的改动照着改进 1.9.1 源码的副本以后再比，这些改动涉及的方法全部一致；剩下的出入属于谷歌服务和内购，或者逐行读过、和 1.9.1 一致。
- 那套比对程序可靠到什么程度：随机改动源码 530 处，发现 523 处。没发现的 7 处里，3 处改的是常量定义，由字段比较覆盖；4 处不影响结果（2 处对调了数值相等的参数，2 处对调的两句里有一句只是把字段读进局部变量）。它仍然看不出只读字段的那一步相对于前后调用的次序，以及浮点数百万分之一以内的差别。谷歌服务、内购、捐赠窗口的细节和 `com.watabou` 以外的类没有查。
- 地砖图的改动只按像素比较过，没有逐格看画的是什么。移植以后要在画面上看一遍五个区域。

## 版本对应关系怎样继续成立

这一节是建议，还没有实施。

现状：引用核对、`porting status`、词条的英文核对都以 [upstream.lock.json](/upstream.lock.json) 里 `original/pixel-dungeon` 钉住的 1.9.1 提交为准；页面上的版本号取它的 `version`。官方没有 1.9.2a 源码，这个提交不能换。

最小改法：

- `original/pixel-dungeon` 的提交和 `version` 不动，另加字段 `ported`，值是 `1.9.2a`。[game-info.ts](/src/content/game-info.ts)、[version.ui.test.tsx](/src/ui/pages/version.ui.test.tsx) 和 [check-subpath.ts](/scripts/check-subpath.ts) 改读 `ported`。[upstream.ts](/scripts/lib/porting/upstream.ts#lockProblems) 不拒绝多出来的字段。
- 源文件开头的「对应」继续指 1.9.1 的成员。1.9.2a 新增的类（`Disguise`、`Slowness`、`WrathParticle`）在 1.9.1 里没有对应的 Java，只写下面说的另一种行。1.9.2a 改过或新增的部分另写一行，不以「对应」「覆盖：」开头，例如「1.9.2a 的改动见 …」，链接指到 `pd.ignore/pixel-dungeon-gdx`。引用核对照样检查链接；`porting status` 不把它当声明。「对应」里直接写第三方仓库的链接会让 `porting status` 报「清单里没有这个文件」，因为[清单只收原版仓库](../porting/README.md#清单里有什么)。
- 代价：`porting status` 的数字仍然只说明 1.9.1 的成员移植了多少，不说明 1.9.2a 的改动做没做；后者靠本文的条目和测试核对。
- 词条核对（[tables.ts](/scripts/lib/i18n/tables.ts#javaMismatches)）只读原版目录。出处的文件名加一种写法（例如前缀 `gdx:`）指到第三方仓库的同名类，改过的两句（狂战士说明、绵羊说明）和新增的句子都用它；这些句子第三方代码和官方安装包一致。
- `upstream.lock.json` 里 `pixel-dungeon-gdx` 的 `note` 现在写着只用来对照，要改成：1.9.2a 部分的参考代码，依据是官方安装包。
- 换掉的图放在原来的 `assets/original/pixel-dungeon/`，[素材说明](/assets/README.md)和 [licenses.md](/docs/licenses.md) 写明这 9 个文件取自 `Pixel_Dungeon-1.9.2a.apk`（连同上面的 SHA-256）和各自的新校验值，其余文件仍和 1.9.1 提交逐字节相同。
- 写着 1.9.1 的说明一起改：两份 README、[releasing.md](../operations/releasing.md)、[roadmap.md](../roadmap.md)。
