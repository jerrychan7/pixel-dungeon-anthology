// 对应 [ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler,items,images,labels,known,PFX_IMAGE,PFX_LABEL,PFX_KNOWN,save,restore,image,label,isKnown,know,unknown)。
// 原版有两个构造函数，这里合成一个：bundle 传 null 是新分配，传存档容器是读档。
// has 是新加的：原版的 Wand 靠捕获 image 抛出的异常，认出没有登记外观的魔弹法杖。
// 存档的键用类的编号拼，原版用类的文本，打包以后类名会变。

import type { Bundle } from '@logic/Bundlable';
import { idOfClass } from '@logic/class-ids';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';

const PFX_IMAGE = '_image';
const PFX_LABEL = '_label';
const PFX_KNOWN = '_known';

// Java 的 remove(对象) 找不到时什么也不删；splice 的下标是 -1 时会删掉最后一项，所以要先判断。
function removeValue<T>(array: T[], value: T): void {
  const index = array.indexOf(value);
  if (index !== -1) {
    array.splice(index, 1);
  }
}

// 一类物品（例如全部药水）的外观分配，和玩家认识其中哪些。
export class ItemStatusHandler<T extends object> {
  private readonly items: readonly (new () => T)[];

  // 键是物品的类。
  private readonly images = new Map<unknown, number>();
  private readonly labels = new Map<unknown, string>();
  private readonly knownItems = new Set<new () => T>();

  // items 的次序决定取随机数的次序。allLabels 和 allImages 按下标配对，不会被改动。
  constructor(
    items: readonly (new () => T)[],
    allLabels: readonly string[],
    allImages: readonly number[],
    bundle: Bundle | null,
  ) {
    this.items = items;

    const labelsLeft = [...allLabels];
    const imagesLeft = [...allImages];

    for (const item of items) {
      if (bundle === null || !this.restore(item, bundle, labelsLeft, imagesLeft)) {
        const index = Random.Int(labelsLeft.length);

        this.labels.set(item, at(labelsLeft, index));
        labelsLeft.splice(index, 1);

        this.images.set(item, at(imagesLeft, index));
        imagesLeft.splice(index, 1);
      }
    }
  }

  // 从存档恢复一个类。存档里没有它时返回假，由调用处随机分一个。
  private restore(
    item: new () => T,
    bundle: Bundle,
    labelsLeft: string[],
    imagesLeft: number[],
  ): boolean {
    const itemName = idOfClass(item);

    if (!bundle.contains(itemName + PFX_LABEL)) {
      return false;
    }

    const label = bundle.getString(itemName + PFX_LABEL);
    this.labels.set(item, label);
    removeValue(labelsLeft, label);

    const image = bundle.getInt(itemName + PFX_IMAGE);
    this.images.set(item, image);
    removeValue(imagesLeft, image);

    if (bundle.getBoolean(itemName + PFX_KNOWN)) {
      this.knownItems.add(item);
    }
    return true;
  }

  save(bundle: Bundle): void {
    for (const item of this.items) {
      const itemName = idOfClass(item);
      bundle.put(itemName + PFX_IMAGE, present(this.images.get(item), `${itemName} 的图`));
      bundle.put(itemName + PFX_LABEL, present(this.labels.get(item), `${itemName} 的外观名`));
      bundle.put(itemName + PFX_KNOWN, this.knownItems.has(item));
    }
  }

  // 这件物品的类有没有登记外观。
  has(item: T): boolean {
    return this.images.has(item.constructor);
  }

  image(item: T): number {
    return present(this.images.get(item.constructor), `${item.constructor.name} 的图`);
  }

  label(item: T): string {
    return present(this.labels.get(item.constructor), `${item.constructor.name} 的外观名`);
  }

  isKnown(item: T): boolean {
    const cl = this.items.find((c) => c === item.constructor);
    return cl !== undefined && this.knownItems.has(cl);
  }

  // 记成认识。只剩一个不认识时，那一个也自动记成认识。
  know(item: T): void {
    this.knownItems.add(
      present(
        this.items.find((c) => c === item.constructor),
        `${item.constructor.name} 的外观`,
      ),
    );

    if (this.knownItems.size === this.items.length - 1) {
      for (const cl of this.items) {
        this.knownItems.add(cl);
      }
    }
  }

  // 返回内部的集合，不是副本，以后认识了新的，它也会变。
  known(): ReadonlySet<new () => T> {
    return this.knownItems;
  }

  unknown(): Set<new () => T> {
    return new Set(this.items.filter((c) => !this.knownItems.has(c)));
  }
}
