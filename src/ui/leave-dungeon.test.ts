import { expect, test, vi } from 'vitest';
import { closeForTravel, createSurfaceBadge, stopOnCrash } from './leave-dungeon';
import { failed } from './startup';

test('换层前先存档再关掉这一层', () => {
  const log: string[] = [];
  closeForTravel({
    save: () => {
      log.push('save');
    },
    closeLevel: () => {
      log.push('close');
    },
  });
  expect(log).toEqual(['save', 'close']);
});

test('走到地面的徽章只取这一步得到的', () => {
  const badge = createSurfaceBadge();
  badge.handle({ kind: 'badge', badge: 'LEVEL_REACHED_1' });
  expect(badge.reach({ reachSurface: () => {} })).toBeNull();
  const reachSurface = () => {
    badge.handle({ kind: 'badge', badge: 'HAPPY_END' });
  };
  expect(badge.reach({ reachSurface })).toBe('HAPPY_END');
});

test('出错时推迟一步，先存档再换成失败；存档抛错也照样换', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const error = new Error('boom');
  const save = vi.fn(() => {
    throw new Error('disk');
  });
  const fail = vi.fn();
  stopOnCrash(error, save, fail);
  expect(save).not.toHaveBeenCalled();
  await Promise.resolve();
  expect(save).toHaveBeenCalledOnce();
  expect(fail).toHaveBeenCalledWith(failed('游戏出错了，请刷新页面。', error, false));
  vi.restoreAllMocks();
});
