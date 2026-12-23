// 不针对某个旧问题的版面检查：任何页面、窗口摆出来以后都能跑。返回发现的问题，空数组就是没有。新写的。

export type CheckName = 'scroll' | 'covered' | 'outside' | 'text' | 'word';

export interface Problem {
  readonly check: CheckName;
  /** 出问题的元素，写成 标签.类名「开头的文字」 */
  readonly element: string;
  readonly detail: string;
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

const problem = (check: CheckName, element: Element, detail: string): Problem => ({
  check,
  element: describeElement(element),
  detail,
});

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

function rectsOf(node: Text, start = 0, end = node.length): DOMRect[] {
  const range = document.createRange();
  range.setStart(node, start);
  range.setEnd(node, end);
  return [...range.getClientRects()];
}

/**
 * 不该出现的滚动条：任何能滚动的区域都不应当能横向滚动；竖向只多出一两个像素也算，那是排版误差，
 * 不是内容真的放不下。
 */
export function scrollbars(root: Element = document.body): Problem[] {
  return [...root.querySelectorAll('*')].filter(shown).flatMap((element) => {
    const { overflowX, overflowY } = getComputedStyle(element);
    const found: Problem[] = [];
    if (/auto|scroll/.test(overflowX) && element.scrollWidth > element.clientWidth) {
      const detail = `能横向滚动：内容宽 ${element.scrollWidth}，可见 ${element.clientWidth}`;
      found.push(problem('scroll', element, detail));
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

// 可以滚动的区域里滚到看不见的部分不算超出屏幕。
function scrolledAway(element: Element): boolean {
  for (let at = element.parentElement; at !== null; at = at.parentElement) {
    const { overflowY } = getComputedStyle(at);
    if (/auto|scroll/.test(overflowY) && at.scrollHeight > at.clientHeight + 2) {
      return true;
    }
  }
  return false;
}

// 可点的东西：按钮、链接和整行可点的勾选框。
const CLICKABLE = 'button, a[href], .pd-checkbox';

/** 可点的东西不超出屏幕；要滚动才看得到的不算。 */
export function outside(root: Element = document.body): Problem[] {
  return [...reachable(root).querySelectorAll(CLICKABLE)]
    .filter((element) => shown(element) && !scrolledAway(element))
    .flatMap((element) => {
      const r = element.getBoundingClientRect();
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
      const r = element.getBoundingClientRect();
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
        // 滚动区域里滚到外面的部分，点到的是滚动区域外面的东西。
        if (scrolledAway(element)) {
          continue;
        }
        return [problem('covered', element, `被 ${describeElement(hit)} 盖住`)];
      }
      return [];
    });
}

// 一段一段量不含空白的文字：整段量的话，换行处留在行末的空格也算进宽度，会比看得到的字宽。
function inkRects(element: Element): DOMRect[] {
  return textNodes(element).flatMap((node) =>
    [...node.data.matchAll(/\S+/g)].flatMap((match) =>
      rectsOf(node, match.index, match.index + match[0].length),
    ),
  );
}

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
    const out = text.find(
      (t) =>
        t.left < rect.left - slack ||
        t.right > rect.right + slack ||
        t.top < rect.top - slack ||
        t.bottom > rect.bottom + slack,
    );
    if (out !== undefined) {
      found.push(problem('text', element, `文字 ${box(out)} 超出按钮 ${box(rect)}`));
    }
  }
  for (const [i, a] of buttons.entries()) {
    for (const b of buttons.slice(i + 1)) {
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
        found.push(problem('text', a.element, `和 ${describeElement(b.element)} 的文字重叠`));
      }
    }
  }
  return found;
}

// 一个词：连着的字母和数字，撇号和词内连字号不把它分开。汉字和假名之间哪里都能换行，不算。
const WORD =
  /(?:(?![\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー々])[\p{L}\p{M}\p{N}'’])+/gu;

/** 按钮里的词不从中间断成两行。 */
export function brokenWords(root: Element = document.body): Problem[] {
  return [...reachable(root).querySelectorAll('button, .pd-checkbox')]
    .filter(shown)
    .flatMap((element) =>
      textNodes(element).flatMap((node) =>
        [...node.data.matchAll(WORD)].flatMap((match) => {
          const rects = rectsOf(node, match.index, match.index + match[0].length).filter(
            (r) => r.width > 0,
          );
          const lines = new Set(rects.map((r) => Math.round(r.top)));
          return lines.size > 1 ? [problem('word', element, `「${match[0]}」断成两行`)] : [];
        }),
      ),
    );
}

/** 版面检查：滚动条、超出屏幕、被盖住。 */
export const layoutProblems = (): Problem[] => [...scrollbars(), ...outside(), ...covered()];

/** 文字检查：伸出按钮、重叠、词中间断开。要载入了项目字体才准。 */
export const textProblems = (): Problem[] => [...buttonText(), ...brokenWords()];
