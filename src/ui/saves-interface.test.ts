// 逻辑声明的 SaveFiles 和平台服务的 SaveStorage 对不对得上，要在能同时 import 两边的目录里核对。

import { expect, test } from 'vitest';
import type { SaveFiles } from '@logic/outside';
import { SaveStorage } from '@platform/SaveStorage';

test('平台服务的存档可以直接交给逻辑用', async () => {
  const storage = new SaveStorage({
    loadAll: () => Promise.resolve(new Map()),
    leave: () => {},
    commit: () => Promise.resolve(),
  });
  await storage.loadAll();

  const files: SaveFiles = storage;
  const bundle = files.newBundle();
  bundle.put('depth', 3);
  files.write('game.dat', bundle);
  expect(files.read('game.dat')?.getInt('depth')).toBe(3);
  files.setAside('game.dat');
  expect(files.read('game.dat')).toBeNull();
  expect(files.delete('game.dat.damaged-1')).toBe(true);
});
