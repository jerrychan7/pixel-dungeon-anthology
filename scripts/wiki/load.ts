// 在打包插件、开发服务器和命令行里载入 wiki 的代码和各语言的词条。新写的。
// src/wiki/ 按 tsconfig 的别名引用别的部分，node 直接跑解析不了，交给 vite。

import { join } from 'node:path';
import { runnerImport } from 'vite';
import type { Messages } from '../../src/shared/i18n.ts';
import { LANGUAGE_CODES, type LanguageCode } from '../../src/shared/languages.ts';
import { buildLanguages } from '../lib/i18n/bundle.ts';

export type SiteModule = typeof import('../../src/wiki/core/site.ts');

/** root 是项目根目录。每次调用都重新执行一遍模块，规则代码里的静态字段从头开始。 */
export async function loadSite(root: string): Promise<SiteModule> {
  const { module } = await runnerImport<SiteModule>(join(root, 'src/wiki/core/site.ts'), {
    root,
    configFile: false,
    logLevel: 'error',
    resolve: {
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
