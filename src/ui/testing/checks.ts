// 不针对某个旧问题的版面检查：任何页面、窗口摆出来以后都能跑。返回发现的问题，空数组就是没有。新写的。

export type CheckName = 'scroll' | 'covered' | 'outside' | 'text' | 'overlap' | 'clipped' | 'word';

export interface Problem {
  readonly check: CheckName;
  /** 出问题的元素，写成 标签.类名「开头的文字」 */
  readonly element: string;
  readonly detail: string;
  /** 出问题的元素本身，例外按它匹配 */
  readonly target: Element;
  /** 被盖住时，点到的那个元素 */
  readonly by?: Element;
  /** 横向放不下时，伸出去的是什么 */
  readonly sticking?: string;
  /** 文字伸出按钮时，从哪几边伸出去，按左、右、上、下的次序用空格分开 */
  readonly sides?: string;
  /** 文字伸出按钮时，伸得最远的那一边伸出多少，按原版的像素算 */
  readonly beyond?: number;
}

const shown = (element: Element): boolean => {
  const { width, height } = element.getBoundingClientRect();
  return width > 0 && height > 0 && getComputedStyle(element).visibility !== 'hidden';
};

export function describeElement(element: Element): string {
  const classes = (element.getAttribute('class') ?? '').split(' ').filter(Boolean);
  const text = (element.getAttribute('aria-label') ?? element.textContent).slice(0, 40);
  return `${[element.tagName.toLowerCase(), ...classes].join('.')}「${text}」`;
}

const box = ({ x, y, width, height }: DOMRect): string =>
  [x, y, width, height].map((v) => +v.toFixed(1)).join(',');

const problem = (
  check: CheckName,
  target: Element,
  detail: string,
  more: Pick<Problem, 'by' | 'sticking' | 'sides' | 'beyond'> = {},
): Problem => ({ check, element: describeElement(target), detail, target, ...more });

function textNodes(element: Element): Text[] {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const found: Text[] = [];
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    if (node instanceof Text && node.data.trim() !== '') {
      found.push(node);
    }
  }
  return found;
}

// 量字共用一个 Range。每个还没回收的 Range 在页面改动时都要跟着更新，量一次新建一个会越跑越慢。
let shared: Range | undefined;

function rectsOf(node: Text, start = 0, end = node.length): DOMRect[] {
  const range = (shared ??= document.createRange());
  range.setStart(node, start);
  range.setEnd(node, end);
  return [...range.getClientRects()];
}

// 只给读屏软件的文字和量日志行数用的元素本来就看不见，不查。
const UNSEEN = '.pd-visually-hidden, .pd-log-probe';

// 画布、图片、输入框里面的东西不是页面内容，它们的固有大小比显示大小大不算。
const REPLACED = 'canvas, img, input, svg, video';

// 元素自己画不画东西：有字、是画布或图，或者有背景、边框。只用来摆放别的元素的空盒子伸出去看不见。
function paints(element: Element): boolean {
  if (element.matches(REPLACED)) {
    return true;
  }
  if ([...element.childNodes].some((n) => n instanceof Text && n.data.trim() !== '')) {
    return true;
  }
  const style = getComputedStyle(element);
  return (
    style.backgroundImage !== 'none' ||
    !/^(transparent|rgba\(0, 0, 0, 0\))?$/.test(style.backgroundColor) ||
    !/^(none)?$/.test(style.borderStyle)
  );
}

const plainName = (element: Element): string => describeElement(element).replace(/「.*/su, '');

// 左右伸到区域外面的最外层的画得出东西的元素，写成 父元素>它自己（各是 标签.类名）；没有时返回空字符串。按画出来的位置算，
// 里面另有一层裁掉或滚动的，归那一层管。
// 只比 scrollWidth 和 clientWidth 说不出是谁伸出去的，例外名单要按伸出的元素写。
function sticking(area: Element): string {
  // 内容区从左边框里面算起。
  const left = area.getBoundingClientRect().left + area.clientLeft;
  const limit = left + area.clientWidth;
  const names: string[] = [];
  const walk = (element: Element): void => {
    for (const child of element.children) {
      const r = child.getBoundingClientRect();
      // 超出不到 1 像素的是文字对齐挪出来的。
      const out = r.width > 0 && (r.left < left - 1 || r.right > limit + 1);
      if (out && child.closest(UNSEEN) === null && paints(child)) {
        names.push(`${plainName(element)}>${plainName(child)}`);
      } else if (getComputedStyle(child).overflowX === 'visible') {
        walk(child);
      }
    }
  };
  walk(area);
  return [...new Set(names)].toSorted((a, b) => a.localeCompare(b)).join(' ');
}

/**
 * 横向放不下：能滚动的区域出现横向滚动条，裁掉超出部分的区域把内容裁掉了，都算。
 * 竖向只查滚动条：只多出一两个像素的是排版误差，不是内容真的放不下。
 */
export function scrollbars(root: Element = document.body): Problem[] {
  return [...root.querySelectorAll('*')]
    .filter(
      (element) => shown(element) && !element.matches(REPLACED) && element.closest(UNSEEN) === null,
    )
    .flatMap((element) => {
      const { overflowX, overflowY } = getComputedStyle(element);
      const found: Problem[] = [];
      const wider = element.scrollWidth > element.clientWidth;
      const out = overflowX === 'visible' ? '' : sticking(element);
      // 能滚动的区域另外还看有没有滚动条（裸文字撑宽的没有伸出的元素）。
      if (out !== '' || (/auto|scroll/.test(overflowX) && wider)) {
        const detail = `横向放不下：内容宽 ${element.scrollWidth}，可见 ${element.clientWidth}`;
        found.push(problem('scroll', element, `${detail}，伸出的是 ${out}`, { sticking: out }));
      }
      const extra = element.scrollHeight - element.clientHeight;
      if (/auto|scroll/.test(overflowY) && extra > 0 && extra <= 2) {
        found.push(problem('scroll', element, `竖向只多出 ${extra} 像素也出滚动条`));
      }
      return found;
    });
}

// 有模态窗口开着时，只有最上面那个窗口里的东西能点。
function reachable(root: Element): Element {
  return [...root.querySelectorAll('dialog')].findLast((dialog) => dialog.open) ?? root;
}

// 元素现在看得到的部分：和每一层能竖向滚动的祖先求交。完全滚出去时返回 null。
// 只裁掉、不能滚动的祖先不算：被它裁掉是毛病。
function visiblePart(element: Element): DOMRect | null {
  let { left, top, right, bottom } = element.getBoundingClientRect();
  for (let at = element.parentElement; at !== null; at = at.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(at).overflowY) && at.scrollHeight > at.clientHeight) {
      // 滚动的内容画在边框里面，量边框以内的部分。
      const inside = at.getBoundingClientRect().top + at.clientTop;
      top = Math.max(top, inside);
      bottom = Math.min(bottom, inside + at.clientHeight);
    }
  }
  return bottom - top > 0.5 ? new DOMRect(left, top, right - left, bottom - top) : null;
}

// 可点的东西：按钮、链接和整行可点的勾选框。
const CLICKABLE = 'button, a[href], .pd-checkbox';

/** 可点的东西看得到的部分不超出屏幕。 */
export function outside(root: Element = document.body): Problem[] {
  return [...reachable(root).querySelectorAll(CLICKABLE)].filter(shown).flatMap((element) => {
    const r = visiblePart(element);
    if (r === null) {
      return [];
    }
    const out =
      r.left < -0.5 ||
      r.top < -0.5 ||
      r.right > window.innerWidth + 0.5 ||
      r.bottom > window.innerHeight + 0.5;
    return out ? [problem('outside', element, `超出屏幕 ${box(r)}`)] : [];
  });
}

// 正中，以及四角往里四分之一处。
const POINTS = [
  [0.5, 0.5],
  [0.25, 0.25],
  [0.75, 0.25],
  [0.25, 0.75],
  [0.75, 0.75],
] as const;

/** 可点的东西，正中和靠四角的点按下去都点得到它自己。 */
export function covered(root: Element = document.body): Problem[] {
  return [...reachable(root).querySelectorAll(CLICKABLE)]
    .filter((element) => shown(element) && !element.matches(':disabled'))
    .flatMap((element) => {
      const r = visiblePart(element);
      if (r === null) {
        return [];
      }
      for (const [u, v] of POINTS) {
        const x = r.x + r.width * u;
        const y = r.y + r.height * v;
        if (x < 0 || y < 0 || x >= window.innerWidth || y >= window.innerHeight) {
          continue;
        }
        const hit = document.elementFromPoint(x, y);
        if (hit === null || element.contains(hit)) {
          continue;
        }
        return [problem('covered', element, `被 ${describeElement(hit)} 盖住`, { by: hit })];
      }
      return [];
    });
}

// 一段一段量不含空白的文字：整段量的话，换行处留在行末的空格也算进宽度，会比看得到的字宽。
function wordRects(node: Text): DOMRect[] {
  return [...node.data.matchAll(/\S+/g)].flatMap((match) =>
    rectsOf(node, match.index, match.index + match[0].length),
  );
}

const inkRects = (element: Element): DOMRect[] => textNodes(element).flatMap(wordRects);

// 按钮里的字上下收到按钮看得到的范围里。
function visibleRects(element: Element, rects: readonly DOMRect[]): DOMRect[] {
  const part = visiblePart(element);
  if (part === null) {
    return [];
  }
  return rects.flatMap((r) => {
    const top = Math.max(r.top, part.top);
    const bottom = Math.min(r.bottom, part.bottom);
    return bottom > top ? [new DOMRect(r.left, top, r.width, bottom - top)] : [];
  });
}

// 页面上现在画出来的文字节点。
function visibleText(root: Element): Text[] {
  return textNodes(reachable(root)).filter((node) => {
    const parent = node.parentElement;
    return parent !== null && shown(parent) && parent.closest(UNSEEN) === null;
  });
}

// 文字能画到哪里：屏幕以内；横向再和每一层裁掉超出部分或能滚动的祖先求交，竖向只和裁掉的求交。
function clipOf(element: Element): { left: number; top: number; right: number; bottom: number } {
  const clip = { left: 0, top: -Infinity, right: window.innerWidth, bottom: Infinity };
  for (let at: Element | null = element; at !== null; at = at.parentElement) {
    const { overflowX, overflowY } = getComputedStyle(at);
    const r = at.getBoundingClientRect();
    if (overflowX !== 'visible') {
      clip.left = Math.max(clip.left, r.left);
      clip.right = Math.min(clip.right, r.right);
    }
    if (/hidden|clip/.test(overflowY)) {
      clip.top = Math.max(clip.top, r.top);
      clip.bottom = Math.min(clip.bottom, r.bottom);
    }
  }
  return clip;
}

/** 标题、正文、提示、按钮里的字都不被裁掉，也不伸出屏幕两边。 */
export function clippedText(root: Element = document.body, slack = 1): Problem[] {
  return visibleText(root).flatMap((node) => {
    const parent = node.parentElement;
    if (parent === null) {
      return [];
    }
    const clip = clipOf(parent);
    const out = wordRects(node).find(
      (r) =>
        r.left < clip.left - slack ||
        r.right > clip.right + slack ||
        r.top < clip.top - slack ||
        r.bottom > clip.bottom + slack,
    );
    return out === undefined ? [] : [problem('clipped', parent, `文字 ${box(out)} 被裁掉`)];
  });
}

// 浏览器把字体的上下高度各取整到整数个像素，量到的文字框会比画出来的字高一点，竖向多容许这么多。
const ROUNDING = 0.5;

const SIDES = ['left', 'right', 'top', 'bottom'];

function sidesOut(text: DOMRect, rect: DOMRect, slack: number): string {
  const over = {
    left: text.left < rect.left - slack,
    right: text.right > rect.right + slack,
    top: text.top < rect.top - slack - ROUNDING,
    bottom: text.bottom > rect.bottom + slack + ROUNDING,
  };
  return Object.entries(over)
    .flatMap(([side, out]) => (out ? [side] : []))
    .join(' ');
}

// 界面倍数：原版的一个像素在页面上有多宽。
const pixel = (): number =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--px')) || 1;

/** 几段文字里伸出 rect 最远的有多远，按原版的像素算。 */
const farthest = (texts: readonly DOMRect[], rect: DOMRect): number =>
  Math.max(
    ...texts.flatMap((t) => [
      rect.left - t.left,
      t.right - rect.right,
      rect.top - t.top,
      t.bottom - rect.bottom,
    ]),
  ) / pixel();

/** 按钮里的文字不伸到按钮外面，两个按钮的文字不叠在一起。slack 是容许的像素数。 */
export function buttonText(root: Element = document.body, slack = 1): Problem[] {
  const buttons = [...reachable(root).querySelectorAll('button, .pd-checkbox')]
    .filter(shown)
    .map((element) => ({
      element,
      rect: element.getBoundingClientRect(),
      text: inkRects(element),
    }));
  const found: Problem[] = [];
  for (const { element, rect, text } of buttons) {
    const out = text.filter((t) => sidesOut(t, rect, slack) !== '');
    const [first] = out;
    if (first !== undefined) {
      const over = new Set(out.flatMap((t) => sidesOut(t, rect, slack).split(' ')));
      const sides = SIDES.filter((side) => over.has(side)).join(' ');
      const detail = `文字 ${box(first)} 超出按钮 ${box(rect)}`;
      found.push(problem('text', element, detail, { sides, beyond: farthest(text, rect) }));
    }
  }
  // 滚出滚动区域的字看不见，不会和区域外面的按钮叠在一起：只比看得到的部分。
  const seen = buttons.map(({ element, text }) => ({
    element,
    text: visibleRects(element, text),
  }));
  for (const [i, a] of seen.entries()) {
    for (const b of seen.slice(i + 1)) {
      const overlap = a.text.some((x) =>
        b.text.some(
          (y) =>
            x.left < y.right - slack &&
            y.left < x.right - slack &&
            x.top < y.bottom - slack &&
            y.top < x.bottom - slack,
        ),
      );
      if (overlap) {
        found.push(problem('overlap', a.element, `和 ${describeElement(b.element)} 的文字重叠`));
      }
    }
  }
  return found;
}

// 一个词：连着的字母和数字，撇号和词内连字号不把它分开。汉字和假名之间哪里都能换行，不算。
const WORD =
  /(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々])[\p{L}\p{M}\p{N}'’])+/gu;

// 网址常常比一行还长，只能从中间断开，里面的词不查。
const ADDRESS = /https?:\/\/\S+/gu;

/** 词不从中间断成两行，标题和正文也一样。 */
export function brokenWords(root: Element = document.body): Problem[] {
  return visibleText(root).flatMap((node) =>
    // 网址换成同样长的空格，后面的词位置不变。
    [
      ...node.data.replaceAll(ADDRESS, (address) => ' '.repeat(address.length)).matchAll(WORD),
    ].flatMap((match) => {
      const rects = rectsOf(node, match.index, match.index + match[0].length).filter(
        (r) => r.width > 0,
      );
      const lines = new Set(rects.map((r) => Math.round(r.top)));
      const parent = node.parentElement;
      return lines.size > 1 && parent !== null
        ? [problem('word', parent, `「${match[0]}」断成两行`)]
        : [];
    }),
  );
}

/** 版面检查：横向放不下和滚动条、超出屏幕、被盖住。 */
export const layoutProblems = (): Problem[] => [...scrollbars(), ...outside(), ...covered()];

/** 文字检查：伸出按钮、重叠、被裁掉、词中间断开。要载入了项目字体才准。 */
export const textProblems = (): Problem[] => [...buttonText(), ...clippedText(), ...brokenWords()];
