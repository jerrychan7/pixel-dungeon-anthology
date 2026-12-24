// 扫描生成出的 HTML：链接指到的页面、锚点和文件都要存在。

export interface LinkRules {
  /** 游戏的 wiki 目录，这个目录外的页面链接不查锚点。 */
  readonly game: string;
  /** 条目还没做完的页面目录：指到它们的锚点不查。 */
  readonly unfinished: ReadonlySet<string>;
  /** 这一次没有生成的页面目录。 */
  readonly absent: ReadonlySet<string>;
  /** 页面以外会有的文件。 */
  readonly files: ReadonlySet<string>;
  readonly source: string;
}

// 只用来解析相对地址，没有请求会发到这里。
const BASE = 'http://wiki.invalid/';

function idsOf(html: string): Set<string> {
  return new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1] ?? ''));
}

export function checkLinks(
  pages: readonly { readonly path: string; readonly html: string }[],
  rules: LinkRules,
): string[] {
  const ids = new Map(pages.map(({ path, html }) => [path, idsOf(html)]));
  const problems: string[] = [];
  for (const { path, html } of pages) {
    const targets = [
      ...html.matchAll(
        /<a [^>]*href="([^"]*)"|url\(([^)]*)\)|<link rel="stylesheet" href="([^"]*)"|<script [^>]*src="([^"]*)"/g,
      ),
    ].map((match) => match[1] ?? match[2] ?? match[3] ?? match[4] ?? '');
    for (const target of targets) {
      if (target.startsWith(rules.source)) {
        continue;
      }
      const url = new URL(target, BASE + path);
      const file = decodeURI(url.pathname.slice(1));
      if (rules.files.has(file) || rules.absent.has(file)) {
        continue;
      }
      const page = file.endsWith('.html') ? file : `${file}index.html`;
      const found = ids.get(page);
      if (found === undefined) {
        problems.push(`${path}：链接 ${target} 指到的页面不存在`);
      } else if (
        url.hash !== '' &&
        !found.has(url.hash.slice(1)) &&
        !rules.unfinished.has(page.slice(0, -'index.html'.length))
      ) {
        problems.push(`${path}：链接 ${target} 指到的锚点不存在`);
      }
    }
  }
  return problems;
}
