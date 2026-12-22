import type { Bundle, Bundlable } from '@logic/Bundlable';
import type { StoredClass } from '@logic/class-ids';
import { files } from '@logic/outside';
import { beforeEach, expect, test } from 'vitest';
import { FakeView } from './FakeView';
import { registerStored } from './register-stored';
import { resetLogic } from './reset-logic';

class Coin implements Bundlable {
  count = 0;

  restoreFromBundle(bundle: Bundle): void {
    this.count = bundle.getInt('count');
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put('count', this.count);
  }
}

class Charger extends Coin {}

const ENTRIES: readonly StoredClass[] = [
  { id: 'items.Coin', restorable: true, cl: Coin },
  { id: 'items.Charger', restorable: false, cl: Charger },
];

// 每个测试都登记一次，第二次起跳过。
beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  registerStored(ENTRIES);
});

test('能恢复的读回原来的内容', () => {
  const coin = new Coin();
  coin.count = 7;
  const bundle = files.newBundle();
  bundle.put('coin', coin);
  expect(bundle.get('coin')).toEqual(coin);
});

test('不能恢复的写得进去，读回来是 null', () => {
  const bundle = files.newBundle();
  bundle.put('charger', new Charger());
  expect(bundle.contains('charger')).toBe(true);
  expect(bundle.get('charger')).toBeNull();
});
