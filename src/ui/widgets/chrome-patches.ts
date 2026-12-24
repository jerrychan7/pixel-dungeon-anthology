// 对应 [Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java#Chrome,Type,TOAST,TOAST_TR,WINDOW,BUTTON,TAG,SCROLL,TAB_SET,TAB_SELECTED,TAB_UNSELECTED,get)。
// 九种外框在 chrome.png 里的位置和四条边的宽度，以及怎样从图上切出来装成样式。游戏和首页共用，
// 图片由调用的一方载入。装进游戏的步骤在 chrome.ts。

export interface NinePatch {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

// 参数照原版 NinePatch：位置、大小，再是边宽。只给一个边宽时四条边相同。
function patch(
  [x, y, width, height]: readonly [number, number, number, number],
  [left, top, right, bottom]: readonly [number, number?, number?, number?],
): NinePatch {
  return {
    x,
    y,
    width,
    height,
    left,
    top: top ?? left,
    right: right ?? left,
    bottom: bottom ?? left,
  };
}

export const Chrome = {
  window: patch([0, 0, 22, 22], [7]),
  toast: patch([22, 0, 18, 18], [5]),
  'toast-tr': patch([40, 0, 18, 18], [5]),
  button: patch([58, 0, 6, 6], [2]),
  tag: patch([22, 18, 16, 14], [3]),
  scroll: patch([32, 32, 32, 32], [5, 11, 5, 11]),
  'tab-set': patch([64, 0, 22, 22], [7, 7, 7, 7]),
  'tab-selected': patch([64, 22, 10, 14], [4, 7, 4, 6]),
  'tab-unselected': patch([74, 22, 10, 14], [4, 7, 4, 6]),
} as const;

export type ChromeType = keyof typeof Chrome;

// 生成每种外框的样式规则。.frame--<名字> 的边宽随 --px 放大。
export function chromeCss(): string {
  return Object.entries(Chrome)
    .map(([name, p]) => {
      const sides = [p.top, p.right, p.bottom, p.left];
      const widths = sides.map((n) => `calc(var(--px) * ${n})`).join(' ');
      return `.frame--${name} { border-style: solid; border-width: ${widths}; border-image: var(--chrome-${name}) ${sides.join(' ')} fill / 1 stretch; }`;
    })
    .join('\n');
}

/** 把每一种外框切出来存进 CSS 变量 --chrome-<名字>，并装上 .frame--<名字> 的样式规则。 */
export function cutChrome(document: Document, image: CanvasImageSource): void {
  for (const [name, p] of Object.entries(Chrome)) {
    const canvas = document.createElement('canvas');
    canvas.width = p.width;
    canvas.height = p.height;
    const context = canvas.getContext('2d');
    if (context === null) {
      throw new Error('cutChrome：拿不到画布。');
    }
    context.drawImage(image, p.x, p.y, p.width, p.height, 0, 0, p.width, p.height);
    document.documentElement.style.setProperty(`--chrome-${name}`, `url("${canvas.toDataURL()}")`);
  }

  const style = document.createElement('style');
  style.textContent = chromeCss();
  document.head.append(style);
}
