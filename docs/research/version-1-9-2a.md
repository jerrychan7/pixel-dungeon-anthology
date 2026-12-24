# 原版从 1.9.1 到 1.9.2a 改了什么

本项目要把已经移植的原版从 1.9.1 直接升到 1.9.2a，不同时保留两套。本文列出要改的地方、每处对应哪些代码、怎样分工。

## 来源和可信程度

- 官方 1.9.1 的源码在 `pd.ignore/original/pixel-dungeon`。官方没有公开 1.9.2a 的源码。
- 1.9.2a 的内容取自第三方的 libGDX 移植 `pd.ignore/pixel-dungeon-gdx`（钉住的提交见 [upstream.lock.json](/upstream.lock.json)）。版本升级在它的提交 `b9d5bb8`（Bump Pixel Dungeon to 1.9.2a）里：改了 38 个 Java 文件和 9 张图。它很可能来自反编译安装包：有原版没有的冗余写法（例如 `Disguise.choose` 里给 `Random.element` 的结果加强制类型转换、把数组先赋给局部变量 `zArr` 再写）。这是推测。
- 这个提交之前，它改到的那些 Java 文件和官方 1.9.1 相比，只有换成 libGDX 带来的差异，以及它自己加的键盘、鼠标操作。所以这个提交里的游戏行为改动可以看成 1.9.1 到 1.9.2a 的改动。
- 这个提交之后它还有别的提交。其中 `cfaa4d4`（Add html support）把小恶魔交任务时拿走代币的写法又改了一次，见[小恶魔窗口](#小恶魔窗口)。本文链接指向钉住的提交。
- 下面每一条改动都只有第三方代码作依据，每条都标了「待用安装包核对」。核对过的条目把这一行换成官方安装包里看到的内容。

每条里的「固定种子结果」指固定种子比对 `original-baseline.test.ts`（草稿，还没合入）里会变的那一份：`levels` 是逐层生成，`turns` 是按固定办法玩一局，别的名字是摆好场面的比对。

## 减速、法杖平衡与合并

### 减速状态

- 依据：第三方代码，待用安装包核对。
- 1.9.1：带减速时行动的时间固定按两倍算。时长用 `Slow.duration`，自己查元素戒指。
- 1.9.2a：时间倍率是 `1 / (剩余回合 / 5 + 1)`，剩得越多越慢，快结束时接近正常。元素戒指缩短时长的计算抽成 `Buff.durationFactor`，`Slow.duration` 改为调用它。肉类的减速仍用 `Slow.duration`，代码没改，效果随倍率改变。
- Java：1.9.1 的 [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#spend)、[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#duration,DURATION)；1.9.2a 的 [Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#spend)、[Slow.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#timeScale,duration)、[Buff.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Buff.java#durationFactor)；用时长的 [MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#execute)。
- TypeScript：[Char.ts](/src/logic/actors/Char.ts#spend)、[Slow.ts](/src/logic/actors/buffs/Slow.ts)、[Buff.ts](/src/logic/actors/buffs/Buff.ts)。`Buff.ts` 引用元素戒指时注意循环引用。
- 存档：格式不变。读进来的减速按新倍率算。
- 固定种子结果：`slow`；`wands` 和 `enchantments` 里带减速的段落。

### 减速附魔

- 依据：第三方代码，待用安装包核对。
- 1.9.1：类名 `Slow`。触发后减速 `Random.Float(1, 1.5 + 等级)` 回合，不受元素戒指影响。
- 1.9.2a：类名改为 `Slowness`。触发概率不变（`Random.Int(等级 + 4) >= 3`），时长改为 `Random.Float(1, 等级 + 2) * Slow.durationFactor(目标)`。名字和发光不变。旧存档里的旧类名用别名读成新类。附魔抽取表里它仍在原来的位置。
- Java：1.9.1 的 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#proc)；1.9.2a 的 [Slowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slowness.java#Slowness,BLUE,TXT_CHILLING,proc,glowing,name)、[Weapon.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#enchants)、[PixelDungeon.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon:123-126)。
- TypeScript：[Slow.ts](/src/logic/items/weapon/enchantments/Slow.ts)（改名为 `Slowness.ts`）、[items-weapon-enchantments.ts](/src/logic/register/items-weapon-enchantments.ts)、[enchantments.ts](/src/content/enchantments.ts)、[en.ts](/src/logic/items/weapon/enchantments/i18n/en.ts) 和同目录各语言；别名用 [Bundle.ts](/src/platform/Bundle.ts#addAlias)。
- 存档：受影响。新编号 `items.weapon.enchantments.Slowness`，旧编号 `items.weapon.enchantments.Slow` 要登记成别名。
- 固定种子结果：`enchantments`（段落标题里的类名和时长都变）。生成出来带这个附魔的武器在记录里类名变化。取随机数的次数不变。

### 减速法杖

- 依据：第三方代码，待用安装包核对。
- 1.9.1：减速 `Slow.duration(目标) / 3 + 威力` 回合。
- 1.9.2a：减速 `(威力 + 4) * Slow.durationFactor(目标)` 回合。
- Java：1.9.1 的 [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)；1.9.2a 的 [WandOfSlowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)。
- TypeScript：[WandOfSlowness.ts](/src/logic/items/wands/WandOfSlowness.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 雪崩法杖

- 依据：第三方代码，待用安装包核对。
- 1.9.1：伤害 `Random.Int(2, 6 + (范围 - 距离) * 2)`，和威力无关；麻痹条件 `Random.Int(2 + 距离) == 0`。
- 1.9.2a：伤害 `Random.Int(2, (范围 + 4 - 距离) * (威力 + 1))`；麻痹条件 `Random.Int(威力 + 2 + 距离) < 威力 + 1`。取随机数的次数不变。
- Java：1.9.1 的 [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)；1.9.2a 的 [WandOfAvalanche.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap)。
- TypeScript：[WandOfAvalanche.ts](/src/logic/items/wands/WandOfAvalanche.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 火焰法杖

- 依据：第三方代码，待用安装包核对。
- 1.9.1：伤害 `Random.Int(1, 8 + 威力 * 威力)`。
- 1.9.2a：伤害 `Random.Int(1, (int)(2 * 威力^1.5) + 6)`。
- Java：1.9.1 的 [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)；1.9.2a 的 [WandOfFirebolt.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)。
- TypeScript：[WandOfFirebolt.ts](/src/logic/items/wands/WandOfFirebolt.ts)。
- 存档：不变。
- 固定种子结果：`wands`。

### 羊群法杖和绵羊

- 依据：第三方代码，待用安装包核对。
- 1.9.1：召唤 `威力 + 2` 只，存在 `威力 + 3` 回合（另加随机的不到 2 回合）。羊不挡视线。羊的图消失前停在第 0 帧。
- 1.9.2a：召唤 `(威力 + 5) / 2` 只（整数除法），存在 `威力 + 4` 回合。羊挡视线：`Char` 增加字段 `blocking`，只有羊置为真；算视野时先复制关卡的挡视线表，再把挡视线的角色所在格标上；召唤完和每只羊消失时重新观察。羊的图总是面朝英雄，消失时冒一团羊毛粒子（看得见时），死亡动画用第 4 帧，新的 `sheep.png` 里这一帧是空白。说明里的 `magcially` 改为 `magically`。
- Java：1.9.1 的 [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,Sheep,act,description)、[SheepSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite)、[ShadowCaster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)；1.9.2a 的 [WandOfFlock.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#onZap,destroy,description)、[Char.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/Char.java#blocking)、[ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#castShadow,losBlocking)、[SheepSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite,die,update)。
- TypeScript：[WandOfFlock.ts](/src/logic/items/wands/WandOfFlock.ts)、[Char.ts](/src/logic/actors/Char.ts)、[ShadowCaster.ts](/src/logic/mechanics/ShadowCaster.ts#castShadow)（它直接读 `LevelGrid.losBlocking`，要改成读合并后的表）、[Level.ts](/src/logic/levels/Level.ts#updateFieldOfView)、[mob-specs.ts](/src/render/sprites/mob-specs.ts)、[mob-sprites.ts](/src/render/sprites/mob-sprites.ts#SheepSprite)、[en.ts](/src/logic/items/wands/i18n/en.ts)；图 `sheep.png`。
- 存档：格式不变。`blocking` 由类决定，不用存。
- 固定种子结果：`wands`；场上有羊时的视野。

### 法杖合并

- 依据：第三方代码，待用安装包核对。
- 1.9.1：没有这个功能。
- 1.9.2a：身上同一种法杖不止一根时（装备着的和包里的都算），动作里多一个 `MERGE`。执行时先把这根从身上拿走，让玩家从同一种法杖里选一根。选中以后：放 `SND_EVOKE`、升级特效和施法动作；目标等级取两根里较高的；两项「已鉴定」取两根都已知时才为真；目标再升 1 级；记一条日志；花 2 回合；核对物品等级徽章。没选时把这根放回原处。如果拿走的是装备着的那根，合并后武器槽空着。分解魔弹法杖用的 `disenchantEquipped` 字段从 `WandOfMagicMissile` 挪到 `Wand`。
- Java：[Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE,TIME_TO_MERGE,TXT_MERGED,TXT_SELECT_WAND,disenchantEquipped,mergeItemSelector,Wand,actions,doMerge,execute)、[Belongings.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItems)、[WandOfMagicMissile.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#execute)；1.9.1 的 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#actions,execute)、[WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#disenchantEquipped,execute,itemSelector)。
- TypeScript：[Wand.ts](/src/logic/items/wands/Wand.ts)、[WandOfMagicMissile.ts](/src/logic/items/wands/WandOfMagicMissile.ts)（选物品、放回原处的写法可以照用）、[Belongings.ts](/src/logic/actors/hero/Belongings.ts)、[action-label.ts](/src/ui/action-label.ts)、[en.ts](/src/ui/i18n/en.ts)、[en.ts](/src/logic/items/wands/i18n/en.ts)。只让选同一种法杖靠[背包选物品](#背包选物品)里的改动。
- 存档：没有新字段。
- 固定种子结果：没有现成的场面会变。要新加一个合并的场面。

## 变装和嬗变之井

### 变装状态

- 依据：第三方代码，待用安装包核对。
- 1.9.1：没有这个状态。
- 1.9.2a：新状态 `Disguise`，持续 100 回合，只改外观。存 `costume`（一个职业）。抽装扮时在四个职业里反复抽，直到既不是英雄自己的职业、也不是当前装扮。挂上和解除时冒一团羊毛粒子（`Speck.factory(7)`）；解除后英雄换回原样。英雄的图按装扮的职业取，护甲档次照旧；状态栏头像不变。状态图标是 32 号。
- Java：[Disguise.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Disguise.java#Disguise,COSTUME,DURATION,costume,choose,storeInBundle,restoreFromBundle,attachTo,detach,icon,toString)、[HeroSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#updateTexture,HeroSprite)、[BuffIndicator.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#DISGUISE)。
- TypeScript：新建 `src/logic/actors/buffs/Disguise.ts`，登记在 [actors-buffs.ts](/src/logic/register/actors-buffs.ts)；[BuffIcon.ts](/src/content/BuffIcon.ts)；英雄换图要经过 [CharSprite.ts](/src/logic/actors/CharSprite.ts)、[GameEvent.ts](/src/logic/GameEvent.ts)、[handle-event.ts](/src/render/scenes/handle-event.ts)、[HeroSprite.ts](/src/render/sprites/HeroSprite.ts)，读档和换层时 [GameScene.ts](/src/render/scenes/GameScene.ts) 建英雄精灵也要按装扮取图；[en.ts](/src/logic/actors/buffs/i18n/en.ts)；图 `buffs.png`、`large_buffs.png`。`large_buffs.png` 从 256×32 改成 128×128，[sheets.ts](/src/content/sheets.ts) 里的尺寸要跟着改。
- 存档：受影响。新编号 `actors.buffs.Disguise`，带字段 `costume`。
- 固定种子结果：只有喝过嬗变之井以后才有。

### 喝嬗变之井

- 依据：第三方代码，待用安装包核对。
- 1.9.1：英雄走到井上没有反应，井只对扔进去的物品起作用。
- 1.9.2a：英雄走到井上会喝：放 `SND_DRINK`，挂 `Disguise` 100 回合（已经有时时长累加并换一个装扮），打断英雄当前的动作，记一条日志，从日志簿里删掉这口井，井用掉。
- Java：1.9.1 的 [WellWater.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WellWater.java#affect,affectHero)；1.9.2a 的 [WaterOfTransmutation.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#TXT_PROCCED,affectHero)。
- TypeScript：[WaterOfTransmutation.ts](/src/logic/actors/blobs/WaterOfTransmutation.ts)、[WellWater.ts](/src/logic/actors/blobs/WellWater.ts)、[en.ts](/src/logic/actors/blobs/i18n/en.ts)。
- 存档：井用掉以后和扔物品用掉一样。
- 固定种子结果：`turns` 里走到嬗变之井时。`transmutation` 场面只往井里扔物品，不变。

## 狂战士、献祭之火、镜像和灭绝卷轴

### 狂战士攻击速度

- 依据：第三方代码，待用安装包核对。
- 1.9.1：攻击耗时只看手里的武器，空手是 1。
- 1.9.2a：子职业是狂战士、八个邻格里的角色多于 1 个时（任何角色都算），耗时乘 `1 - 个数 / 16`。子职业说明前面加一句。
- Java：1.9.1 的 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)；1.9.2a 的 [Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackDelay)、[HeroSubClass.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/HeroSubClass.java#BERSERKER)。
- TypeScript：[Hero.ts](/src/logic/actors/hero/Hero.ts#attackDelay)、[en.ts](/src/logic/actors/hero/i18n/en.ts)。
- 存档：不变。
- 固定种子结果：`berserker` 场面只有一只怪，结果不变，要加一段两只以上怪贴身的。

### 献祭之火

- 依据：第三方代码，待用安装包核对。
- 1.9.1：火只给踩在上面的角色打标记。
- 1.9.2a：火每次演化时，让本层除了踩在火上那一个以外的所有怪朝火走来（`beckon`）。这个循环在「火上有角色」的判断外面，所以火上没人时也执行。带标记的英雄攻击时，把目标也标记 5 回合。火的粒子多了随机的水平速度。
- Java：1.9.1 的 [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve,Marked)、[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#beckon)；1.9.2a 的 [SacrificialFire.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve)、[Hero.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Hero.java#attackProc)、[SacrificialParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java#reset)。
- TypeScript：[SacrificialFire.ts](/src/logic/actors/blobs/SacrificialFire.ts)、[Hero.ts](/src/logic/actors/hero/Hero.ts#attackProc)、[SacrificialParticle.ts](/src/render/effects/particles/SacrificialParticle.ts)（水平速度用画面的随机数）。
- 存档：不变。
- 固定种子结果：`sacrifice`；`turns` 和 `halls-floors` 里走到有献祭之火的层以后。

### 镜像卷轴

- 依据：第三方代码，待用安装包核对。
- 1.9.1：每个镜像用传送法杖的 `appear` 出现在英雄旁边。
- 1.9.2a：镜像直接放到目标格，朝向和英雄一致，再加一个 `Mirroring`：从英雄的格子滑到目标格，同时从透明渐渐显出来，开始时放传送的声音和光点。
- Java：1.9.1 的 [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead)、[WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear)、[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#act,Effect)；1.9.2a 的 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead,Mirroring,effect,Effect,update)、[Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#sprite,act,effect,delay)。
- TypeScript：[ScrollOfMirrorImage.ts](/src/logic/items/scrolls/ScrollOfMirrorImage.ts)、[Pushing.ts](/src/logic/effects/Pushing.ts)、[Slide.ts](/src/render/effects/Slide.ts)、[CharSprite.ts](/src/render/sprites/CharSprite.ts#slide)。
- 存档：不变。
- 固定种子结果：`mirror-images`（事件变化）。取随机数的次数预计不变。

### 灭绝卷轴

- 依据：第三方代码，待用安装包核对。
- 1.9.1：读时全屏闪 `0xFF6644`。卷轴放不进卷轴袋，着火时不会被烧掉。
- 1.9.2a：闪光颜色改为 `0x224477`，英雄身上放 30 个新粒子 `WrathParticle`。卷轴袋收它。英雄着火时随机挑到的未装备物品是它时，有一半机会被烧掉（这个类不是 `Scroll` 的子类，所以单独写了条件）。
- Java：1.9.1 的 [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)、[ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)、[Burning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)；1.9.2a 的 [ScrollOfWipeOut.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead)、[ScrollHolder.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#grab)、[Burning.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Burning.java#act)、[WrathParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/WrathParticle.java#WrathParticle,FACTORY,reset,update)。
- TypeScript：[ScrollOfWipeOut.ts](/src/logic/items/scrolls/ScrollOfWipeOut.ts)、[ScrollHolder.ts](/src/logic/items/bags/ScrollHolder.ts)、[Burning.ts](/src/logic/actors/buffs/Burning.ts)；新建 `src/render/effects/particles/WrathParticle.ts`，接到 [particle-factory.ts](/src/render/effects/particle-factory.ts)。
- 存档：格式不变。旧存档里背包中的灭绝卷轴不会自己挪进卷轴袋。
- 固定种子结果：`wipe-out`（事件变化）。燃烧时只有挑到灭绝卷轴才多取一次随机数。

## 图鉴、背包和小恶魔窗口

### 图鉴

- 依据：第三方代码，待用安装包核对。
- 1.9.1：认识的种类点开只看说明。
- 1.9.2a：认识、而且身上有这种物品时，图标左上角写第一叠的数量；点开的是这件物品的物品窗口（带动作按钮，执行动作后图鉴也关掉）。身上没有时和以前一样。
- Java：1.9.1 的 [WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem,createChildren,layout,onClick)、[WndItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)；1.9.2a 的 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem,topLeft,createChildren,layout,onClick)、[WndItem.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndItem.java#WndItem)（参数类型从 `WndBag` 放宽到 `Window`）。
- TypeScript：[windows.ts](/src/logic/queries/windows.ts#catalogue)、[WndCatalogus.tsx](/src/ui/windows/WndCatalogus.tsx)、[info-windows.ts](/src/ui/info-windows.ts)、[WndItem.tsx](/src/ui/windows/WndItem.tsx)、[game-session.ts](/src/ui/game-session.ts)。
- 存档：不变。
- 固定种子结果：没有。

### 背包选物品

- 依据：第三方代码，待用安装包核对。
- 1.9.1：选法杖时打开上次看的包或背包，任何法杖都能选。
- 1.9.2a：选法杖时有法杖套就打开法杖套，没有就打开背包。静态字段 `wandClass` 限定只能选哪一种：合并时设成这根法杖的类，分解魔弹时设成空。
- Java：1.9.1 的 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem)、[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastBag,seedPouch,placeItems)；1.9.2a 的 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem)、[WndBag.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndBag.java#wandClass,wandHolster,item)。
- TypeScript：[questions.ts](/src/logic/questions.ts)（问题里带上限定的类，代替静态字段）、[bag-mode.ts](/src/logic/items/bag-mode.ts#isSelectable)、[item-view.ts](/src/logic/queries/item-view.ts)、[game-session.ts](/src/ui/game-session.ts)。
- 存档：不变。
- 固定种子结果：分解魔弹的提问内容如果多了字段，记录提问的比对会变。

### 小恶魔窗口

- 依据：第三方代码，待用安装包核对。
- 1.9.1：自己的窗口，标题是代币的图和名字，一个按钮；领奖时拿走全部代币。
- 1.9.2a：改成任务窗口 `WndQuest` 的子类，标题换成小恶魔的图和名字，正文和按钮文字不变。`b9d5bb8` 里领奖只拿走一个代币，后一个提交改回拿走全部；本项目先按拿走全部做，见[存疑的地方](#存疑的地方)。
- Java：1.9.1 的 [WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,takeReward)；1.9.2a 的 [WndImp.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndImp.java#WndImp,imp,tokens,onSelect)。
- TypeScript：[Imp.ts](/src/logic/actors/mobs/npcs/Imp.ts#offerReward,takeReward)、[WndDialog.tsx](/src/ui/windows/WndDialog.tsx)。
- 存档：不变。
- 固定种子结果：`imp-quest`（提问内容变化）。

## 换图和恶魔大厅的墙面

### 图片和水面

- 依据：第三方代码，待用安装包核对。
- 1.9.1：地砖图 256×64；水面每秒向上滚 5 个像素。
- 1.9.2a：五张地砖图高度加倍到 256×128。前 64 格里有改动：水边的 48–63 号从完全透明和半透明改成略不透明，另有个别格子重画。后 64 格大多是前 64 格的另一种画法，第三方代码里没有任何地方用到。`items.png` 的颜色有细小调整，尺寸和格子不变。水面滚动改为每秒 4 个像素。另外三张图 `sheep.png`、`buffs.png`、`large_buffs.png` 归在用到它们的条目里。
- Java：1.9.1 的 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)、[DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap,tile)；1.9.2a 的 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)。
- TypeScript：[GameScene.ts](/src/render/scenes/GameScene.ts)（水面速度）、[sheets.ts](/src/content/sheets.ts)（地砖图尺寸）、[DungeonTilemap.ts](/src/render/DungeonTilemap.ts)；图片在 `assets/original/pixel-dungeon/`，校验值在 [licenses.md](/docs/licenses.md)。
- 存档：不变。
- 固定种子结果：没有。

### 恶魔大厅的墙面装饰

- 依据：第三方代码，待用安装包核对。
- 1.9.1：普通墙有二十分之一的机会变成装饰墙。
- 1.9.2a：改为四分之一。条件里「左边和上边不是装饰墙」短路在前，装饰墙变多以后取随机数的次数会减少。
- Java：1.9.1 的 [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate)；1.9.2a 的 [HallsLevel.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate)。
- TypeScript：[HallsLevel.ts](/src/logic/levels/HallsLevel.ts#decorate)。装饰墙的火焰 [level-decorations.ts](/src/render/effects/level-decorations.ts) 数量随之变多，要看一下帧率。
- 存档：已经生成的层不变。
- 固定种子结果：`levels` 和 `halls-floors` 从第 22 层起。

### 特殊房间的初始次序

- 依据：第三方代码，待用安装包核对。
- 1.9.1：`ARMORY, WEAK_FLOOR, MAGIC_WELL, …`。
- 1.9.2a：`ARMORY` 和 `MAGIC_WELL` 对调。开新局时这张表会打乱，打乱取随机数的次数不变，但结果跟着初始次序变。
- Java：1.9.1 的 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS,shuffleTypes)；1.9.2a 的 [Room.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS)。
- TypeScript：[Room.ts](/src/logic/levels/Room.ts) 里的 `INITIAL_SPECIALS`。
- 存档：存档里存着打乱后的次序，旧局照旧。
- 固定种子结果：`levels`、`turns`、`imp-quest`、`halls-floors`。摆场面的比对现在先正常生成第 1 层、不重置随机数，所以它们的随机数序列也会跟着变；先让 `arena` 在摆好房间后重置随机数，这些场面就不受影响。

## 不用移植的差异

这些来自换引擎、反编译或语言写法，不改变游戏行为：

- [DungeonTilemap.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/DungeonTilemap.java) 多的 `import java.util.Arrays`，[Terrain.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/Terrain.java) 多的 `import GLog`：第三方代码里这两个文件没有别的改动。
- [Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#act) 多判断了精灵还在场景里、`effect` 抽成方法：后者为了让 `Mirroring` 覆盖。前一项见[存疑的地方](#存疑的地方)。
- [ShadowCaster.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/mechanics/ShadowCaster.java#losBlocking) 预分配数组：复制后再改，不污染关卡的表。移植时只要保证结果一样。
- [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem) 从静态内部类改成内部类。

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

| 组 | 主要改的文件 |
|---|---|
| ① 减速、法杖平衡与合并 | `Char.ts`、`buffs/Buff.ts`、`buffs/Slow.ts`、附魔的 `Slowness.ts`、`register/items-weapon-enchantments.ts`、`content/enchantments.ts`、`wands/` 下的 `Wand.ts`、`WandOfSlowness.ts`、`WandOfAvalanche.ts`、`WandOfFirebolt.ts`、`WandOfFlock.ts`、`WandOfMagicMissile.ts`、`Belongings.ts`、`ShadowCaster.ts`、`Level.ts`、`mob-specs.ts`、`mob-sprites.ts`、`action-label.ts`、`ui/i18n`、`items/wands/i18n`、附魔的 `i18n`、`sheep.png` |
| ② 变装、嬗变之井 | `Disguise.ts`、`register/actors-buffs.ts`、`BuffIcon.ts`、`WaterOfTransmutation.ts`、`WellWater.ts`、`CharSprite.ts`、`GameEvent.ts`、`handle-event.ts`、`HeroSprite.ts`、`render/scenes/GameScene.ts`、`sheets.ts`、`actors/buffs/i18n`、`actors/blobs/i18n`、`buffs.png`、`large_buffs.png` |
| ③ 狂战士、献祭之火、镜像和灭绝卷轴 | `Hero.ts`、`actors/hero/i18n`、`SacrificialFire.ts`、`SacrificialParticle.ts`、`ScrollOfMirrorImage.ts`、`effects/Pushing.ts`、`Slide.ts`、`CharSprite.ts`、`GameEvent.ts`、`handle-event.ts`、`ScrollOfWipeOut.ts`、`ScrollHolder.ts`、`Burning.ts`、`WrathParticle.ts`、`particle-factory.ts` |
| ④ 图鉴、背包、小恶魔窗口 | `queries/windows.ts`、`queries/item-view.ts`、`WndCatalogus.tsx`、`info-windows.ts`、`WndItem.tsx`、`game-session.ts`、`questions.ts`、`bag-mode.ts`、`Imp.ts`、`WndDialog.tsx` |
| ⑤ 换图、恶魔大厅的墙面 | `items.png`、五张地砖图、`sheets.ts`、`DungeonTilemap.ts`、`render/scenes/GameScene.ts`、`HallsLevel.ts`、`Room.ts`、`licenses.md` |

两组都要改的文件：

- `CharSprite.ts`（逻辑和画面）、`GameEvent.ts`、`handle-event.ts`：②（换装扮的图）和 ③（镜像渐显、新粒子）。
- `sheets.ts` 和它的测试、`render/scenes/GameScene.ts`：② 和 ⑤。
- `questions.ts`、`game-session.ts`、`bag-mode.ts`：④ 改，① 的法杖合并要用。
- `Char.ts`、`Hero.ts`、`Belongings.ts` 各只有一组改。
- 固定种子比对存下的结果：①②③④⑤ 都可能改。同时改会冲突，每组合入后由合入的人重新生成。
- `pnpm run i18n` 读全部词条目录：各组改的目录不重叠。

先后：

- 所有组之前：固定种子比对合入并记下 1.9.1 的结果；让 `arena` 重置随机数；按[版本对应关系怎样继续成立](#版本对应关系怎样继续成立)改好词条核对，否则新英文过不了检查。
- ④ 的背包选物品在 ① 的法杖合并之前。可以单独先做这一小项。
- ② 和 ③ 不互相依赖，但同改三个画面文件，后合的一组变基解决。
- ⑤ 里改关卡生成的两项（墙面装饰、特殊房间次序）放在最后合入：之前各组合入时 `levels` 应当完全不变，容易确认没改错。⑤ 的换图不依赖别组。

## 存疑的地方

安装包核对要回答的问题：

1. 小恶魔领奖拿走一个代币还是全部代币。`b9d5bb8` 是 `detach`，1.9.1 和钉住的提交是 `detachAll`。
2. 地砖图的后 64 格怎么用。第三方代码没有用到；`DungeonTilemap` 多出的 `import java.util.Arrays`、`Terrain` 多出的 `import GLog` 可能是漏掉代码的痕迹，这是推测。
3. 献祭之火召怪的循环是不是在「火上有角色」的判断外面。按现在的写法，有火的层里怪会一直朝火走。
4. 特殊房间次序对调、恶魔大厅装饰墙改四分之一、水面速度改成 4：是不是官方的值。
5. 灭绝卷轴被烧的条件和一半的机会是不是官方写法。
6. 合并用时是 2 回合；常量 `TIME_TO_MERGE` 声明了但代码里写的是数字 `2.0f`。
7. `Pushing.act` 多判断的 `sprite.parent != null` 是官方改的还是第三方为避免卡住加的。
8. `items.png` 的颜色差异是官方的还是第三方处理图片时带来的；另外没改的图在安装包里是否也一样。
9. 旧类 `enchantments/Slow` 在第三方代码里还留着没删，官方是删掉还是保留（本项目按改名加别名做，两种情况结果一样）。
10. 第三方代码有没有漏掉 1.9.2a 的别的改动。只看它的提交发现不了。

## 版本对应关系怎样继续成立

这一节是建议，还没有实施。

现状：引用核对、`porting status`、词条的英文核对都以 [upstream.lock.json](/upstream.lock.json) 里 `original/pixel-dungeon` 钉住的 1.9.1 提交为准；页面上的版本号取它的 `version`。官方没有 1.9.2a 源码，这个提交不能换。

最小改法：

- `original/pixel-dungeon` 的提交和 `version` 不动，另加字段 `ported`，值是 `1.9.2a`。[game-info.ts](/src/content/game-info.ts)、[version.ui.test.tsx](/src/ui/pages/version.ui.test.tsx) 和 [check-subpath.ts](/scripts/check-subpath.ts) 改读 `ported`。[upstream.ts](/scripts/lib/porting/upstream.ts#lockProblems) 不拒绝多出来的字段。
- 源文件开头的「对应」继续指 1.9.1 的成员。1.9.2a 改过或新增的部分另写一行，不以「对应」「覆盖：」开头，例如「1.9.2a 的改动见 …」，链接指到 `pd.ignore/pixel-dungeon-gdx`。引用核对照样检查链接；`porting status` 不把它当声明。「对应」里直接写第三方仓库的链接会让 `porting status` 报「清单里没有这个文件」，因为[清单只收原版仓库](../porting/README.md#清单里有什么)。
- 代价：`porting status` 的数字仍然只说明 1.9.1 的成员移植了多少，不说明 1.9.2a 的改动做没做；后者靠本文的条目和测试核对。
- 词条核对（[tables.ts](/scripts/lib/i18n/tables.ts#javaMismatches)）只读原版目录。出处的文件名加一种写法（例如前缀 `gdx:`）指到第三方仓库的同名类，改过的两句（狂战士说明、绵羊说明）和新增的句子都用它。
- `upstream.lock.json` 里 `pixel-dungeon-gdx` 的 `note` 现在写着只用来对照，要改成 1.9.2a 部分的依据。
- 换掉的图放在原来的 `assets/original/pixel-dungeon/`，[素材说明](/assets/README.md)和 [licenses.md](/docs/licenses.md) 写明这几个文件的来源和新的校验值，不再是和 1.9.1 提交逐字节相同。
- 写着 1.9.1 的说明一起改：两份 README、[releasing.md](../operations/releasing.md)、[roadmap.md](../roadmap.md)。
