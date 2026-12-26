// 每种语言一个的脚本 assets/wiki-shell-<语言>.js 里运行的代码：把页首和页面列表插进页面。它和数据拼成一个
// 文件，拼之前由 shell-file.ts 的 runtime() 去掉类型、注释、import、export、缩进和空行。生成页面时查链接和
// 打包检查都在 Node 里用同一个 composeShell 拼出读者看到的页面。
// 这个文件不能引入别的模块（引入类型除外）。新写的。

import type { ShellData } from './shell-file.ts';

const escapeHtml = (text: string): string =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export interface Where {
  /** <html> 的 data-page。 */
  readonly page: string;
  /** 从本页到部署根的地址。 */
  readonly root: string;
}

/** 一页的页首和页面列表的 HTML。 */
export function composeShell(data: ShellData, { page, root }: Where): string {
  const pathOf = (code: string): string =>
    data.game + (code === 'en' ? '' : `${code}/`) + (page === 'home' ? '' : `${page}/`);
  const own = data.own[page] ?? data.languages.map(([code]) => code);

  const items = data.languages
    .filter(([code]) => own.includes(code))
    .map(([code, name]) => {
      const current = code === data.lang ? ' aria-current="page"' : '';
      return `<li><a href="~/${pathOf(code)}" lang="${code}" hreflang="${code}" data-language${current}>${escapeHtml(name)}</a></li>`;
    });
  // 页首里的语言列表是空的，这里按数据填上这一页有的语言。
  const header = data.header.replace(
    '<ul class="languages"></ul>',
    () => `<ul class="languages">${items.join('')}</ul>`,
  );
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
    const box = document.createElement('template');
    box.innerHTML = composeShell(data, { page, root });
    call.before(box.content);
    call.remove();
  };
}
