// 覆盖：[Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#TIME_TO_UNLOCK,depth,Key,DEPTH,storeInBundle,restoreFromBundle,isUpgradable,isIdentified,status)。

import { Dungeon } from '@logic/Dungeon';
import { Key } from '@logic/items/keys/Key';
import { files } from '@logic/outside';
import { newItemWorld } from '@logic/testing/item-world';
import { beforeEach, expect, test } from 'vitest';

beforeEach(() => {
  newItemWorld();
});

test('记下造的时候在第几层', () => {
  Dungeon.depth = 7;
  const key = new Key();
  Dungeon.depth = 8;
  expect(key.depth).toBe(7);
  expect(key.status()).toBe('7\u007F');
  expect([key.stackable, key.isUpgradable(), key.isIdentified()]).toEqual([false, false, true]);
  expect(Key.TIME_TO_UNLOCK).toBe(1);
});

test('存取深度', () => {
  Dungeon.depth = 7;
  const bundle = files.newBundle();
  new Key().storeInBundle(bundle);
  expect(bundle.getInt('depth')).toBe(7);
  Dungeon.depth = 1;
  const key = new Key();
  key.restoreFromBundle(bundle);
  expect(key.depth).toBe(7);
});
