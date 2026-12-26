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

// 那件物品在第几层。-1 表示要读文件，0 表示已经被捡走。
let depth = -1;
let item: Item | null = null;
// 读文件时的英雄。换了英雄（开新局、读档）就重新读，物品对象不跨局使用。
let reader: unknown = null;

onReset(() => {
  depth = -1;
  item = null;
  reader = null;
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
  // 和原版不同：内存里不留英雄身上的那个对象，取出时从文件恢复，见
  // [物品来自内存还是文件](/docs/research/original/belongings-and-records.md#物品来自内存还是文件)。
  static leave(): void {
    const bundle = files.newBundle();
    bundle.put(LEVEL, Dungeon.depth);
    bundle.put(ITEM, randomEquipped() ?? gold());
    files.write(BONES_FILE, bundle);

    depth = -1;
    item = null;
  }

  // 当前层有遗骨时取出来，没有时返回 null。
  static get(): Item | null {
    if (depth === -1 || reader !== Dungeon.hero) {
      const bundle = files.read(BONES_FILE);
      if (bundle === null) {
        depth = -1;
        item = null;
        return null;
      }
      const stored = bundle.get(ITEM);
      if (stored !== null && !(stored instanceof Item)) {
        throw new TypeError('遗骨文件里的 item 不是物品。');
      }
      depth = bundle.getInt(LEVEL);
      item = stored;
      reader = Dungeon.hero;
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
