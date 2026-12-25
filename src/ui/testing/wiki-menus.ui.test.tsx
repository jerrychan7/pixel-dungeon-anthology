// wiki 讲界面的第三页列出了游戏菜单和两种设置窗口里有什么。那是手写的列表，这里打开真的窗口，
// 把按钮、链接和勾选框的名字和列表比。新写的。

import { expect, test, vi } from 'vitest';
import { commands } from 'vitest/browser';
import { WIKI_LABEL } from '@shared/wiki-path';
import { t } from '@ui/windows/i18n';
import type { SettingsGame } from '../windows/settings-game';
import { WndGame } from '../windows/WndGame';
import { WndSettings } from '../windows/WndSettings';
import { setUp, settle, show } from './env';

const game: SettingsGame = {
  zoom: () => 2,
  defaultZoom: () => 2,
  minZoom: () => 1,
  maxZoom: () => 4,
  setZoom() {},
  setBrightness() {},
  setFrozen() {},
  secondQuickslot: () => false,
  setSecondQuickslot() {},
};
vi.mock('../windows/settings-game', () => ({ settingsGame: () => game }));

interface Menus {
  readonly game: readonly string[];
  readonly inGame: readonly string[];
  readonly title: readonly string[];
}

/** wiki 存下的取数结果里这几份列表的词条，换成现在显示的名字。 */
async function listed(menu: keyof Menus): Promise<string[]> {
  // 这个文件由 wiki 的快照测试写。
  // oxlint-disable-next-line typescript/no-unsafe-assignment
  const data: { menus: Menus } = JSON.parse(await commands.readFile('src/wiki/interface/data.txt'));
  // 存的就是这个目录的词条键。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return data.menus[menu].map((key) => (key === WIKI_LABEL ? key : t(key as 'WndGame.return')));
}

/** 窗口里能按的东西的名字。语言按钮后面还写着现在的语言，只取冒号以前。 */
function names(root: HTMLElement): string[] {
  return [...root.querySelectorAll('button, label, a')].map((one) => {
    const name = one.getAttribute('aria-label') ?? one.textContent;
    return name.startsWith(`${t('Language.label')}:`) ? t('Language.label') : name;
  });
}

const PHONE = { width: 390, height: 844, density: 1 };

test('游戏菜单里能出现的项和列表一样', async () => {
  await setUp(PHONE, 'en');
  const none = () => {};
  const root = show(() => (
    <WndGame
      heroClass="WARRIOR"
      challenged
      alive={false}
      onChallenges={none}
      onRestart={none}
      onRankings={none}
      onMainMenu={none}
      onReturn={none}
    />
  ));
  await settle();
  expect(names(root)).toEqual(await listed('game'));
});

test.each([
  ['inGame', game],
  ['title', undefined],
] as const)('%s 的设置里有什么和列表一样', async (menu, shown) => {
  await setUp(PHONE, 'en');
  const root = show(() => <WndSettings game={shown} />);
  await settle();
  expect(names(root)).toEqual(await listed(menu));
  // 页面上写明缩放的两个按钮上是 - 和 +。
  const zoom = [...root.querySelectorAll('.pd-zoom button[aria-label]')];
  expect(zoom.map((one) => one.textContent)).toEqual(menu === 'inGame' ? ['-', '+'] : []);
});
