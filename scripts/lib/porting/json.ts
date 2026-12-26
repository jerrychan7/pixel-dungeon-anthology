// 读进来的 JSON 一律先当成 unknown，核对过形状再交给后面的步骤。
// ledger.json 与 coverage.json 的形状在 shape.ts 核对；这里读 exclude.json，它是手写的，
// 字段写错了就在读它的地方报出来：所有问题一次列出来。
import { readFileSync } from 'node:fs';
import type { ExcludeEntry } from './types.ts';

export interface Parsed<T> {
  readonly value: T;
  readonly errors: readonly string[];
}

/** 读不到文件或内容不是 JSON 时抛错，错误信息里带文件路径。 */
export function readJson(file: string): unknown {
  let raw: string;
  try {
    raw = readFileSync(file, 'utf8');
  } catch (error) {
    throw new Error(`读不了 ${file}：${errorText(error)}`);
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`${file} 不是合法的 JSON：${errorText(error)}`);
  }
}

/** exclude.json 的一条里认得的字段；写别的名字多半是写错了，报出来。 */
const ENTRY_FIELDS: readonly string[] = ['repo', 'file', 'name', 'lines', 'reason'];

/** 把 exclude.json 的内容当成排除清单；每一项的形状不对都记进 errors。 */
export function parseExclude(
  value: unknown,
  options?: { validOnly: boolean },
): Parsed<readonly ExcludeEntry[]> {
  const reader = new Reader();
  const entries = reader.list(value, '排除清单').flatMap((entry, index) => {
    const before = reader.errors.length;
    const parsed = parseEntry(entry, reader, `第 ${index + 1} 条`);
    return options?.validOnly === true && before !== reader.errors.length ? [] : [parsed];
  });
  return { value: entries, errors: reader.errors };
}

/** 条目不是对象时只记这一句，不再把每个字段都报成缺的。 */
function parseEntry(entry: unknown, reader: Reader, where: string): ExcludeEntry {
  if (!isRecord(entry)) {
    reader.errors.push(`${where} 应该是对象，现在是${describe(entry)}`);
    return { repo: '', file: '', name: undefined, reason: '' };
  }
  // 多出来的字段不悄悄放过：多半是字段名写错了，那样这一条的排除就不生效，或者少了原因。
  for (const key of Object.keys(entry))
    if (!ENTRY_FIELDS.includes(key))
      reader.errors.push(`${where} 有不认识的字段 ${key}，只认 ${ENTRY_FIELDS.join('、')}`);
  const name = entry.name;
  return {
    repo: reader.text(entry.repo, `${where}的 repo`),
    file: reader.text(entry.file, `${where}的 file`),
    name: name === undefined ? undefined : reader.text(name, `${where}的 name`),
    lines: linesOf(entry, reader, where),
    reason: reader.text(entry.reason, `${where}的 reason`),
  };
}

/** lines 写成「起-止」，而且要和 name 一起写。 */
function linesOf(
  entry: Readonly<Record<string, unknown>>,
  reader: Reader,
  where: string,
): string | undefined {
  if (entry.lines === undefined) return undefined;
  const lines = reader.text(entry.lines, `${where}的 lines`);
  if (lines !== '' && !/^\d+-\d+$/.test(lines))
    reader.errors.push(`${where}的 lines 应该写成「起-止」，例如 12-34，现在是「${lines}」`);
  if (entry.name === undefined) reader.errors.push(`${where}写了 lines，就要同时写 name`);
  return lines;
}

/** 逐个字段核对；出错记一句并给一个空值，后面的字段接着核对。 */
class Reader {
  readonly errors: string[] = [];

  text(value: unknown, where: string): string {
    if (typeof value === 'string' && value.trim() !== '') return value;
    this.reject(value, where, '非空的字符串');
    return '';
  }

  list(value: unknown, where: string): readonly unknown[] {
    if (Array.isArray(value)) return value;
    this.reject(value, where, '数组');
    return [];
  }

  private reject(value: unknown, where: string, expected: string): void {
    this.errors.push(`${where} 应该是${expected}，现在是${describe(value)}`);
  }
}

function describe(value: unknown): string {
  if (value === undefined) return '缺的';
  if (value === null) return 'null';
  if (typeof value === 'string')
    return value === '' ? '空字符串' : value.trim() === '' ? '只有空白的字符串' : `「${value}」`;
  if (typeof value === 'object') return Array.isArray(value) ? '数组' : '对象';
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint')
    return String(value);
  return typeof value;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
