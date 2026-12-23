// 覆盖：[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#doPickUp)、[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#doPickUp)、[KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#doEquip)。
// 捡起两枚固定等级的戒指时检查徽章，拿起武器时调用它的 activate。

import { afterEach, expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { openMagicScene } from '@logic/testing/magic-scene';

afterEach(() => {
  vi.restoreAllMocks();
});

test.each([
  ['validateRingOfHaggler', RingOfHaggler],
  ['validateRingOfThorns', RingOfThorns],
] as const)('%s在捡起时检查，并按捡到的戒指检查等级徽章', (badge, Kind) => {
  const scene = openMagicScene();
  Badges.loadGlobal();
  const own = vi.spyOn(Badges, badge).mockImplementation(() => {});
  const level = vi.spyOn(Badges, 'validateItemLevelAquired');
  const ring = new Kind();
  ring.doPickUp(scene.hero);
  expect(own).toHaveBeenCalled();
  expect(level).toHaveBeenCalledWith(ring);
});

test('拿起武器时调用它的 activate', () => {
  const scene = openMagicScene();
  const dagger = new Dagger();
  dagger.collect(scene.hero.belongings.backpack);
  const activate = vi.spyOn(dagger, 'activate');
  dagger.doEquip(scene.hero);
  expect(activate).toHaveBeenCalledWith(scene.hero);
});
