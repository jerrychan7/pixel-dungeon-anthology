// 对应 [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#prize:91-106)、[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#prize:87-102)。
// 原版两个类各写了一份，只有件数不同，这里合成一份。

import type { Armor } from '@logic/items/armor/Armor';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { Random } from '@logic/outside';

function weaponOrArmor(): Weapon | Armor {
  return Generator.randomOf(Random.oneOf(ItemCategory.WEAPON, ItemCategory.ARMOR));
}

// 造 count 件武器或护甲，留等级最高的，等级相同留先造的。
export function bestOf(count: number): Weapon | Armor {
  let best = weaponOrArmor();
  for (let i = 1; i < count; i += 1) {
    const another = weaponOrArmor();
    if (another.level() > best.level()) {
      best = another;
    }
  }
  return best;
}
