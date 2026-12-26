// 语言列表：页首里只写一个空的 <ul data-from-head>，打开那一栏以前由这里按 <head> 里的 hreflang 生成。
// <head> 里的语言不齐全的页面和首页，页首插入时就写全了列表，这里什么也不做，见 shell-script.ts。
// 由 client.ts 引入。新写的。

import { LANGUAGE_NAMES } from './language-names';

/** 从网址 from 到网址 to 的相对地址，只看路径部分。 */
export function relativePath(from: string, to: string): string {
  const here = new URL(from).pathname.split('/').slice(0, -1);
  const there = new URL(to).pathname.split('/');
  let same = 0;
  while (same < here.length && here[same] === there[same]) same++;
  return '../'.repeat(here.length - same) + there.slice(same).join('/') || './';
}

// hreflang 里是线上的完整网址。本地和子路径下目录结构相同，所以换成从本页规范网址出发的相对路径。
function item(alternate: HTMLLinkElement, canonical: string): HTMLLIElement {
  const code = alternate.hreflang;
  const link = document.createElement('a');
  link.setAttribute('href', relativePath(canonical, alternate.href));
  link.lang = code;
  link.hreflang = code;
  link.toggleAttribute('data-language', true);
  if (code === document.documentElement.lang) {
    link.setAttribute('aria-current', 'page');
  }
  link.textContent = LANGUAGE_NAMES[code] ?? code;
  const li = document.createElement('li');
  li.append(link);
  return li;
}

function fill(list: Element): void {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  if (canonical === undefined || list.children.length > 0) {
    return;
  }
  const alternates = document.querySelectorAll<HTMLLinkElement>(
    'link[rel="alternate"][hreflang]:not([hreflang="x-default"])',
  );
  list.append(...[...alternates].map((alternate) => item(alternate, canonical)));
  // 页面里写在列表旁边、到本语言 wiki 首页的链接只在没有列表时有用。
  list.parentElement?.querySelector('[data-without-list]')?.remove();
}

export function setUpLanguages(): void {
  const list = document.querySelector('ul[data-from-head]');
  const sheet = list?.closest<HTMLElement>('[popover]');
  if (list === null || sheet === null || sheet === undefined) {
    return;
  }
  // 不认识 popover 的浏览器里这一栏一直摊开着；脚本载入以前已经打开了的也一样，马上生成。
  if (!('popover' in HTMLElement.prototype) || sheet.matches(':popover-open')) {
    fill(list);
  }
  // beforetoggle 在打开以前同步触发：打开以后按 Tab 就能进列表。
  sheet.addEventListener('beforetoggle', () => {
    fill(list);
  });
}
