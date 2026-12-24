// 界面上文字的两处修正，排版完量一遍再改元素的样式，全站只在这一处做。新写的。
// 一、起点挪到整数个屏幕像素上。居中和百分比宽度会让起点落在半个像素上，位图字体这时发虚，
// 而 CSS 算不出「居中以后再取整」。
// 二、补上最后一个字的字距。字体里每个字的步进都含负的字距，一段文字最后那一个字因此伸出
// 排版宽度之外；原版量宽度时把它加回来。
// 对应 [BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#measure)。

import { FONT_SHEETS } from '@shared/bitmap-font';
import { nameFontFamily, PIXEL_SIZES, pixelFontFamily } from '@shared/pixel-font';
import { bitmapFontFamily } from './bitmap-font-css';

/** 从 position 挪到最近的整数个屏幕像素要加多少。单位是 CSS 像素。 */
export function snapOffset(position: number, density: number): number {
  return Math.round(position * density) / density - position;
}

/** 文字伸出排版宽度多少 CSS 像素。参数是计算样式里的 font-family 和以像素计的 font-size。 */
export function overhang(fontFamily: string, fontSize: number): number {
  const first = fontFamily.split(',')[0]?.replaceAll('"', '').trim();
  const sheet = Object.values(FONT_SHEETS).find(({ name }) => bitmapFontFamily(name) === first);
  if (sheet !== undefined) {
    return (-sheet.tracking * fontSize) / sheet.base;
  }
  // 像素字体的字距是 0，但描边让每个字比步进宽 1 个像素。
  const size = PIXEL_SIZES.find((s) =>
    [pixelFontFamily(s), nameFontFamily(s)].includes(first ?? ''),
  );
  return size === undefined ? 0 : fontSize / size;
}

/** 直接带着文字、能用 transform 挪动的元素，按文档里的先后。 */
function textElements(root: Element): HTMLElement[] {
  const found = new Set<HTMLElement>();
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    if (node.textContent?.trim() === '') {
      continue;
    }
    let element = node.parentElement;
    // transform 对行内元素不起作用，挪它外面那一层。
    while (element !== null && getComputedStyle(element).display === 'inline') {
      element = element.parentElement;
    }
    if (element !== null) {
      found.add(element);
    }
  }
  return [...found];
}

// 量字共用一个 Range。每个还没回收的 Range 在页面改动时都要跟着更新，量一次新建一个会越来越慢。
let shared: Range | undefined;

function firstTextRect(element: Element): DOMRect | undefined {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
    if (node.textContent?.trim() !== '') {
      const range = (shared ??= document.createRange());
      range.selectNodeContents(node);
      return range.getClientRects()[0];
    }
  }
  return undefined;
}

function snap(root: Element): void {
  const elements = textElements(root);
  // .pd-word 是居中的多行文字里的一个词（见 Words.tsx）。右边的余地留在装这些词的那一段上，
  // 各行就都左移一半；段落的宽度跟着文字走时，宽度里也有这一截，和没拆成词的文字一样。
  const lines = new Set<HTMLElement>();
  for (const element of elements) {
    const line = element.classList.contains('pd-word')
      ? element.parentElement?.closest<HTMLElement>(':not(em)')
      : null;
    if (line !== null && line !== undefined) {
      lines.add(line);
    }
  }
  // 先全部放回原处，量到的才是排版给的位置。
  for (const element of [...elements, ...lines]) {
    element.style.transform = '';
    element.style.paddingRight = '';
  }
  const measured = elements.map((element) => {
    const style = getComputedStyle(element);
    return {
      element,
      word: element.classList.contains('pd-word'),
      extra: overhang(style.fontFamily, Number.parseFloat(style.fontSize)),
      padding: Number.parseFloat(style.paddingRight),
    };
  });
  const reserved = [...lines].map((line) => {
    const style = getComputedStyle(line);
    return {
      line,
      padding:
        Number.parseFloat(style.paddingRight) +
        overhang(style.fontFamily, Number.parseFloat(style.fontSize)),
    };
  });
  for (const { element, word, extra, padding } of measured) {
    if (!word && extra > 0) {
      // 右边多留出伸出去的那一截：靠右的文字不再超出，居中的左移一半。
      element.style.paddingRight = `${padding + extra}px`;
    }
  }
  for (const { line, padding } of reserved) {
    line.style.paddingRight = `${padding}px`;
  }
  const density = window.devicePixelRatio;
  // 按先外后里的次序：外层挪过以后，里层量到的位置已经带上了它。
  for (const { element } of measured) {
    const rect = firstTextRect(element);
    if (rect === undefined) {
      continue;
    }
    const x = snapOffset(rect.x, density);
    const y = snapOffset(rect.y, density);
    if (Math.abs(x) > 0.01 || Math.abs(y) > 0.01) {
      element.style.transform = `translate(${x}px, ${y}px)`;
    }
  }
}

/** 整个页面只接一次。 */
export function keepTextSharp(): void {
  const run = (): void => {
    snap(document.body);
  };
  // MutationObserver 的回调在改动页面的那段代码跑完以后、浏览器画出来以前执行，
  // 所以帧循环里改的文字当帧就对齐。这里自己只改 style，下面不监听它，不会循环。
  const observer = new MutationObserver(run);
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
    // data-fit 换了排法，见 fit-content.ts。
    attributeFilter: ['class', 'open', 'hidden', 'data-fit'],
  });
  // 界面倍数写在根元素的 style 上。
  observer.observe(document.documentElement, { attributeFilter: ['style'] });
  window.addEventListener('resize', run);
  document.fonts.addEventListener('loadingdone', run);
  run();
}
