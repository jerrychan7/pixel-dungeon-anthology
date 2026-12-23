// 徽章页。离开时不保存徽章：这一页不产生新的徽章。
// 对应 [BadgesScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/BadgesScene.java#BadgesScene,TXT_TITLE,create,BadgeButton,badge,icon,layout,update,onClick,onBackPressed)。

import { t } from '@ui/pages/i18n';
import { Assets } from '@content/Assets';
import { gridRect } from '@content/sheets';
import { GameQueries } from '@logic/GameQueries';
import type { BadgeView } from '@logic/queries/records';
import type { JSX } from '@solidjs/web';
import { createSignal, For, onSettled, Show } from 'solid-js';
import { playSceneMusic } from '../audio';
import { playClick } from '../widgets/click';
import { Icon } from '../widgets/Icon';
import { badgeRect, WndBadge } from '../windows/WndBadge';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { BadgeStar } from '../widgets/BadgeStar';
import { ExitButton } from './ExitButton';
import { badgeGrid, nextSparkDelay } from './page-data';
import { fitScale, focusPage, listenEscape, pageSize } from './page-frame';
import '../widgets/widgets.css';
import './pages.css';

// 得到的徽章隔一段随机的时间闪一下。
function Sparking(props: { badge: BadgeView }) {
  const [spark, setSpark] = createSignal(0);
  onSettled(() => {
    let timer = 0;
    const wait = () => {
      timer = window.setTimeout(
        () => {
          setSpark((n) => n + 1);
          wait();
        },
        nextSparkDelay(Math.random()) * 1000,
      );
    };
    wait();
    return () => {
      window.clearTimeout(timer);
    };
  });
  return (
    <span class="pd-badge-icon">
      <Icon rect={badgeRect(props.badge.image)} />
      {/* 次数一变就换一个新的星光，动画重新放。 */}
      <For each={spark() === 0 ? [] : [spark()]}>
        {() => <BadgeStar image={props.badge.image} scale={1} />}
      </For>
    </span>
  );
}

export function BadgesScene(props: { onBack: () => void }) {
  const stack = new WindowStack<() => JSX.Element>(() => {});
  const badges = GameQueries.badges('global');
  const [grid, setGrid] = createSignal(badgeGrid(135, 240));
  const cells = () =>
    Array.from({ length: grid().columns * grid().rows }, (_, i) => badges[i] ?? null);

  onSettled(() => {
    focusPage();
    playSceneMusic('title');
    const stopScale = fitScale(() => {
      const { width, height } = pageSize();
      setGrid(badgeGrid(width, height));
    });
    const stopKeys = listenEscape(() => {
      if (stack.top === null) {
        props.onBack();
      } else {
        stack.back();
      }
    });
    return () => {
      stopScale();
      stopKeys();
      stack.clear();
    };
  });

  const open = (badge: BadgeView) => {
    stack.open({
      label: badge.description,
      content: () => <WndBadge image={badge.image} description={badge.description} />,
    });
  };

  return (
    <div class="pd-page">
      <h1 class="pd-page-title">{t('BadgesScene.title')}</h1>
      <div
        class="pd-badge-grid"
        style={{ '--columns': String(grid().columns), '--cell': String(grid().size) }}
      >
        <For each={cells()}>
          {(badge) => (
            <Show
              when={badge}
              fallback={
                <span class="pd-badge-cell">
                  <Icon rect={gridRect(Assets.LOCKED, 16, 0)} label={t('BadgesScene.locked')} />
                </span>
              }
            >
              {(got) => (
                <button
                  type="button"
                  class="pd-badge-cell"
                  aria-label={got().description}
                  onClick={() => {
                    playClick('tab');
                    open(got());
                  }}
                >
                  <Sparking badge={got()} />
                </button>
              )}
            </Show>
          )}
        </For>
      </div>
      <ExitButton
        onClick={() => {
          props.onBack();
        }}
      />
      <WindowHost stack={stack} />
    </div>
  );
}
