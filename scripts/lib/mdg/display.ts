// 终端显示：上色、按显示宽度对齐与截断，以及把一行正文压成一句摘录。
// 上色的开关只有这里一份，由命令行入口在解析完选项之后设置；其余模块只调 paint。
import { styleText } from 'node:util';
import { matchLinks } from '../refs/markdown.ts';

type Format = Parameters<typeof styleText>[0];
let color = false;

/** 要上色时套一层转义码，不上色时原样返回。 */
export function paint(format: Format, text: string): string {
  return color ? styleText(format, text) : text;
}

/**
 * 上色开关由入口在解析完选项之后设置。
 * 开关放在模块里而不是当参数传：每条输出都要用它，当参数传等于每个打印函数多一个入参。
 */
export function setColor(on: boolean): void {
  color = on;
}

// 中日韩文字与全角标点占两列，按码点数补空格会让数字列错开。
const WIDE =
  /[\u1100-\u115f\u2e80-\ua4cf\ua960-\ua97f\uac00-\ud7a3\uf900-\ufaff\ufe10-\ufe6f\uff00-\uff60\uffe0-\uffe6]/;

/** 显示宽度：宽字算 2 列，其余算 1 列。组合字符不按字素合并，这里只对付中日韩宽字。 */
export function width(s: string): number {
  return Array.from(s).reduce((w, c) => w + (WIDE.test(c) ? 2 : 1), 0);
}

export function padStart(s: string, w: number): string {
  return ' '.repeat(Math.max(0, w - width(s))) + s;
}

export function padEnd(s: string, w: number): string {
  return s + ' '.repeat(Math.max(0, w - width(s)));
}

/** 按显示宽度截断，超出部分用 … 收尾。 */
export function clip(s: string, max: number): string {
  if (width(s) <= max) return s;
  let out = '';
  let w = 0;
  for (const c of s) {
    const cw = WIDE.test(c) ? 2 : 1;
    if (w + cw > max - 1) break;
    out += c;
    w += cw;
  }
  return `${out}…`;
}

/** 摘录的显示宽度。窗口以被报告的那条链接为中心，前面留三分之一。 */
const EXCERPT = 96;

/**
 * 把一行正文压成一句摘录：行内链接只留可见文字，不印 `](路径)`。
 *
 * 路径不印是因为它就是查询本身 —— 抬头已经写了目标，摘录里再复述一遍，等于用半个窗口的
 * 宽度讲一件已知的事。被报告的那一条上色并留一对方括号（`[roadmap.md]`），用来指出它落在
 * 句子的哪个位置；同一行上指向别处的链接一并压成纯文字。输出被重定向时不上色，那时方括号
 * 是唯一还在的标记。
 *
 * `col` 是被报告的那条链接在行内的列号（1 起，按原文算）。压缩之后仍然截断：本库文档不硬折行，
 * 一段就是一行，输出整行等于输出正文本身。
 */
export function excerpt(raw: string, col: number): string {
  let text = '';
  let markAt = 0;
  let markLen = 0;
  let last = 0;
  // 行内代码换成等长的空格再找链接（与参考实现相同）：代码里示范写法的 `[x](y)` 不是链接，
  // 不压缩；屏蔽与原文等长，所以按匹配位置回原文切是安全的。
  const masked = raw.replace(/`[^`\n]*`/g, (code) => ' '.repeat(code.length));
  for (const m of matchLinks(masked)) {
    const at = m.index ?? 0; // 匹配来自正则的 exec，总带下标
    // 图片的 `!` 不在匹配里，从它前面切开，可见文字就不带感叹号。
    const start = raw.charAt(at - 1) === '!' ? at - 1 : at;
    text += raw.slice(last, start);
    last = at + m[0].length;
    const label = raw.slice(at + 1, at + m[0].indexOf(']('));
    if (at + 1 === col) {
      const shown = `[${label}]`;
      markAt = text.length;
      markLen = shown.length;
      text += shown;
    } else text += label;
  }
  text += raw.slice(last);

  // 从标记往前留三分之一的窗口，让引用方说这句话的由头也进得来。
  const before = Math.max(0, width(text.slice(0, markAt)) - Math.floor(EXCERPT / 3));
  let skip = 0;
  for (let w = 0; w < before && skip < text.length; skip++) w += width(text.charAt(skip));
  const win = clip(text.slice(skip), EXCERPT);

  // 上色按段拼：颜色是成对的转义码，整段包一层时内层收尾会把外层一并结束，
  // 标记之后的正文就丢了灰色。所以标记前后各自单独上色。
  const at = markAt - skip;
  const head = at > 0 ? win.slice(0, at) : '';
  const link = at + markLen <= win.length ? win.slice(Math.max(0, at), at + markLen) : '';
  const tail = link ? win.slice(at + markLen) : win.slice(Math.max(0, at));
  return paint('gray', (skip > 0 ? '…' : '') + head) + paint('cyan', link) + paint('gray', tail);
}
