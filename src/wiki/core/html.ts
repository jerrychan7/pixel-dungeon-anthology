// 旧写法：拼 HTML 的模板标签。新写的和改过的页面用组件，见 docs/operations/writing-wiki.md。
// 还有分类没改成组件时留着，全部改完以后连同 context.tsx 一起删掉。
// 两种写法的结果可以互相放：Html 能写在组件的花括号里，组件能填进 html 模板。

import { type JSX, ssr } from '@solidjs/web';
import * as numbers from '../components/numbers';
import { Facts, Table } from '../components/Table';

/** 已经是 HTML 的一段。只能由本文件造出来。 */
class Markup {
  readonly source: string;

  constructor(source: string) {
    this.source = source;
    // 带上 Solid 给渲染好的一段加的记号，写在组件里时原样接上，不再转义。
    Object.assign(this, ssr(source));
  }

  toString(): string {
    return this.source;
  }
}

export type Html = Markup;

export type HtmlValue = JSX.Element;

function escapeText(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function render(value: unknown): string {
  if (value instanceof Markup) {
    return value.source;
  }
  if (Array.isArray(value)) {
    return value.map(render).join('');
  }
  // 组件的片段里，要算的一格是函数。
  if (typeof value === 'function') {
    return render(Reflect.apply(value, undefined, []));
  }
  if (typeof value === 'object' && value !== null) {
    if ('t' in value && typeof value.t === 'string') {
      return value.t;
    }
    throw new TypeError(`填进页面的不是文字也不是组件：${JSON.stringify(value)}`);
  }
  return typeof value === 'string' || typeof value === 'number' ? escapeText(String(value)) : '';
}

export function html(strings: TemplateStringsArray, ...values: HtmlValue[]): Html {
  return new Markup(
    strings.reduce((out, part, i) => out + part + (i < values.length ? render(values[i]) : ''), ''),
  );
}

/** 把一个值变成 Html：字符串转义，数组接在一起。 */
export function toHtml(value: HtmlValue): Html {
  return value instanceof Markup ? value : new Markup(render(value));
}

/** 原样当 HTML 用。只给自己生成的标记用，不能传游戏或草稿里的文字。 */
export function trustedHtml(source: string): Html {
  return new Markup(source);
}

export const ltr = (value: string | number): Html => toHtml(numbers.ltr(value));

export const range = (min: number, max: number): Html => toHtml(numbers.range(min, max));

export const percent = (p: number): Html => toHtml(numbers.percent(p));

/** head 是空数组时没有表头，见 Facts；不是空的时候见 Table。 */
export function table(head: readonly HtmlValue[], rows: readonly (readonly HtmlValue[])[]): Html {
  if (head.length > 0) {
    return toHtml(Table({ head, rows }));
  }
  // 没有表头的都是两列。
  return toHtml(Facts({ rows: rows.map(([name, value]) => [name, value] as const) }));
}
