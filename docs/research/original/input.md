# 触摸和按键调研

本文覆盖引擎的 [Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#Keys)、`Game` 里攒着触摸和按键的部分，以及 [Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#Touchscreen) 在网页版里的做法。`Touchscreen` 和用它的 `TouchArea` 在原版里怎么工作，见[场景树调研](noosa-scene-graph.md#点击区域toucharea-和-touchscreen)，这里不重复。

## 先攒着，更新时处理

- 安卓的界面线程收到触摸就复制一份放进 `motionEvents`，收到按键就放进 `keysEvents`。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#motionEvents,keysEvents,onTouch,onKeyDown,onKeyUp)
- 每帧更新时，在场景更新之前先处理全部触摸，再处理全部按键，处理完清空。触摸和按键之间到来的先后不保留。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#update:292-299)
- 音量键不放进列表，返回假，由系统调音量；其他按键都返回真，系统不再处理。[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onKeyDown:165-169,onKeyUp:180-184)

## 按键：Keys

- `Keys` 把每个按下和松开换成 `Key`，逐个发给 `event` 的监听者，后登记的先收到。[Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#event,processTouchEvents) `Key` 有键的编号 `code` 和是不是按下 `pressed`。[Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#Key,code,pressed) 处理方法也叫 `processTouchEvents`，处理的却是按键。
- 只有返回键 `BACK` 和菜单键 `MENU` 有代码处理；`VOLUME_UP`、`VOLUME_DOWN` 只在 `Game` 里用来放过音量键。[Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#BACK,MENU,VOLUME_UP,VOLUME_DOWN)
- 监听者只有两种，都只处理按下。场景在创建时登记，销毁时取消。[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#create,destroy) 窗口在构造时登记，销毁时取消，收到任何键都拦住后面的监听者，松开也拦，所以窗口开着时场景收不到按键，几层窗口叠着时只有最上面的收到。[Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#onSignal,destroy)

## 换场景时还按着的手指

`PixelScene` 销毁时移除 `Touchscreen.event` 的全部监听者，但不清空 `pointers`。[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#destroy) 换场景以后再抬起的手指照样通知新场景。新场景的 `TouchArea` 没有见过它按下，所以只调用 `onTouchUp`，不算点击。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:67-76) 移植后不能在换场景时顺手清空 `pointers`，否则行为不同。

## 网页版怎么做

这些都是平台服务，放 `src/platform/`：

| 文件 | 内容 |
|---|---|
| [Touchscreen.ts](/src/platform/Touchscreen.ts) | 手指的记录和通知，不碰浏览器 |
| [Keys.ts](/src/platform/Keys.ts) | 按键的通知，不碰浏览器 |
| [input-queue.ts](/src/platform/input-queue.ts) | 攒着触摸和按键的两个列表。主循环在每帧更新场景之前调用 `processInput` |
| [browser-input.ts](/src/platform/browser-input.ts) | 接收浏览器的指针事件和键盘事件，换算以后放进列表 |

### 触摸

- 手指、触控笔、鼠标左键都当成触摸，用 `pointerId` 当手指的编号。鼠标的其他键不算，macOS 上按住 Ctrl 点左键也不算，画布上不打开浏览器的菜单。几个键一起按时，浏览器只为第一个按下和最后一个松开发出按下和抬起，中间的变化要从移动事件里的 `buttons` 看出来。
- 位置换算成画布像素，保留小数。画布在页面上占的大小和它的像素尺寸可以不同。
- 安卓把同时移动的几根手指放在一个事件里，更新完全部位置才通知一次。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:62-68) 浏览器每根手指各发一个事件，所以网页版每根手指通知一次。双指缩放总是从开始时的缩放和距离算起，中间多算一次不影响最后的结果。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onDrag)
- 没有按下过的手指发来的移动和抬起直接忽略。安卓没有这种情况，浏览器有：鼠标没按着也会移动，也会在画布外面按下、移进来再松开。
- 按下时捕获指针，拖到画布外面松开也收得到。失去捕获、或者停止接收时还按着的手指，都当成取消，否则它会一直留在 `pointers` 里。画布设 `touch-action: none`，否则手指一拖动，浏览器就当成滚动页面，随即取消触摸。

### 浏览器取消触摸

原版不处理取消，手指会留在 `pointers` 里，`TouchArea` 也一直以为它按着：下一根手指按下会被当成第二根手指，开始双指缩放。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:46-79) [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchDown) 网页版照抬起处理，手指不会一直算按着；同时把 `Touch.canceled` 设成真。

[TouchArea.ts](/src/render/noosa/TouchArea.ts) 看到它是真，就只调用 `onTouchUp`，不调用 `onClick`，否则被打断的触摸会让英雄走动。子类不用再判断要不要算点击。

移植 `CellSelector` 时还有一处要收尾：它的 `dragging` 是在 `onClick` 里清掉的，[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onClick) 拖动途中被取消时没有这次调用，`dragging` 会留着，下一次点击就会失效。所以在 `onTouchUp` 里，如果不在双指缩放、抬起的是 `touch`、并且 `canceled` 是真，就把 `dragging` 设成假。双指缩放途中取消一根时不用管：`touch` 记着还按着的那一根，等它抬起时照常清掉。[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#onTouchUp)

### 按键

- `Esc` 当返回键，键盘上的菜单键（`ContextMenu`）当菜单键，这两个键不再交给浏览器。其他键不处理，留给浏览器，音量键也在其中，所以不需要 `VOLUME_UP`、`VOLUME_DOWN`。
- 一直按着时浏览器反复发出按下，只取第一次，否则会连着关掉几层窗口。
- 输入法正在用的按键、焦点在输入框里时的按键、页面上别的代码已经处理过（`defaultPrevented`）的按键，都不处理。
- 窗口用浏览器自带的 `<dialog>`，写 `closedby="none"` 并取消 `cancel` 事件，浏览器不自己关它：有的窗口不许关，有的关掉后要接着处理，只能由窗口栈来关。

### 安卓的返回手势和返回键

安卓上按返回不发按键事件。[back-gesture.ts](/src/ui/back-gesture.ts) 用浏览器的 `CloseWatcher` 接收，收到以后在 `window` 上发出 `Esc` 的按下和松开，之后和键盘的 `Esc` 是同一段代码。页面上没有开着的对话框、不在标题页以外的页面、也没有地牢画布时不建 `CloseWatcher`，返回照常离开网页。所以没开窗口的标题页按返回会离开；地牢里不会离开，返回只在打开和关掉菜单，和原版一样。结局页、换层过场和不许关的窗口按返回什么也不发生。

没有用浏览器的历史记录（`pushState` 加 `popstate`），原因：

- 加进历史的记录会同时改变电脑上的后退按钮和 iPhone 的滑动返回；刷新以后记录还留着，离开网页要多按几次；地址里的 `lang`、`dir` 参数要跟着维护；回到标题页时还要自己调用 `history.back()` 把记录去掉。
- Chrome 的后退按钮会跳过用户没操作过页面时加的记录。[Chromium 的说明](https://chromium.googlesource.com/chromium/src/+/main/docs/history_manipulation_intervention.md) 按一次返回以后不碰屏幕接着按第二次，补加的那一条会被跳过，直接离开网页。

用 `CloseWatcher` 时要注意的事（规则见 [HTML 规范](https://html.spec.whatwg.org/multipage/interaction.html#close-requests-and-close-watchers)）：

- 它收到一次返回就失效，要重新建。用户没操作过页面时也能重新建，所以连续按返回每一次都接得到。
- 浏览器给每个打开的 `<dialog>` 也建一个，`closedby="none"` 的那个什么也不做。返回只交给最后一组，用户操作过页面以后新建的会另起一组。所以开着的对话框变了就要重建网页自己的这个。不重建的话，打开窗口以后按返回什么也不发生（在桌面 Chrome 159 上核对过）。`popover="manual"` 的元素不参与。
- 电脑上按 `Esc` 也会触发它，但网页取消了 `keydown` 就不会。页面接 `Esc` 的地方都调用 `preventDefault()`，所以按一次只处理一次。新加接 `Esc` 的地方也要这样做。
- 全屏时返回先退出全屏，网页收不到。

只有浏览器同时支持 `CloseWatcher` 和 `<dialog>` 的 `closedby` 时才接返回（看 `HTMLDialogElement.prototype` 上有没有 `closedBy`）。Chrome 和 Edge 126 到 133 有前者没有后者：对话框自己的 `CloseWatcher` 在那里不会停用，网页新建的可能和它分在一组，一次返回两个一起触发。按规范推断，这会让浏览器关掉不许关的窗口，窗口栈却以为它还开着；没有在这些版本上试过。

支持情况（MDN 的兼容性数据：[CloseWatcher](https://developer.mozilla.org/en-US/docs/Web/API/CloseWatcher#browser_compatibility)、[closedBy](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/closedBy#browser_compatibility)）：两者都支持的是 Chrome 和 Edge 134 起、Firefox 149 起、Safari 27.3 起。iPhone 的滑动返回是浏览历史里的后退，不经过 `CloseWatcher`。别的浏览器上网页不接返回，和以前一样。

没有在安卓设备或模拟器上核对过。核对过的是桌面 Chrome 159 设成安卓的屏幕和用户代理：用真实的 `Esc` 按键（先挡掉网页对它的处理）和 `requestClose()` 触发 `CloseWatcher`。

## 容易写错的地方

- 监听者的先后：两个 `event` 都是后登记的先收到。
- 抬起时先从 `pointers` 里删掉，再通知；抬起不更新 `current`。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:70-77)
- 移动通知的是空，不是手指。[Touchscreen.java](/pd.ignore/original/PD-classes/com/watabou/input/Touchscreen.java#processTouchEvents:67-67)
- 按下和抬起通知的是同一个 `Touch` 对象，`TouchArea` 用它判断是不是同一根手指。[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#onSignal:71-74)
- 先处理触摸，后处理按键。
