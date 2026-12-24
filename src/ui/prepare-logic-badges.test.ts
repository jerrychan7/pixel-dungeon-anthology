import { expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { Badge } from '@content/Badge';
import { Bundle } from '@platform/Bundle';
import { SaveStorage } from '@platform/SaveStorage';
import { prepareLogic } from './prepare-logic';

// 登记整个页面只能做一次，所以读得出来的徽章文件单独放一个测试文件。
test('读得出来的徽章文件原样保留，不另存', async () => {
  const bundle = new Bundle();
  bundle.put('badges', [Badge.MONSTERS_SLAIN_1]);
  const text = Bundle.write(bundle);
  const commit = vi.fn(() => Promise.resolve());
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map([['badges.dat', text]])),
    leave: () => {},
    commit,
  });
  await saves.loadAll();
  const setAside = vi.spyOn(saves, 'setAside');

  prepareLogic(saves);
  await saves.flush();

  expect(Badges.isUnlocked(Badge.MONSTERS_SLAIN_1)).toBe(true);
  expect(setAside).not.toHaveBeenCalled();
  expect(commit).not.toHaveBeenCalled();
});
