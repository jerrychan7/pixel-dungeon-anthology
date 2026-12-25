// 把页面生成到一个不进版本库的目录里看。
//
//   pnpm run wiki                      全部页面，英文和简体中文，写到 wiki.ignore/
//   pnpm run wiki monsters levels      只生成这些分类的页面
//   pnpm run wiki --lang all           全部语言（--lang ja,de 指定几种）
//   pnpm run wiki --out 目录 --site-url 网址
//   pnpm run wiki digest <规则文件…>   打印词条条目要写的内容摘要，路径从 src/ 起
//   pnpm run wiki digest <译文.md…>    机制说明或打法页的译文第一行应写什么：它记着对照的是哪一版英文
//   pnpm run wiki digest --lang ru     一种语言已有的全部译文
//   加 --write 把这一行写进文件。写进去就是在说：这篇译文已经对照现在的英文看过、改好了。只为让检查
//   通过而写，读者看到的就是和英文对不上的页面。

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from 'vite';
import {
  bodyFile,
  digestLine,
  englishBodies,
  WITHOUT_DIGEST,
  withDigest,
} from '../../../scripts/lib/i18n/wiki-body.ts';
import { spriteAtlas } from '../../../scripts/wiki/atlas.ts';
import { buildHeadingFont } from '../../../scripts/wiki/fonts.ts';
import { loadSite, wikiLanguages } from '../../../scripts/wiki/load.ts';
import { LANGUAGE_CODES, type LanguageCode } from '../../shared/languages.ts';

const root = fileURLToPath(new URL('../../../', import.meta.url));

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: 'string' },
    write: { type: 'boolean', default: false },
    out: { type: 'string', default: `${root}wiki.ignore` },
    'site-url': { type: 'string', default: 'http://localhost:8000/' },
  },
});

const [first, ...rest] = positionals;

if (first !== 'digest') {
  await generate();
} else if (values.lang !== undefined || rest.some((file) => file.endsWith('.md'))) {
  translationDigests(rest);
} else {
  console.log((await loadSite(root.replace(/\/$/, ''))).digestOf(rest));
}

// 译文第一行的英文摘要：打印应写的一行，--write 时写进去。
function translationDigests(files: readonly string[]): void {
  const bodies = englishBodies(root);
  const wanted = files.map((file) => relative(root, resolve(root, file)));
  if (values.lang !== undefined) {
    const code = values.lang;
    if (!isLanguage(code)) {
      throw new Error(`没有 ${code} 这种语言。`);
    }
    wanted.push(
      ...bodies.map((english) => bodyFile(english, code)).filter((file) => existsSync(root + file)),
    );
  }
  for (const file of wanted) {
    const code = /([\w-]+)\.md$/.exec(file)?.[1] ?? '';
    const english = bodies.find((one) => isLanguage(code) && bodyFile(one, code) === file);
    if (english === undefined || !isLanguage(code) || WITHOUT_DIGEST.includes(code)) {
      throw new Error(`${file} 不是机制说明或打法页的译文（英文和简体中文不记摘要）。`);
    }
    const source = readFileSync(root + english, 'utf8');
    const translation = readFileSync(root + file, 'utf8');
    const line = digestLine(source);
    const same = translation.split('\n')[0]?.trimEnd() === line;
    if (values.write && !same) {
      writeFileSync(root + file, withDigest(translation, source));
    }
    const state = same ? '已经是这一行' : values.write ? '已写入' : '文件里还不是这一行';
    console.log(`${file}：${line}（${state}）`);
  }
  if (values.write) {
    console.log('写进摘要表示这些译文已经对照现在的英文看过、改好。');
  }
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
  const lang = values.lang ?? 'en,zh-Hans';
  const wanted = lang === 'all' ? [...LANGUAGE_CODES] : lang.split(',');
  const module = await loadSite(root.replace(/\/$/, ''));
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
