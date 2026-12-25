// 页首三个按钮上的线条图标。全站共用一个 SVG 文件，页面里用 <use> 引用，图形不用每页写一遍。新写的。

const SYMBOLS = {
  menu: '<path d="M1 4h16M1 9h16M1 14h16" stroke-width="2"/>',
  palette:
    '<path d="M9 1.75a7.25 7.25 0 1 0 0 14.5c1.1 0 1.75-.8 1.75-1.7 0-1-.75-1.35-.75-2.2 0-.85.7-1.4 1.6-1.4h1.9c1.6 0 2.75-1.15 2.75-2.75C16.25 4.6 13 1.75 9 1.75z" stroke-width="1.5"/>' +
    '<g fill="currentColor" stroke="none"><circle cx="4.9" cy="8.9" r="1.2"/><circle cx="6.9" cy="5.3" r="1.2"/><circle cx="11" cy="5.2" r="1.2"/><circle cx="13.4" cy="8.2" r="1.2"/></g>',
  globe:
    '<circle cx="9" cy="9" r="7.5"/><ellipse cx="9" cy="9" rx="3.5" ry="7.5"/><path d="M1.5 9h15"/>',
};

export type HeaderIcon = keyof typeof SYMBOLS;

/** wiki-icons.svg 的内容。画线的颜色跟着页面里引用它的地方。 */
export function headerIcons(): string {
  const symbols = Object.entries(SYMBOLS).map(
    ([id, shapes]) =>
      `<symbol id="${id}" viewBox="0 0 18 18" fill="none" stroke="currentColor">${shapes}</symbol>`,
  );
  return `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`;
}
