// 对应 [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java#Bundle,CLASS_NAME,aliases,data,toString,isNull,fields,contains,getBoolean,getInt,getFloat,getString,getBundle,get,getEnum,getIntArray,getBooleanArray,getStringArray,getCollection,put,read,write,addAlias)。
// 和原版写法不同的地方：对象的类型存登记过的编号，不存类名；私有的 get() 是静态方法 restore；
// put(String, Enum) 叫 putEnum，因为枚举值在 TypeScript 里也是字符串；read 和 write 接受、返回文本，不接受流。

import { NotRegisteredError } from '@shared/NotRegisteredError';

// 和逻辑里的 Bundlable 方法相同，原版见 [Bundlable.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundlable.java)。
// 平台服务不能 import 逻辑，所以在这里再声明一份。
export interface StoredObject {
  restoreFromBundle(bundle: Bundle): void;
  storeInBundle(bundle: Bundle): void;
}

type StoredClass = new () => StoredObject;
// 构造函数需要参数的类也能登记，但只能写、不能恢复。
type AnyStoredClass = abstract new (...args: never[]) => StoredObject;
type Data = Map<string, Value>;
type Value = null | boolean | number | string | Value[] | Data;

function isStoredObject(value: object): value is StoredObject {
  return 'storeInBundle' in value;
}

// 下面几个转换函数照安卓的 org.json 写：转换不了时返回 undefined，由调用方决定用默认值还是放弃。

function toBoolean(value: Value | undefined): boolean | undefined {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'string') {
    const text = value.toLowerCase();
    return text === 'true' ? true : text === 'false' ? false : undefined;
  }
  return undefined;
}

function toNumber(value: Value | undefined): number | undefined {
  if (typeof value === 'number') {
    return value;
  }
  // 不直接用 Number(value)：它把空字符串当成 0，也接受 0x10 这种写法，Java 都不接受。
  if (typeof value === 'string' && /^\s*[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?\s*$/i.test(value)) {
    return Number(value);
  }
  return undefined;
}

function toInt(value: Value | undefined): number | undefined {
  const number = toNumber(value);
  return number === undefined ? undefined : Math.trunc(number);
}

function toText(value: Value | undefined): string | undefined {
  if (value === undefined || typeof value === 'string') {
    return value;
  }
  return toJson(value);
}

function toJson(value: Value): string {
  return JSON.stringify(value, (_key, item: unknown): unknown =>
    item instanceof Map ? Object.fromEntries<unknown>(item) : item,
  );
}

function fromParsed(value: unknown): Value {
  if (
    value === null ||
    typeof value === 'boolean' ||
    typeof value === 'number' ||
    typeof value === 'string'
  ) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item: unknown) => fromParsed(item));
  }
  if (typeof value === 'object') {
    return new Map(Object.entries(value).map(([key, item]) => [key, fromParsed(item)]));
  }
  throw new TypeError(`Bundle：JSON 里不会有 ${typeof value} 类型的值。`);
}

export class Bundle {
  private static readonly CLASS_NAME = '__className';

  // 登记过的类，两个方向各一张表。原版用类名和 Class.forName，网页版打包后类名会变，所以用编号。
  private static readonly classes = new Map<string, StoredClass>();
  private static readonly ids = new Map<unknown, string>();
  // 旧编号对应现在的编号。
  private static readonly aliases = new Map<string, string>();

  private data: Data | null = new Map();

  private static wrap(data: Data | null): Bundle {
    const bundle = new Bundle();
    bundle.data = data;
    return bundle;
  }

  // data 为 null 时，原版读写都抛空指针；只有 isNull，以及写 null 对象、null 枚举，不碰 data。
  private content(): Data {
    if (this.data === null) {
      throw new TypeError('Bundle：这个容器是空的（isNull 为真），不能读写。');
    }
    return this.data;
  }

  // 原版没有。复制最外层，里层的值和原来是同一份：往返回的容器里加键，不影响原来的容器。
  shallowCopy(): Bundle {
    return Bundle.wrap(new Map(this.content()));
  }

  toString(): string {
    return toJson(this.content());
  }

  isNull(): boolean {
    return this.data === null;
  }

  fields(): string[] {
    return [...this.content().keys()];
  }

  contains(key: string): boolean {
    return (this.content().get(key) ?? null) !== null;
  }

  getBoolean(key: string): boolean {
    return toBoolean(this.content().get(key)) ?? false;
  }

  getInt(key: string): number {
    return toInt(this.content().get(key)) ?? 0;
  }

  // 默认值是 NaN，不是 0，和原版一样。
  getFloat(key: string): number {
    return toNumber(this.content().get(key)) ?? NaN;
  }

  getString(key: string): string {
    return toText(this.content().get(key)) ?? '';
  }

  getBundle(key: string): Bundle {
    const value = this.content().get(key);
    return Bundle.wrap(value instanceof Map ? value : null);
  }

  // 任何一步出错都返回 null，包括对象自己的 restoreFromBundle 抛出的错误，和原版一样。
  // 漏登记的错误除外，继续往外抛：那是程序写错，返回 null 会让对象不声不响地从存档里消失。
  private static restore(bundle: Bundle): StoredObject | null {
    try {
      const id = bundle.getString(Bundle.CLASS_NAME);
      const cl = Bundle.classes.get(Bundle.aliases.get(id) ?? id);
      if (cl === undefined) {
        return null;
      }
      const object = new cl();
      object.restoreFromBundle(bundle);
      return object;
    } catch (error) {
      if (error instanceof NotRegisteredError) {
        throw error;
      }
      return null;
    }
  }

  get(key: string): StoredObject | null {
    return Bundle.restore(this.getBundle(key));
  }

  // values 是全部可选值，按原版枚举常量的顺序排列：键不存在时返回第一个。
  getEnum<E extends string>(key: string, values: readonly E[]): E {
    const name = toText(this.content().get(key));
    const value = name === undefined ? values[0] : values.find((item) => item === name);
    if (value === undefined) {
      throw new RangeError(`Bundle.getEnum：${key} 的值 ${name} 不在可选值里。`);
    }
    return value;
  }

  getIntArray(key: string): number[] | null {
    return this.getArray(key, toInt);
  }

  getBooleanArray(key: string): boolean[] | null {
    return this.getArray(key, toBoolean);
  }

  getStringArray(key: string): string[] | null {
    return this.getArray(key, toText);
  }

  // 上面三个方法共用的部分：不是数组，或者有一项转换不了，都返回 null。
  private getArray<T>(key: string, convert: (value: Value) => T | undefined): T[] | null {
    const array = this.content().get(key);
    if (!Array.isArray(array)) {
      return null;
    }
    const result: T[] = [];
    for (const item of array) {
      const value = convert(item);
      if (value === undefined) {
        return null;
      }
      result.push(value);
    }
    return result;
  }

  // 恢复失败的对象在列表里是 null。遇到不是对象的项就停下，返回之前读到的。
  getCollection(key: string): (StoredObject | null)[] {
    const list: (StoredObject | null)[] = [];
    const array = this.content().get(key);
    if (Array.isArray(array)) {
      for (const item of array) {
        if (!(item instanceof Map)) {
          break;
        }
        list.push(Bundle.restore(Bundle.wrap(item)));
      }
    }
    return list;
  }

  put(key: string, value: boolean | number | string): void;
  put(key: string, value: Bundle): void;
  put(key: string, value: StoredObject | null): void;
  put(key: string, values: readonly boolean[] | readonly number[] | readonly string[]): void;
  put(key: string, collection: Iterable<StoredObject>): void;
  put(
    key: string,
    value:
      | boolean
      | number
      | string
      | Bundle
      | StoredObject
      | null
      | Iterable<boolean | number | string | StoredObject>,
  ): void {
    if (value === null) {
      return;
    }
    const data = this.content();
    if (typeof value === 'number') {
      // org.json 不接受 NaN 和无穷大，原版把异常吞掉，结果是不写，原来的值不变。
      if (Number.isFinite(value)) {
        data.set(key, value);
      }
    } else if (typeof value !== 'object') {
      data.set(key, value);
    } else if (value instanceof Bundle) {
      // 放进去的是同一份数据，不是副本。
      if (value.data === null) {
        data.delete(key);
      } else {
        data.set(key, value.data);
      }
    } else if (isStoredObject(value)) {
      // 要先于集合判断：背包类物品自己也能遍历，原版把它当成单个对象写。
      data.set(key, Bundle.store(value));
    } else {
      data.set(
        key,
        Array.from(value, (item) => Bundle.storeItem(item)),
      );
    }
  }

  putEnum(key: string, value: string | null): void {
    if (value !== null) {
      this.content().set(key, value);
    }
  }

  private static storeItem(
    item: boolean | number | string | StoredObject | null | undefined,
  ): Value {
    // 集合里有 null 时原版抛空指针。没填满的数组读出来是 undefined，原版的数组会自动填 0 或 false，不会有空位。
    if (item === null || item === undefined) {
      throw new TypeError(`Bundle.put：数组或集合里有 ${item}，不能存档。`);
    }
    if (typeof item === 'object') {
      return Bundle.store(item);
    }
    // 原版的数组是 int[]，不会有这种值。写成 JSON 会变成 null，读档时整个数组都丢掉，所以当场抛错。
    if (typeof item === 'number' && !Number.isFinite(item)) {
      throw new TypeError(`Bundle.put：数组里有 ${item}，不能存档。`);
    }
    return item;
  }

  // 新建一份数据，先写编号，再让对象写自己的内容。
  private static store(object: StoredObject): Data {
    const id = Bundle.ids.get(object.constructor);
    if (id === undefined) {
      throw new TypeError(`Bundle：类 ${object.constructor.name} 没有登记编号，不能存档。`);
    }
    const data: Data = new Map([[Bundle.CLASS_NAME, id]]);
    object.storeInBundle(Bundle.wrap(data));
    return data;
  }

  // 解析失败，或者最外层不是对象，都返回 null。
  static read(text: string): Bundle | null {
    let value: Value;
    try {
      value = fromParsed(JSON.parse(text));
    } catch {
      return null;
    }
    return value instanceof Map ? Bundle.wrap(value) : null;
  }

  static write(bundle: Bundle): string {
    return bundle.toString();
  }

  // 登记一个类的编号。编号写进存档，定下以后不能改；要改名时用 addAlias 保留旧编号。
  static addClass(cl: StoredClass, id: string): void {
    Bundle.addId(cl, id);
    Bundle.classes.set(id, cl);
  }

  // 登记一个只写、不恢复的类：读回来总是 null。原版的戒指效果和法杖充能是非静态内部类，没有无参构造，
  // 写得进去、读不出来，读档后由装备重新挂上。
  static addClassWithoutRestore(cl: AnyStoredClass, id: string): void {
    Bundle.addId(cl, id);
  }

  private static addId(cl: AnyStoredClass, id: string): void {
    if (Bundle.ids.has(cl) || Bundle.taken(id)) {
      throw new Error(`Bundle：编号 ${id} 或类 ${cl.name} 已经登记过。`);
    }
    Bundle.ids.set(cl, id);
  }

  // 这个字符串是不是已经当编号或者旧编号用了。
  private static taken(id: string): boolean {
    return Bundle.aliases.has(id) || [...Bundle.ids.values()].includes(id);
  }

  // 原版重复登记时后一次盖掉前一次；这里抛错，因为盖掉以后旧存档会读成别的类。
  static addAlias(cl: StoredClass, alias: string): void {
    const id = Bundle.ids.get(cl);
    if (id === undefined) {
      throw new Error(`Bundle.addAlias：类 ${cl.name} 还没有登记编号。`);
    }
    if (Bundle.taken(alias)) {
      throw new Error(`Bundle.addAlias：旧编号 ${alias} 已经用过。`);
    }
    Bundle.aliases.set(alias, id);
  }
}
