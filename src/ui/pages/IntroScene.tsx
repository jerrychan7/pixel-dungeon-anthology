// 介绍页：黑底，只有一个故事窗口。点一下、按返回键、用返回手势关掉窗口，都接着开局。
// 音乐接着放上一页的。
// 对应 [IntroScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/IntroScene.java#IntroScene,TEXT,create)。

import { introText } from '@content/story-texts';
import type { JSX } from '@solidjs/web';
import { t as windowText } from '@ui/windows/i18n';
import { onSettled } from 'solid-js';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { WndStory } from '../windows/WndStory';
import { fitScale, listenEscape } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';
import './scenes.css';

export function IntroScene(props: { onDone: () => void }) {
  // 这一页自己开的窗口没有逻辑提的问题。
  const stack = new WindowStack<() => JSX.Element>(() => {});

  onSettled(() => {
    const stopScale = fitScale();
    const stopKeys = listenEscape(() => {
      stack.back();
    });
    const key: number = stack.open({
      label: windowText('WndStory.label'),
      frame: 'scroll',
      onDismiss: () => {
        props.onDone();
      },
      content: () => (
        <WndStory
          text={introText()}
          onClose={() => {
            if (stack.close(key)) {
              props.onDone();
            }
          }}
        />
      ),
    });
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  return (
    <div class="pd-page pd-black pd-intro-page">
      <WindowHost stack={stack} />
    </div>
  );
}
