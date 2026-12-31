// search walls，以及它和 look journal、look catalogue 的成对防泄露检查。
import { describe, expect, test } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { createAgent, formatAct, formatLook } from './index';
import { searchSpot } from './search-walls';
import { startFakeGame } from './testing/fake-game';
import { rat } from './testing/scene';
import { cellAt, knownFrom } from './testing/known-fixture';
import type { ActResult, Agent } from './types';

/** 房间是 (3,3) 到 (9,7)，其余全是墙，只看得见房间和它的墙 */
function room(change: () => void = () => {}): Agent {
  const game = startFakeGame({ seed: 1 });
  const { level, hero } = Dungeon;
  for (const mob of level.mobs) {
    Actor.remove(mob);
    level.mobs.delete(mob);
  }
  for (const heap of Array.from(level.heaps.values())) {
    heap.destroy();
  }
  level.plants.clear();
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    const x = cell % LevelGrid.WIDTH;
    const y = Math.floor(cell / LevelGrid.WIDTH);
    level.set(cell, x >= 3 && x <= 9 && y >= 3 && y <= 7 ? Terrain.EMPTY : Terrain.WALL);
  }
  level.visited.fill(false);
  level.mapped.fill(false);
  hero.pos = cellAt(4, 4);
  change();
  Dungeon.observe();
  const agent = createAgent(game.port, { rev: 1 });
  game.connect(agent);
  return agent;
}

function act(agent: Agent, command: string): Promise<ActResult> {
  const now = agent.look();
  return agent.act({ rev: now.view === 'status' ? now.status.rev : -1, do: [command] });
}

/** 东墙上一扇暗门，后面是一条通到下楼口的走廊 */
function secretDoor(): void {
  const { level } = Dungeon;
  level.set(cellAt(10, 5), Terrain.SECRET_DOOR);
  for (let x = 11; x <= 13; x += 1) {
    level.set(cellAt(x, 5), Terrain.EMPTY);
  }
  level.exit = cellAt(13, 5);
  level.set(level.exit, Terrain.EXIT);
}

describe('search walls', () => {
  test('找到暗门就停下', async () => {
    const agent = room(secretDoor);
    const result = await act(agent, 'search walls');
    expect(result.stop?.reason).toBe('found');
    expect(result.message).toBe('hidden door @10,5');
    expect(Dungeon.level.map[cellAt(10, 5)]).toBe(Terrain.DOOR);
  });

  test('搜完没有结果时说明，搜过的墙不再搜', async () => {
    const agent = room();
    const first = await act(agent, 'search walls');
    expect(first.stop?.reason).toBe('searched');
    expect(first.message).toContain('nothing found');
    expect(first.turns).toBeGreaterThan(0);
    const again = await act(agent, 'search walls');
    expect(again.stop?.reason).toBe('searched');
    expect(again.turns).toBe(0);
  });

  test('有醒着的敌人时，条件里有 new 就不走，去掉了才走', async () => {
    const agent = room(() => {
      rat(cellAt(8, 5), { awake: true });
    });
    for (const command of ['search walls', 'search walls until hp<5']) {
      const result = await act(agent, command);
      expect(result.stop?.reason).toBe('enemies');
      expect(result.turns).toBe(0);
    }
    expect((await act(agent, 'search walls until only hp<5')).stop?.reason).not.toBe('enemies');
  });

  test('背后的墙里是什么不影响返回', async () => {
    const before = formatAct(await act(room(), 'search walls'));
    const twin = room(() => {
      for (let x = 12; x <= 20; x += 1) {
        Dungeon.level.set(cellAt(x, 5), Terrain.EMPTY);
      }
      Dungeon.level.exit = cellAt(20, 5);
      Dungeon.level.set(Dungeon.level.exit, Terrain.EXIT);
    });
    expect(formatAct(await act(twin, 'search walls'))).toBe(before);
  });

  test('先搜死胡同尽头和背后大片未知的墙，对面走不上去的墙不搜', () => {
    // 走廊右端是死胡同；左边房间的墙背后都已经知道是墙
    const k = knownFrom([
      '##############',
      '#####     ####',
      '##@.........# ',
      '#####     ####',
      '##############',
    ]);
    const spot = searchSpot(k, new Set(), new Set());
    expect(spot).toBe(cellAt(11, 2));
    const all = new Set(Array.from({ length: LevelGrid.LENGTH }, (_, cell) => cell));
    expect(searchSpot(k, all, new Set())).toBeNull();
  });
});

test('journal 和 catalogue 不透露没认出的药水是哪一种', () => {
  const views = (potion: new () => PotionOfHealing | PotionOfToxicGas): string[] => {
    const agent = room();
    new potion().collect(Dungeon.hero.belongings.backpack);
    return (['journal', 'catalogue'] as const).map((view) => formatLook(agent.look({ view })));
  };
  const first = views(PotionOfHealing);
  expect(views(PotionOfToxicGas)).toEqual(first);
  expect(first[0]).toBe('journal: nothing noted yet');
  expect(first[1]).toContain('potions identified: ');
  expect(first[1]).toContain('. not yet: ');
});
