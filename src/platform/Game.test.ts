// 覆盖：[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#Game,width,height,density,timeScale,elapsed,now,step:73-73,onDrawFrame,onSurfaceChanged,onResume,onPause)。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Game, type FrameHandlers } from './Game';

let log: string[];
let clock: number;

beforeEach(() => {
  log = [];
  clock = 5000;
  vi.spyOn(Date, 'now').mockImplementation(() => clock);
  Game.width = 0;
  Game.height = 0;
  Game.elapsed = 0;
  Game.timeScale = 1;
});

afterEach(() => {
  vi.restoreAllMocks();
});

function handlers(overrides: Partial<FrameHandlers> = {}): FrameHandlers {
  return {
    switchRequestedScene: () => {
      log.push('switch');
    },
    update: () => {
      log.push(`update ${Game.elapsed}`);
    },
    draw: () => {
      log.push('draw');
    },
    pause: () => {
      log.push('pause');
    },
    ...overrides,
  };
}

test('屏幕密度和时间倍数默认是 1', () => {
  expect([Game.density, Game.timeScale]).toEqual([1, 1]);
});

test('宽或高是 0 时什么也不做，也不开始计时', () => {
  const game = new Game(handlers());
  game.onDrawFrame();
  game.onSurfaceChanged(10, 0);
  game.onDrawFrame();
  game.onSurfaceChanged(0, 20);
  game.onDrawFrame();
  expect(log).toEqual([]);
  game.onSurfaceChanged(10, 20);
  expect([Game.width, Game.height]).toEqual([10, 20]);
  clock += 1000;
  game.onDrawFrame();
  expect(log).toEqual(['switch', 'update 0', 'draw']);
});

test('第一帧的 elapsed 是 0，以后是距上一帧的秒数乘 timeScale，没有上限', () => {
  const game = new Game(handlers());
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  clock += 500;
  game.onDrawFrame();
  Game.timeScale = 2;
  clock += 250;
  game.onDrawFrame();
  clock += 60_000;
  game.onDrawFrame();
  expect(log.filter((line) => line.startsWith('update'))).toEqual([
    'update 0',
    'update 0.5',
    'update 0.5',
    'update 120',
  ]);
});

test('elapsed 在换场景之后算，用的是换场景以后的 timeScale', () => {
  const game = new Game(
    handlers({
      switchRequestedScene: () => {
        Game.timeScale = 1;
        Game.elapsed = 99;
      },
    }),
  );
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  Game.timeScale = 4;
  clock += 500;
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0.5);
});

test('换场景花的时间算进下一帧', () => {
  let cost = 700;
  const game = new Game(
    handlers({
      switchRequestedScene: () => {
        clock += cost;
        cost = 0;
      },
    }),
  );
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0);
  clock += 50;
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0.75);
});

test('画布的宽或高变成 0 再恢复，中间的时间不算进去', () => {
  const game = new Game(handlers());
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  game.onSurfaceChanged(1, 0);
  clock += 60_000;
  game.onDrawFrame();
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0);
  clock += 500;
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0.5);
});

test('恢复以后的第一帧 elapsed 是 0，之后照常', () => {
  const game = new Game(handlers());
  game.onSurfaceChanged(1, 1);
  game.onDrawFrame();
  game.onPause();
  expect(log.at(-1)).toBe('pause');
  clock += 60_000;
  game.onResume();
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0);
  clock += 500;
  game.onDrawFrame();
  expect(Game.elapsed).toBe(0.5);
});
