// 覆盖：[ItemStatusHandler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ItemStatusHandler.java#ItemStatusHandler,items,images,labels,known,PFX_IMAGE,PFX_LABEL,PFX_KNOWN,save,restore,image,label,isKnown,know,unknown)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Bundle } from '@logic/Bundlable';
import { fillClassIds } from '@logic/class-ids';
import { files, Random } from '@logic/outside';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { ItemStatusHandler } from './ItemStatusHandler';

class Thing {
  storeInBundle(): void {}
  restoreFromBundle(): void {}
}
class A extends Thing {}
class B extends Thing {}
class C extends Thing {}
class D extends Thing {}
class Stranger extends Thing {}

const ITEMS = [A, B, C, D];
const LABELS = ['red', 'green', 'blue', 'gold', 'grey'];
// 编号 0 是合法的图。
const IMAGES = [0, 11, 12, 13, 14];

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  fillClassIds(
    [A, B, C, D].map((cl) => ({ id: `items.${cl.name}`, restorable: true, cl }) as const),
  );
});

// 让接下来的 Random.Int 依次返回这几个数，返回记下参数的函数。
function draw(...values: number[]): ReturnType<typeof vi.fn> {
  const int = vi.fn<(max: number) => number>();
  for (const value of values) {
    int.mockReturnValueOnce(value);
  }
  vi.spyOn(Random, 'Int').mockImplementation(int);
  return int;
}

function looks(handler: ItemStatusHandler<Thing>): [string, number][] {
  return ITEMS.map((cl) => [handler.label(new cl()), handler.image(new cl())]);
}

function fresh(...values: number[]): ItemStatusHandler<Thing> {
  draw(...values);
  return new ItemStatusHandler<Thing>(ITEMS, LABELS, IMAGES, null);
}

function restored(bundle: Bundle): ItemStatusHandler<Thing> {
  return new ItemStatusHandler<Thing>(ITEMS, LABELS, IMAGES, bundle);
}

describe('新分配', () => {
  test('按类的次序各取一个随机下标，名字和图一起从剩下的里面拿走', () => {
    const int = draw(1, 0, 2, 1);
    const handler = new ItemStatusHandler<Thing>(ITEMS, LABELS, IMAGES, null);
    expect(looks(handler)).toEqual([
      ['green', 11],
      ['red', 0],
      ['grey', 14],
      ['gold', 13],
    ]);
    expect(int.mock.calls).toEqual([[5], [4], [3], [2]]);
  });

  test('最后只剩一项时也取一次随机数', () => {
    const int = draw(0, 0);
    new ItemStatusHandler<Thing>([A, B], ['x', 'y'], [1, 2], null);
    expect(int.mock.calls).toEqual([[2], [1]]);
  });

  test('不改传进来的数组', () => {
    const labels = [...LABELS];
    const images = [...IMAGES];
    new ItemStatusHandler<Thing>(ITEMS, labels, images, null);
    expect(labels).toEqual(LABELS);
    expect(images).toEqual(IMAGES);
  });

  test('外观不够分时抛错', () => {
    expect(() => new ItemStatusHandler<Thing>(ITEMS, ['x'], [1], null)).toThrow(RangeError);
  });
});

describe('存和读', () => {
  test('键是类的编号加后缀', () => {
    const handler = fresh(0, 0, 0, 0);
    handler.know(new B());
    const bundle = files.newBundle();
    handler.save(bundle);
    expect(new Set(bundle.fields())).toEqual(
      new Set(
        ['A', 'B', 'C', 'D'].flatMap((name) =>
          ['_image', '_known', '_label'].map((end) => `items.${name}${end}`),
        ),
      ),
    );
    expect(bundle.getString('items.B_label')).toBe('green');
    expect(bundle.getInt('items.B_image')).toBe(11);
    expect(bundle.getBoolean('items.B_known')).toBe(true);
    expect(bundle.getBoolean('items.A_known')).toBe(false);
  });

  test('读回来一样，而且不取随机数', () => {
    const handler = fresh(4, 2, 0, 1);
    handler.know(new C());
    const bundle = files.newBundle();
    handler.save(bundle);

    const int = draw();
    const again = restored(bundle);
    expect(looks(again)).toEqual(looks(handler));
    expect([...again.known()]).toEqual([C]);
    expect(int).not.toHaveBeenCalled();
  });

  test('存档里没有的类，从剩下的外观里随机分一个', () => {
    const bundle = files.newBundle();
    bundle.put('items.A_label', 'green');
    bundle.put('items.A_image', 11);
    bundle.put('items.B_label', 'gold');
    bundle.put('items.B_image', 13);

    const int = draw(1, 1);
    const handler = restored(bundle);
    expect(int.mock.calls).toEqual([[3], [2]]);
    expect(looks(handler)).toEqual([
      ['green', 11],
      ['gold', 13],
      ['blue', 12],
      ['grey', 14],
    ]);
  });

  test('存档里的外观不在表里时，剩下的一项也不少', () => {
    const bundle = files.newBundle();
    bundle.put('items.A_label', 'gone');
    bundle.put('items.A_image', 99);

    const int = draw(4, 0, 0);
    const handler = restored(bundle);
    expect(int.mock.calls).toEqual([[5], [4], [3]]);
    expect(looks(handler)[0]).toEqual(['gone', 99]);
    expect(looks(handler)[1]).toEqual(['grey', 14]);
  });

  test('读完不补上只剩一个不认识的', () => {
    const bundle = files.newBundle();
    for (const [i, name] of ['A', 'B', 'C', 'D'].entries()) {
      bundle.put(`items.${name}_label`, LABELS[i] ?? '');
      bundle.put(`items.${name}_image`, IMAGES[i] ?? 0);
      bundle.put(`items.${name}_known`, name !== 'D');
    }
    expect(restored(bundle).known().size).toBe(3);
  });
});

describe('认识', () => {
  test('按类记，不按对象', () => {
    const handler = fresh(0, 0, 0, 0);
    handler.know(new A());
    expect(handler.isKnown(new A())).toBe(true);
    expect(handler.isKnown(new B())).toBe(false);
    expect([...handler.unknown()]).toEqual([B, C, D]);
  });

  test('只剩一个不认识时，那一个也认识', () => {
    const handler = fresh(0, 0, 0, 0);
    handler.know(new D());
    handler.know(new B());
    expect(handler.known().size).toBe(2);
    handler.know(new A());
    expect(handler.isKnown(new C())).toBe(true);
    expect(handler.unknown().size).toBe(0);
  });

  test('重复认识同一个不会多算', () => {
    const handler = fresh(0, 0, 0, 0);
    handler.know(new A());
    handler.know(new A());
    handler.know(new B());
    expect(handler.known().size).toBe(2);
  });

  test('known 是内部的集合，unknown 每次新建', () => {
    const handler = fresh(0, 0, 0, 0);
    const known = handler.known();
    const unknown = handler.unknown();
    handler.know(new A());
    expect(known.has(A)).toBe(true);
    expect(unknown.has(A)).toBe(true);
  });
});

describe('没有登记的类', () => {
  test('has 分得出来', () => {
    const handler = fresh(0, 0, 0, 0);
    expect(handler.has(new A())).toBe(true);
    expect(handler.has(new Stranger())).toBe(false);
  });

  test('查外观抛错，查认不认识是假', () => {
    const handler = fresh(0, 0, 0, 0);
    expect(() => handler.image(new Stranger())).toThrow(TypeError);
    expect(() => handler.label(new Stranger())).toThrow(TypeError);
    expect(() => {
      handler.know(new Stranger());
    }).toThrow(TypeError);
    expect(handler.isKnown(new Stranger())).toBe(false);
  });
});
