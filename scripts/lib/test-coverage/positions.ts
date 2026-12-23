// 把 V8 的块覆盖结果换算成 TypeScript 源文件里的字符位置。
// V8 量的是 vite 转换以后的代码，这里按转换代码末尾内嵌的 source map 找回源文件的位置。

/** V8 报出的一段范围；count 是执行次数。 */
export interface Range {
  readonly startOffset: number;
  readonly endOffset: number;
  readonly count: number;
}

/** 转换代码里的一个位置和它对应的源文件位置，两个都是从 0 起的字符偏移。 */
export interface Mapping {
  readonly generated: number;
  readonly source: number;
}

/** 每个字符是否执行过。范围互相嵌套，从外到内依次覆盖，最里面的那段说了算。 */
export function paint(length: number, ranges: readonly Range[]): Uint8Array {
  const painted = new Uint8Array(length);
  const sorted = [...ranges].sort(
    (a, b) => a.startOffset - b.startOffset || b.endOffset - a.endOffset,
  );
  for (const range of sorted)
    painted.fill(range.count > 0 ? 1 : 0, range.startOffset, range.endOffset);
  return painted;
}

const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/** 一段 VLQ 编码里的几个整数。 */
function decodeSegment(segment: string): number[] {
  const values: number[] = [];
  let value = 0;
  let shift = 0;
  for (const char of segment) {
    const digit = BASE64.indexOf(char);
    value += (digit & 31) * 2 ** shift;
    if (digit & 32) {
      shift += 5;
      continue;
    }
    values.push(value % 2 === 1 ? -Math.floor(value / 2) : value / 2);
    value = 0;
    shift = 0;
  }
  return values;
}

/** 每一行开头在全文里的偏移。 */
export function lineStarts(text: string): number[] {
  const starts = [0];
  for (let at = text.indexOf('\n'); at >= 0; at = text.indexOf('\n', at + 1)) starts.push(at + 1);
  return starts;
}

/** 解开 source map 的 mappings。只有一个源文件，所以不看源文件序号。 */
export function decodeMappings(mappings: string, generated: string, source: string): Mapping[] {
  const generatedStarts = lineStarts(generated);
  const sourceStarts = lineStarts(source);
  const result: Mapping[] = [];
  let sourceLine = 0;
  let sourceColumn = 0;
  for (const [line, text] of mappings.split(';').entries()) {
    let column = 0;
    for (const segment of text.split(',')) {
      const values = decodeSegment(segment);
      column += values[0] ?? 0;
      if (values.length < 4) continue;
      sourceLine += values[2] ?? 0;
      sourceColumn += values[3] ?? 0;
      const from = generatedStarts[line];
      const to = sourceStarts[sourceLine];
      if (from !== undefined && to !== undefined)
        result.push({ generated: from + column, source: to + sourceColumn });
    }
  }
  return result;
}
