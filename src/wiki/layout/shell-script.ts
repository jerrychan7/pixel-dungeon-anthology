// 每种语言一个的脚本 assets/wiki-shell-<语言>.js 里运行的代码：把页首和页面列表插进页面。它和数据拼成一个
// 文件，拼的时候只去掉类型。打包检查在 Node 里用同一个 composeShell 拼出读者看到的页面。
// 这个文件不能引入别的模块（引入类型除外）。新写的。

import type { ShellData } from './shell-file.ts';

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export interface Where {
  /** <html> 的 data-page。 */
  readonly page: string;
  /** 从本页到部署根的地址。 */
  readonly root: string;
  /** <head> 里 hreflang 指到的语言有几种，不算 x-default。 */
  readonly headLanguages: number;
}

/** 一页的页首和页面列表的 HTML。 */
export function composeShell(data: ShellData, { page, root, headLanguages }: Where): string {
  const pathOf = (code: string): string =>
    data.game + (code === 'en' ? '' : `${code}/`) + (page === 'home' ? '' : `${page}/`);
  const own = data.own[page] ?? data.languages.map(([code]) => code);

  let header = data.header;
  // <head> 里的语言齐全时列表留空，由 languages.ts 打开时按 hreflang 生成。不齐全时（不收录的页面，或这一页
  // 只有一部分语言收录）和首页上，在这里按数据填好。首页直接填好，浏览器脚本取不到时它的语言栏也有链接。
  if (page === 'home' || headLanguages !== own.length) {
    const items = data.languages
      .filter(([code]) => own.includes(code))
      .map(([code, name]) => {
        const current = code === data.lang ? ' aria-current="page"' : '';
        return `<li><a href="~/${pathOf(code)}" lang="${code}" hreflang="${code}" data-language${current}>${escapeHtml(name)}</a></li>`;
      });
    header = header.replace(
      /<ul class="languages" data-from-head><\/ul><a [^>]*data-without-list>[^<]*<\/a>/,
      () => `<ul class="languages">${items.join('')}</ul>`,
    );
  }
  const here = `<a href="~/${pathOf(data.lang)}"`;
  const side = data.side.replace(here, () => `${here} aria-current="page"`);
  // 占位写法只出现在属性值开头。
  return (header + side).replaceAll('="~/', () => `="${escapeHtml(root)}`);
}

/** data 是这种语言的页首、页面列表和语言名字。共用文件最后一行调用它。 */
export function installShell(data: ShellData): void {
  // 部署根从本文件的地址得出，子路径、开发服务器和预览都成立。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const script = document.currentScript as HTMLScriptElement;
  const root = new URL('../', script.src).href;
  (window as Window & { wikiShell?: () => void }).wikiShell = () => {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const call = document.currentScript as HTMLScriptElement;
    const { page = '' } = document.documentElement.dataset;
    const headLanguages = document.querySelectorAll(
      'link[rel="alternate"][hreflang]:not([hreflang="x-default"])',
    ).length;
    const box = document.createElement('template');
    box.innerHTML = composeShell(data, { page, root, headLanguages });
    call.before(box.content);
    call.remove();
  };
}
