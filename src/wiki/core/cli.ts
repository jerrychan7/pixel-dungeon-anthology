// 把页面生成到一个不进版本库的目录里看。
//
//   pnpm run wiki                      全部页面，英文和简体中文，写到 wiki.ignore/
//   pnpm run wiki monsters levels      只生成这些分类的页面
//   pnpm run wiki --lang all           全部语言（--lang ja,de 指定几种）
//   pnpm run wiki --out 目录 --site-url 网址
//   pnpm run wiki digest <规则文件…>   打印草稿条目要写的内容摘要，路径从 src/ 起

import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build, runnerImport } from 'vite';
import { buildLanguages } from '../../../scripts/lib/i18n/bundle.ts';
import type { Messages } from '../../shared/i18n.ts';
import { LANGUAGE_CODES, type LanguageCode } from '../../shared/languages.ts';

const root = fileURLToPath(new URL('../../../', import.meta.url));

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: 'string', default: 'en,zh-Hans' },
    out: { type: 'string', default: `${root}wiki.ignore` },
    'site-url': { type: 'string', default: 'http://localhost:8000/' },
  },
});

// 站点代码按 tsconfig 的别名引用别的部分，node 直接跑解析不了，交给 vite。
const { module } = await runnerImport<typeof import('./site.ts')>(`${root}src/wiki/core/site.ts`, {
  root,
  configFile: false,
  logLevel: 'error',
  resolve: {
    alias: Object.fromEntries(
      ['logic', 'render', 'platform', 'content', 'shared'].map((part) => [
        `@${part}`,
        `${root}src/${part}`,
      ]),
    ),
  },
});

const [first, ...rest] = positionals;

if (first === 'digest') {
  console.log(module.digestOf(rest));
} else {
  await generate();
}

function isLanguage(code: string): code is LanguageCode {
  return LANGUAGE_CODES.some((one) => one === code);
}

function isMessages(value: unknown): value is Messages {
  return typeof value === 'object' && value !== null;
}

function messagesOf(json: string): Messages {
  const value: unknown = JSON.parse(json);
  if (!isMessages(value)) {
    throw new TypeError('词条不是对象。');
  }
  return value;
}

// 浏览器脚本打成一个文件。
async function buildClient(entry: string): Promise<string> {
  const result = await build({
    root,
    configFile: false,
    logLevel: 'error',
    build: { write: false, lib: { entry: `${root}${entry}`, formats: ['es'] } },
  });
  const [bundle] = Array.isArray(result) ? result : [result];
  if (!('output' in bundle)) {
    throw new Error(`打包 ${entry} 没有得到结果。`);
  }
  const [chunk] = bundle.output;
  return chunk.code;
}

async function generate(): Promise<void> {
  const wanted = values.lang === 'all' ? [...LANGUAGE_CODES] : values.lang.split(',');
  const built = await buildLanguages(root.replace(/\/$/, ''));
  const languages = wanted.map((code) => {
    if (!isLanguage(code)) {
      throw new Error(`没有 ${code} 这种语言。`);
    }
    const json = built.find((one) => one.code === code)?.json;
    return json === undefined ? { code } : { code, messages: messagesOf(json) };
  });
  const site = module.generateSite({
    languages,
    siteUrl: values['site-url'],
    ...(positionals.length === 0 ? {} : { categories: positionals }),
  });

  const script = await buildClient(module.CLIENT_ENTRY);
  const out = resolve(values.out);
  const put = (path: string): string => {
    const file = `${out}/${path}`;
    mkdirSync(dirname(file), { recursive: true });
    return file;
  };
  for (const { path, html } of site.pages) {
    writeFileSync(put(path), html);
  }
  for (const [path, text] of site.files) {
    writeFileSync(put(path), text);
  }
  writeFileSync(put(module.CLIENT_SCRIPT), script);
  for (const sheet of site.sheets) {
    copyFileSync(`${root}assets/original/pixel-dungeon/${sheet}`, put(module.sheetPath(sheet)));
  }
  console.log(`写了 ${site.pages.length} 页到 ${out}`);
  console.log(`看页面：python3 -m http.server -d ${out}，再打开 http://localhost:8000/wiki/`);
  for (const problem of site.problems) {
    console.log(problem);
  }
  process.exitCode = site.problems.length === 0 ? 0 : 1;
}
