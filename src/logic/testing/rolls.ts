// 测试用：把逻辑的随机数换成事先写好的一串，用来核对取随机数的次数和次序。写在 resetLogic 之后。

import type { GameOutput } from '@logic/outside';
import { clock, connect, files } from '@logic/outside';
import { Random } from '@platform/Random';

// 用完以后再取会抛错。rest 返回还没有用掉的，测试用它确认正好用完。
export interface Rolls {
  rest(): readonly number[];
}

export function useRolls(output: GameOutput, values: readonly number[]): Rolls {
  const left = [...values];
  const random = new Random(() => {
    const value = left.shift();
    if (value === undefined) {
      throw new Error('useRolls：写好的随机数用完了，规则多取了一次。');
    }
    return value;
  });
  connect({ random, clock, files, output });
  return { rest: () => left };
}

// 让 Random.Int(n) 得到 k；让 Random.Int(a, b) 得到 a + k，这时 n 是 b - a；IntRange 的 n 再加 1。
export function pick(k: number, n: number): number {
  return (k + 0.5) / n;
}
