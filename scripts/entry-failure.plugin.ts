// vite 插件：游戏页 original/index.html 里「入口脚本取不到」那段脚本要在任何文件载入之前就能显示各语言的话，
// 打包和开发服务器处理这个页面时从 src/ui/i18n 的词条取出来写进去。新写的。

import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { LANGUAGE_CODES, languageInfo } from '../src/shared/languages.ts';
import { defaultExport, english } from './lib/i18n/bundle.ts';
import { PAGES } from './pages.plugin.ts';

/** 带这段脚本的页面，从仓库根起。首页没有入口脚本，不带它。 */
const PAGE = PAGES.original;

/** 页面里要换掉的那一处。 */
export const PLACEHOLDER = '__ENTRY_FAILURE_TEXT__';

const DIR = 'src/ui/i18n';

/** [提示, 重试按钮]，从右往左的语言多一项 1。 */
type EntryFailureText = [string, string] | [string, string, 1];

/** 语言代码 → 这种语言的那一项。 */
export type EntryFailureTexts = Record<string, EntryFailureText>;

/** 词条表里 分组.名字 这一句。缺了就让打包失败。check-i18n 按这里写出的键认出它们有人用。 */
function textOf(table: unknown, code: string, key: string): string {
  const text = key
    .split('.')
    .reduce<unknown>(
      (node, part) =>
        typeof node === 'object' && node !== null ? Reflect.get(node, part) : undefined,
      table,
    );
  if (typeof text !== 'string') {
    throw new Error(`${code} 的词条里没有 ${key}。`);
  }
  return text;
}

export async function entryFailureTexts(root: string): Promise<EntryFailureTexts> {
  const entries = await Promise.all(
    LANGUAGE_CODES.map(async (code) => {
      const table = await (code === 'en'
        ? english(root, DIR)
        : defaultExport(join(root, DIR, `${code}.ts`)));
      const pair = [
        textOf(table, code, 'App.pageFailed'),
        textOf(table, code, 'App.retry'),
      ] as const;
      const entry: EntryFailureText =
        languageInfo(code).direction === 'rtl' ? [...pair, 1] : [...pair];
      return [code, entry] as const;
    }),
  );
  return Object.fromEntries(entries);
}

export function insertTexts(html: string, texts: EntryFailureTexts): string {
  if (!html.includes(PLACEHOLDER)) {
    throw new Error(`${PAGE} 里找不到 ${PLACEHOLDER}。`);
  }
  // 写在 <script> 里面，内容里的 < 不能原样出现。
  const json = JSON.stringify(texts).replaceAll('<', '\\u003c');
  return html.replace(PLACEHOLDER, () => json);
}

export function entryFailure(directory: string): Plugin {
  const root = resolve(directory);
  return {
    name: 'entry-failure',
    transformIndexHtml: {
      order: 'pre',
      handler: async (html, context) =>
        // 只处理应用的页面，scripts/ 下的检查页面没有这一段。
        context.filename === join(root, PAGE)
          ? insertTexts(html, await entryFailureTexts(root))
          : html,
    },
  };
}
