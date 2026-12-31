import { expect, test } from 'vitest';
import { openTrialSaves } from './trial-saves';

test('测试局里的进度和记录能读回；另开一页、离开后重开都从空的开始', async () => {
  const files = [
    'warrior.dat',
    'warrior1.dat',
    'badges.dat',
    'rankings.dat',
    'game_0.dat',
    'bones.dat',
  ];
  const first = await openTrialSaves();
  for (const name of files) {
    const bundle = first.newBundle();
    bundle.put('name', name);
    first.write(name, bundle);
  }
  await first.flush();
  const second = await openTrialSaves();
  for (const name of files) {
    expect(second.read(name)).toBeNull();
    expect(first.read(name)?.getString('name')).toBe(name);
  }
  expect(second.delete('warrior.dat')).toBe(false);
  expect(first.delete('warrior.dat')).toBe(true);
  first.leave();
  const fresh = await openTrialSaves();
  for (const name of files) {
    expect(fresh.read(name)).toBeNull();
  }
});
