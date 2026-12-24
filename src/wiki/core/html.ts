// 拼 HTML 的模板标签。填进去的字符串默认转义；只有 Html 原样接上。
// 数值、范围这类从右往左排版时不能颠倒的内容用 ltr、range、percent。

/** 已经是 HTML 的一段。只能由本文件造出来。 */
class Markup {
  readonly source: string;

  constructor(source: string) {
    this.source = source;
  }

  toString(): string {
    return this.source;
  }
}

export type Html = Markup;

export type HtmlValue = Html | string | number | null | undefined | false | readonly HtmlValue[];

export function escapeText(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isList(value: HtmlValue): value is readonly HtmlValue[] {
  return Array.isArray(value);
}

function render(value: HtmlValue): string {
  if (value instanceof Markup) {
    return value.source;
  }
  if (isList(value)) {
    return value.map(render).join('');
  }
  return value === null || value === undefined || value === false ? '' : escapeText(String(value));
}

export function html(strings: TemplateStringsArray, ...values: HtmlValue[]): Html {
  return new Markup(
    strings.reduce((out, part, i) => out + part + (i < values.length ? render(values[i]) : ''), ''),
  );
}

/** 把一个值变成 Html：字符串转义，数组接在一起。 */
export function toHtml(value: HtmlValue): Html {
  return new Markup(render(value));
}

/** 原样当 HTML 用。只给自己生成的标记用（文档类型这类模板写不出的），不能传游戏或草稿里的文字。 */
export function trustedHtml(source: string): Html {
  return new Markup(source);
}

/** 从右往左的页面里也从左往右排：数值、+1、12/20。 */
export function ltr(value: string | number): Html {
  return html`<bdi dir="ltr">${value}</bdi>`;
}

// 最多保留 digits 位小数，去掉多余的零。
function trim(value: number, digits: number): string {
  return String(Number(value.toFixed(digits)));
}

/** 一个数或者一个范围。两端相同时只写一个数。 */
export function range(min: number, max: number): Html {
  return ltr(min === max ? trim(min, 2) : `${trim(min, 2)}–${trim(max, 2)}`);
}

/** 0 到 1 之间的概率写成百分数。不是零但舍入成零的写 <0.1%。 */
export function percent(p: number): Html {
  if (p > 0 && p < 0.0005) {
    return ltr('<0.1%');
  }
  return ltr(`${trim(p * 100, 1)}%`);
}

/** 表格。外面包一层可以横向滚动的框，窄屏时页面本身不横向滚动。 */
export function table(head: readonly HtmlValue[], rows: readonly (readonly HtmlValue[])[]): Html {
  return html`<div class="scroll">
    <table>
      ${
        head.length > 0 &&
        html`<thead>
          <tr>
            ${head.map((cell) => html`<th>${cell}</th>`)}
          </tr>
        </thead>`
      }
      <tbody>
        ${rows.map(
          (row) =>
            html`<tr>
              ${row.map((cell) => html`<td>${cell}</td>`)}
            </tr>`,
        )}
      </tbody>
    </table>
  </div>`;
}

/** 按占位符拆开模板，逐段填值。占位符写成 {name}。缺值时抛错。 */
export function fill(template: string, params: Readonly<Record<string, HtmlValue>>): Html {
  const pieces = template.split(/\{([\w.-]+)\}/);
  return toHtml(
    pieces.map((piece, i) => {
      if (i % 2 === 0) {
        return piece;
      }
      if (!Object.hasOwn(params, piece)) {
        throw new Error(`「${template}」的占位符 {${piece}} 没有值。`);
      }
      return params[piece];
    }),
  );
}

/** 模板里用到的占位符名字，去掉重复、排好序。 */
export function placeholders(template: string): string[] {
  return [...new Set([...template.matchAll(/\{([\w.-]+)\}/g)].map((m) => m[1] ?? ''))].toSorted(
    (a, b) => a.localeCompare(b, 'en'),
  );
}

/** 去掉标记、还原转义，得到显示出来的文字。 */
export function plainText(value: HtmlValue): string {
  return render(value)
    .replaceAll(/<[^>]*>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&amp;', '&')
    .trim();
}

/**
 * 游戏的说明原文用一对下划线括起要强调的部分（画面上的做法见 ui/widgets/highlight.ts）。
 * 把正文里标记以外的这种写法换成 strong；页面生成时对整页正文做一次，分类不用自己处理。
 */
export function emphasize(body: Html): Html {
  const parts = String(body).split(/(<[^>]*>)/);
  return trustedHtml(
    parts
      .map((part, i) => (i % 2 === 1 ? part : part.replaceAll(/_([^_]+)_/g, '<strong>$1</strong>')))
      .join(''),
  );
}
