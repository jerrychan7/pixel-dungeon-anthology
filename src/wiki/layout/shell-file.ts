// 共用文件的格式：怎样写出、怎样读回数据，和在 Node 里拼出读者看到的页面。打包检查用。新写的。

import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { composeShell } from './shell-script.ts';

/** 一种语言的共用文件里的数据。地址写成 ~/ 开头，~ 是部署根。 */
export interface ShellData {
  readonly lang: string;
  /** 游戏的 wiki 目录，从部署根起，以 / 结尾。 */
  readonly game: string;
  /** <header> 的 HTML，里面的语言列表是空的。 */
  readonly header: string;
  /** 页面列表的 HTML。 */
  readonly side: string;
  /** 语言代码和名字，按语言列表的次序。 */
  readonly languages: readonly (readonly [string, string])[];
  /** 页面名（<html> 的 data-page）→ 有这一页的语言。每种语言都有的页面不写。 */
  readonly own: Readonly<Record<string, readonly string[]>>;
}

/** 页面里原来写页首的地方的那一行内联脚本。共用文件没取到时什么也不做。 */
export const SHELL_CALL = 'window.wikiShell?.()';
export const SHELL_TAG = `<script>${SHELL_CALL}</script>`;

/** 打包产物和开发服务器里共用文件的路径，从部署根起。 */
export const SHELL_FILE = /^assets\/wiki-shell-[\w-]+(\.[0-9a-f]{10})?\.js$/;

const DATA = /^const DATA = (.*);$/m;

export function shellDataLine(data: ShellData): string {
  return `const DATA = ${JSON.stringify(data)};`;
}

// shell-script.ts 去掉类型、注释、import、export 和缩进以后就是浏览器能直接运行的脚本。
function runtime(): string {
  return stripTypeScriptTypes(readFileSync(new URL('./shell-script.ts', import.meta.url), 'utf8'))
    .replaceAll(/^ *\/\*\*[\s\S]*?\*\/ *\n/gm, '')
    .replaceAll(/^ *\/\/.*\n/gm, '')
    .replaceAll(/^import .*\n/gm, '')
    .replaceAll(/^export /gm, '')
    .replaceAll(/^ +/gm, '')
    .replaceAll(/\n\s*\n/g, '\n')
    .trim();
}

/** 一种语言的共用文件。 */
export function shellScript(data: ShellData): string {
  return `(() => {\n${runtime()}\n${shellDataLine(data)}\ninstallShell(DATA);\n})();\n`;
}

export function readShellData(script: string): ShellData {
  const json = DATA.exec(script)?.[1];
  if (json === undefined) {
    throw new Error('共用文件里没有数据。');
  }
  // 这一行是 shellDataLine 写出的。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return JSON.parse(json) as ShellData;
}

/** 页面引用的共用文件，从部署根起的路径。没有引用时是 undefined。path 是页面文件的路径。 */
export function shellOfPage(path: string, html: string): string | undefined {
  const src = /<script src="([^"]*assets\/wiki-shell-[^"]*)"/.exec(html)?.[1];
  return src === undefined
    ? undefined
    : new URL(src, `http://x/${path}`).pathname.slice('/'.length);
}

export interface AssembleOptions {
  /** 为 true 时语言列表不看 <head>，一律写全，用来查各语言链接指到的页面。 */
  readonly allLanguages?: boolean;
}

/** 页面的脚本运行以后的样子：页首和页面列表插在调用那一行的位置。没有那一行的页面原样返回。 */
export function assemblePage(
  path: string,
  html: string,
  data: ShellData,
  { allLanguages = false }: AssembleOptions = {},
): string {
  if (!html.includes(SHELL_TAG)) {
    return html;
  }
  const shell = composeShell(data, {
    page: /<html [^>]*data-page="([^"]*)"/.exec(html)?.[1] ?? '',
    root: '../'.repeat(path.split('/').length - 1),
    headLanguages: allLanguages
      ? -1
      : [...html.matchAll(/<link rel="alternate" hreflang="(?!x-default")/g)].length,
  });
  return html.replace(SHELL_TAG, () => shell);
}

/** 按页面引用的共用文件拼页面。read 返回部署根下那个文件的内容；没有引用或取不到时页面原样返回。 */
export function assembledPage(
  path: string,
  html: string,
  read: (file: string) => string | undefined,
  options?: AssembleOptions,
): string {
  const file = shellOfPage(path, html);
  const script = file === undefined ? undefined : read(file);
  return script === undefined ? html : assemblePage(path, html, readShellData(script), options);
}
