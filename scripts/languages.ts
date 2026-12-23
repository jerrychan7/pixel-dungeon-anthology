// vite 插件：把每种语言各目录的词条合成一个 JSON。打包时写进 assets/，文件名带内容的哈希；
// 开发服务器在请求时现场合成，词条文件没变时用上一次的结果。界面从 `virtual:languages` 拿到有哪些语言、各自的文件和译了多少。
// 同一份清单另写成固定文件名的 languages.json（开发时是 lang/list.json），重试时重新取它。
// 打包时还核对译文源文件没有被打进脚本里。做法见 [打包和载入](../docs/architecture/i18n.md#打包和载入)。新写的。

import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { buildLanguages, translationModules, type BuiltLanguage } from './lib/i18n/bundle.ts';

const VIRTUAL = 'virtual:languages';
const RESOLVED = `\0${VIRTUAL}`;
const MANIFEST = 'languages.json';
const DEV_MANIFEST = 'lang/list.json';

function listOf(built: readonly BuiltLanguage[], building: boolean) {
  return built.map((one) => ({
    code: one.code,
    file: building ? hashed(one) : `lang/${one.code}.json`,
    translated: one.translated,
    total: one.total,
  }));
}

function hashed({ code, json }: BuiltLanguage): string {
  const hash = createHash('sha256').update(json).digest('hex').slice(0, 10);
  return `assets/lang-${code}-${hash}.json`;
}

/** 记住上一次算的结果，调过 forget 才重算。算失败的不记。 */
export function cached<T>(compute: () => Promise<T>): {
  get: () => Promise<T>;
  forget: () => void;
} {
  let last: Promise<T> | null = null;
  return {
    get() {
      if (last === null) {
        const next = compute();
        last = next;
        next.catch(() => {
          if (last === next) {
            last = null;
          }
        });
      }
      return last;
    },
    forget() {
      last = null;
    },
  };
}

export function languages(directory: string): Plugin {
  // 去掉末尾的斜杠：找词条目录时按根目录的长度截路径。
  const root = resolve(directory);
  let building = false;
  let built: readonly BuiltLanguage[] = [];
  // 合成全部语言要半秒多，开发服务器上词条没变时不重算。
  const all = cached(() => buildLanguages(root));
  return {
    name: 'languages',
    configResolved(config) {
      building = config.command === 'build';
    },
    resolveId(id) {
      return id === VIRTUAL ? RESOLVED : undefined;
    },
    load: {
      // 只接清单这一个虚拟模块，别的模块不进这个回调。
      filter: { id: /virtual:languages$/ },
      async handler(id) {
        if (id !== RESOLVED) {
          return undefined;
        }
        built = await all.get();
        const list = JSON.stringify(listOf(built, building));
        const manifest = JSON.stringify(building ? MANIFEST : DEV_MANIFEST);
        return `export default ${list};\nexport const manifest = ${manifest};`;
      },
    },
    generateBundle(_options, bundle) {
      const leaked = Object.values(bundle).flatMap((output) =>
        output.type === 'chunk' ? translationModules(output.moduleIds) : [],
      );
      if (leaked.length > 0) {
        this.error(`这些译文被打进了脚本，应当只在语言的 JSON 里：${leaked.join('、')}`);
      }
      for (const one of built) {
        this.emitFile({ type: 'asset', fileName: hashed(one), source: one.json });
      }
      const source = JSON.stringify(listOf(built, true));
      this.emitFile({ type: 'asset', fileName: MANIFEST, source });
    },
    configureServer(server) {
      server.middlewares.use(`${server.config.base}lang`, (request, response, next) => {
        all
          .get()
          .then((list) => {
            const path = request.url?.split('?')[0];
            const body =
              path === '/list.json'
                ? JSON.stringify(listOf(list, false))
                : list.find((one) => `/${one.code}.json` === path)?.json;
            response.statusCode = body === undefined ? 404 : 200;
            response.setHeader('Content-Type', 'application/json; charset=utf-8');
            response.setHeader('Cache-Control', 'no-cache');
            response.end(body ?? '{}');
          })
          .catch(next);
      });
      // 增删或改了词条以后，语言清单（哪些语言、译了多少）要重新算。
      const forget = (file: string): void => {
        if (!/[/\\]i18n[/\\]/.test(file)) {
          return;
        }
        all.forget();
        const module = server.environments.client.moduleGraph.getModuleById(RESOLVED);
        if (module) {
          server.environments.client.moduleGraph.invalidateModule(module);
        }
      };
      server.watcher.on('add', forget).on('unlink', forget).on('change', forget);
    },
  };
}
