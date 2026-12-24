// 对应 [Belongings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#Belongings,BACKPACK_SIZE,owner,backpack,weapon,armor,ring1,ring2,WEAPON,ARMOR,RING1,RING2,storeInBundle,restoreFromBundle,getItem,getKey,countIronKeys,identify,observe,uncurseEquipped,randomUnequipped,resurrect,charge,discharge,iterator,ItemIterator,index,backpackIterator,equipped,backpackIndex,hasNext,next)。
// 原版的 ItemIterator 写成生成器方法；它的 remove 没有代码用到，不移植。
// 1.9.2a 的改动见 [Belongings.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItems)。

import { t } from '@logic/actors/hero/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Armor } from '@logic/items/armor/Armor';
import { Bag } from '@logic/items/bags/Bag';
import { Item } from '@logic/items/Item';
import { IronKey } from '@logic/items/keys/IronKey';
import { Key } from '@logic/items/keys/Key';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { Ring } from '@logic/items/rings/Ring';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { Wand } from '@logic/items/wands/Wand';
import { Random } from '@logic/outside';

const WEAPON = 'weapon';
const ARMOR = 'armor';
const RING1 = 'ring1';
const RING2 = 'ring2';

const BACKPACK_NAME = () => t('Backpack.name');

// 主背包。原版是 Bag 的匿名子类。它往英雄的容器里直接写，不单独存成一个对象，所以不用登记编号。
class Backpack extends Bag {
  constructor(owner: Hero) {
    super();
    this.nameText = BACKPACK_NAME;
    this.size = Belongings.BACKPACK_SIZE;
    this.owner = owner;
  }
}

// 键不存在、恢复失败都得到 null。存的是别的类时抛错，和 Java 的强制转换一样。
function restoreEquipped<T extends Item>(
  bundle: Bundle,
  key: string,
  c: abstract new (...args: never[]) => T,
): T | null {
  const item = bundle.get(key);
  if (item !== null && !(item instanceof c)) {
    throw new TypeError(`存档里的 ${key} 不是能装备在这一格的物品。`);
  }
  return item;
}

export class Belongings implements Iterable<Item> {
  static readonly BACKPACK_SIZE = 19;

  private readonly owner: Hero;

  readonly backpack: Bag;

  weapon: KindOfWeapon | null = null;
  armor: Armor | null = null;
  ring1: Ring | null = null;
  ring2: Ring | null = null;

  constructor(owner: Hero) {
    this.owner = owner;
    this.backpack = new Backpack(owner);
  }

  storeInBundle(bundle: Bundle): void {
    this.backpack.storeInBundle(bundle);

    bundle.put(WEAPON, this.weapon);
    bundle.put(ARMOR, this.armor);
    bundle.put(RING1, this.ring1);
    bundle.put(RING2, this.ring2);
  }

  // 法杖的充能和戒指的效果读不出来，靠这里的 activate 重新挂上。
  restoreFromBundle(bundle: Bundle): void {
    this.backpack.clear();
    this.backpack.restoreFromBundle(bundle);

    this.weapon = restoreEquipped(bundle, WEAPON, KindOfWeapon);
    this.weapon?.activate(this.owner);

    this.armor = restoreEquipped(bundle, ARMOR, Armor);

    this.ring1 = restoreEquipped(bundle, RING1, Ring);
    this.ring1?.activate(this.owner);

    this.ring2 = restoreEquipped(bundle, RING2, Ring);
    this.ring2?.activate(this.owner);
  }

  // 装备排在背包前面，子类也算。
  getItem<T extends Item>(itemClass: abstract new (...args: never[]) => T): T | null {
    for (const item of this) {
      if (item instanceof itemClass) {
        return item;
      }
    }
    return null;
  }

  // 和 like 同一个类或者是它子类的物品，装备着的和各层包里的都算。
  getItems(like: Item): Item[] {
    return [...this].filter((item) => item instanceof like.constructor);
  }

  // 只查背包，子类不算。
  getKey<T extends Key>(kind: new () => T, depth: number): T | null {
    for (const item of this.backpack) {
      if (item instanceof kind && item.constructor === kind && item.depth === depth) {
        return item;
      }
    }
    return null;
  }

  countIronKeys(): void {
    IronKey.curDepthQuantity = 0;

    for (const item of this.backpack) {
      if (item instanceof IronKey && item.depth === Dungeon.depth) {
        IronKey.curDepthQuantity += 1;
      }
    }
  }

  identify(): void {
    for (const item of this) {
      item.identify();
    }
  }

  observe(): void {
    for (const item of [this.weapon, this.armor, this.ring1, this.ring2]) {
      if (item !== null) {
        item.identify();
        Badges.validateItemLevelAquired(item);
      }
    }
    for (const item of this.backpack) {
      item.cursedKnown = true;
    }
  }

  uncurseEquipped(): void {
    ScrollOfRemoveCurse.uncurse(this.owner, this.armor, this.weapon, this.ring1, this.ring2);
  }

  // 只在最外层挑，可能挑到整个小包。
  randomUnequipped(): Item | null {
    return Random.elementOfCollection(this.backpack.items);
  }

  // depth 是要丢掉哪一层的钥匙。
  resurrect(depth: number): void {
    // 遍历途中会从背包里取出，先复制。
    const items = [...this.backpack.items];
    for (const item of items) {
      if (item instanceof Key) {
        if (item.depth === depth) {
          item.detachAll(this.backpack);
        }
      } else if (!item.unique && !item.isEquipped(this.owner)) {
        item.detachAll(this.backpack);
      }
    }

    if (this.weapon !== null) {
      this.weapon.cursed = false;
      this.weapon.activate(this.owner);
    }

    if (this.armor !== null) {
      this.armor.cursed = false;
    }

    if (this.ring1 !== null) {
      this.ring1.cursed = false;
      this.ring1.activate(this.owner);
    }
    if (this.ring2 !== null) {
      this.ring2.cursed = false;
      this.ring2.activate(this.owner);
    }
  }

  // 返回改了几根法杖。
  charge(full: boolean): number {
    let count = 0;

    for (const item of this) {
      if (item instanceof Wand && item.curCharges < item.maxCharges) {
        item.curCharges = full ? item.maxCharges : item.curCharges + 1;
        count += 1;

        item.updateQuickslot();
      }
    }

    return count;
  }

  discharge(): number {
    let count = 0;

    for (const item of this) {
      if (item instanceof Wand && item.curCharges > 0) {
        item.curCharges -= 1;
        count += 1;

        item.updateQuickslot();
      }
    }

    return count;
  }

  // 四件装备在开始时抄下来，途中换装备不影响；背包没有复制，途中不能增删。
  *[Symbol.iterator](): Generator<Item, void, undefined> {
    const equipped = [this.weapon, this.armor, this.ring1, this.ring2];
    for (const item of equipped) {
      if (item !== null) {
        yield item;
      }
    }
    yield* this.backpack;
  }
}
