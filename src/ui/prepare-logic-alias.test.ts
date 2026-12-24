// 应用入口把改过名的类的旧编号登记给了平台服务的 Bundle。

import { expect, test } from 'vitest';
import { Slowness } from '@logic/items/weapon/enchantments/Slowness';
import { Bundle } from '@platform/Bundle';
import { SaveStorage } from '@platform/SaveStorage';
import { prepareLogic } from './prepare-logic';

// 登记整个页面只能做一次，所以这个文件只有一个用例。
test('1.9.1 存档里的减速附魔读回来是 Slowness', async () => {
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map<string, string>()),
    leave: () => {},
    commit: () => Promise.resolve(),
  });
  await saves.loadAll();
  prepareLogic(saves);

  const saved = new Bundle();
  saved.put('enchantment', new Slowness());
  const old = Bundle.write(saved).replace('enchantments.Slowness', 'enchantments.Slow');
  expect(Bundle.read(old)?.get('enchantment')).toBeInstanceOf(Slowness);
});
