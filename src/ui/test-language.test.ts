// 用带记号的测试语言走一遍界面里拼文字的函数，没带记号的就是漏迁的。新写的。

import { afterAll, beforeAll, expect, test } from 'vitest';
import type { RankingView } from '@logic/GameInput';
import type { ItemView } from '@logic/queries/item-view';
import type { BagsView } from '@logic/queries/windows';
import { setLanguage } from '@shared/i18n';
import { createCellSelection } from './cell-selection';
import { errorDetail, FAILURE } from './failure-messages';
import { statGroups } from './pages/page-data';
import { interlevelErrorText, interlevelText } from './pages/scene-data';
import { startButtons } from './pages/start-state';
import { slotLabel } from './widgets/item-slot';
import { heroStats } from './windows/info-layout';
import { bagSlots } from './windows/bag-layout';
import { UnsupportedBrowserError } from '@platform/SaveOpener';
import { RendererUnavailableError } from '@render/Renderer';

beforeAll(() => {
  setLanguage('test');
});
afterAll(() => {
  setLanguage('en');
});

const MARKED = /^\[\[[\s\S]*\]\]$/;

test('启动失败页和地牢里的提示', () => {
  for (const message of Object.values(FAILURE)) {
    expect(message()).toMatch(MARKED);
  }
  for (const error of [new UnsupportedBrowserError('x'), new RendererUnavailableError('x')]) {
    const detail = errorDetail(error);
    expect(detail?.()).toMatch(MARKED);
  }
  let prompt: string | null = null;
  const selection = createCellSelection({ answer: () => {}, cancel: () => false }, () => true);
  selection.subscribe((text) => {
    prompt = text;
  });
  selection.examine();
  expect(prompt).toMatch(MARKED);
});

test('页面上的数值、过场和选职业页', () => {
  const view: RankingView = {
    heroClass: 'WARRIOR',
    className: 'x',
    tier: 1,
    level: 1,
    challenges: 0,
    equipment: [],
    quickslots: [],
    badges: [],
    strength: 10,
    health: 20,
    duration: 1,
    depth: 1,
    enemiesSlain: 0,
    goldCollected: 0,
    foodEaten: 0,
    potionsCooked: 0,
    ankhsUsed: 0,
  };
  for (const row of statGroups(view).flat()) {
    expect(row.label).toMatch(MARKED);
  }
  for (const mode of ['descend', 'ascend', 'continue', 'resurrect', 'return', 'fall'] as const) {
    expect(interlevelText(mode)).toMatch(MARKED);
  }
  expect(interlevelErrorText(new Error('x'))).toMatch(MARKED);
  const saved = startButtons('WARRIOR', true, { depth: 1, level: 1, challenges: false });
  expect(saved.kind === 'saved' ? saved.summary : '').toMatch(MARKED);
});

test('英雄窗口、背包占位格和物品格的名称', () => {
  const sheet = {
    title: 'x',
    strength: 10,
    hp: 1,
    ht: 1,
    exp: 0,
    maxExp: 1,
    goldCollected: 0,
    deepestFloor: 1,
  };
  for (const [label] of heroStats(sheet).flat()) {
    expect(label).toMatch(MARKED);
  }
  const gold: ItemView = {
    ref: 1,
    look: { image: 0, glowing: null },
    name: 'gold',
    plainName: 'gold',
    topLeft: null,
    strength: null,
    level: null,
    equipped: false,
    broken: false,
    mark: null,
    durability: null,
    hasDefaultAction: false,
  };
  const bags: BagsView = {
    equipped: [null, null, null, null],
    bags: [{ kind: 'backpack', ref: 1, title: 'b', size: 0, items: [] }],
    gold: 0,
    goldDetails: {
      item: gold,
      title: 'x',
      titleTone: 'normal',
      info: '',
      actions: [],
      defaultAction: null,
      subject: 'items.Gold',
    },
    ownerAlive: true,
  };
  for (const slot of bagSlots(bags, 'backpack')) {
    if (slot.type === 'item') {
      expect(slot.label).toMatch(MARKED);
    }
  }
  const label = slotLabel({
    ref: 1,
    look: { image: 0, glowing: null },
    name: '[[x]]:11',
    plainName: '[[x]]',
    topLeft: null,
    strength: { text: ':11', tone: 'degraded' },
    level: { text: '+1', tone: 'upgraded' },
    equipped: true,
    broken: false,
    mark: 'cursed',
    durability: 0.5,
    hasDefaultAction: true,
  });
  // 名字和每一项、项与项之间的分隔都带记号。
  expect(label.replaceAll(/\[\[[^[\]]*\]\]/g, '')).toBe('');
});
