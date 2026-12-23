// 每个逻辑测试开始前调用，把逻辑恢复成刚启动时的样子，见 [测试](/docs/architecture/logic-core.md#测试)。
// 各个文件自己的状态由那个文件用 onReset 登记怎样恢复，这里不用跟着改。

import { setLanguage } from '@shared/i18n';
import type { Bundle as StoredBundle } from '@logic/Bundlable';
import type { GameOutput, SaveFiles } from '@logic/outside';
import { connect } from '@logic/outside';
import { resetAll } from '@logic/reset';
import { Bundle } from '@platform/Bundle';
import { Random } from '@platform/Random';

export interface LogicSetup {
  readonly seed: number;
  readonly output: GameOutput;
  // 当地时间几点，决定是不是夜间。不写是中午 12 点。
  readonly hour?: number;
}

// mulberry32：同一个种子总是得到同一串大于等于 0、小于 1 的数。
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

class MemoryFiles implements SaveFiles {
  private readonly texts = new Map<string, string>();

  newBundle(): StoredBundle {
    return new Bundle();
  }

  read(name: string): StoredBundle | null {
    const text = this.texts.get(name);
    if (text === undefined) {
      return null;
    }
    const bundle = Bundle.read(text);
    if (bundle === null) {
      throw new Error(`存档文件 ${name} 的内容坏了。`);
    }
    return bundle;
  }

  write(name: string, bundle: StoredBundle): void {
    if (!(bundle instanceof Bundle)) {
      throw new TypeError(`写 ${name} 时传进来的不是 files.newBundle() 造的容器。`);
    }
    this.texts.set(name, Bundle.write(bundle));
  }

  delete(name: string): boolean {
    return this.texts.delete(name);
  }

  setAside(name: string): void {
    const text = this.texts.get(name);
    if (text !== undefined) {
      let copy = `${name}.bad`;
      while (this.texts.has(copy)) {
        copy += '.bad';
      }
      this.texts.set(copy, text);
      this.texts.delete(name);
    }
  }
}

export function resetLogic({ seed, output, hour = 12 }: LogicSetup): void {
  resetAll();
  // 语言也是一局之外的全局状态，每个测试从英文开始。
  setLanguage('en');
  connect({
    random: new Random(seeded(seed)),
    clock: { now: () => 0, hour: () => hour },
    files: new MemoryFiles(),
    output,
  });
}
