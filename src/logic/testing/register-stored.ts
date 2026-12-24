// 要存档、读档的测试用它把类登记给平台服务的 Bundle，应用入口做的是同一件事。
// Bundle 里的登记不会清掉，同一个类登记两次会抛错，所以登记过的跳过：写在 beforeEach 里也只有第一次起作用。

import type { StoredClass } from '@logic/class-ids';
import { Bundle } from '@platform/Bundle';

const registered = new Set<unknown>();

// 只测几个类时传它们自己的几行；要全部类时传 register-all.ts 的 storedClasses()。
export function registerStored(entries: readonly StoredClass[]): void {
  for (const entry of entries) {
    if (registered.has(entry.cl)) {
      continue;
    }
    if (entry.restorable) {
      Bundle.addClass(entry.cl, entry.id);
      for (const alias of entry.aliases ?? []) {
        Bundle.addAlias(entry.cl, alias);
      }
    } else {
      Bundle.addClassWithoutRestore(entry.cl, entry.id);
    }
    registered.add(entry.cl);
  }
}
