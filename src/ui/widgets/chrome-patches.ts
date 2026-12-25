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

/** 标签外框染的颜色：敌人数和攻击目标、捡东西、继续。 */
export const TAG_COLORS = ['#ff4c4c', '#1f75cc', '#cdd5c0'] as const;
export type TagColor = (typeof TAG_COLORS)[number];

// 原版给标签外框的整张九宫格染色（NinePatch.hardlight，每个像素乘上颜色），边框也在内。这里在
// 启动时就把图染好：CSS 盖一层相乘的颜色盖不到边框，盖到边框时又会把透明的角涂上颜色。
// 'flash' 是原版 lightness 等于 1 时的样子：不透明的像素全是白色。把它按不透明度盖在染色的图上，
// 得到的颜色和原版变白再退回的算式相同。
// 从右往左时整个界面左右翻，外框也翻：每张另存一张名字以 -rtl 结尾的翻过的图。
function cutTags(document: Document, tile: HTMLCanvasElement): void {
  const paint = (name: string, color: (channel: number, index: number) => number) => {
    const canvas = document.createElement('canvas');
    canvas.width = tile.width;
    canvas.height = tile.height;
    const context = canvas.getContext('2d');
    const source = tile.getContext('2d');
    if (context === null || source === null) {
      throw new Error('cutTags：拿不到画布。');
    }
    const image = source.getImageData(0, 0, tile.width, tile.height);
    image.data.forEach((channel, at) => {
      if (at % 4 !== 3) {
        image.data[at] = color(channel, at % 4);
      }
    });
    context.putImageData(image, 0, 0);
    document.documentElement.style.setProperty(`--chrome-${name}`, `url("${canvas.toDataURL()}")`);
    const mirrored = document.createElement('canvas');
    mirrored.width = tile.width;
    mirrored.height = tile.height;
    const flipped = mirrored.getContext('2d');
    if (flipped === null) {
      throw new Error('cutTags：拿不到画布。');
    }
    flipped.scale(-1, 1);
    flipped.drawImage(canvas, -tile.width, 0);
    document.documentElement.style.setProperty(
      `--chrome-${name}-rtl`,
      `url("${mirrored.toDataURL()}")`,
    );
  };
  for (const tag of TAG_COLORS) {
    const rgb = [1, 3, 5].map((at) => Number.parseInt(tag.slice(at, at + 2), 16));
    paint(`tag-${tag.slice(1)}`, (channel, index) =>
      Math.round((channel * (rgb[index] ?? 0)) / 255),
    );
  }
  paint('tag-flash', () => 255);
}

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
    if (name === 'tag') {
      cutTags(document, canvas);
    }
  }

  const style = document.createElement('style');
  style.textContent = chromeCss();
  document.head.append(style);
}
