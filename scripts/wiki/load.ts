// 在打包插件、开发服务器和命令行里载入 wiki 的代码和各语言的词条。新写的。
// src/wiki/ 按 tsconfig 的别名引用别的部分，node 直接跑解析不了，交给 vite。

import { join } from 'node:path';
import solid from '@solidjs/vite-plugin';
import { type Plugin, runnerImport } from 'vite';
import type { Messages } from '../../src/shared/i18n.ts';
import { LANGUAGE_CODES, type LanguageCode } from '../../src/shared/languages.ts';
import { buildLanguages } from '../lib/i18n/bundle.ts';

export type SiteModule = typeof import('../../src/wiki/core/site.ts');

/** 载入 src/wiki/ 下的一个文件，file 从项目根起。extra 只给测试用。 */
export async function importWiki<T>(root: string, file: string, extra: Plugin[] = []): Promise<T> {
  const { module } = await runnerImport<T>(join(root, file), {
    root,
    configFile: false,
    logLevel: 'error',
    // 页面用 Solid 的组件写。这里在 Node 里执行，插件把组件编译成直接拼出 HTML 的代码，不带给浏览器接着
    // 运行用的编号。游戏的界面由 vite.config.ts 里的那一份插件编译，两边不共用编译结果。
    // 编译出的代码从 solid-runtime.ts 取 Solid 的函数：花括号里放了显示不出来的对象时抛错。
    plugins: [
      solid({ dev: false, solid: { moduleName: '/src/wiki/core/solid-runtime.ts' } }),
      ...extra,
    ],
    resolve: {
      // Solid 的几个包由同一处载入。有的交给 Node 自己载入时会同时有两份 Solid，组件找不到上级。
      noExternal: [/solid/],
      alias: Object.fromEntries(
        ['logic', 'render', 'platform', 'content', 'shared', 'ui'].map((part) => [
          `@${part}`,
          join(root, 'src', part),
        ]),
      ),
    },
  });
  return module;
}

/** root 是项目根目录。每次调用都重新执行一遍模块，规则代码里的静态字段从头开始。 */
export async function loadSite(root: string): Promise<SiteModule> {
  return importWiki<SiteModule>(root, 'src/wiki/core/site.ts');
}

function isMessages(value: unknown): value is Messages {
  return typeof value === 'object' && value !== null;
}

export interface WikiLanguage {
  readonly code: LanguageCode;
  readonly messages?: Messages;
}

/** wanted 里每种语言和它的游戏词条；英文和还没有译文的语言没有词条。 */
export async function wikiLanguages(
  root: string,
  wanted: readonly LanguageCode[] = LANGUAGE_CODES,
): Promise<WikiLanguage[]> {
  const built = await buildLanguages(root);
  return wanted.map((code) => {
    const json = built.find((one) => one.code === code)?.json;
    if (json === undefined) {
      return { code };
    }
    const messages: unknown = JSON.parse(json);
    if (!isMessages(messages)) {
      throw new TypeError(`${code} 的词条不是对象。`);
    }
    return { code, messages };
  });
}
