// 把打包时省掉的结束标签和属性引号补回去，别的字节一个不动。打包检查按结束标签和引号齐全的写法认页面，
// 读页面时先过这里。新写的。

import { Config, Parser } from 'html-validate';

const config = await Config.defaultConfig().resolve();

/** HtmlElement.closed 里表示结束标签被省略的值。 */
const IMPLICIT = 4;

/** 没有省过的页面原样返回。 */
export function normalize(html: string): string {
  const parser = new Parser(config);
  const inserts: [number, string][] = [];
  parser.on('tag:end', (_, event) => {
    const { previous } = event;
    if (Number(previous.closed) === IMPLICIT) {
      inserts.push([event.location.offset, `</${previous.tagName}>`]);
    }
  });
  parser.on('attr', (_, event) => {
    const { quote, valueLocation } = event;
    if (quote === null && valueLocation !== null) {
      const { offset, size } = valueLocation;
      inserts.push([offset, '"'], [offset + size, '"']);
    }
  });
  parser.parseHtml(html);
  inserts.sort((a, b) => a[0] - b[0]);
  let out = '';
  let from = 0;
  for (const [at, text] of inserts) {
    out += html.slice(from, at) + text;
    from = at;
  }
  return out + html.slice(from);
}
