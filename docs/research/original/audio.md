# 声音调研

本文覆盖引擎放声音的两个类 [Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#Sample) 和 [Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#Music)，游戏里放声音和背景音乐的地方，以及网页版的做法。

## 短声音：Sample

- 全局一个实例，内部用安卓的 `SoundPool`，同时最多放 8 个。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#INSTANCE,MAX_STREAMS,pool) 8 个都在放时再放一个，`SoundPool` 停掉优先级最低的那个里最早开始的；游戏里优先级全是 0，所以就是停掉最早的。
- `load` 把文件名排进队列，一个载完再载下一个；`ids` 记着载过的和正在载的文件名。打不开的文件跳过，接着载下一个。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#ids,loadingQueue,load,loadNext) 类自己实现的载入完成回调是空的，队列靠 `loadNext` 里另设的回调推进。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#onLoadComplete)
- `play` 有三种写法：只给文件名；加音量；加左音量、右音量和播放速度。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#play:113-115,play:117-119,play:121-127) 关掉了声音或没有载过这个文件时什么也不做。正在载的文件这时放不出来，也不会载完以后补放。
- `SoundPool` 的音量上限是 1，速度范围是 0.5 到 2。炸弹传的音量 2 实际按 1 放。[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow)
- 音高只靠播放速度改变。游戏里左右音量总是相同。
- 开关：`enable` 只影响以后的 `play`，已经在放的继续放完。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#enabled,enable,isEnabled)
- 切后台：`pause` 暂停全部正在放的，`resume` 接着放。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#pause,resume)
- `reset` 在应用销毁时丢掉全部载过的声音。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#reset) `unload` 没有调用处。[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#unload)

## 背景音乐：Music

- 全局一个实例，同时只放一首。记着最后一次要放的文件名和要不要循环。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#INSTANCE,player,lastPlayed,lastLooping,enabled)
- `play`：正在放的就是这首时什么也不做；否则停掉旧的，记下名字，关着音乐时到此为止，开着时异步准备，准备好了从头放。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#play,onPrepared) 准备或放的过程中出错时释放播放器，游戏继续。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#onError)
- `volume` 只改当前这个播放器，下一首新建的播放器音量是满的。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#volume)
- `enable`：关时只在正在放的时候停；开时没有在放就重放记着的那首。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#enable,isEnabled,isPlaying)
- `stop` 停掉并释放；`mute` 还忘掉记着的名字，应用销毁时用。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#stop,mute)
- 切后台时暂停，回来从暂停的位置接着放。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#pause,resume)

## 原版的问题

- `play` 里 `openFd` 打不开文件时，播放器还没有造出来，`catch` 里对空的 `player` 调 `release` 会抛空指针。网页版取不到文件只留一条警告。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#play)
- `enable(false)` 只停正在放的。音乐还在准备时关掉，准备好以后照样放出来。网页版改掉了：曲子要先下载，等得久，关掉时连还在载入的也丢掉。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#enable)

## 引擎什么时候暂停和丢弃

应用暂停时两个类都暂停，恢复时都继续，销毁时音乐 `mute`、声音 `reset`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onResume,onPause,onDestroy)

## 启动时做什么

先按设置开关两个类，再载入声音清单。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onCreate) 进入首领层前会再要一次首领的声音，幽灵造出来时会要一次幽灵的声音，清单里本来就有，重复的被跳过。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost) 网页版启动时一次载入 `Assets` 里全部 `SND_` 开头的文件，不再有另外两处；音效关着时不载入，打开开关时才载入。

设置里的两个开关默认都是开，改的时候马上生效。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#music,soundFx) 网页版在页面入口读这两个设置，读完才开始放音乐。

## 谁放声音

### 规则代码

规则代码里放声音的地方全部改发 `sound` 事件，事件带文件名、可选的音量和可选的速度，速度可以是一个范围，由接收的一方抽。事件和别的事件的先后照原版语句的先后。原版的 [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap) 在特效包里，它在两个角色换位置时放声音；网页版这个类是规则代码 [Swap.ts](/src/logic/effects/Swap.ts)，所以同样发 `sound` 事件。

下表列出全部地方。音量和速度写的是数字，范围表示在里面随机取一个。

| 哪里（原版 → 网页版） | 声音 | 音量 | 速度 | 条件 |
|---|---|---|---|---|
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack) → [Char.ts](/src/logic/actors/Char.ts#attack) | `SND_HIT` | 1 | 0.8~1.25 | 打中，并且攻击者或目标的格子看得见 |
| [Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#attack) → [Char.ts](/src/logic/actors/Char.ts#showMiss) | `SND_MISS` | 1 | 1 | 没打中，看得见的条件同上 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move) → [Hero.ts](/src/logic/actors/hero/Hero.ts#move) | `SND_WATER` | 1 | 0.8~1.25 | 英雄移动，不飞，落脚格是水 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#move) → [Hero.ts](/src/logic/actors/hero/Hero.ts#move) | `SND_STEP` | 1 | 1 | 英雄移动，不飞，落脚格不是水 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest) → [HeroActions.ts](/src/logic/actors/hero/HeroActions.ts#actOpenChest) | `SND_TOMB` | 1 | 1 | 开始打开墓碑 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actOpenChest) → [HeroActions.ts](/src/logic/actors/hero/HeroActions.ts#actOpenChest) | `SND_UNLOCK` | 1 | 1 | 开始打开墓碑和骸骨以外的物品堆；上锁的要有钥匙 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#actUnlock) → [HeroActions.ts](/src/logic/actors/hero/HeroActions.ts#actUnlock) | `SND_UNLOCK` | 1 | 1 | 开锁着的门，有钥匙 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#onOperateComplete) → [Hero.ts](/src/logic/actors/hero/Hero.ts#onOperateComplete) | `SND_BONES` | 1 | 1 | 打开的是骸骨 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#earnExp) → [Hero.ts](/src/logic/actors/hero/Hero.ts#earnExp) | `SND_LEVELUP` | 1 | 1 | 升级 |
| [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#search) → [HeroSearch.ts](/src/logic/actors/hero/HeroSearch.ts#search) | `SND_SECRET` | 1 | 1 | 搜出了东西 |
| [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#attachTo) → [Shadows.ts](/src/logic/actors/buffs/Shadows.ts#attachTo) | `SND_MELD` | 1 | 1 | 挂上成功 |
| [SacrificialFire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/SacrificialFire.java#evolve) → [SacrificialFire.ts](/src/logic/actors/blobs/SacrificialFire.ts#evolve) | `SND_BURNING` | 1 | 1 | 火上有角色，火所在的格子看得见，角色还没有标记 |
| [WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero) → [WaterOfAwareness.ts](/src/logic/actors/blobs/WaterOfAwareness.ts#affectHero) | `SND_DRINK` | 1 | 1 | 总是 |
| [WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero) → [WaterOfHealth.ts](/src/logic/actors/blobs/WaterOfHealth.ts#affectHero) | `SND_DRINK` | 1 | 1 | 总是 |
| [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move) → [DM300.ts](/src/logic/actors/mobs/DM300.ts#move) | `SND_ROCKS` | 1 | 1 | 掉落石块的那一格看得见 |
| [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#summon) → [King.ts](/src/logic/actors/mobs/King.ts#summon) | `SND_CHALLENGE` | 1 | 1 | 总是 |
| [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#die) → [King.ts](/src/logic/actors/mobs/King.ts#die) | `SND_BONES` | 1 | 1 | 矮人王的格子看得见 |
| [Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die) → [Skeleton.ts](/src/logic/actors/mobs/Skeleton.ts#die) | `SND_BONES` | 1 | 1 | 骷髅的格子看得见 |
| [Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt) → [Mimic.ts](/src/logic/actors/mobs/Mimic.ts#spawnAt) | `SND_MIMIC` | 1 | 1 | 宝箱怪的格子看得见 |
| [Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#attackProc) → [Succubus.ts](/src/logic/actors/mobs/Succubus.ts#attackProc) | `SND_CHARMS` | 1 | 1 | 三分之一的概率魅惑成功时 |
| [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#jump) → [Tengu.ts](/src/logic/actors/mobs/Tengu.ts#jump) | `SND_PUFF` | 1 | 1 | 落点看得见 |
| [Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#upgrade) → [Blacksmith.ts](/src/logic/actors/mobs/npcs/Blacksmith.ts#upgrade) | `SND_EVOKE` | 1 | 1 | 总是 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#interact) → [Ghost.ts](/src/logic/actors/mobs/npcs/Ghost.ts#interact) | `SND_GHOST` | 1 | 1 | 和幽灵对话 |
| [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#onSelect) → [Ghost.ts](/src/logic/actors/mobs/npcs/Ghost.ts#acceptCurse) | `SND_GHOST` | 1 | 1 | 答应解除诅咒 |
| [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap) → [Swap.ts](/src/logic/effects/Swap.ts#Swap) | `SND_TELEPORT` | 1 | 1 | 总是 |
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create) → [LevelChange.ts](/src/logic/LevelChange.ts#) | `SND_DESCEND` | 1 | 1 | 经过场进入一层，层数不小于到过的最深层数 |
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#gameOver) → [GameScene.ts](/src/logic/GameScene.ts#gameOver) | `SND_DEATH` | 1 | 1 | 总是 |
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#bossSlain) → [GameScene.ts](/src/logic/GameScene.ts#bossSlain) | `SND_BOSS` | 1 | 1 | 英雄还活着 |
| [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#press) → [Level.ts](/src/logic/levels/Level.ts#press) | `SND_TRAP` | 1 | 1 | 踩中陷阱 |
| [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#mobPress) → [Level.ts](/src/logic/levels/Level.ts#mobPress) | `SND_TRAP` | 1 | 1 | 怪物踩中陷阱，那一格看得见 |
| [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#press) → [CavesBossLevel.ts](/src/logic/levels/CavesBossLevel.ts#press) | `SND_ROCKS` | 1 | 1 | 英雄第一次进首领房间 |
| [Chasm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Chasm.java#heroFall) → [Chasm.ts](/src/logic/levels/features/Chasm.ts#heroFall) | `SND_FALLING` | 1 | 1 | 总是 |
| [Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#enter) → [Door.ts](/src/logic/levels/features/Door.ts#enter) | `SND_OPEN` | 1 | 1 | 门的格子看得见 |
| [Sign.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Sign.java#read) → [Sign.ts](/src/logic/levels/features/Sign.ts#read) | `SND_BURNING` | 1 | 1 | 告示牌烧掉（没有这一层的提示文字） |
| [AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#trigger) → [AlarmTrap.ts](/src/logic/levels/traps/AlarmTrap.ts#trigger) | `SND_ALERT` | 1 | 1 | 总是 |
| [Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#couch) → [Plant.ts](/src/logic/plants/Plant.ts#couch) | `SND_PLANT` | 1 | 1 | 植物的格子看得见 |
| [Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#collect) → [Rotberry.ts](/src/logic/plants/Rotberry.ts#collect) | `SND_CHALLENGE` | 1 | 1 | 收进背包成功，已经有关卡 |
| [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#doPickUp) → [Item.ts](/src/logic/items/Item.ts#doPickUp) | `SND_ITEM` | 1 | 1 | 放进了背包 |
| [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use) → [Item.ts](/src/logic/items/Item.ts#use) | `SND_DEGRADE` | 1 | 1 | 这次用坏了，并且等级已知 |
| [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast) → [Item.ts](/src/logic/items/Item.ts#cast) | `SND_MISS` | 0.6 | 1.5 | 投掷 |
| [Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#doPickUp) → [Gold.ts](/src/logic/items/Gold.ts#doPickUp) | `SND_GOLD` | 1 | 0.9~1.1 | 捡起金币 |
| [Dewdrop.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Dewdrop.java#doPickUp) → [Dewdrop.ts](/src/logic/items/Dewdrop.ts#doPickUp) | `SND_DEWDROP` | 1 | 1 | 捡起露珠 |
| [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#execute) → [DewVial.ts](/src/logic/items/DewVial.ts#execute) | `SND_DRINK` | 1 | 1 | 喝，瓶里有水 |
| [LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#execute) → [LloydsBeacon.ts](/src/logic/items/LloydsBeacon.ts#execute) | `SND_BEACON` | 1 | 1 | 设置传送点 |
| [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#onThrow) → [Bomb.ts](/src/logic/items/Bomb.ts#onThrow) | `SND_BLAST` | 2（实际按 1 放） | 1 | 落点不是深坑 |
| [ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#upgrade) → [ArmorKit.ts](/src/logic/items/ArmorKit.ts#upgradeArmor) | `SND_EVOKE` | 1 | 1 | 总是 |
| [TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#choose) → [TomeOfMastery.ts](/src/logic/items/TomeOfMastery.ts#choose) | `SND_MASTERY` | 1 | 1 | 总是 |
| [Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#apply) → [Weightstone.ts](/src/logic/items/Weightstone.ts#apply) | `SND_MISS` | 1 | 1 | 总是 |
| [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#equipCursed) → [EquipableItem.ts](/src/logic/items/EquipableItem.ts#equipCursed) | `SND_CURSED` | 1 | 1 | 装上被诅咒的装备 |
| [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#open) → [Heap.ts](/src/logic/items/Heap.ts#openSkeleton) | `SND_CURSED` | 1 | 1 | 打开的骸骨里有被诅咒的物品，只响一次 |
| [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#transmute) → [Heap.ts](/src/logic/items/Heap.ts#transmute) | `SND_PUFF` | 1 | 1 | 种子够数，变成药水 |
| [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#burnFX) → [Heap.ts](/src/logic/items/Heap.ts#burnFX) | `SND_BURNING` | 1 | 1 | 放燃烧特效时 |
| [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter) → [Honeypot.ts](/src/logic/items/Honeypot.ts#shatter) | `SND_SHATTER` | 1 | 1 | 蜂蜜罐打碎 |
| [Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#shatter) → [Honeypot.ts](/src/logic/items/Honeypot.ts#shatter) | `SND_BEE` | 1 | 1 | 周围有空格放出蜜蜂 |
| [Food.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/Food.java#execute) → [Food.ts](/src/logic/items/food/Food.ts#execute) | `SND_EAT` | 1 | 1 | 吃 |
| [PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#execute) → [PhantomFish.ts](/src/logic/items/quest/PhantomFish.ts#execute) | `SND_EAT`，接着 `SND_MELD` | 1 | 1 | 吃 |
| [Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#execute) → [Pickaxe.ts](/src/logic/items/quest/Pickaxe.ts#dig) | `SND_EVOKE` | 1 | 1 | 挖的动作放完时 |
| [ShortSword.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/ShortSword.java#onSelect) → [ShortSword.ts](/src/logic/items/weapon/melee/ShortSword.ts#onSelect) | `SND_EVOKE` | 1 | 1 | 选定了回旋镖以外的物品 |
| [MageArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/MageArmor.java#doSpecial) → [MageArmor.ts](/src/logic/items/armor/MageArmor.ts#doSpecial) | `SND_READ` | 1 | 1 | 总是 |
| [RogueArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/RogueArmor.java#onSelect) → [RogueArmor.ts](/src/logic/items/armor/RogueArmor.ts#teleport) | `SND_PUFF` | 1 | 1 | 瞬移成功 |
| [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#drink) → [Potion.ts](/src/logic/items/potions/Potion.ts#drink) | `SND_DRINK` | 1 | 1 | 总是 |
| [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#shatter) → [Potion.ts](/src/logic/items/potions/Potion.ts#shatter) | `SND_SHATTER` | 1 | 1 | 落点看得见 |
| [PotionOfLiquidFlame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfLiquidFlame.java#shatter) → [PotionOfLiquidFlame.ts](/src/logic/items/potions/PotionOfLiquidFlame.ts#shatter) | `SND_SHATTER` | 1 | 1 | 落点看得见 |
| [PotionOfParalyticGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfParalyticGas.java#shatter) → [PotionOfParalyticGas.ts](/src/logic/items/potions/PotionOfParalyticGas.ts#shatter) | `SND_SHATTER` | 1 | 1 | 落点看得见 |
| [PotionOfToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfToxicGas.java#shatter) → [PotionOfToxicGas.ts](/src/logic/items/potions/PotionOfToxicGas.ts#shatter) | `SND_SHATTER` | 1 | 1 | 落点看得见 |
| [PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#shatter) → [PotionOfFrost.ts](/src/logic/items/potions/PotionOfFrost.ts#shatter) | `SND_SHATTER` | 1 | 1 | 冻住的范围里有看得见的格子 |
| [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#shatter) → [PotionOfPurity.ts](/src/logic/items/potions/PotionOfPurity.ts#shatter) | `SND_SHATTER` | 1 | 1 | 清掉了气体，落点看得见 |
| [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#apply) → [PotionOfInvisibility.ts](/src/logic/items/potions/PotionOfInvisibility.ts#apply) | `SND_MELD` | 1 | 1 | 总是 |
| [ScrollOfRecharging.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRecharging.java#doRead) → [ScrollOfRecharging.ts](/src/logic/items/scrolls/ScrollOfRecharging.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#doRead) → [ScrollOfRemoveCurse.ts](/src/logic/items/scrolls/ScrollOfRemoveCurse.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [ScrollOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTeleportation.java#doRead) → [ScrollOfTeleportation.ts](/src/logic/items/scrolls/ScrollOfTeleportation.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#doRead) → [ScrollOfTerror.ts](/src/logic/items/scrolls/ScrollOfTerror.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [ScrollOfMirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#doRead) → [ScrollOfMirrorImage.ts](/src/logic/items/scrolls/ScrollOfMirrorImage.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#onSelect) → [InventoryScroll.ts](/src/logic/items/scrolls/InventoryScroll.ts#itemSelector) | `SND_READ` | 1 | 1 | 选定了物品 |
| [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead) → [ScrollOfMagicMapping.ts](/src/logic/items/scrolls/ScrollOfMagicMapping.ts#doRead) | `SND_SECRET` | 1 | 1 | 看得见的地方有隐藏的东西被发现 |
| [ScrollOfMagicMapping.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMagicMapping.java#doRead) → [ScrollOfMagicMapping.ts](/src/logic/items/scrolls/ScrollOfMagicMapping.ts#doRead) | `SND_READ` | 1 | 1 | 总是 |
| [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#doRead) → [ScrollOfChallenge.ts](/src/logic/items/scrolls/ScrollOfChallenge.ts#doRead) | `SND_CHALLENGE` | 1 | 1 | 总是 |
| [ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#doRead) → [ScrollOfLullaby.ts](/src/logic/items/scrolls/ScrollOfLullaby.ts#doRead) | `SND_LULLABY` | 1 | 1 | 总是 |
| [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#doRead) → [ScrollOfPsionicBlast.ts](/src/logic/items/scrolls/ScrollOfPsionicBlast.ts#doRead) | `SND_BLAST` | 1 | 1 | 总是 |
| [ScrollOfWipeOut.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfWipeOut.java#doRead) → [ScrollOfWipeOut.ts](/src/logic/items/scrolls/ScrollOfWipeOut.ts#playCursed) | `SND_CURSED` | 0.3 | 0.6~0.9 | 每杀掉一只非首领怪物一次，每个宝箱怪物品堆一次 |
| [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#fx) → [Wand.ts](/src/logic/items/wands/Wand.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#fx) → [WandOfAmok.ts](/src/logic/items/wands/WandOfAmok.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#fx) → [WandOfBlink.ts](/src/logic/items/wands/WandOfBlink.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#fx) → [WandOfFirebolt.ts](/src/logic/items/wands/WandOfFirebolt.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfFlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFlock.java#fx) → [WandOfFlock.ts](/src/logic/items/wands/WandOfFlock.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfPoison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfPoison.java#fx) → [WandOfPoison.ts](/src/logic/items/wands/WandOfPoison.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfReach.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfReach.java#fx) → [WandOfReach.ts](/src/logic/items/wands/WandOfReach.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfRegrowth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfRegrowth.java#fx) → [WandOfRegrowth.ts](/src/logic/items/wands/WandOfRegrowth.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#fx) → [WandOfSlowness.ts](/src/logic/items/wands/WandOfSlowness.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfTeleportation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfTeleportation.java#fx) → [WandOfTeleportation.ts](/src/logic/items/wands/WandOfTeleportation.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#fx) → [WandOfAvalanche.ts](/src/logic/items/wands/WandOfAvalanche.ts#fx) | `SND_ZAP` | 1 | 1 | 总是 |
| [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#onZap) → [WandOfAvalanche.ts](/src/logic/items/wands/WandOfAvalanche.ts#onZap) | `SND_ROCKS` | 1 | 1 | 总是 |
| [WandOfBlink.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfBlink.java#appear) → [WandOfBlink.ts](/src/logic/items/wands/WandOfBlink.ts#appear) | `SND_TELEPORT` | 1 | 1 | 总是 |
| [WandOfMagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfMagicMissile.java#onSelect) → [WandOfMagicMissile.ts](/src/logic/items/wands/WandOfMagicMissile.ts#disenchantInto) | `SND_EVOKE` | 1 | 1 | 选定了要升级的物品 |

### 画面

| 原版位置 | 声音 |
|---|---|
| [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add) | 开始燃烧且看得见时 |
| [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop,update) | 金币落地，速度在 0.9 到 1.1 之间随机；别的物品落到水里（含水井和炼金锅）或地上，音量 0.8、速度 1.2。两种都只在看得见时放 |
| [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning)、[DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay)、[IceBlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java#melt) | 闪电、射线、冰融化。冰融化只在看得见时放 |
| [BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java#onComplete) | 打铁，只在看得见时放，音量按到英雄的距离算，速度 0.8 |
| [WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java#die)、[WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap)、[BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#onComplete) | 法师消失（只在看得见时放）、术士和燃烧之拳的远程攻击 |

画面经 `src/render/sound.ts` 的 `playSound` 放，不经过事件。

### 界面

- 按下普通按钮、退出按钮、设置按钮时放点击声，在按下时响，不等松开；网页版相同。[RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#onTouchDown) [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#onTouchDown) [PrefsButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/PrefsButton.java#onTouchDown)
- 点击声，左右音量 0.7、速度 1.2：标签页、背包格子、排行榜里的物品、徽章列表和徽章页。[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#onClick) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onTouchDown) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#onTouchDown) [BadgesList.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BadgesList.java#onClick) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#onClick)
- 状态栏的菜单按钮（按下时响）、铁匠的物品格、音效开关。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#onTouchDown) [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#onTouchDown) [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#L128-L135)
- 标题页的大按钮速度 0.8；选职业页的职业牌速度 1.2，挑战按钮原速。都在按下时响。[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#onTouchDown) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onTouchDown)
- 得到徽章的横幅造出来时放 `SND_BADGE`。[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#BadgeBanner) 网页版这个横幅归界面，由 [BadgeBanner.tsx](/src/ui/hud/BadgeBanner.tsx) 放。
- 网页版死亡横幅下面的 Start New Game 按钮是原版没有的，同样在按下时放点击声。

## 哪一页放哪首音乐

每一页进入时放音乐并把音量设成满。没有列出的页面接着放上一页的。

| 页面 | 音乐 |
|---|---|
| [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#create)、[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#create)、[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#create) | `theme.mp3` |
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create) | `game.mp3` |
| [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create) | `surface.mp3` |

全部循环。过场页在读档或下到第一层时，提示文字淡出的同时把音量降到 0，因为地牢要换曲子。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#update)

## 网页版怎么做

平台服务放 `src/platform/`，用 Web Audio，不加依赖：

| 文件 | 内容 |
|---|---|
| `audio-output.ts` | 下面两个类向运行环境要什么：载入、放一段、现在能不能出声 |
| `Sample.ts` | 短声音的规则，不碰浏览器 |
| `Music.ts` | 背景音乐的规则，不碰浏览器 |
| `web-audio.ts` | 用 Web Audio 实现 `audio-output.ts`，以及监听玩家操作和页面切到后台 |
| `sound-fetcher.ts` | 按文件名取字节：内嵌的、声音包里的、单独下载的 |

短声音怎样拼成一个文件见[技术选型的声音一节](/docs/architecture/tech-stack.md#声音)。载入时的做法：

- 声音包等第一帧画出来以后才下载，音效关着时不下载。边下边切，一段到齐就解码。开着音效时，三首曲子等声音包下完或失败再下，最多等 8 秒，中途关掉音效马上下；等的时候换了曲子，旧的不下载。下载中 10 秒没有新数据就中止，按下载失败处理。交给解码器的字节不留着，重新载入时再下一次整包。下载失败、中途断开或内容不对时隔 2 秒再试一次；两次都失败就记下，以后放声音和再开音效都不再请求，刷新页面才重来。
- 全部声音载完就解码，不等到第一次放时才解：`Sample.play` 只放解码好的（原版的 `SoundPool` 也是载入时解码），按需解码会让每个声音第一次放不出来。解码是异步的，不卡画面，量到的数字见[技术选型的声音一节](/docs/architecture/tech-stack.md#声音)；采样共约 9.2 MiB（48000 Hz）。
- 点击声编在主程序里，页面脚本跑起来马上解码，音效关着时也解码，第一次点击和打开音效开关时都能响。

和原版不同或原版没有的问题：

- 浏览器在玩家第一次按键或点击以前不让出声。每次浏览器认的操作（Esc 以外的按键、鼠标按下、手指抬起、点击）都尝试恢复 `AudioContext`。这以前要放的短声音直接丢掉，否则第一次点击时会一起响；音乐照常开始，停在开头，能出声时从头放。
- 带着阴影状态（`Shadows`）的存档读出来时，原版把状态重新挂到角色身上，会放一次 `SND_MELD`。[Char.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/Char.java#restoreFromBundle) [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#attachTo) 网页版不响：读档和换层期间没有地牢画面，规则代码的事件一律不发，见 [LevelChange.ts](/src/logic/LevelChange.ts)。
- 切后台时挂起整个 `AudioContext`，回来恢复，声音和音乐都停在原处。
- 音乐整首解码后循环播放。只留着当前这一首解码后的数据。
- 文件取不到或解码失败时在控制台留一条警告，不抛错，游戏照常。下次再要时重新取。
- 曲子要先下载再解码。载入中关掉音乐，载完不放；载入中再要放同一首，接着用这一次载入，不重新取。原版只有同一首正在放时才不重来。
- 地牢画面出错停下时音乐也停掉。

界面里接上的部分在 `src/ui/audio.ts`：建实例，载入声音清单，接上画面的 `playSound`，把 `sound` 事件换成 `Sample.play` 的参数。页面入口调用一次，这时放主题曲；地牢场景建好时换成 `game.mp3`，回主菜单换回主题曲。点击声在 `src/ui/widgets/click.ts`。
