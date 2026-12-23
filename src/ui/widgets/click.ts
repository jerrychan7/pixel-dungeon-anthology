// 按钮、标签页一类的点击声。哪个部件用哪一种：
// button 是普通按钮和勾选框。
// 对应 [RedButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/RedButton.java#onTouchDown)；
// 铁匠的物品格和状态栏的菜单按钮同样用它。
// tab 是标签页、背包格子、徽章列表。
// 对应 [WndTabbed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTabbed.java#onClick)。
// title 是标题页的大按钮。
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#onTouchDown)。
// shield 是选职业页的职业牌。
// 对应 [StartScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/StartScene.java#onTouchDown)。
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

/** 返回有没有放出来。 */
export function playClick(kind: Click = 'button'): boolean {
  const { volume, rate } = CLICKS[kind];
  return playSound(Assets.SND_CLICK, volume, volume, rate);
}

/**
 * 按下时出声的部件用。play 返回 false 表示没有放出来：手指按下时浏览器还不让页面出声，
 * 要到抬起才行，所以在随后的 click 里再放一次。
 */
export function pressSound(play: () => boolean | void) {
  let missed = false;
  return {
    press(): void {
      missed = play() === false;
    },
    /** byKeyboard：键盘触发的点击，前面没有按下过 */
    click(byKeyboard: boolean): void {
      if (byKeyboard || missed) {
        play();
      }
      missed = false;
    },
  };
}

/**
 * 给原版按下就出声的按钮用：按下时响，松开才执行 onClick。键盘触发的点击没有按下这一步，在点击时响；
 * 按下时没放出来的，也在点击时响。
 */
export function clickOnPress(onClick: () => void, kind: Click = 'button') {
  const sound = pressSound(() => playClick(kind));
  return {
    onPointerDown: (event: { readonly button: number }) => {
      if (event.button === 0) {
        sound.press();
      }
    },
    onClick: (event: { readonly detail: number }) => {
      sound.click(event.detail === 0);
      onClick();
    },
  };
}
