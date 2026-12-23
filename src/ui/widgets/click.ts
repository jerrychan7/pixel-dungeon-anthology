// 按钮、标签页一类的点击声。哪个部件用哪一种：
// button 是普通按钮和勾选框，对应 [RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#onTouchDown)；
// 铁匠的物品格和状态栏的菜单按钮同样用它。
// tab 是标签页、背包格子、徽章列表，对应 [WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#onClick)。
// title 是标题页的大按钮，[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#onTouchDown)。
// shield 是选职业页的职业牌，[StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onTouchDown)。
// 工具栏、快捷栏、右边的标签、提示条、故事窗口没有点击声。

import { Assets } from '@content/Assets';
import { playSound } from '@render/sound';

const CLICKS = {
  button: { volume: 1, rate: 1 },
  tab: { volume: 0.7, rate: 1.2 },
  title: { volume: 1, rate: 0.8 },
  shield: { volume: 1, rate: 1.2 },
} as const;

export type Click = keyof typeof CLICKS;

export function playClick(kind: Click = 'button'): void {
  const { volume, rate } = CLICKS[kind];
  playSound(Assets.SND_CLICK, volume, volume, rate);
}
