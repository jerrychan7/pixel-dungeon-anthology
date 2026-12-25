// 把组件变成 HTML 文字，和从 HTML 文字里取显示出来的字。
// 页面在打包时变成 HTML，发给读者的文件里没有 Solid。

import { type JSX, NoHydration, renderToString } from '@solidjs/web';

/**
 * 两段文字在数组或片段里挨着时，Solid 在它们之间写这个注释，浏览器里接着运行的 Solid 靠它分清是两段。
 * 这里没有接着运行的 Solid。填进来的文字里的 < 都转义过，所以输出里的这几个字符只会是 Solid 写的。
 */
const TEXT_BREAK = '<!--!$-->';

/**
 * 写死在标签之间和属性里的 →、–、中文，Solid 编译成 &#8594; 这样的编号。换回原来的字符，后面按文字处理
 * 整页的几步才认得它们。只换 ASCII 以外的，<、& 这类换了会变成标签。从别处填进来的文字里有这几个字符时，
 * & 已经转义过，不会对上。<script>、<style> 里的内容不是 HTML 文字，整段跳过。
 */
const NUMBERED = /<(script|style)\b[\s\S]*?<\/\1>|&#(\d+);/g;

const withCharacters = (html: string): string =>
  html.replaceAll(NUMBERED, (whole, _tag: string | undefined, code: string | undefined) =>
    code === undefined || Number(code) < 128 ? whole : String.fromCodePoint(Number(code)),
  );

/** view 返回的组件生成的 HTML。view 里才能用 usePage 这类向上级取东西的函数。 */
export function markupOf(view: () => JSX.Element): string {
  const page = renderToString(
    // 不加这一层时，标签名要算出来的元素（小标题）上会有给浏览器接着运行用的编号。
    () =>
      NoHydration({
        get children() {
          return view();
        },
      }),
    { noScripts: true },
  );
  return withCharacters(page.replaceAll(TEXT_BREAK, ''));
}

/** HTML 里的一个标签。属性的值里可能有 >：Solid 不转义它。 */
export const TAG = /<(?:[^"'>]|"[^"]*"|'[^']*')*>/g;

/** 去掉 HTML 里的标签、还原转义，得到显示出来的文字。 */
export function textOfMarkup(markup: string): string {
  return markup
    .replaceAll(TAG, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&amp;', '&')
    .trim();
}

/** 组件显示出来的文字，用在 aria-label 这类只能写文字的地方。 */
export function plainText(value: JSX.Element): string {
  return typeof value === 'string' ? value.trim() : textOfMarkup(markupOf(() => value));
}

/**
 * 写进 <script> 的数据。Solid 不转义 <script> 里的内容，数据里有 </script> 时标签会提前结束，所以把 <
 * 换成 JSON 里意思相同的写法。用法：<script type="application/ld+json" innerHTML={scriptData(数据)} />。
 */
export function scriptData(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', String.raw`\u003c`);
}

/**
 * 写进 <script> 的代码，原样写出。代码不能像数据那样换掉 <，所以里面有会让标签提前结束的写法时抛错。
 * 只给本项目自己的脚本文件用；要带数据时写在元素的 data- 属性里，由脚本去读。
 */
export function scriptCode(source: string): string {
  const found = /<\/script|<!--/i.exec(source);
  if (found !== null) {
    throw new Error(`写进页面的脚本里不能有 ${found[0]}。`);
  }
  return source;
}
