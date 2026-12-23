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
- `play`：正在放的就是这首时什么也不做；否则停掉旧的，记下名字，关着音乐时到此为止，开着时异步准备，准备好了从头放。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#play,onPrepared) 打不开或放的过程中出错时释放播放器，游戏继续。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#onError)
- `volume` 只改当前这个播放器，下一首新建的播放器音量是满的。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#volume)
- `enable`：关时只在正在放的时候停；开时没有在放就重放记着的那首。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#enable,isEnabled,isPlaying)
- `stop` 停掉并释放；`mute` 还忘掉记着的名字，应用销毁时用。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#stop,mute)
- 切后台时暂停，回来从暂停的位置接着放。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#pause,resume)

## 原版的问题

- `enable(false)` 只停正在放的。音乐还在准备时关掉，准备好以后照样放出来。网页版改掉了：曲子要先下载，等得久，关掉时连还在载入的也丢掉。[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#enable)

## 引擎什么时候暂停和丢弃

应用暂停时两个类都暂停，恢复时都继续，销毁时音乐 `mute`、声音 `reset`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onResume,onPause,onDestroy)

## 启动时做什么

先按设置开关两个类，再载入声音清单。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onCreate) 进入首领层前会再要一次首领的声音，幽灵造出来时会要一次幽灵的声音，清单里本来就有，重复的被跳过。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#create) [Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#Ghost) 网页版启动时一次载入 `Assets` 里全部 `SND_` 开头的文件，不再有另外两处。

设置里的两个开关默认都是开，改的时候马上生效。[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#music,soundFx) 网页版在页面入口读这两个设置，读完才开始放音乐。

## 谁放声音

### 规则代码

规则代码里放声音的地方全部改发 `sound` 事件，事件的字段和每一处的次序以[逻辑调用画面的清单](logic-to-view-calls.md#屏幕和声音)为准，这里不重列。事件带文件名、可选的音量和可选的速度，速度可以是一个范围，由接收的一方抽。原版的 [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap) 在特效包里，它在两个角色换位置时放声音；网页版这个类是规则代码 [Swap.ts](/src/logic/effects/Swap.ts)，所以同样发 `sound` 事件。

### 画面

| 原版位置 | 声音 |
|---|---|
| [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#add) | 开始燃烧且看得见时 |
| [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#drop,update) | 金币落地；物品落到水里或地上 |
| [Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#Lightning)、[DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#DeathRay)、[IceBlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java#melt) | 闪电、射线、冰融化 |
| [BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java#onComplete) | 打铁，音量按到英雄的距离算，速度 0.8 |
| [WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java#die)、[WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java#zap)、[BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java#attack) | 法师消失、术士和燃烧之拳的远程攻击 |

画面经 `src/render/sound.ts` 的 `playSound` 放，不经过事件。

### 界面

- 按下普通按钮、退出按钮、设置按钮时放点击声。[RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#onTouchDown) [ExitButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ExitButton.java#onTouchDown) [PrefsButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/PrefsButton.java#onTouchDown)
- 点击声，左右音量 0.7、速度 1.2：标签页、背包格子、排行榜里的物品、徽章列表和徽章页。[WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#onClick) [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onTouchDown) [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#onTouchDown) [BadgesList.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BadgesList.java#onClick) [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#onClick)
- 状态栏的菜单按钮、铁匠的物品格、音效开关。[StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#onClick) [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#onTouchDown) [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#L128-L135)
- 标题页的大按钮速度 0.8；选职业页的按钮速度 1.2 或原速。[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#onTouchDown) [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onTouchDown)
- 得到徽章的横幅。[BadgeBanner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BadgeBanner.java#show) 网页版这个横幅归界面。

## 哪一页放哪首音乐

每一页进入时放音乐并把音量设成满。没有列出的页面接着放上一页的。

| 页面 | 音乐 |
|---|---|
| [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#create)、[RankingsScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/RankingsScene.java#create)、[BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#create) | `theme.mp3` |
| [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create) | `game.mp3` |
| [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create) | `surface.mp3` |

全部循环。过场页在读档或下到第一层时，淡出画面的同时把音量降到 0，因为地牢要换曲子。[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#update)

## 网页版怎么做

平台服务放 `src/platform/`，用 Web Audio，不加依赖：

| 文件 | 内容 |
|---|---|
| `audio-output.ts` | 下面两个类向运行环境要什么：载入、放一段、现在能不能出声 |
| `Sample.ts` | 短声音的规则，不碰浏览器 |
| `Music.ts` | 背景音乐的规则，不碰浏览器 |
| `web-audio.ts` | 用 Web Audio 实现 `audio-output.ts`，以及监听玩家操作和页面切到后台 |

和原版不同或原版没有的问题：

- 浏览器在玩家第一次按键或点击以前不让出声。每次浏览器认的操作（Esc 以外的按键、鼠标按下、手指抬起、点击）都尝试恢复 `AudioContext`。这以前要放的短声音直接丢掉，否则第一次点击时会一起响；音乐照常开始，停在开头，能出声时从头放。
- 切后台时挂起整个 `AudioContext`，回来恢复，声音和音乐都停在原处。
- 音乐整首解码后循环播放。只留着当前这一首解码后的数据。
- 文件取不到或解码失败时在控制台留一条警告，不抛错，游戏照常。下次再要时重新取。
- 曲子要先下载再解码。载入中关掉音乐，载完不放；载入中再要放同一首，接着用这一次载入，不重新取。原版只有同一首正在放时才不重来。
- 地牢画面出错停下时音乐也停掉。

界面里接上的部分在 `src/ui/audio.ts`：建实例，载入声音清单，接上画面的 `playSound`，把 `sound` 事件换成 `Sample.play` 的参数。页面入口调用一次，这时放主题曲；地牢场景建好时换成 `game.mp3`，回主菜单换回主题曲。点击声在 `src/ui/widgets/click.ts`。
