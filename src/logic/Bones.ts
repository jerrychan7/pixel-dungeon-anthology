// 对应 [Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#Bones,BONES_FILE,LEVEL,ITEM,depth,item,leave,get)。
// 普通关卡和首领关卡都 import 它，所以造金币用 classOf。

import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { Ring } from '@logic/items/rings/Ring';
import { files, Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { present } from '@shared/at';

const BONES_FILE = 'bones.dat';

const LEVEL = 'level';
const ITEM = 'item';

// 那件物品在第几层。-1 表示还没有读过文件，0 表示已经被捡走。
let depth = -1;
let item: Item | null = null;

onReset(() => {
  depth = -1;
  item = null;
});

function randomEquipped(): Item | null {
  const { weapon, armor, ring1, ring2 } = Dungeon.hero.belongings;
  switch (Random.Int(4)) {
    case 0:
      return weapon;
    case 1:
      return armor;
    case 2:
      return ring1;
    default:
      return ring2;
  }
}

function gold(): Item {
  return new (classOf('Gold'))(Dungeon.gold > 0 ? Random.IntRange(1, Dungeon.gold) : 1);
}

// 上一个死去的英雄留下的一件物品，四个职业、所有局共用一份。
export class Bones {
  // 留在内存里的就是英雄身上的那个对象，写完文件以后它还会被鉴定，和原版一样。
  static leave(): void {
    item = randomEquipped() ?? gold();
    ({ depth } = Dungeon);

    const bundle = files.newBundle();
    bundle.put(LEVEL, depth);
    bundle.put(ITEM, item);
    files.write(BONES_FILE, bundle);
  }

  // 当前层有遗骨时取出来，没有时返回 null。
  static get(): Item | null {
    if (depth === -1) {
      const bundle = files.read(BONES_FILE);
      if (bundle === null) {
        return null;
      }
      const stored = bundle.get(ITEM);
      if (stored !== null && !(stored instanceof Item)) {
        throw new TypeError('遗骨文件里的 item 不是物品。');
      }
      depth = bundle.getInt(LEVEL);
      item = stored;
    }

    if (depth !== Dungeon.depth) {
      return null;
    }

    // 先当作已经捡走，再处理物品：处理时抛错的话，下次不会再抛。
    files.delete(BONES_FILE);
    depth = 0;

    const found = present(item, '遗骨里的物品');
    if (!found.stackable) {
      found.cursed = true;
      found.cursedKnown = true;
      if (found.isUpgradable()) {
        const lvl = Math.trunc(((Dungeon.depth - 1) * 3) / 5) + 1;
        if (lvl < found.level()) {
          found.degradeBy(found.level() - lvl);
        }
        found.levelKnown = false;
      }
    }

    // 每局的宝石重新分配过。
    if (found instanceof Ring) {
      found.syncGem();
    }

    return found;
  }
}
