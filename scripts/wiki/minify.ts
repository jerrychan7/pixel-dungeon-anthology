// 写出 wiki 页面以前省掉可省的结束标签和属性引号。浏览器读出的树和省掉以前相同。新写的。
// 只处理本项目生成的页面：标签和属性写得规整，属性值都带双引号。打包时另断言 normalize.ts 能把省掉的
// 东西一字不差地补回来。
//
// - 只省 li、p、tr、td、th、thead、tbody、dt、dd 的结束标签，条件照 HTML 标准
//   （https://html.spec.whatwg.org/multipage/syntax.html#optional-tags），并且只在下一个标签紧挨着时省，
//   所以没有文字节点发生变化。开始标签都留着。
// - 值不为空、没有空白和 " ' = < > ` 时去掉引号。<meta>、<link> 的引号保留。
// - <svg> 里面什么都不改：不加引号的值后面接 /> 时，斜杠算进值里。

const TOKEN =
  /<script[\s\S]*?<\/script>|<!doctype[^>]*>|<\/?[a-zA-Z][\w:-]*(?:\s+[^\s=>/]+(?:="[^"]*")?)*\s*\/?>/g;

/** 紧跟着这些开始标签时，<p> 的结束标签可以省。 */
const AFTER_P: ReadonlySet<string> = new Set(
  'address article aside blockquote details dialog div dl fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul'.split(
    ' ',
  ),
);

/** 元素名 → 紧跟着哪些开始标签时结束标签可以省。 */
const NEXT: ReadonlyMap<string, ReadonlySet<string>> = new Map([
  ['li', new Set(['li'])],
  ['dt', new Set(['dt', 'dd'])],
  ['dd', new Set(['dd', 'dt'])],
  ['tr', new Set(['tr'])],
  ['td', new Set(['td', 'th'])],
  ['th', new Set(['td', 'th'])],
  ['thead', new Set(['tbody', 'tfoot'])],
  ['tbody', new Set(['tbody', 'tfoot'])],
  ['p', AFTER_P],
]);

/** 后面紧跟着父元素的结束标签时，这些元素的结束标签可以省。 */
const AT_END: ReadonlySet<string> = new Set(['li', 'dd', 'tr', 'td', 'th', 'tbody', 'p']);

/** 父元素是这些时，末尾的 </p> 不能省。 */
const KEEPS_P: ReadonlySet<string> = new Set('a audio del ins map noscript video'.split(' '));

// next 是紧挨着的下一个标签。
function omissible(end: string, next: string): boolean {
  const [, slash = '', name = ''] = /^<(\/?)([\w-]*)/.exec(next) ?? [];
  if (slash === '') {
    return NEXT.get(end)?.has(name) === true;
  }
  return AT_END.has(end) && !(end === 'p' && KEEPS_P.has(name));
}

// <script> 只改开始标签，里面是代码或数据。
function unquote(tag: string): string {
  if (/^<(!|meta\s|link\s)/.test(tag)) {
    return tag;
  }
  const cut = tag.startsWith('<script') ? tag.indexOf('>') + 1 : tag.length;
  return tag.slice(0, cut).replaceAll(/="([^\s"'=<>`]+)"(?=[\s>])/g, '=$1') + tag.slice(cut);
}

export function minify(html: string): string {
  const tokens = [...html.matchAll(TOKEN)];
  let out = '';
  let last = 0;
  let svg = 0;
  for (const [at, match] of tokens.entries()) {
    let [tag] = match;
    out += html.slice(last, match.index);
    last = match.index + tag.length;
    const end = /^<\/([\w-]+)/.exec(tag)?.[1];
    if (/^<svg[\s>]/.test(tag)) svg++;
    if (end === 'svg') svg--;
    if (svg === 0) {
      const next = tokens[at + 1];
      if (end !== undefined && NEXT.has(end) && next?.index === last && omissible(end, next[0])) {
        tag = '';
      }
      tag = unquote(tag);
    }
    out += tag;
  }
  return out + html.slice(last);
}
