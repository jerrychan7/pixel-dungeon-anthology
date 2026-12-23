// 把清单里“已移植、还没有覆盖声明”的方法按名字对到源文件里的函数上，再按执行到的位置分类。
import type { SourceFile, SourceFunction, Unit } from './functions.ts';

/** 一个源文件的解析结果和全部测试合起来执行到的位置。 */
export interface Measured extends SourceFile {
  readonly path: string;
  readonly text: string;
  /** 有映射的位置和执行到的位置，都按从小到大排。没有任何测试载入这个文件时两个都是空的。 */
  readonly mapped: readonly number[];
  readonly hit: ReadonlySet<number>;
}

export interface FunctionResult {
  readonly path: string;
  readonly name: string;
  readonly owner: string | null;
  readonly line: number;
  readonly state: 'never' | 'partial' | 'full' | 'empty';
  /** 没执行的行号；整个函数没执行时是整个函数体。 */
  readonly lines: readonly number[];
  /** 没执行的部分只有 throw。 */
  readonly onlyThrow: boolean;
}

export type Category = '甲' | '乙' | '丙' | '丁' | '对不上';

export interface Verdict {
  readonly category: Category;
  readonly functions: readonly FunctionResult[];
}

function lineAt(text: string, offset: number): number {
  return text.slice(0, offset).split('\n').length;
}

function between(sorted: readonly number[], start: number, end: number): number[] {
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if ((sorted[middle] ?? 0) < start) low = middle + 1;
    else high = middle;
  }
  const result: number[] = [];
  for (let at = low; at < sorted.length && (sorted[at] ?? end) < end; at++)
    result.push(sorted[at] ?? 0);
  return result;
}

export function measure(file: Measured, fn: SourceFunction): FunctionResult {
  const block = file.text[fn.body.start] === '{';
  const start = block ? fn.body.start + 1 : fn.body.start;
  const end = block ? fn.body.end - 1 : fn.body.end;
  const base = {
    path: file.path,
    name: fn.name,
    owner: fn.owner,
    line: lineAt(file.text, fn.body.start),
  };
  const whole = (): number[] => {
    const last = lineAt(file.text, fn.body.end);
    return Array.from({ length: last - base.line + 1 }, (_, index) => base.line + index);
  };
  if (file.mapped.length === 0 && fn.units.length > 0)
    return { ...base, state: 'never', lines: whole(), onlyThrow: false };
  const inside = between(file.mapped, start, end);
  if (inside.length === 0) return { ...base, state: 'empty', lines: [], onlyThrow: false };
  if (!inside.some((at) => file.hit.has(at)))
    return { ...base, state: 'never', lines: whole(), onlyThrow: false };

  const missed: Unit[] = fn.units.filter((unit) => {
    const points = between(file.mapped, unit.start, unit.end);
    return points.length > 0 && !points.some((at) => file.hit.has(at));
  });
  const lines = new Set<number>();
  for (const unit of missed)
    for (let line = lineAt(file.text, unit.start); line <= lineAt(file.text, unit.end - 1); line++)
      lines.add(line);
  const inThrow = (unit: Unit): boolean =>
    missed.some(
      (other) =>
        other.type === 'ThrowStatement' && other.start <= unit.start && unit.end <= other.end,
    );
  return {
    ...base,
    state: missed.length > 0 ? 'partial' : 'full',
    lines: [...lines].sort((a, b) => a - b),
    onlyThrow: missed.length > 0 && missed.every(inThrow),
  };
}

export interface Member {
  readonly kind: string;
  readonly name: string;
  /** 原版里所属的类型，点连接。 */
  readonly owner: string;
}

/** 一个成员在声明它的源文件里算哪一类。 */
export function classify(member: Member, files: readonly Measured[]): Verdict {
  if (member.kind !== 'method') return { category: '丁', functions: [] };
  const owner = member.owner.split('.').at(-1) ?? member.owner;
  const name = member.name === owner ? 'constructor' : member.name;
  const named = files.flatMap((file) =>
    file.functions.filter((fn) => fn.name === name).map((fn) => ({ file, fn })),
  );
  const own = named.filter(({ fn }) => fn.owner === owner);
  // 构造器只认同一个类的：别的类的 constructor 不是它。
  const found = own.length > 0 || name === 'constructor' ? own : named;
  if (found.length === 0) {
    const asData = files.some((file) =>
      name === 'constructor' ? file.classes.has(owner) : file.data.has(name),
    );
    return { category: asData ? '丁' : '对不上', functions: [] };
  }
  const functions = found.map(({ file, fn }) => measure(file, fn));
  if (functions.every((result) => result.state === 'empty')) return { category: '丁', functions };
  const ran = functions.filter((result) => result.state !== 'empty');
  if (ran.every((result) => result.state === 'never')) return { category: '甲', functions };
  if (ran.every((result) => result.state === 'full')) return { category: '丙', functions };
  return { category: '乙', functions };
}
