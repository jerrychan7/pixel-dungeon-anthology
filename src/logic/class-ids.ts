// 类的编号，写法见 [类表和编号](/docs/architecture/logic-core.md#类表和编号)。内容由 register-all.ts 填。

import type { Bundlable } from '@logic/Bundlable';
import type { AnyClass } from '@logic/classes';
import { onReset } from '@logic/reset';
import { NotRegisteredError } from '@shared/NotRegisteredError';

// 会存进存档的一个类。编号是原版的类名加上它在 com.watabou.pixeldungeon 下面的包名，定下以后不改。
// restorable 是假的类只写进存档、不恢复，构造函数可以要参数。
export type StoredClass =
  | {
      readonly id: string;
      readonly restorable: true;
      readonly cl: new () => Bundlable;
      // 改过名的类以前用的编号，旧存档靠它读回来。
      readonly aliases?: readonly string[];
    }
  | {
      readonly id: string;
      readonly restorable: false;
      readonly cl: abstract new (...args: never[]) => Bundlable;
    };

interface Table {
  readonly ids: ReadonlyMap<unknown, string>;
  readonly classes: ReadonlyMap<string, AnyClass>;
}

// 还没有填过时是 null。
let table: Table | null = null;

onReset(() => {
  table = null;
});

// 换上整张表，以前填的不保留。
export function fillClassIds(entries: readonly StoredClass[]): void {
  const ids = new Map<unknown, string>();
  const classes = new Map<string, AnyClass>();
  // 编号和旧编号共用一套名字。
  const used = new Set<string>();
  for (const entry of entries) {
    const { id, cl } = entry;
    const names = [id, ...((entry.restorable ? entry.aliases : undefined) ?? [])];
    for (const name of names) {
      if (used.has(name)) {
        throw new Error(`fillClassIds：编号 ${name} 或类 ${cl.name} 重复了。`);
      }
      used.add(name);
    }
    if (ids.has(cl)) {
      throw new Error(`fillClassIds：编号 ${id} 或类 ${cl.name} 重复了。`);
    }
    ids.set(cl, id);
    classes.set(id, cl);
  }
  table = { ids, classes };
}

function filledTable(): Table {
  if (table === null) {
    throw new NotRegisteredError('还没有填类的编号表，先调用 registerAll 或 fillClassIds。');
  }
  return table;
}

// 参数是 unknown，因为从对象取类时写 object.constructor，它的类型是 Function。
// 查不到一定是漏登记，所以抛错。
export function idOfClass(c: unknown): string {
  const id = filledTable().ids.get(c);
  if (id === undefined) {
    const name = typeof c === 'function' ? c.name : String(c);
    throw new NotRegisteredError(`idOfClass：${name} 没有编号。`);
  }
  return id;
}

// 编号可能来自旧存档，表里没有时返回 null，由调用处决定怎么办。整张表还没有填时抛错。
export function classOfId(id: string): AnyClass | null {
  return filledTable().classes.get(id) ?? null;
}

// 表里全部的现行编号，不含旧编号。布置场面的命令按名字找类时用。
export function classIds(): readonly string[] {
  return [...filledTable().ids.values()];
}
