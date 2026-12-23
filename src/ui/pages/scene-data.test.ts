import { expect, test } from 'vitest';
import {
  ERR_FILE_NOT_FOUND,
  fadesMusic,
  interlevelErrorText,
  type InterlevelSteps,
  pageAfterAmulet,
  runInterlevel,
} from './scene-data';

function steps(log: string[], overrides: Partial<InterlevelSteps> = {}): InterlevelSteps {
  const step = (name: string) => () => {
    log.push(name);
    return Promise.resolve();
  };
  return {
    fadeIn: step('fadeIn'),
    painted: step('painted'),
    run: () => {
      log.push('run');
    },
    fadeOut: step('fadeOut'),
    cancelled: () => false,
    ...overrides,
  };
}

test('过场先淡入、画出一帧，再换层和淡出', async () => {
  const log: string[] = [];
  await expect(runInterlevel(steps(log))).resolves.toEqual({ kind: 'done' });
  expect(log).toEqual(['fadeIn', 'painted', 'run', 'fadeOut']);
});

test('换层出错时不淡出，把错误交出来', async () => {
  const log: string[] = [];
  const error = new Error('坏了');
  const result = await runInterlevel(
    steps(log, {
      run: () => {
        throw error;
      },
    }),
  );
  expect(result).toEqual({ kind: 'error', error });
  expect(log).toEqual(['fadeIn', 'painted']);
});

test('页面已经拆掉时不换层', async () => {
  const log: string[] = [];
  await expect(runInterlevel(steps(log, { cancelled: () => true }))).resolves.toEqual({
    kind: 'cancelled',
  });
  expect(log).not.toContain('run');
});

test('错误窗口里的话', () => {
  expect(interlevelErrorText(new Error(ERR_FILE_NOT_FOUND))).toBe(
    'File not found. For some reason.',
  );
  expect(interlevelErrorText(new Error('别的'))).toBe('Something went wrong...');
});

test('读档和下到第一层时音乐跟着淡出', () => {
  expect(fadesMusic('continue', 7)).toBe(true);
  expect(fadesMusic('descend', 1)).toBe(true);
  expect(fadesMusic('descend', 2)).toBe(false);
  expect(fadesMusic('ascend', 1)).toBe(false);
});

test('护身符页选结束以后去哪里', () => {
  expect(pageAfterAmulet(false)).toBe('rankings');
  expect(pageAfterAmulet(true)).toBe('title');
});
