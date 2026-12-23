// 覆盖：[Heap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Heap.java#TXT_MIMIC,SEEDS_TO_POTION,FADE_TIME,HEAP,FOR_SALE,CHEST,LOCKED_CHEST,CRYSTAL_CHEST,TOMB,SKELETON,MIMIC,HIDDEN,type,pos,items,image,glowing,open,size,pickUp,peek,drop,replace,burn,freeze,transmute,burnFX,evaporateFX,isEmpty,destroy,POS,TYPE,ITEMS,restoreFromBundle,storeInBundle)。

import type { Glowing } from '@logic/items/Item';
import type { ItemWorld } from '@logic/testing/item-world';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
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
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { files, Random } from '@logic/outside';
import { PlantSeed } from '@logic/plants/Plant';
import { Statistics } from '@logic/Statistics';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

class Pebble extends Item {
  constructor() {
    super();
    this.imageValue = 7;
    this.stackable = true;
  }

  override glowing(): Glowing {
    return { color: 0xff, period: 1 };
  }
}

class RedSeed extends PlantSeed {
  constructor() {
    super();
    this.alchemyClass = PotionOfHealing;
  }
}

class BlueSeed extends PlantSeed {}

const CELL = HERO_CELL + 5;

let world: ItemWorld;
let texts: string[];
afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  world = newItemWorld();
  texts = [];
  GLog.update.removeAll();
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      texts.push(`${kind} ${text}`);
    },
  });
  registerStored([
    { id: 'test.HeapPebble', restorable: true, cl: Pebble },
    { id: 'test.HeapItem', restorable: true, cl: Item },
  ]);
});

function many<T extends Item>(item: T, quantity: number): T {
  item.setQuantity(quantity);
  return item;
}

// 直接放进关卡，清掉放的时候发出的事件。参数里靠前的在上面。
function put(type: HeapType, ...items: readonly Item[]): Heap {
  const heap = new Heap();
  heap.pos = CELL;
  world.level.heaps.put(CELL, heap);
  const reversed = [...items].reverse();
  for (const item of reversed) {
    heap.drop(item);
  }
  heap.type = type;
  world.view.events.length = 0;
  return heap;
}

// spy 记下的返回值没有类型，取出来时检查一次。
function mimicOf(value: unknown): Mimic {
  if (!(value instanceof Mimic)) {
    throw new TypeError('没有造出怪物箱子。');
  }
  return value;
}

const kinds = (): string[] => world.view.events.map(({ kind }) => kind);
const names = (): string[] =>
  world.view.events.map((event) => ('name' in event ? event.name : event.kind));

describe('样子', () => {
  test('普通的一堆和货物显示最上面那件，其余类型的图固定、不发光', () => {
    const heap = put('HEAP', new Pebble());
    const look = { image: 7, glowing: { color: 0xff, period: 1 } };
    expect(heap.look()).toEqual(look);
    heap.type = 'FOR_SALE';
    expect(heap.look()).toEqual(look);
    const fixed: readonly (readonly [HeapType, number])[] = [
      ['CHEST', ItemSpriteSheet.CHEST],
      ['MIMIC', ItemSpriteSheet.CHEST],
      ['LOCKED_CHEST', ItemSpriteSheet.LOCKED_CHEST],
      ['CRYSTAL_CHEST', ItemSpriteSheet.CRYSTAL_CHEST],
      ['TOMB', ItemSpriteSheet.TOMB],
      ['SKELETON', ItemSpriteSheet.BONES],
      ['HIDDEN', ItemSpriteSheet.HIDDEN],
    ];
    for (const [type, image] of fixed) {
      heap.type = type;
      expect(heap.look()).toEqual({ image, glowing: null });
    }
    expect(HeapType.values).toHaveLength(9);
  });

  test('空的时候图是 0', () => {
    const heap = new Heap();
    expect([heap.image(), heap.glowing(), heap.size(), heap.peek()]).toEqual([0, null, 0, null]);
    expect([heap.type, heap.pos, heap.isEmpty()]).toEqual(['HEAP', 0, true]);
  });
});

describe('放进、取出', () => {
  test('新来的在最上面，露珠在最下面', () => {
    const heap = put('HEAP');
    const [a, b, dew] = [new Item(), new Item(), new Dewdrop()];
    heap.drop(a);
    heap.drop(dew);
    heap.drop(b);
    expect(heap.items).toEqual([b, a, dew]);
    expect(kinds()).toEqual(['heapChanged', 'heapChanged', 'heapChanged']);
  });

  test('同类合并到原来那件，再移到最上面；没有同类时别的不受影响', () => {
    const old = many(new Pebble(), 2);
    const top = new Item();
    const heap = put('HEAP', top, old);
    heap.drop(many(new Pebble(), 3));
    expect(heap.items).toEqual([old, top]);
    expect(old.quantity()).toBe(5);

    const other = put('HEAP', new Item(), new Item());
    other.drop(new Pebble());
    expect(other.size()).toBe(3);
  });

  test('露珠合并以后在最下面', () => {
    const dew = new Dewdrop();
    const item = new Item();
    const heap = put('HEAP', item, dew);
    heap.drop(new Dewdrop());
    expect(heap.items).toEqual([item, dew]);
    expect(dew.quantity()).toBe(2);
  });

  test('取走最上面的，取完就销毁', () => {
    const [a, b] = [new Item(), new Item()];
    const heap = put('HEAP', a, b);
    expect(heap.pickUp()).toBe(a);
    expect(kinds()).toEqual(['heapChanged']);
    expect(heap.pickUp()).toBe(b);
    expect(world.view.events.at(-1)).toEqual({ kind: 'heapRemoved', cell: CELL });
    expect(world.level.heaps.get(CELL)).toBeNull();
    expect(heap.isEmpty()).toBe(true);
    expect(() => heap.items).toThrow();
    expect(() => heap.pickUp()).toThrow();
  });

  test('换掉一件，位置不变；找不到就什么也不做', () => {
    const [a, b, c] = [new Item(), new Item(), new Item()];
    const heap = put('HEAP', a, b);
    heap.replace(b, c);
    expect(heap.items).toEqual([a, c]);
    heap.replace(b, a);
    expect(heap.items).toEqual([a, c]);
  });
});

describe('通知画面', () => {
  test('落下来，默认从自己这一格', () => {
    const heap = put('HEAP', new Item());
    heap.dropped();
    heap.dropped(3);
    expect(world.view.events).toEqual([
      { kind: 'heapDropped', cell: CELL, from: CELL, gold: false },
      { kind: 'heapDropped', cell: CELL, from: 3, gold: false },
    ]);
    put('HEAP', new Gold()).dropped();
    expect(world.view.events).toEqual([
      { kind: 'heapDropped', cell: CELL, from: CELL, gold: true },
    ]);
  });

  test('空的、不在关卡里的、画面没有打开时都不发', () => {
    const silent = (heap: Heap): void => {
      world.view.events.length = 0;
      heap.dropped();
      heap.changed();
      expect(world.view.events).toEqual([]);
    };
    silent(put('HEAP'));
    const lost = new Heap();
    lost.pos = CELL;
    lost.drop(new Item());
    silent(lost);
    const heap = put('HEAP', new Item());
    GameScene.isOpen = false;
    silent(heap);
    heap.destroy();
    expect(world.view.events).toEqual([]);
  });
});

describe('打开', () => {
  test('箱子变成普通的一堆，换图、落下', () => {
    for (const type of ['CHEST', 'LOCKED_CHEST', 'CRYSTAL_CHEST'] as const) {
      const heap = put(type, new Item());
      heap.open(world.hero);
      expect(heap.type).toBe('HEAP');
      expect(kinds()).toEqual(['heapChanged', 'heapDropped']);
    }
  });

  test('怪物箱子变成怪物，拿走物品', () => {
    const item = new Item();
    const heap = put('MIMIC', item);
    const spawn = vi.spyOn(Mimic, 'spawnAt');
    heap.open(world.hero);
    const mimic = mimicOf(spawn.mock.results[0]?.value);
    expect(mimic.items).toEqual([item]);
    expect(heap.isEmpty()).toBe(true);
    expect(world.level.heaps.get(CELL)).toBeNull();
    expect(texts).toEqual(['negative This is a mimic!']);
    expect(kinds()).not.toContain('heapDropped');
  });

  test('怪物没有地方站时当成普通箱子', () => {
    vi.spyOn(Mimic, 'spawnAt').mockReturnValue(null);
    const heap = put('MIMIC', new Item());
    heap.open(world.hero);
    expect(heap.type).toBe('HEAP');
    expect(heap.size()).toBe(1);
    expect(texts).toEqual([]);
  });

  test('墓在英雄四周造怨灵', () => {
    const around = vi.spyOn(Wraith, 'spawnAround').mockImplementation(() => {});
    put('TOMB', new Item()).open(world.hero);
    expect(around.mock.calls).toEqual([[HERO_CELL]]);
  });

  test('遗骨里有诅咒物品时造怨灵，只触发一次', () => {
    const spawn = vi.spyOn(Wraith, 'spawnAt');
    put('SKELETON', new Item()).open(world.hero);
    expect(spawn).not.toHaveBeenCalled();
    expect(names()).toEqual(['rattle', 'heapChanged', 'heapDropped']);

    const cursed = [new Item(), new Item()];
    for (const item of cursed) {
      item.cursed = true;
    }
    put('SKELETON', new Item(), ...cursed).open(world.hero);
    expect(spawn.mock.calls).toEqual([[CELL]]);
    expect(names()).toContain('snd_cursed.mp3');
  });

  test('造不出怨灵时，英雄受到一半生命的伤害，来源是这一堆', () => {
    vi.spyOn(Wraith, 'spawnAt').mockReturnValue(null);
    const damage = vi.spyOn(world.hero, 'damage').mockImplementation(() => {});
    world.hero.HP = 7;
    const item = new Item();
    item.cursed = true;
    const heap = put('SKELETON', item);
    heap.open(world.hero);
    expect(damage.mock.calls).toEqual([[3, heap]]);
    expect(names()).toContain('shadowCurse');
  });

  test('隐藏的渐渐显出来', () => {
    const heap = put('HIDDEN', new Item());
    heap.open(world.hero);
    expect(world.view.events[0]).toEqual({ kind: 'heapFadeIn', cell: CELL, seconds: 0.6 });
    expect(heap.type).toBe('HEAP');
  });
});

describe('烧', () => {
  test('卷轴烧掉，露珠蒸发，生肉变熟，数量不变', () => {
    const rest = new Item();
    const heap = put(
      'HEAP',
      new ScrollOfRecharging(),
      many(new MysteryMeat(), 3),
      rest,
      new Dewdrop(),
    );
    heap.burn();
    expect(heap.items.map((item) => [item.constructor, item.quantity()])).toEqual([
      [ChargrilledMeat, 3],
      [Item, 1],
    ]);
    // 烧掉的和蒸发的都有时，只放火的特效。
    expect(names()).toEqual(['elmo', 'snd_burning.mp3', 'heapChanged']);
  });

  test('只有生肉时也冒火', () => {
    put('HEAP', new MysteryMeat()).burn();
    expect(names()).toEqual(['elmo', 'snd_burning.mp3', 'heapChanged']);
  });

  test('只有露珠时冒蒸汽，全没了就销毁；看不见时没有特效', () => {
    const heap = put('HEAP', new Dewdrop());
    heap.burn();
    expect(names()).toEqual(['steam', 'heapRemoved']);
    expect(heap.isEmpty()).toBe(true);

    Dungeon.visible[CELL] = false;
    put('HEAP', new ScrollOfRecharging()).burn();
    expect(names()).toEqual(['heapRemoved']);
  });

  test('没有能烧的，或者不是普通的一堆，什么也不发生', () => {
    put('HEAP', new Item()).burn();
    expect(world.view.events).toEqual([]);
    const chest = put('CHEST', new ScrollOfRecharging());
    chest.burn();
    expect(chest.size()).toBe(1);
  });

  test('怪物箱子变成着火的怪物；变不成就不变', () => {
    const heap = put('MIMIC', new ScrollOfRecharging());
    const spawn = vi.spyOn(Mimic, 'spawnAt').mockReturnValueOnce(null);
    heap.burn();
    expect([heap.type, heap.size()]).toEqual(['MIMIC', 1]);
    heap.burn();
    expect(mimicOf(spawn.mock.results[1]?.value).buff(Burning)).not.toBeNull();
    expect(world.view.events).toContainEqual(expect.objectContaining({ name: 'flame', count: 5 }));
    expect(heap.isEmpty()).toBe(true);
  });
});

describe('冻', () => {
  test('生肉变成冻肉片', () => {
    const heap = put('HEAP', new Dewdrop(), many(new MysteryMeat(), 2));
    heap.freeze();
    expect(heap.items.map((item) => [item.constructor, item.quantity()])).toEqual([
      [FrozenCarpaccio, 2],
      [Dewdrop, 1],
    ]);
    expect(kinds()).toEqual(['heapChanged']);
    world.view.events.length = 0;
    heap.freeze();
    expect(world.view.events).toEqual([]);
    const chest = put('CHEST', new MysteryMeat());
    chest.freeze();
    expect(chest.peek()).toBeInstanceOf(MysteryMeat);
  });

  test('怪物箱子变成被冻住的怪物，时长随机', () => {
    const float = vi.spyOn(Random, 'Float').mockReturnValue(1.25);
    const heap = put('MIMIC', new Item());
    const spawn = vi.spyOn(Mimic, 'spawnAt').mockReturnValueOnce(null);
    heap.freeze();
    expect(heap.size()).toBe(1);
    heap.freeze();
    const mimic = mimicOf(spawn.mock.results[1]?.value);
    const frost = mimic.buff(Frost);
    expect(frost?.cooldown()).toBeCloseTo(Frost.duration(mimic) * 1.25);
    expect(float).toHaveBeenCalledWith(1, 1.5);
    expect(heap.isEmpty()).toBe(true);
  });
});

describe('煮', () => {
  test('种子不够，或者有别的东西，返回 null，这一堆不变', () => {
    const few = put('HEAP', many(new RedSeed(), 2));
    expect(few.transmute()).toBeNull();
    expect(few.size()).toBe(1);
    expect(names()).toEqual(['bubble', 'splash']);
    const mixed = put('HEAP', new Item(), many(new RedSeed(), 5));
    expect(mixed.transmute()).toBeNull();
    expect(Statistics.potionsCooked).toBe(0);
  });

  test('按数量做权重挑一种种子', () => {
    const heap = put('HEAP', many(new BlueSeed(), 1), many(new RedSeed(), 2));
    const roll = vi.spyOn(Random, 'Int').mockReturnValue(1);
    const chances = vi.spyOn(Random, 'chances').mockReturnValue(1);
    expect(heap.transmute()).toBeInstanceOf(PotionOfHealing);
    expect(roll).toHaveBeenCalledWith(3);
    expect(chances.mock.calls).toEqual([[[1, 2]]]);
    expect(heap.isEmpty()).toBe(true);
    expect(Statistics.potionsCooked).toBe(1);
    expect(names()).toEqual(['bubble', 'splash', 'wool', 'snd_puff.mp3', 'heapRemoved']);
  });

  test('总数分之一的机会，和没有对应药水的种子，都得到随机药水', () => {
    const potion = new PotionOfHealing();
    const random = vi.spyOn(Generator, 'randomOf').mockReturnValue(potion);
    const roll = vi.spyOn(Random, 'Int').mockReturnValue(0);
    const chances = vi.spyOn(Random, 'chances').mockReturnValue(0);
    expect(put('HEAP', many(new RedSeed(), 3)).transmute()).toBe(potion);
    expect(chances).not.toHaveBeenCalled();
    expect(names()).toContain('evoke');

    roll.mockReturnValue(2);
    expect(put('HEAP', many(new BlueSeed(), 3)).transmute()).toBe(potion);
    expect(names()).not.toContain('evoke');
    expect(random.mock.calls).toEqual([['POTION'], ['POTION']]);
  });
});

describe('存档', () => {
  test('存取位置、类型、物品的次序', () => {
    const heap = put('TOMB', many(new Pebble(), 2), new Item());
    const bundle = files.newBundle();
    heap.storeInBundle(bundle);
    expect(bundle.fields()).toEqual(['pos', 'type', 'items']);
    const copy = new Heap();
    copy.restoreFromBundle(bundle);
    expect([copy.pos, copy.type]).toEqual([CELL, 'TOMB']);
    expect(copy.items.map((item) => [item.constructor, item.quantity()])).toEqual([
      [Pebble, 2],
      [Item, 1],
    ]);
  });

  test('类型缺失、不认识，或者有一项不是物品时抛错', () => {
    const restore = (type: string | null): (() => void) => {
      const bundle = files.newBundle();
      bundle.put('pos', 1);
      if (type !== null) {
        bundle.put('type', type);
      }
      return () => {
        new Heap().restoreFromBundle(bundle);
      };
    };
    expect(restore('HEAP')).not.toThrow();
    expect(restore(null)).toThrow(RangeError);
    expect(restore('BOX')).toThrow(RangeError);

    registerStored([{ id: 'test.Heap', restorable: true, cl: Heap }]);
    const bundle = files.newBundle();
    bundle.put('type', 'HEAP');
    bundle.put('items', [new Heap()]);
    expect(() => {
      new Heap().restoreFromBundle(bundle);
    }).toThrow(TypeError);
  });
});

// 原版打开和炼金时放的几种颗粒，个数和间隔照原版。
describe('特效的个数', () => {
  const effects = () =>
    world.view.events.flatMap<unknown[]>((event) =>
      event.kind === 'particles'
        ? [[event.name, event.count, event.interval]]
        : event.kind === 'splash'
          ? [['splash', event.count, 0]]
          : [],
    );

  test('打开遗骨并且造不出怨灵', () => {
    vi.spyOn(Wraith, 'spawnAt').mockReturnValue(null);
    vi.spyOn(world.hero, 'damage').mockImplementation(() => {});
    const item = new Item();
    item.cursed = true;
    put('SKELETON', item).open(world.hero);
    expect(effects()).toEqual([
      ['rattle', 3, 0.1],
      ['shadowCurse', 6, 0],
    ]);
  });

  test('种子煮成药水', () => {
    vi.spyOn(Random, 'Int').mockReturnValue(0);
    vi.spyOn(Generator, 'randomOf').mockReturnValue(new PotionOfHealing());
    put('HEAP', many(new RedSeed(), 3)).transmute();
    expect(effects()).toEqual([
      ['bubble', 3, 0],
      ['splash', 3, 0],
      ['wool', 6, 0],
      ['evoke', 3, 0],
    ]);
  });
});

test('同类合并时只挪动同类那一件', () => {
  const old = new Pebble();
  const below = new Item();
  const heap = put('HEAP', old, below);
  heap.drop(new Pebble());
  expect(heap.items).toEqual([old, below]);
});

test('销毁以后里面没有东西', () => {
  const heap = put('HEAP', new Item(), new Item());
  const { items } = heap;
  heap.destroy();
  expect([heap.isEmpty(), items.length]).toEqual([true, 0]);
});

test.each<[string, () => void, number]>([
  [
    'elmo',
    () => {
      Heap.burnFX(CELL);
    },
    6,
  ],
  [
    'steam',
    () => {
      Heap.evaporateFX(CELL);
    },
    5,
  ],
])('%s 一次放完', (name, call, count) => {
  call();
  expect(world.view.events).toContainEqual(
    expect.objectContaining({ kind: 'particles', name, count, interval: 0 }),
  );
});

test('煮成药水时检查徽章', () => {
  vi.spyOn(Random, 'Int').mockReturnValue(0);
  vi.spyOn(Generator, 'randomOf').mockReturnValue(new PotionOfHealing());
  const badge = vi.spyOn(Badges, 'validatePotionsCooked');
  put('HEAP', many(new RedSeed(), 3)).transmute();
  expect(badge).toHaveBeenCalled();
});
