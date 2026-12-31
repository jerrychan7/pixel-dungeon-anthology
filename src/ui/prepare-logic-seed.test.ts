import { expect, test, vi } from 'vitest';
import { Random } from '@logic/outside';
import { seeded } from '@platform/Random';
import { SaveStorage } from '@platform/SaveStorage';
import { prepareLogic } from './prepare-logic';

vi.mock('./trial', () => ({ trialSeed: 42 }));

// 登记整个页面只能做一次，所以这个文件只有一个用例。
test('测试局网址里给了种子时，规则代码的随机数从这个种子开始', async () => {
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map()),
    commit: () => Promise.resolve(),
    leave: () => {},
  });
  await saves.loadAll();

  prepareLogic(saves);

  const expected = seeded(42);
  expect([Random.Float(), Random.Float(), Random.Float()]).toEqual([
    expected(),
    expected(),
    expected(),
  ]);
});
