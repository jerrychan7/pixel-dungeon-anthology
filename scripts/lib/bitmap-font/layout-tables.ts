// OpenType 的 GDEF、GSUB、GPOS 三张表：连写字母按位置换字形、两个字母并成一个字形、变音符号放到字母上下。
// 只写阿拉伯语像素字体用得到的几种子表。新写的。

/** 大端 16 位整数，负数按补码写。 */
function u16(...values: number[]): Buffer {
  const buffer = Buffer.alloc(values.length * 2);
  values.forEach((value, i) => {
    buffer.writeUInt16BE(value & 0xffff, i * 2);
  });
  return buffer;
}

/** 前面是 head，后面接各个子表；head 里每个子表的位置从这张表的开头算。 */
function withOffsets(head: number[], children: readonly Buffer[]): Buffer {
  let offset = (head.length + children.length) * 2;
  const offsets = children.map((child) => {
    const at = offset;
    offset += child.length;
    return at;
  });
  if (offset > 0xffff) throw new Error('字形位置表超出了 16 位能指到的长度。');
  return Buffer.concat([u16(...head, ...offsets), ...children]);
}

const sorted = <T>(map: ReadonlyMap<number, T>): [number, T][] =>
  [...map].toSorted(([a], [b]) => a - b);

const coverage = (glyphs: readonly number[]): Buffer => u16(1, glyphs.length, ...glyphs);

export type Lookup =
  /** 一个字形换成另一个。 */
  | { readonly kind: 'single'; readonly map: ReadonlyMap<number, number> }
  /** 几个字形并成一个，中间隔着的变音符号跳过。键是第一个字形。 */
  | {
      readonly kind: 'ligature';
      readonly map: ReadonlyMap<number, readonly { rest: number[]; glyph: number }[]>;
    }
  /**
   * 变音符号放到字母（toMark 是真时放到另一个变音符号）上。第 i 个变音符号的左下角放在
   * anchors 里那个字形的第 i 个位置上。
   */
  | {
      readonly kind: 'anchor';
      readonly toMark: boolean;
      readonly marks: readonly number[];
      readonly anchors: ReadonlyMap<number, readonly (readonly [number, number])[]>;
    };

const anchor = ([x, y]: readonly [number, number]): Buffer => u16(1, x, y);

/** 查找表的类型和跳过规则，以及它唯一的子表。 */
function lookupTable(lookup: Lookup): Buffer {
  if (lookup.kind === 'single') {
    const entries = sorted(lookup.map);
    const cover = coverage(entries.map(([from]) => from));
    const to = entries.map(([, glyph]) => glyph);
    const subtable = Buffer.concat([u16(2, 6 + to.length * 2, to.length, ...to), cover]);
    return withOffsets([1, 0, 1], [subtable]);
  }
  if (lookup.kind === 'ligature') {
    const entries = sorted(lookup.map);
    const sets = entries.map(([, ligatures]) =>
      withOffsets(
        [ligatures.length],
        ligatures.map(({ rest, glyph }) => u16(glyph, rest.length + 1, ...rest)),
      ),
    );
    const cover = coverage(entries.map(([first]) => first));
    // 覆盖表和各个集合的位置写在同一个子表头里。
    const head = 6 + sets.length * 2;
    let offset = head + cover.length;
    const offsets = sets.map((set) => {
      const at = offset;
      offset += set.length;
      return at;
    });
    // 8 是跳过变音符号的标记。
    return withOffsets(
      [4, 8, 1],
      [Buffer.concat([u16(1, head, sets.length, ...offsets), cover, ...sets])],
    );
  }
  const { marks, toMark } = lookup;
  const targets = sorted(lookup.anchors);
  const count = marks.length;
  // 变音符号按字形编号排，第几类仍是它在 marks 里的下标。
  const byGlyph = marks
    .map((glyph, kind) => ({ glyph, kind }))
    .toSorted((a, b) => a.glyph - b.glyph);
  // 每个变音符号自己的接点都是左下角。
  const markArray = Buffer.concat([
    u16(count),
    ...byGlyph.map(({ kind }) => u16(kind, 2 + count * 4)),
    anchor([0, 0]),
  ]);
  const baseArray = Buffer.concat([
    u16(targets.length),
    u16(
      ...Array.from(
        { length: targets.length * count },
        (_, i) => 2 + targets.length * count * 2 + i * 6,
      ),
    ),
    ...targets.flatMap(([, positions]) => positions.map(anchor)),
  ]);
  const markCover = coverage(byGlyph.map(({ glyph }) => glyph));
  const baseCover = coverage(targets.map(([glyph]) => glyph));
  const head = u16(
    1,
    12,
    12 + markCover.length,
    count,
    12 + markCover.length + baseCover.length,
    12 + markCover.length + baseCover.length + markArray.length,
  );
  const subtable = Buffer.concat([head, markCover, baseCover, markArray, baseArray]);
  return withOffsets([toMark ? 6 : 4, 0, 1], [subtable]);
}

/** GSUB 或 GPOS。features 是特性名和它的查找表；查找表按给出的次序执行。阿拉伯文和默认文字都用它们。 */
export function layoutTable(features: readonly (readonly [string, Lookup])[]): Buffer {
  const tags = features.map(([tag]) => tag);
  // 特性要按名字排。
  const order = tags
    .map((tag, lookup) => ({ tag, lookup }))
    .toSorted((a, b) => (a.tag < b.tag ? -1 : 1));
  const langSys = u16(0, 0xffff, order.length, ...order.map((_, i) => i));
  const script = Buffer.concat([u16(4, 0), langSys]);
  const scripts = ['DFLT', 'arab'];
  const scriptList = Buffer.concat([
    u16(scripts.length),
    ...scripts.map((tag, i) =>
      Buffer.concat([Buffer.from(tag), u16(2 + scripts.length * 6 + i * script.length)]),
    ),
    ...scripts.map(() => script),
  ]);
  const featureList = Buffer.concat([
    u16(order.length),
    ...order.map(({ tag }, i) =>
      Buffer.concat([Buffer.from(tag), u16(2 + order.length * 6 + i * 6)]),
    ),
    ...order.map(({ lookup }) => u16(0, 1, lookup)),
  ]);
  const lookups = features.map(([, lookup]) => lookupTable(lookup));
  const lookupList = withOffsets([lookups.length], lookups);
  return Buffer.concat([
    u16(1, 0, 10, 10 + scriptList.length, 10 + scriptList.length + featureList.length),
    scriptList,
    featureList,
    lookupList,
  ]);
}

/** GDEF：只写字形分类，marks 是变音符号（第 3 类），别的是普通字形（第 1 类）。 */
export function gdefTable(glyphCount: number, marks: ReadonlySet<number>): Buffer {
  const ranges: [number, number, number][] = [];
  for (let glyph = 1; glyph < glyphCount; glyph += 1) {
    const kind = marks.has(glyph) ? 3 : 1;
    const last = ranges.at(-1);
    if (last !== undefined && last[1] === glyph - 1 && last[2] === kind) last[1] = glyph;
    else ranges.push([glyph, glyph, kind]);
  }
  return Buffer.concat([u16(1, 0, 12, 0, 0, 0), u16(2, ranges.length, ...ranges.flat())]);
}
