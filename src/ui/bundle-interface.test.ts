// 覆盖：[Bundlable.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundlable.java#Bundlable,restoreFromBundle,storeInBundle)。
// 逻辑和平台服务互相不能 import，两边的接口对不对得上，要在能同时 import 它们的目录里核对。
// 界面是启动时把实现交给逻辑的地方，所以测试放在这里。

import { expect, test } from 'vitest';
import type { Bundlable, Bundle as LogicBundle } from '@logic/Bundlable';
import { Bundle } from '@platform/Bundle';

class Hero implements Bundlable {
  gold = 0;
  weapon: Bundlable | null = null;

  restoreFromBundle(bundle: LogicBundle): void {
    this.gold = bundle.getInt('gold');
    this.weapon = bundle.get('weapon');
  }

  storeInBundle(bundle: LogicBundle): void {
    bundle.put('gold', this.gold);
    bundle.put('weapon', this.weapon);
  }
}

test('按逻辑的接口写的对象，能用平台服务的容器存取', () => {
  Bundle.addClass(Hero, 'hero');
  const hero = new Hero();
  hero.gold = 7;
  hero.weapon = new Hero();

  const bundle: LogicBundle = new Bundle();
  bundle.put('hero', hero);

  const restored = bundle.get('hero');
  expect(restored).not.toBe(hero);
  expect(restored).toEqual(hero);
});
