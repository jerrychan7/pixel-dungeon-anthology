// 真实种子上的检查：出口归组和返回长度。长度上限见 WebMCP 方案第 1 节。
import { describe, expect, test } from 'vitest';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { useTestLanguage } from '@logic/testing/use-language';
import { findExits } from './exits';
import { formatLook } from './format';
import { look } from './look';
import { Memory } from './memory';
import { startFakeGame } from './testing/fake-game';
import type { LookArgs } from './types';

const knownCount = (): number => GameQueries.known().cells.filter((cell) => cell !== null).length;

const VIEWS: readonly (readonly [LookArgs, number])[] = [
  [{ view: 'status' }, 500],
  [{ view: 'map', map: { range: 1 } }, 1100],
  [{ view: 'map', map: { range: 'all' } }, 1300],
  [{ view: 'nearest', only: 'door' }, 100],
  [{ view: 'nearest', only: 'item' }, 100],
  [{ view: 'nearest', only: 'unexplored' }, 100],
];

/**
 * 只靠走向出口和打身边的敌人探索第一层。每一步检查各视图的长度，
 * 记下走向 1 步远的出口却什么新格子都没看到的次数。
 */
function explore(
  seed: number,
  language: 'zh-Hans' | 'en',
): { readonly wasted: number; readonly left: number } {
  const game = startFakeGame({ seed });
  useTestLanguage(language);
  const memory = new Memory(1);
  let wasted = 0;
  for (let turn = 0; turn < 150; turn += 1) {
    Dungeon.hero.HP = Dungeon.hero.HT = 1000;
    const k = GameQueries.known();
    for (const [args, limit] of VIEWS) {
      const text = formatLook(look(memory, null, args));
      expect(text.length, text).toBeLessThanOrEqual(limit);
    }
    const { exits } = findExits(k, memory.triedExits);
    const [first] = exits;
    const enemy = k.enemies.find((one) => LevelGrid.distance(one.cell, k.hero.cell) === 1);
    if (enemy === undefined && first === undefined) {
      break;
    }
    const exit = first === undefined ? k.hero.cell : first.pos[1] * LevelGrid.WIDTH + first.pos[0];
    const before = knownCount();
    game.port.input.tapCell(enemy?.cell ?? exit);
    game.play.settle();
    if (enemy === undefined) {
      const gained = knownCount() > before;
      wasted += !gained && first?.steps === 1 ? 1 : 0;
      const at = GameQueries.known().hero.cell;
      if (at === k.hero.cell || (!gained && at === exit)) {
        memory.markTried(exit);
      }
    }
  }
  return { wasted, left: findExits(GameQueries.known(), memory.triedExits).exits.length };
}

describe('真实种子', () => {
  test.each([
    [1, 'zh-Hans'],
    [2, 'zh-Hans'],
    [12, 'zh-Hans'],
    [16, 'zh-Hans'],
    [1, 'en'],
    [12, 'en'],
  ] as const)(
    '种子 %i（%s）：各视图不超长，脚边的出口走过去都能看到新格子，探得完',
    (seed, language) => {
      expect(explore(seed, language)).toEqual({ wasted: 0, left: 0 });
    },
    60_000,
  );

  test('其余视图读得出背包和查看到的东西', () => {
    startFakeGame({ seed: 1, heroClass: 'MAGE' });
    const memory = new Memory(1);
    const bag = look(memory, null, { view: 'bag' });
    expect(bag.view).toBe('bag');
    const items = bag.view === 'bag' ? bag.items : [];
    expect(items.length).toBeGreaterThan(1);
    for (const item of items) {
      if (item.defaultAction !== null && item.actions.includes(item.defaultAction)) {
        expect(item.actions[0]).toBe(item.defaultAction);
      }
      expect(item.quantity).toBeGreaterThan(0);
    }
    const [first] = items;
    const detail = formatLook(look(memory, null, { view: 'item', item: first?.id ?? -1 }));
    expect(detail).toContain(`item ${first?.id ?? -1}: `);
    expect(look(memory, null, { view: 'item', item: -1 }).view).toBe('error');
  });

  test('查看一格给出地形和上面的东西，look 的长度和内容来自同一套查询', () => {
    startFakeGame({ seed: 1 });
    useTestLanguage('zh-Hans');
    const memory = new Memory(1);
    const { cell } = GameQueries.known().hero;
    const pos = [cell % LevelGrid.WIDTH, Math.floor(cell / LevelGrid.WIDTH)] as const;
    const text = formatLook(look(memory, null, { view: 'at', pos }));
    expect(text).toContain(`@${pos[0]},${pos[1]} visible: `);
    expect(text).toContain('hero ');
    expect(look(memory, null, { view: 'at', pos: [40, 0] }).view).toBe('error');
  });

  test('at 补上记住的物品，说明为空时不留分隔符', () => {
    startFakeGame({ seed: 1 });
    useTestLanguage('en');
    const memory = new Memory(1);
    const k = GameQueries.known();
    // 造一个记得有物品、现在看不见的格子：在记忆里放一堆，再让那一格离开视野。
    const cell = k.hero.cell + 1;
    memory.observe({ ...k, heaps: [{ cell, kind: 'item', name: 'key' }] });
    Dungeon.visible[cell] = false;
    const pos = [cell % LevelGrid.WIDTH, Math.floor(cell / LevelGrid.WIDTH)] as const;
    const text = formatLook(look(memory, null, { view: 'at', pos }));
    expect(text).toContain('\nitem key (old)');
    expect(text).not.toMatch(/(?: -|:) *(?:\n|$)/);
  });
});
