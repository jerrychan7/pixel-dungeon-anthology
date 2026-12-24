// 覆盖：[Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#Bundle,CLASS_NAME,aliases,data,toString,isNull,fields,contains,getBoolean,getInt,getFloat,getString,getBundle,get,getEnum,getIntArray,getBooleanArray,getStringArray,getCollection,put,read,write,addAlias)。

import { expect, test } from 'vitest';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { Bundle, type StoredObject } from './Bundle';

class Item implements StoredObject {
  level = 0;

  restoreFromBundle(bundle: Bundle): void {
    this.level = bundle.getInt('level');
    if (this.level < 0) {
      throw new Error('level 不能是负数');
    }
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put('level', this.level);
  }
}

class Unregistered extends Item {}

// 自己能遍历的对象，和原版的背包类物品一样
class Bag extends Item {
  items: Item[] = [];

  [Symbol.iterator](): Iterator<Item> {
    return this.items[Symbol.iterator]();
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.items = bundle.getCollection('items').filter((value) => value instanceof Item);
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put('items', this.items);
  }
}

// 构造函数需要参数的对象，和原版的戒指效果一样
class Effect implements StoredObject {
  constructor(readonly owner: Item) {}

  // 什么也不做，不抛错：这样万一被恢复，读回来的就不是 null，测试能发现
  restoreFromBundle(): void {}

  storeInBundle(bundle: Bundle): void {
    bundle.put('level', this.owner.level);
  }
}

// 恢复时要用到一个漏登记的类
class NeedsRegistration extends Item {
  override restoreFromBundle(): void {
    throw new NotRegisteredError('漏登记');
  }
}

// 恢复自己时一起恢复里面的对象
class HoldsNested extends Item {
  override restoreFromBundle(bundle: Bundle): void {
    bundle.get('inner');
  }
}

Bundle.addClass(NeedsRegistration, 'needs-registration');
Bundle.addClass(HoldsNested, 'holds-nested');
Bundle.addClass(Item, 'item');
Bundle.addAlias(Item, 'old-item');
Bundle.addClass(Bag, 'bag');
Bundle.addClassWithoutRestore(Effect, 'effect');

function item(level: number): Item {
  const result = new Item();
  result.level = level;
  return result;
}

function parse(value: unknown): Bundle {
  const bundle = Bundle.read(JSON.stringify(value));
  if (bundle === null) {
    throw new Error('测试数据不是 JSON 对象');
  }
  return bundle;
}

test('写出文本再读回来，各种值都不变', () => {
  const bundle = new Bundle();
  bundle.put('boolean', true);
  bundle.put('int', -3);
  bundle.put('float', 0.5);
  bundle.put('string', 'a\n"b"');
  bundle.put('ints', [1, 2]);
  bundle.put('booleans', [true, false]);
  bundle.put('strings', ['a', '']);
  bundle.putEnum('enum', 'RAT');
  const read = Bundle.read(Bundle.write(bundle));
  expect(read?.getBoolean('boolean')).toBe(true);
  expect(read?.getInt('int')).toBe(-3);
  expect(read?.getFloat('float')).toBe(0.5);
  expect(read?.getString('string')).toBe('a\n"b"');
  expect(read?.getIntArray('ints')).toEqual([1, 2]);
  expect(read?.getBooleanArray('booleans')).toEqual([true, false]);
  expect(read?.getStringArray('strings')).toEqual(['a', '']);
  expect(read?.getEnum('enum', ['ROSE', 'RAT'])).toBe('RAT');
});

test('toString 返回 JSON 文本，子容器和对象嵌在里面', () => {
  const child = new Bundle();
  child.put('a', 1);
  const bundle = new Bundle();
  bundle.put('child', child);
  bundle.put('item', item(2));
  bundle.put('items', [item(3)]);
  expect(JSON.parse(bundle.toString())).toEqual({
    child: { a: 1 },
    item: { __className: 'item', level: 2 },
    items: [{ __className: 'item', level: 3 }],
  });
});

test('键不存在时返回各自的默认值，getFloat 是 NaN', () => {
  const bundle = new Bundle();
  expect(bundle.getBoolean('x')).toBe(false);
  expect(bundle.getInt('x')).toBe(0);
  expect(bundle.getFloat('x')).toBeNaN();
  expect(bundle.getString('x')).toBe('');
  expect(bundle.getIntArray('x')).toBeNull();
  expect(bundle.getBooleanArray('x')).toBeNull();
  expect(bundle.getStringArray('x')).toBeNull();
  expect(bundle.getCollection('x')).toEqual([]);
  expect(bundle.get('x')).toBeNull();
});

test('键名和对象自带的属性同名时，也当成不存在', () => {
  const bundle = parse({});
  expect(bundle.contains('constructor')).toBe(false);
  expect(bundle.getString('toString')).toBe('');
});

test('读布尔接受字符串 true 和 false，不分大小写', () => {
  const bundle = parse({ a: 'TRUE', b: 'false', c: 'yes', d: 1 });
  expect(bundle.getBoolean('a')).toBe(true);
  expect(bundle.getBoolean('b')).toBe(false);
  expect(bundle.getBoolean('c')).toBe(false);
  expect(bundle.getBoolean('d')).toBe(false);
});

test('读数字接受写成字符串的数字，读整数向零截断', () => {
  const bundle = parse({ a: 2.9, b: -2.9, c: ' 1.5e1 ', d: '', e: '0x10', f: true });
  expect(bundle.getInt('a')).toBe(2);
  expect(bundle.getInt('b')).toBe(-2);
  expect(bundle.getInt('c')).toBe(15);
  expect(bundle.getFloat('c')).toBe(15);
  expect(bundle.getFloat('d')).toBeNaN();
  expect(bundle.getInt('e')).toBe(0);
  expect(bundle.getFloat('f')).toBeNaN();
  expect(parse({ a: '-3' }).getInt('a')).toBe(-3);
  expect(parse({ a: '.5' }).getFloat('a')).toBe(0.5);
  expect(parse({ a: null }).getFloat('a')).toBeNaN();
});

test('读字符串把其他值转成文本', () => {
  const bundle = parse({ a: 5, b: true, c: null, d: { x: [1] } });
  expect(bundle.getString('a')).toBe('5');
  expect(bundle.getString('b')).toBe('true');
  expect(bundle.getString('c')).toBe('null');
  expect(bundle.getString('d')).toBe('{"x":[1]}');
});

test('contains 在键不存在或者值是 null 时返回假', () => {
  const bundle = parse({ a: null, b: 0, c: '' });
  expect(bundle.contains('a')).toBe(false);
  expect(bundle.contains('b')).toBe(true);
  expect(bundle.contains('c')).toBe(true);
  expect(bundle.contains('d')).toBe(false);
});

test('fields 返回全部键', () => {
  expect(parse({ b: 1, a: null }).fields()).toEqual(['b', 'a']);
});

test('getBundle 找不到时返回 isNull 为真的容器，对它读写抛错', () => {
  const bundle = parse({ a: 1, b: {} });
  expect(bundle.isNull()).toBe(false);
  expect(bundle.getBundle('b').isNull()).toBe(false);
  expect(bundle.getBundle('a').isNull()).toBe(true);
  expect(parse({ a: [] }).getBundle('a').isNull()).toBe(true);
  const missing = bundle.getBundle('x');
  expect(missing.isNull()).toBe(true);
  const reads: (() => unknown)[] = [
    () => missing.toString(),
    () => missing.fields(),
    () => missing.contains('a'),
    () => missing.getBoolean('a'),
    () => missing.getInt('a'),
    () => missing.getFloat('a'),
    () => missing.getString('a'),
    () => missing.getBundle('a'),
    () => missing.get('a'),
    () => missing.getEnum('a', ['x']),
    () => missing.getIntArray('a'),
    () => missing.getBooleanArray('a'),
    () => missing.getStringArray('a'),
    () => missing.getCollection('a'),
  ];
  for (const read of reads) {
    expect(read, read.toString()).toThrow(TypeError);
  }
  expect(() => {
    missing.putEnum('a', 'x');
  }).toThrow(TypeError);
  expect(() => {
    missing.put('a', 1);
  }).toThrow(TypeError);
});

test('对 isNull 为真的容器写 null 对象和 null 枚举，什么也不做', () => {
  const missing = new Bundle().getBundle('x');
  missing.put('a', null);
  missing.putEnum('a', null);
  expect(missing.isNull()).toBe(true);
});

test('写 0、false 和空字符串会覆盖原来的值', () => {
  const bundle = parse({ i: 5, b: true, s: 'x' });
  bundle.put('i', 0);
  bundle.put('b', false);
  bundle.put('s', '');
  expect(JSON.parse(bundle.toString())).toEqual({ i: 0, b: false, s: '' });
});

test('放进去的子容器是同一份数据，取出来的也是', () => {
  const child = new Bundle();
  const bundle = new Bundle();
  bundle.put('child', child);
  child.put('a', 1);
  expect(bundle.getBundle('child').getInt('a')).toBe(1);
  bundle.getBundle('child').put('a', 2);
  expect(child.getInt('a')).toBe(2);
});

test('放 isNull 为真的子容器会删掉这个键', () => {
  const bundle = parse({ a: 1 });
  bundle.put('a', bundle.getBundle('missing'));
  expect(bundle.fields()).toEqual([]);
});

test('写 NaN 和无穷大时不写，原来的值不变', () => {
  const bundle = new Bundle();
  bundle.put('a', 1);
  bundle.put('a', NaN);
  bundle.put('a', Infinity);
  bundle.put('b', -Infinity);
  expect(bundle.getInt('a')).toBe(1);
  expect(bundle.fields()).toEqual(['a']);
});

test('写 null 对象和 null 枚举时什么也不做，原来的值不变', () => {
  const bundle = new Bundle();
  bundle.put('a', 1);
  bundle.put('a', null);
  bundle.putEnum('a', null);
  bundle.put('b', null);
  expect(bundle.getInt('a')).toBe(1);
  expect(bundle.fields()).toEqual(['a']);
});

test('getEnum 在键不存在时返回第一个，名字不认识时抛错', () => {
  const values = ['ILLEGAL', 'ROSE'] as const;
  expect(new Bundle().getEnum('type', values)).toBe('ILLEGAL');
  expect(parse({ type: 'ROSE' }).getEnum('type', values)).toBe('ROSE');
  expect(() => parse({ type: 'CAT' }).getEnum('type', values)).toThrow(RangeError);
  expect(() => parse({ type: 'rose' }).getEnum('type', values)).toThrow(RangeError);
  expect(() => parse({ type: null }).getEnum('type', values)).toThrow(RangeError);
});

test('读数组时不是数组或者有一项转换不了，都返回 null', () => {
  const bundle = parse({ a: 1, b: [1, 'x'], c: [true, 1], d: ['a', 1, null], e: [1.9, '2'] });
  expect(bundle.getIntArray('a')).toBeNull();
  expect(bundle.getIntArray('b')).toBeNull();
  expect(bundle.getBooleanArray('c')).toBeNull();
  expect(bundle.getStringArray('d')).toEqual(['a', '1', 'null']);
  expect(bundle.getIntArray('e')).toEqual([1, 2]);
  expect(parse({ a: [1, null] }).getIntArray('a')).toBeNull();
  expect(parse({ a: [true, null] }).getBooleanArray('a')).toBeNull();
  expect(parse({ a: ['TRUE', false] }).getBooleanArray('a')).toEqual([true, false]);
});

test('put 的数组里有 NaN、无穷大或空位时抛错', () => {
  const bundle = new Bundle();
  // 只写了下标 1，下标 0 是空位
  const gap: number[] = [];
  gap[1] = 1;
  for (const array of [[1, NaN], [Infinity], [-Infinity], gap]) {
    expect(() => {
      bundle.put('a', array);
    }).toThrow(TypeError);
  }
  expect(bundle.fields()).toEqual([]);
});

test('put 数组时复制一份', () => {
  const array = [1, 2];
  const bundle = new Bundle();
  bundle.put('a', array);
  array.push(3);
  expect(bundle.getIntArray('a')).toEqual([1, 2]);
});

test('get 按编号造出对象并恢复内容', () => {
  const bundle = new Bundle();
  bundle.put('a', item(4));
  const restored = bundle.get('a');
  expect(restored).toBeInstanceOf(Item);
  expect(restored).toEqual(item(4));
});

test('get 认得旧编号', () => {
  expect(parse({ a: { __className: 'old-item', level: 5 } }).get('a')).toEqual(item(5));
});

test('get 遇到不认识的编号，或者恢复时抛错，都返回 null', () => {
  const bundle = parse({
    a: { __className: 'nothing' },
    b: { level: 1 },
    c: { __className: 'item', level: -1 },
    d: 5,
  });
  expect(bundle.get('a')).toBeNull();
  expect(bundle.get('b')).toBeNull();
  expect(bundle.get('c')).toBeNull();
  expect(bundle.get('d')).toBeNull();
});

test('恢复时遇到漏登记的错误继续往外抛，不当成恢复不了的对象', () => {
  const broken = { __className: 'needs-registration' };
  const nested = { __className: 'holds-nested', inner: broken };
  expect(() => parse({ a: broken }).get('a')).toThrow(NotRegisteredError);
  expect(() => parse({ a: [broken] }).getCollection('a')).toThrow(NotRegisteredError);
  expect(() => parse({ a: nested }).get('a')).toThrow(NotRegisteredError);
});

test('getCollection 保留恢复失败的位置，遇到不是对象的项就停下', () => {
  const good = { __className: 'item', level: 1 };
  const bundle = parse({ a: [good, { __className: 'nothing' }, good, 5, good] });
  expect(bundle.getCollection('a')).toEqual([item(1), null, item(1)]);
  expect(parse({ a: [good, null, good] }).getCollection('a')).toEqual([item(1)]);
  expect(parse({ a: 5 }).getCollection('a')).toEqual([]);
});

test('put 接受任何能遍历的对象集合', () => {
  const bundle = new Bundle();
  bundle.put('a', new Set([item(1), item(2)]));
  expect(bundle.getCollection('a')).toEqual([item(1), item(2)]);
});

test('自己能遍历的对象按单个对象存取，不当成集合', () => {
  const bag = new Bag();
  bag.level = 3;
  bag.items = [item(1), item(2)];
  const bundle = new Bundle();
  bundle.put('one', bag);
  bundle.put('many', [bag]);
  expect(bundle.get('one')).toEqual(bag);
  expect(bundle.getCollection('many')).toEqual([bag]);
});

test('登记为不恢复的类能写进去，读回来是 null', () => {
  const bundle = new Bundle();
  bundle.put('a', [new Effect(item(2)), item(1)]);
  expect(JSON.parse(bundle.toString())).toEqual({
    a: [
      { __className: 'effect', level: 2 },
      { __className: 'item', level: 1 },
    ],
  });
  expect(bundle.getCollection('a')).toEqual([null, item(1)]);
});

test('put 的集合里有 null 时抛错，不写这个键', () => {
  const bundle = new Bundle();
  // Reflect.set 不检查类型，用来放进类型不允许的 null
  const collection: Item[] = [item(1)];
  Reflect.set(collection, 1, null);
  expect(() => {
    bundle.put('a', collection);
  }).toThrow('数组或集合里有 null');
  expect(bundle.fields()).toEqual([]);
});

test('存没有登记编号的类时抛错，不写这个键', () => {
  const bundle = new Bundle();
  expect(() => {
    bundle.put('a', new Unregistered());
  }).toThrow(TypeError);
  expect(bundle.fields()).toEqual([]);
});

test('重复登记类或编号、给没登记的类加旧编号，都抛错', () => {
  expect(() => {
    Bundle.addClass(Item, 'other');
  }).toThrow(Error);
  expect(() => {
    Bundle.addClass(Unregistered, 'item');
  }).toThrow(Error);
  expect(() => {
    Bundle.addClass(Unregistered, 'effect');
  }).toThrow(Error);
  expect(() => {
    Bundle.addAlias(Unregistered, 'x');
  }).toThrow(Error);
});

test('旧编号和现有编号或别的旧编号重复时抛错', () => {
  // 'item' 是现有编号，'old-item' 是已经登记的旧编号。
  for (const alias of ['item', 'effect', 'old-item']) {
    expect(() => {
      Bundle.addAlias(Item, alias);
    }).toThrow(/旧编号/);
  }
  expect(() => {
    Bundle.addClass(Unregistered, 'old-item');
  }).toThrow(/已经登记过/);
});

test('read 在解析失败或者最外层不是对象时返回 null', () => {
  expect(Bundle.read('')).toBeNull();
  expect(Bundle.read('{"a":')).toBeNull();
  expect(Bundle.read('[1]')).toBeNull();
  expect(Bundle.read('null')).toBeNull();
  expect(Bundle.read('{}')?.fields()).toEqual([]);
});
