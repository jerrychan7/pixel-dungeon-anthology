// 对应 [Bundlable.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundlable.java#Bundlable,restoreFromBundle,storeInBundle)。

// 能存进存档的对象。恢复时先用无参构造造出对象，再调用 restoreFromBundle，所以要能恢复的类，构造函数必须能不带参数调用。
// 只写、不恢复的类不受此限，用平台服务的 Bundle.addClassWithoutRestore 登记。
export interface Bundlable {
  restoreFromBundle(bundle: Bundle): void;
  storeInBundle(bundle: Bundle): void;
}

// 逻辑需要的存档容器，由平台服务的 Bundle 实现，启动时交给逻辑。各方法的行为写在实现那一边。
// 这里只是接口声明，原版见 [Bundle.java](/pd.ignore/original/PD-classes/com/watabou/utils/Bundle.java)。
export interface Bundle {
  isNull(): boolean;
  fields(): string[];
  contains(key: string): boolean;

  getBoolean(key: string): boolean;
  getInt(key: string): number;
  getFloat(key: string): number;
  getString(key: string): string;
  getBundle(key: string): Bundle;
  get(key: string): Bundlable | null;
  getEnum<E extends string>(key: string, values: readonly E[]): E;
  getIntArray(key: string): number[] | null;
  getBooleanArray(key: string): boolean[] | null;
  getStringArray(key: string): string[] | null;
  getCollection(key: string): (Bundlable | null)[];

  put(key: string, value: boolean | number | string): void;
  put(key: string, value: Bundle): void;
  put(key: string, value: Bundlable | null): void;
  put(key: string, values: readonly boolean[] | readonly number[] | readonly string[]): void;
  put(key: string, collection: Iterable<Bundlable>): void;
  putEnum(key: string, value: string | null): void;
}
