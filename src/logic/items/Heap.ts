// 对应 [Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#Heap,TXT_MIMIC,SEEDS_TO_POTION,FADE_TIME,HEAP,FOR_SALE,CHEST,LOCKED_CHEST,CRYSTAL_CHEST,TOMB,SKELETON,MIMIC,HIDDEN,type,pos,items,image,glowing,open,size,pickUp,peek,drop,replace,burn,freeze,transmute,burnFX,evaporateFX,isEmpty,destroy,POS,TYPE,ITEMS,restoreFromBundle,storeInBundle) 的全部成员，类型的枚举在 HeapType.ts。
// 原版的 sprite 不保留，换成 dropped 和 changed 两个方法。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { ItemLook } from '@logic/GameEvent';
import type { Glowing } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Wraith } from '@logic/actors/mobs/Wraith';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Dewdrop } from '@logic/items/Dewdrop';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { notify, Random } from '@logic/outside';
import { PlantSeed } from '@logic/plants/Plant';
import { Statistics } from '@logic/Statistics';
import { at, present } from '@shared/at';
import { t } from '@logic/items/i18n';

const SEEDS_TO_POTION = 3;

const FADE_TIME = 0.6;

const POS = 'pos';
const TYPE = 'type';
const ITEMS = 'items';

export class Heap implements Bundlable {
  type: HeapType = HeapType.HEAP;

  pos = 0;

  // 第一件在最上面。销毁以后是 null。
  private list: Item[] | null = [];

  // 销毁以后读它会抛错，和原版的空指针一样。
  get items(): Item[] {
    return present(this.list, '已经销毁的物品堆');
  }

  image(): number {
    switch (this.type) {
      case HeapType.HEAP:
      case HeapType.FOR_SALE:
        return this.peek()?.image() ?? 0;
      case HeapType.CHEST:
      case HeapType.MIMIC:
        return ItemSpriteSheet.CHEST;
      case HeapType.LOCKED_CHEST:
        return ItemSpriteSheet.LOCKED_CHEST;
      case HeapType.CRYSTAL_CHEST:
        return ItemSpriteSheet.CRYSTAL_CHEST;
      case HeapType.TOMB:
        return ItemSpriteSheet.TOMB;
      case HeapType.SKELETON:
        return ItemSpriteSheet.BONES;
      case HeapType.HIDDEN:
        return ItemSpriteSheet.HIDDEN;
    }
  }

  glowing(): Glowing | null {
    return this.type === HeapType.HEAP || this.type === HeapType.FOR_SALE
      ? (this.peek()?.glowing() ?? null)
      : null;
  }

  // 事件里要的外观数据。
  look(): ItemLook {
    return { image: this.image(), glowing: this.glowing() };
  }

  open(hero: Hero): void {
    switch (this.type) {
      case HeapType.MIMIC:
        if (Mimic.spawnAt(this.pos, this.items) === null) {
          // 没有地方站，当成普通箱子打开。
          this.type = HeapType.CHEST;
        } else {
          GLog.n(() => t('Heap.mimic'));
          this.destroy();
          return;
        }
        break;
      case HeapType.TOMB:
        Wraith.spawnAround(hero.pos);
        break;
      case HeapType.SKELETON:
        this.openSkeleton(hero);
        break;
      case HeapType.HIDDEN:
        notify({ kind: 'heapFadeIn', cell: this.pos, seconds: FADE_TIME });
        break;
      case HeapType.HEAP:
      case HeapType.FOR_SALE:
      case HeapType.CHEST:
      case HeapType.LOCKED_CHEST:
      case HeapType.CRYSTAL_CHEST:
        break;
    }

    this.type = HeapType.HEAP;
    this.changed();
    this.dropped();
  }

  // open 里遗骨的那一段。里面有诅咒物品时触发一次。
  private openSkeleton(hero: Hero): void {
    const cell = this.pos;
    notify({
      kind: 'particles',
      at: { cell, part: 'center' },
      name: 'rattle',
      count: 3,
      interval: 0.1,
    });
    if (this.items.some((item) => item.cursed)) {
      if (Wraith.spawnAt(cell) === null) {
        hero.sprite.burst('shadowCurse', 6);
        hero.damage(Math.trunc(hero.HP / 2), this);
      }
      notify({ kind: 'sound', name: Assets.SND_CURSED });
    }
  }

  size(): number {
    return this.items.length;
  }

  pickUp(): Item {
    const item = present(this.items.shift(), '物品堆最上面的物品');
    if (this.items.length === 0) {
      this.destroy();
    } else {
      this.changed();
    }
    return item;
  }

  // 空的时候返回 null。
  peek(): Item | null {
    return this.items[0] ?? null;
  }

  drop(dropped: Item): void {
    const { items } = this;
    let item = dropped;

    if (item.stackable) {
      const same = items.find((own) => own.constructor === dropped.constructor);
      if (same !== undefined) {
        same.setQuantity(same.quantity() + dropped.quantity());
        // 先取出来，下面再放到最上面。
        items.splice(items.indexOf(same), 1);
        item = same;
      }
    }

    if (item instanceof Dewdrop) {
      items.push(item);
    } else {
      items.unshift(item);
    }

    this.changed();
  }

  // 找不到 a 时什么也不做。不合并同类。
  replace(a: Item, b: Item): void {
    const index = this.items.indexOf(a);
    if (index !== -1) {
      this.items[index] = b;
    }
  }

  burn(): void {
    if (this.type === HeapType.MIMIC) {
      const mimic = Mimic.spawnAt(this.pos, this.items);
      if (mimic !== null) {
        Buff.affect(mimic, Burning).reignite(mimic);
        mimic.sprite.burst('flame', 5);
        this.destroy();
      }
    }
    if (this.type !== HeapType.HEAP) {
      return;
    }

    let burnt = false;
    let evaporated = false;

    // 遍历途中会删、会换，先复制。
    const all = [...this.items];
    for (const item of all) {
      if (item instanceof Scroll) {
        this.items.splice(this.items.indexOf(item), 1);
        burnt = true;
      } else if (item instanceof Dewdrop) {
        this.items.splice(this.items.indexOf(item), 1);
        evaporated = true;
      } else if (item instanceof MysteryMeat) {
        this.replace(item, ChargrilledMeat.cook(item));
        burnt = true;
      }
    }

    if (burnt || evaporated) {
      if (at(Dungeon.visible, this.pos)) {
        if (burnt) {
          Heap.burnFX(this.pos);
        } else {
          Heap.evaporateFX(this.pos);
        }
      }

      if (this.isEmpty()) {
        this.destroy();
      } else {
        this.changed();
      }
    }
  }

  freeze(): void {
    if (this.type === HeapType.MIMIC) {
      const mimic = Mimic.spawnAt(this.pos, this.items);
      if (mimic !== null) {
        Buff.prolong(mimic, Frost, Frost.duration(mimic) * Random.Float(1, 1.5));
        this.destroy();
      }
    }
    if (this.type !== HeapType.HEAP) {
      return;
    }

    let frozen = false;
    // 遍历途中会换，先复制。
    const all = [...this.items];
    for (const item of all) {
      if (item instanceof MysteryMeat) {
        this.replace(item, FrozenCarpaccio.cook(item));
        frozen = true;
      }
    }

    // 只换不删，不会变空。
    if (frozen) {
      this.changed();
    }
  }

  // 炼金锅里的种子变成药水。种子不够，或者有别的东西时，返回 null，这一堆不变。
  transmute(): Item | null {
    const cell = this.pos;
    notify({
      kind: 'particles',
      at: { cell, part: 'area' },
      name: 'bubble',
      count: 3,
      interval: 0,
    });
    notify({ kind: 'splash', at: { cell, part: 'center' }, count: 3, color: 0xffffff });

    const seeds = this.items.filter((item) => item instanceof PlantSeed);
    const count = seeds.reduce((sum, seed) => sum + seed.quantity(), 0);
    if (seeds.length !== this.items.length || count < SEEDS_TO_POTION) {
      return null;
    }

    notify({ kind: 'particles', at: { cell, part: 'area' }, name: 'wool', count: 6, interval: 0 });
    notify({ kind: 'sound', name: Assets.SND_PUFF });

    let itemClass: (new () => Item) | null = null;
    if (Random.Int(count) === 0) {
      notify({
        kind: 'particles',
        at: { cell, part: 'center' },
        name: 'evoke',
        count: 3,
        interval: 0,
      });
    } else {
      const chances = seeds.map((seed) => seed.quantity());
      itemClass = at(seeds, Random.chances(chances)).alchemyClass;
    }

    this.destroy();

    Statistics.potionsCooked += 1;
    Badges.validatePotionsCooked();

    return itemClass === null ? Generator.randomOf('POTION') : new itemClass();
  }

  static burnFX(pos: number): void {
    const at = { cell: pos, part: 'area' } as const;
    notify({ kind: 'particles', at, name: 'elmo', count: 6, interval: 0 });
    notify({ kind: 'sound', name: Assets.SND_BURNING });
  }

  static evaporateFX(pos: number): void {
    const at = { cell: pos, part: 'area' } as const;
    notify({ kind: 'particles', at, name: 'steam', count: 5, interval: 0 });
  }

  // 销毁以后也能调用。
  isEmpty(): boolean {
    return this.list === null || this.list.length === 0;
  }

  destroy(): void {
    const shown = this.isShown();
    Dungeon.level.heaps.remove(this.pos);
    if (shown) {
      notify({ kind: 'heapRemoved', cell: this.pos });
    }
    this.items.length = 0;
    this.list = null;
  }

  // 画面上有没有这一堆。掉进深坑的那一堆不在关卡里。
  private isShown(): boolean {
    return GameScene.isOpen && Dungeon.level.heaps.get(this.pos) === this;
  }

  // 原版的 heap.sprite.drop() 和 drop(from)：从 from 那一格落下来。
  dropped(from: number = this.pos): void {
    if (this.isShown() && !this.isEmpty()) {
      notify({ kind: 'heapDropped', cell: this.pos, from, gold: this.peek() instanceof Gold });
    }
  }

  // 原版的 heap.sprite.link() 和 view(…)：样子变了。
  changed(): void {
    if (this.isShown() && !this.isEmpty()) {
      notify({ kind: 'heapChanged', cell: this.pos, look: this.look() });
    }
  }

  restoreFromBundle(bundle: Bundle): void {
    this.pos = bundle.getInt(POS);

    // 键不存在、名字不认识，原版都抛错，所以不用 getEnum。
    const name = bundle.getString(TYPE);
    const type = HeapType.values.find((value) => value === name);
    if (type === undefined) {
      throw new RangeError(`存档里物品堆的类型 ${name} 不认识。`);
    }
    this.type = type;

    this.list = bundle.getCollection(ITEMS).map((item) => {
      if (!(item instanceof Item)) {
        throw new TypeError('存档里的物品堆有一项不是物品，或者没有恢复成功。');
      }
      return item;
    });
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(POS, this.pos);
    bundle.putEnum(TYPE, this.type);
    bundle.put(ITEMS, this.items);
  }
}
