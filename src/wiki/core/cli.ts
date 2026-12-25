// 把页面生成到一个不进版本库的目录里看。
//
//   pnpm run wiki                      全部页面，英文和简体中文，写到 wiki.ignore/
//   pnpm run wiki monsters levels      只生成这些分类的页面
//   pnpm run wiki --lang all           全部语言（--lang ja,de 指定几种）
//   pnpm run wiki --out 目录 --site-url 网址
//   pnpm run wiki digest <规则文件…>   打印词条条目要写的内容摘要，路径从 src/ 起

import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from 'vite';
import { spriteAtlas } from '../../../scripts/wiki/atlas.ts';
import { buildHeadingFont } from '../../../scripts/wiki/fonts.ts';
import { loadSite, wikiLanguages } from '../../../scripts/wiki/load.ts';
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

const module = await loadSite(root.replace(/\/$/, ''));

const [first, ...rest] = positionals;

if (first === 'digest') {
  console.log(module.digestOf(rest));
} else {
  await generate();
}

function isLanguage(code: string): code is LanguageCode {
  return LANGUAGE_CODES.some((one) => one === code);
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
  const languages = await wikiLanguages(
    root.replace(/\/$/, ''),
    wanted.map((code) => {
      if (!isLanguage(code)) {
        throw new Error(`没有 ${code} 这种语言。`);
      }
      return code;
    }),
  );
  const { atlas, image } = await spriteAtlas(root.replace(/\/$/, ''));
  const site = module.generateSite({
    languages,
    atlas,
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
  writeFileSync(put(atlas.path), image);
  for (const picture of site.pictures) {
    copyFileSync(`${root}src/wiki/interface/${picture}`, put(module.picturePath(picture)));
  }
  for (const { code } of languages) {
    const font = module.headingFont(code);
    const headings = site.pages
      .filter(({ language }) => language === code)
      .flatMap((page) => page.headings);
    const file = await buildHeadingFont(root.replace(/\/$/, ''), font, headings);
    writeFileSync(put(`fonts/${font.name}.woff2`), file);
  }
  console.log(`写了 ${site.pages.length} 页到 ${out}`);
  console.log(`看页面：python3 -m http.server -d ${out}，再打开 http://localhost:8000/wiki/`);
  for (const problem of site.problems) {
    console.log(problem);
  }
  process.exitCode = site.problems.length === 0 ? 0 : 1;
}
