import { expect, test } from 'vitest';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { startFakeGame } from './fake-game';

test('固定种子开局后能走一步，动画当场交还', async () => {
  const game = startFakeGame({ seed: 1 });
  const from = Dungeon.hero.pos;
  const to = LevelGrid.NEIGHBOURS8.map((offset) => from + offset).find(
    (cell) => LevelGrid.passable[cell] === true,
  );
  expect(to).toBeDefined();
  game.port.input.tapCell(to ?? from);
  for (let frame = 0; frame < 20; frame += 1) {
    await game.port.step();
  }
  expect(Dungeon.hero.pos).toBe(to);
  expect(Dungeon.hero.ready).toBe(true);
  expect(GameQueries.isAnimating()).toBe(false);
});

test('走到下楼口以后换层在下一帧做完', async () => {
  const game = startFakeGame({ seed: 1 });
  Dungeon.level.mapped.fill(true);
  Dungeon.hero.HP = Dungeon.hero.HT = 100_000;
  for (let frame = 0; frame < 2_000 && Dungeon.depth === 1; frame += 1) {
    if (Dungeon.hero.ready && !game.port.frozen()) {
      game.port.input.tapCell(Dungeon.level.exit);
    }
    await game.port.step();
  }
  expect(Dungeon.depth).toBe(2);
  expect(game.port.frozen()).toBe(false);
});
