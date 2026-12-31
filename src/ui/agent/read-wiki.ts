// AI 的 wiki 工具在浏览器里的部分：按当前语言取搜索数据和静态页面，抽出文字。
// 查找和分段的规则在 src/agent/wiki-text.ts。原版没有内置 wiki。新写的。

import { language } from '@shared/i18n';
import { WIKI_MANIFEST, wikiPath } from '@shared/wiki-path';
import {
  answerPage,
  findWiki,
  loadingResult,
  offlineResult,
  parseSearch,
  unavailableResult,
  type WikiAnchor,
  type WikiLine,
  type WikiPageText,
} from '@agent/wiki-text';
import type { WikiResult } from '@agent/types';
import { SITE_ROOT } from '../site-root';

export { wikiText } from '@agent/wiki-text';

/** 等这么久还没取到就先回话。开发服务器第一次生成 wiki 要十几秒。 */
const PATIENCE = 8000;

// 子元素里有这些时，元素自己的文字和它们分开写。
const BLOCKS = 'ul,ol,table,p,div,section,details,h2,h3,h4';

const HEADING = /^H[1-4]$/;

function labelOf(element: Element): string | null {
  const label = element.getAttribute('aria-label');
  return label ?? (element.matches('[role=img],.sprite') ? element.getAttribute('title') : null);
}

// 一个节点连同子节点的文字。只有图的元素写它的名字，紧跟着的文字就是这个名字时不重复写。
function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? '';
  if (!(node instanceof Element) || skipped(node)) return '';
  const label = labelOf(node);
  if (label !== null && (node.textContent || '').trim() === '') {
    return (node.nextSibling?.textContent ?? '').trim().startsWith(label) ? '' : `[${label}]`;
  }
  return [...node.childNodes].map(inline).join('');
}

function skipped(element: Element): boolean {
  return (
    element.getAttribute('aria-hidden') === 'true' ||
    element.matches('script,style,template,nav.contents,button')
  );
}

const squeeze = (text: string): string => text.replace(/\s+/g, ' ').trim();

class Extractor {
  readonly lines: WikiLine[] = [];
  readonly anchors: WikiAnchor[] = [];

  push(text: string, mark = '', level?: number): void {
    const line = squeeze(text);
    if (line !== '') {
      this.lines.push(level === undefined ? { text: mark + line } : { text: mark + line, level });
    }
  }

  block(element: Element): void {
    if (skipped(element)) return;
    const start = this.lines.length;
    this.content(element);
    const { id } = element;
    if (id !== '') {
      // 小标题上的锚点管到下一个同级小标题，范围在取节的时候算。
      this.anchors.push(
        HEADING.test(element.tagName) ? { id, start } : { id, start, end: this.lines.length },
      );
    }
  }

  private content(element: Element): void {
    const item = element.matches('li');
    if (HEADING.test(element.tagName)) {
      this.push(inline(element), '## ', Number(element.tagName.slice(1)));
    } else if (element.matches('summary')) {
      // 折叠块的标题和页面上的二级小标题一样看待。
      this.push(inline(element), '## ', 2);
    } else if (element.matches('p,dt,dd,figcaption,caption')) {
      this.push(inline(element));
    } else if (element.matches('tr')) {
      const between = element.closest('.facts') === null ? ' | ' : ': ';
      this.push([...element.children].map((cell) => squeeze(inline(cell))).join(between));
    } else if (item && element.querySelector('ul,table,p') === null) {
      this.push(inline(element), '- ');
    } else if (item || [...element.childNodes].some(hasText)) {
      this.mixed(element, item ? '- ' : '');
    } else {
      for (const child of element.children) this.block(child);
    }
  }

  // 文字和列表、表格、段落混在一个元素里：文字攒成一行，块级的子元素另起。
  private mixed(element: Element, mark: string): void {
    let run = '';
    const flush = (): void => {
      this.push(run, mark);
      run = '';
    };
    for (const child of element.childNodes) {
      if (
        child instanceof Element &&
        (child.matches(BLOCKS) || child.querySelector('ul,ol,table,p') !== null)
      ) {
        flush();
        this.block(child);
      } else {
        run += inline(child);
      }
    }
    flush();
  }
}

function hasText(node: Node): boolean {
  return node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '';
}

/** 一个 wiki 页面 <main> 里的文字和锚点。 */
export function extractPage(html: string): WikiPageText {
  const main = new DOMParser().parseFromString(html, 'text/html').querySelector('main');
  const extractor = new Extractor();
  if (main !== null) extractor.block(main);
  return { lines: extractor.lines, anchors: extractor.anchors };
}

export interface WikiSourceOptions {
  /** 部署根，以 / 结尾。 */
  readonly root: string;
  readonly dev: boolean;
  readonly language: () => string;
  readonly fetch: (url: string, init?: RequestInit) => Promise<Response>;
  readonly online: () => boolean;
  readonly patience: number;
}

class NetworkError extends Error {}

class HttpError extends Error {
  constructor(readonly status: number) {
    super(`HTTP ${status}`);
  }
}

function queryOf(args: unknown): { q: string; part: number } {
  const given = typeof args === 'object' && args !== null ? args : {};
  const q: unknown = 'q' in given ? given.q : undefined;
  const part: unknown = 'part' in given ? given.part : undefined;
  return {
    q: typeof q === 'string' ? q : '',
    part: typeof part === 'number' && Number.isInteger(part) && part >= 1 ? part : 1,
  };
}

export function createWikiSource(options: WikiSourceOptions) {
  const { root, dev, patience } = options;
  // 取到过的和正在取的。等得太久先回话时请求继续，下一次直接用。失败的扔掉，下一次重取。
  const cache = new Map<string, Promise<string>>();

  const get = (url: string): Promise<string> => {
    let found = cache.get(url);
    if (found === undefined) {
      // fetch 和读正文只在网络出问题时失败。
      const offline = (): never => {
        throw new NetworkError();
      };
      found = options.fetch(url, { cache: 'no-cache' }).then(async (response) => {
        if (!response.ok) throw new HttpError(response.status);
        return response.text().catch(offline);
      }, offline);
      cache.set(url, found);
      found.catch(() => cache.delete(url));
    }
    return found;
  };

  const searchUrl = async (code: string): Promise<string> => {
    // 开发服务器上搜索数据的文件名不带哈希。
    if (dev) return `${root}assets/wiki-search-${code}.json`;
    const manifest: unknown = JSON.parse(await get(`${root}${WIKI_MANIFEST}`));
    const search: unknown =
      typeof manifest === 'object' && manifest !== null && 'search' in manifest
        ? manifest.search
        : null;
    const path: unknown =
      typeof search === 'object' && search !== null ? Reflect.get(search, code) : null;
    if (typeof path !== 'string') throw new Error(`清单里没有 ${code} 的搜索数据。`);
    return `${root}${path}`;
  };

  const answer = async (q: string, part: number): Promise<WikiResult> => {
    // 测试用的语言没有自己的 wiki。
    const current = options.language();
    const code = current === 'test' ? 'en' : current;
    const entries = parseSearch(JSON.parse(await get(await searchUrl(code))));
    const found = findWiki(entries, q, part);
    if (found.type === 'answer') return found.result;
    const home = new URL(`${root}${wikiPath(code, '')}`, location.href);
    const html = await get(new URL(found.path, home).href);
    return answerPage(found, extractPage(html), part);
  };

  // 开着页面的时候部署了新版本，清单指的旧文件就没有了：扔掉取到的东西，重取一次。
  const fresh = async (q: string, part: number): Promise<WikiResult> => {
    try {
      return await answer(q, part);
    } catch (error) {
      if (!(error instanceof HttpError) || error.status !== 404) throw error;
      cache.clear();
      return answer(q, part);
    }
  };

  const explain = (error: unknown): WikiResult => {
    // 断网时留着已经取到的，它们还能用。别的错误可能是取到的内容不对，全部扔掉。
    if (!options.online() || error instanceof NetworkError) {
      return offlineResult();
    }
    cache.clear();
    return unavailableResult(error instanceof Error ? error.message : String(error));
  };

  /** args 是 `{ q?, part? }`，没有校验过；类型不对的项当作没写。 */
  return async function wiki(args?: unknown): Promise<WikiResult> {
    const { q, part } = queryOf(args);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<WikiResult>((resolve) => {
      timer = setTimeout(() => {
        resolve(loadingResult(dev));
      }, patience);
    });
    try {
      return await Promise.race([fresh(q, part).catch(explain), late]);
    } finally {
      clearTimeout(timer);
    }
  };
}

export const wiki = createWikiSource({
  root: SITE_ROOT,
  dev: import.meta.env.DEV,
  language,
  fetch: (url, init) => fetch(url, init),
  online: () => navigator.onLine,
  patience: PATIENCE,
});
