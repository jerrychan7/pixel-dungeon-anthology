import { Session } from 'node:inspector/promises';
import { runInThisContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { classify, type Measured } from './classify.ts';
import { readSource } from './functions.ts';
import { decodeMappings, paint } from './positions.ts';
import { ranges, render } from './report.ts';

const TEXT = `class Rat {
  die(cause) {
    if (cause) {
      return 1;
    }
    return cause ? 2 : 3;
  }
  dr() {
    return 4;
  }
  name = 'rat';
  empty() {}
}
`;

/** 在本进程里真的执行一遍代码，取 V8 量到的块覆盖；代码没有经过转换，所以执行位置就是源文件位置。 */
async function run(call: string): Promise<Measured> {
  const url = `/coverage-sample-${call.length}-${Math.random()}.js`;
  const session = new Session();
  session.connect();
  await session.post('Profiler.enable');
  await session.post('Profiler.startPreciseCoverage', { callCount: true, detailed: true });
  // 外面套一层花括号，几次执行里的同名类不互相冲突；所以量到的位置比源文件多 1。
  runInThisContext(`{${TEXT}${call}}`, { filename: url });
  const { result } = await session.post('Profiler.takePreciseCoverage');
  session.disconnect();
  const script = result.find((entry) => entry.url.endsWith(url));
  const painted = paint(
    TEXT.length + call.length + 2,
    script?.functions.flatMap((fn) => fn.ranges) ?? [],
  );
  const mapped = Array.from({ length: TEXT.length }, (_, at) => at).filter((at) =>
    /\S/.test(TEXT[at] ?? ''),
  );
  return {
    ...readSource('Rat.ts', TEXT),
    path: 'src/logic/Rat.ts',
    text: TEXT,
    mapped,
    hit: new Set(mapped.filter((at) => painted[at + 1] === 1)),
  };
}

const method = (name: string) => ({ kind: 'method', name, owner: 'Rat' });

describe('按 V8 量到的覆盖给成员分类', () => {
  it('没调用的是甲，调用过但有分支没走的是乙，全走到的是丙', async () => {
    const file = await run('new Rat().die(true);');
    expect(classify(method('dr'), [file]).category).toBe('甲');
    const die = classify(method('die'), [file]);
    expect(die.category).toBe('乙');
    expect(die.functions[0]?.lines).toEqual([6]);
    expect(classify(method('die'), [await run('new Rat().die(true); new Rat().die(false);')]))
      // 三元表达式的另一支还没走到。
      .toMatchObject({ category: '乙', functions: [{ lines: [6] }] });
    expect(classify(method('dr'), [await run('new Rat().dr();')]).category).toBe('丙');
  });

  it('字段、空函数、改成数据的方法是丁，找不到的单列', async () => {
    const file = await run('');
    expect(classify({ kind: 'field', name: 'dr', owner: 'Rat' }, [file]).category).toBe('丁');
    expect(classify(method('empty'), [file]).category).toBe('丁');
    expect(classify(method('name'), [file]).category).toBe('丁');
    expect(classify(method('attackProc'), [file]).category).toBe('对不上');
  });
});

describe('source map', () => {
  it('按行和列换算成两边的字符偏移', () => {
    // AAAA 是第 1 行第 0 列对第 1 行第 0 列，分号换一行，EACE 是再往后两列、源文件下一行两列。
    expect(decodeMappings('AAAA;EACE', 'ab\ncdef', 'gh\nijkl')).toEqual([
      { generated: 0, source: 0 },
      { generated: 5, source: 5 },
    ]);
  });
});

describe('清单', () => {
  it('连续的行号合成一段，伤害函数排在别的函数前面', () => {
    expect(ranges([1, 2, 3, 7])).toBe('1-3,7');
    const fn = (name: string, line: number) => ({
      path: 'src/logic/Rat.ts',
      name,
      owner: 'Rat',
      line,
      state: 'never' as const,
      lines: [line],
      onlyThrow: false,
    });
    const text = render([
      { id: 'a', path: 'src/logic/Rat.ts', category: '甲', functions: [fn('tint', 1)] },
      { id: 'b', path: 'src/logic/Rat.ts', category: '甲', functions: [fn('damageRoll', 2)] },
    ]);
    expect(text.indexOf('Rat.damageRoll')).toBeLessThan(text.indexOf('Rat.tint'));
    expect(text).toContain('| src/logic | 2 | 0 | 0 | 0 | 0 |');
  });
});
