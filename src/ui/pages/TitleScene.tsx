// 标题页。打开网页先到这里。
// 原版的退出按钮网页版不放；左上角的按钮打开设置。火把是静止的图，原版是粒子效果。
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#TitleScene,TXT_PLAY,TXT_HIGHSCORES,TXT_BADGES,TXT_ABOUT,create,placeTorch,DashboardItem,SIZE,IMAGE_SIZE,image,label,createChildren,layout,onTouchDown,onTouchUp)。

import { Assets } from '@content/Assets';
import { BannerSprites } from '@content/BannerSprites';
import { Icons } from '@content/Icons';
import { gridRect } from '@content/sheets';
import type { JSX } from '@solidjs/web';
import { For, onSettled } from 'solid-js';
import { version } from '../../../package.json';
import { playSceneMusic } from '../audio';
import { playClick } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { WndSettings } from '../windows/WndSettings';
import { fitScale, focusPage, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

export type TitleTarget = 'start' | 'rankings' | 'badges' | 'about';

// image 是 dashboard.png 里的第几格。次序是横屏时从左到右的次序，竖屏排成两行两列。
const ITEMS: readonly { label: string; target: TitleTarget; image: number }[] = [
  { label: 'Play', target: 'start', image: 0 },
  { label: 'Rankings', target: 'rankings', image: 2 },
  { label: 'Badges', target: 'badges', image: 3 },
  { label: 'About', target: 'about', image: 1 },
];

const torchFrame = (frame: number) => gridRect(Assets.FIREBALL, 32, frame);

function Torch(props: { side: 'left' | 'right' }) {
  return (
    <span class={`pd-torch pd-torch-${props.side}`} aria-hidden="true">
      <Icon rect={torchFrame(0)} />
      <Icon rect={torchFrame(2)} />
      <Icon rect={torchFrame(1)} />
    </span>
  );
}

export function TitleScene(props: { onOpen: (target: TitleTarget) => void }) {
  const stack = new WindowStack<() => JSX.Element>(() => {});

  onSettled(() => {
    focusPage();
    playSceneMusic('title');
    const stopScale = fitScale();
    // 标题页本身按返回键没有作用，只用来关窗口。
    const stopKeys = listenEscape(() => {
      stack.back();
    });
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  return (
    <div class="pd-page pd-title-page">
      <h1 class="pd-logo">
        <Icon rect={BannerSprites.PIXEL_DUNGEON} label="Pixel Dungeon" />
        <Icon rect={BannerSprites.PIXEL_DUNGEON_SIGNS} class="pd-signs" />
        <Torch side="left" />
        <Torch side="right" />
      </h1>
      <nav class="pd-dashboard">
        <For each={ITEMS}>
          {(item) => (
            <button
              type="button"
              class="pd-dashboard-item"
              onClick={() => {
                playClick('title');
                props.onOpen(item.target);
              }}
            >
              <Icon rect={gridRect(Assets.DASHBOARD, 32, item.image)} />
              <span>{item.label}</span>
            </button>
          )}
        </For>
      </nav>
      <button
        type="button"
        class="pd-prefs"
        aria-label="Settings"
        onClick={() => {
          playClick();
          stack.open({ label: 'Settings', content: () => <WndSettings /> });
        }}
      >
        <Icon rect={Icons.PREFS} />
      </button>
      <p class="pd-version">v {version}</p>
      <WindowHost stack={stack} />
    </div>
  );
}
