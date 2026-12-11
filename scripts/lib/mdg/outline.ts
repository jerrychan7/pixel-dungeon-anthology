// 子命令 outline：列出小节的行号、跨度、标题。

import { repoRelOf } from '../refs/paths.ts';
import { type Context, type Opts } from './cli.ts';
import { expand } from './corpus.ts';
import { clip, padEnd, padStart, paint, width } from './display.ts';
import { type Doc, type Section } from './sections.ts';

/**
 * 本条命令真正用到的那几个开关。收窄到这四个，别的调用方不必凭空造十几个用不上的字段；
 * 渲染只能有一份 —— 两处各写一份的话，同一个 outline 在两处长得不一样，那比不给更糟。
 */
export type OutlineOpts = Pick<Opts, 'depth' | 'dirDepth' | 'anchor' | 'json'>;

/** 行与跨度两列的宽度。全库共用一份：各份文档的表是接在一起印的，同名列左右对齐才好扫。 */
interface Cols {
  readonly line: number;
  readonly span: number;
}

const titleOf = (s: Section): string => `${'#'.repeat(s.depth)} ${s.title}`;

const shownOf = (d: Doc, depth: number): Section[] => d.sections.filter((s) => s.depth <= depth);

/** 列头。要 anchor 列时章节列补齐到 titleW，后面接 `#anchor`。 */
function tableHead(o: OutlineOpts, titleW: number, cols: Cols): string {
  return paint(
    'gray',
    `${padStart('行', cols.line)}  ${padStart('跨度', cols.span)}  ` +
      (o.anchor ? `${padEnd('章节', titleW)}  #anchor` : '章节'),
  );
}

/**
 * 一行。titleW 为 0 表示不带 anchor 列 —— 那时章节是最后一列，不补齐、不截断。
 * 顶级标题加粗：一篇文章扫的就是它。
 */
function rowOf(s: Section, cols: Cols, titleW: number, bold: boolean): string {
  // ⚠️ 先按不带颜色的那份算补齐，再上色 —— 转义码会被 `width` 当成字符，顺序反了列就错开。
  const full = titleOf(s);
  const plain = titleW > 0 ? clip(full, titleW) : full;
  const hashes = '#'.repeat(s.depth);
  const title = plain.slice(hashes.length + 1); // 截断过的话这里就是截断后的
  const cell = `${paint('gray', hashes)} ${bold ? paint('bold', title) : title}`;
  // 章节列与 find 同宽同形，后面接 `#anchor` —— 挑中一节就能直接拼出 refs / section 的入参。
  // ⚠️ **这一列只给 `#anchor`，不给完整 id。** 文件路径已经写在每份文档的抬头上，每节再
  // 重复一遍要多花的字节比 outline 本身还多。完整 id = 抬头那个路径 + 这一列。
  const anchor =
    titleW > 0
      ? `${' '.repeat(Math.max(0, titleW - width(plain)))}  ${paint('gray', `#${s.anchor}`)}`
      : '';
  return (
    `${paint('gray', padStart(String(s.line), cols.line))}  ` +
    `${paint('gray', padStart(String(s.span), cols.span))}  ${cell}${anchor}`
  );
}

/** 一份文档的输出：抬头的汇总行，加上按深度筛过的小节表。 */
function renderDoc(doc: Doc, first: boolean, o: OutlineOpts, cols: Cols): string[] {
  const shown = shownOf(doc, o.depth);
  // -d 0 是「只要汇总」，那种模式下再报「列出 0」是噪声。
  const note = o.depth > 0 && shown.length !== doc.sections.length ? `,列出 ${shown.length}` : '';
  const head = `${paint('bold', doc.file)} — ${doc.lines.length} 行,${doc.sections.length} 节${note}`;
  const gap = first || o.depth === 0 ? [] : [''];
  if (o.depth === 0 || shown.length === 0) return [...gap, head];
  // ⚠️ **章节列的宽度按每份文档各算一次，不取全库最宽。** 表头本来就是每份一行，列宽
  // 跨文档对齐没有意义，而补齐的空格是要付字节的。
  // 顶级标题不一定从 `#` 起（一份文档可以最浅只到 `##`），所以最浅的那一档加粗。
  const titleW = o.anchor
    ? Math.min(46, Math.max(width('章节'), ...shown.map((s) => width(titleOf(s)))))
    : 0;
  const boldDepth = Math.min(...shown.map((s) => s.depth));
  return [
    ...gap,
    head,
    tableHead(o, titleW, cols),
    ...shown.map((s) => rowOf(s, cols, titleW, s.depth === boldDepth)),
  ];
}

export function cmdOutline(paths: readonly string[], o: OutlineOpts, ctx: Context): unknown {
  // 给了路径就只看这些路径（目录展开成其下的 .md）；不给路径扫默认语料。
  const files =
    paths.length > 0
      ? paths.flatMap((p) => expand(p, o.dirDepth)).map((abs) => repoRelOf(ctx.repoRoot, abs))
      : ctx.corpus.docs.map((d) => d.file);
  const docs = files.map((f) => ctx.corpus.load(f)).filter((d): d is Doc => d !== null);
  if (o.json)
    return docs.map((d) => ({
      file: d.file,
      lines: d.lines.length,
      sections: d.sections.filter((x) => x.depth <= o.depth),
    }));

  const cols: Cols = {
    line: Math.max(width('行'), ...docs.map((d) => String(d.lines.length).length)),
    span: Math.max(
      width('跨度'),
      ...docs.flatMap((d) => shownOf(d, o.depth).map((s) => String(s.span).length)),
      2,
    ),
  };
  const out = docs.flatMap((doc, i) => renderDoc(doc, i === 0, o, cols));
  if (docs.length > 1)
    out.push(
      '',
      paint(
        'gray',
        `共 ${docs.length} 份文档,${docs.reduce((n, d) => n + d.sections.length, 0)} 节,` +
          `${docs.reduce((n, d) => n + d.lines.length, 0)} 行`,
      ),
    );
  return out.join('\n');
}
