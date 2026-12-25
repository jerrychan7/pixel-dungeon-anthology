// 第一次玩时的介绍页：单独一页，黑底，选职业页的东西一样都不在；怎样关掉都接着开局。新写的。

import { present } from '@shared/at';
import { createSignal, Show } from 'solid-js';
import { expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { appSettings } from '../app-settings';
import { loadImages } from '../testing/browser';
import { press, settle, setUp, show, startGame } from '../testing/env';
import { VIEWPORTS } from '../testing/viewports';
import { fadesIn, type Page } from './navigation';
import { StartScene } from './StartScene';
import { StoryPages } from './StoryPages';
import '../widgets/widgets.css';

const SMALL = present(VIEWPORTS[0], '小手机竖屏');
// 介绍页用不到图片仓库，只有结局页用。
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
const images = {} as Parameters<typeof StoryPages>[0]['images'];

const find = (selector: string) => present(document.querySelector<HTMLElement>(selector), selector);

test.each([
  [
    '点故事',
    async () => {
      press(find('.pd-story'));
    },
  ],
  ['按 Esc 或返回手势', () => userEvent.keyboard('{Escape}')],
  [
    '点窗口外面',
    async () => {
      press(find('dialog.pd-window'));
    },
  ],
])('%s：介绍页上没有选职业页，关掉以后开局', async (_name, close) => {
  // 开一局只是为了让规则代码能回答选职业页的查询。
  startGame();
  appSettings.setIntro(true);
  await setUp(SMALL, 'zh-Hans');
  await loadImages();

  const go = vi.fn<(page: Page) => void>();
  const [page, setPage] = createSignal<Page>({ kind: 'start', error: null });
  const move = (next: Page) => {
    go(next);
    setPage(next);
  };
  show(() => (
    <div class="pd-fading">
      <Show when={page().kind === 'start'}>
        <StartScene
          settings={appSettings}
          error={null}
          onLaunch={(launch) => {
            move({ kind: 'dungeon', launch });
          }}
          onIntro={(launch) => {
            move({ kind: 'intro', launch });
          }}
          onBack={() => {}}
        />
      </Show>
      <StoryPages page={page()} images={images} go={move} onError={() => {}} />
    </div>
  ));
  await settle();

  const newGame = [...document.querySelectorAll('.pd-start-actions button')].at(-1);
  press(present(newGame, '新游戏'));
  await settle();
  // 有存档时先确认。
  const yes = document.querySelector('.pd-window .pd-button');
  if (yes !== null) {
    press(yes);
    await settle();
  }

  expect(document.querySelector('.pd-start, .pd-shields')).toBeNull();
  expect(getComputedStyle(find('.pd-intro-page')).backgroundColor).toBe('rgb(0, 0, 0)');
  expect(document.querySelectorAll('dialog[open]')).toHaveLength(1);
  expect(document.activeElement).toBe(find('.pd-story'));
  expect(fadesIn('start', 'intro')).toBe(true);
  expect(appSettings.intro()).toBe(false);
  expect(go.mock.calls.map(([next]) => next.kind)).toEqual(['intro']);

  await close();
  await settle();
  expect(go.mock.calls.map(([next]) => next.kind)).toEqual(['intro', 'dungeon']);
  expect(go.mock.lastCall?.[0]).toMatchObject({
    launch: { kind: 'new', skipFirstStory: false },
  });
  expect(document.querySelector('dialog, .pd-start, .pd-intro-page')).toBeNull();
});
