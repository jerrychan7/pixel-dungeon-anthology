// 改写 wiki 页面的写法时核对输出没有变：先存一份改以前的全部页面，改完再生成一遍，逐页比较。新写的。
// 哪些差别不算见 page-diff.ts，用法见 docs/operations/writing-wiki.md。
//
//   pnpm run wiki:compare save <目录>              生成全部语言的全部页面，存到目录里（要在仓库外面）
//   pnpm run wiki:compare <目录>                   再生成一遍，和存下的比；有不同时退出码是 1
//   pnpm run wiki:compare <目录> --page potions,scrolls --lang en,ar   只比这些页面、这些语言
//   加 --all                                      列出每一处不同。不写时同一页的几种语言只列第一种的，每页最多 3 处
//
// 取数用各分类存下的 data.txt，不重新取。存下的目录里有各语言的词条和大图的坐标表，比较时用存下的那份，
// 所以只反映写页面的代码、草稿和 data.txt 的改动。

import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { LANGUAGE_CODES } from '../../src/shared/languages.ts';
import { isPage, PAGES, routes } from '../../src/wiki/core/pages.ts';
import type { SiteOptions } from '../../src/wiki/core/site.ts';
import { spriteAtlas } from './atlas.ts';
import { loadSite, wikiLanguages } from './load.ts';
import { differences } from './page-diff.ts';

const root = fileURLToPath(new URL('../../', import.meta.url)).replace(/\/$/, '');

/** 存下的目录里放输入的文件，其余是页面和站点的文件。 */
const INPUTS = 'inputs.json';

type Inputs = Pick<SiteOptions, 'languages' | 'atlas'>;

interface Rendered {
  /** 从站点根算的路径 → 内容。 */
  readonly files: ReadonlyMap<string, string>;
  readonly problems: readonly string[];
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    page: { type: 'string' },
    lang: { type: 'string' },
    all: { type: 'boolean', default: false },
  },
});

const seconds = (from: number): string => `${((performance.now() - from) / 1000).toFixed(1)} 秒`;

function split(text: string | undefined): string[] | null {
  return text === undefined ? null : text.split(',').map((one) => one.trim());
}

// 只要这些页面时一页一页地生成；全部都要时连搜索数据、样式表和链接检查一起。
async function render(inputs: Inputs): Promise<Rendered> {
  const pages = split(values.page);
  const languages = split(values.lang);
  const module = await loadSite(root);
  const from = performance.now();
  const builder = module.createSite({
    ...inputs,
    siteUrl: 'https://wiki.invalid/',
    // 示例页也比。
    categories: [...new Set(Object.values(PAGES))],
    collect: (category) =>
      category.restore(
        JSON.parse(readFileSync(join(root, 'src/wiki', category.name, 'data.txt'), 'utf8')),
      ),
  });
  let files: Map<string, string>;
  let problems: readonly string[] = [];
  if (pages === null && languages === null) {
    const site = builder.generate();
    files = new Map([...site.files, ...site.pages.map(({ path, html }) => [path, html] as const)]);
    ({ problems } = site);
  } else {
    const all = [
      ...routes(LANGUAGE_CODES),
      ...LANGUAGE_CODES.map((language) => ({ language, page: 'example' as const })),
    ];
    const unknown = [
      ...(pages ?? []).filter((name) => name !== 'home' && !isPage(name)),
      ...(languages ?? []).filter((code) => !LANGUAGE_CODES.some((one) => one === code)),
    ];
    if (unknown.length > 0) {
      throw new Error(`没有这些页面或语言：${unknown.join('、')}（首页写 home）。`);
    }
    files = new Map(
      all
        .filter(({ language }) => languages?.includes(language) ?? true)
        .filter(({ page }) => pages?.includes(page === '' ? 'home' : (page ?? '')) ?? true)
        .flatMap(({ page, language }) => {
          const made = page === null ? builder.directory(language) : builder.page(page, language);
          return made === null ? [] : [[made.path, made.html] as const];
        }),
    );
  }
  const memory = Math.round(process.memoryUsage().rss / 2 ** 20);
  console.log(`生成了 ${files.size} 个文件，用了 ${seconds(from)}，内存 ${memory} MB。`);
  return { files, problems };
}

async function save(directory: string): Promise<void> {
  // 要先清空，所以只认空目录和以前存过的目录。
  if (
    existsSync(directory) &&
    readdirSync(directory).length > 0 &&
    !existsSync(join(directory, INPUTS))
  ) {
    throw new Error(`${directory} 里有别的东西，换一个目录。`);
  }
  const { atlas } = await spriteAtlas(root);
  const inputs: Inputs = { languages: await wikiLanguages(root), atlas };
  const { files, problems } = await render(inputs);
  if (problems.length > 0) {
    throw new Error(`页面本身有问题，先改好再存：\n${problems.join('\n')}`);
  }
  rmSync(directory, { recursive: true, force: true });
  for (const [path, text] of [...files, [INPUTS, JSON.stringify(inputs)] as const]) {
    const file = join(directory, path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, text);
  }
  console.log(`存到了 ${directory}`);
}

const short = (text: string): string => (text.length > 600 ? `${text.slice(0, 600)}……` : text);

/** 一个文件里不同的地方，写成几行；相同时是空数组。 */
function report(path: string, before: string, after: string): string[] {
  if (!path.endsWith('.html')) {
    return before === after ? [] : [`${path}：内容不同`];
  }
  const found = differences(before, after);
  const listed = values.all ? found : found.slice(0, 3);
  return found.length === 0
    ? []
    : [
        `${path}：${found.length} 处不同`,
        ...listed.flatMap(({ place, before: old, after: now }) => [
          `  在 ${place}`,
          `    改以前 ${short(old)}`,
          `    现在   ${short(now)}`,
        ]),
      ];
}

// 路径里去掉语言一段：同一页的几种语言常常是同一处改动。
const withoutLanguage = (path: string): string =>
  LANGUAGE_CODES.reduce((text, code) => text.replace(`/${code}/`, '/'), path);

function print(reports: readonly (readonly string[])[]): void {
  if (values.all) {
    console.log(reports.flat().join('\n'));
    return;
  }
  const groups = Map.groupBy(reports, ([first = '']) =>
    withoutLanguage(first.split('：')[0] ?? ''),
  );
  for (const [lines = [], ...rest] of groups.values()) {
    console.log(lines.join('\n'));
    if (rest.length > 0) {
      console.log(`  这一页另有 ${rest.length} 种语言也不同，加 --all 列出`);
    }
  }
}

async function compare(directory: string): Promise<boolean> {
  // 存这个文件的是上面的 save。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const inputs = JSON.parse(readFileSync(join(directory, INPUTS), 'utf8')) as Inputs;
  const { files, problems } = await render(inputs);
  const from = performance.now();
  const reports: string[][] = [];
  for (const [path, now] of files) {
    const saved = join(directory, path);
    const lines = existsSync(saved)
      ? report(path, readFileSync(saved, 'utf8'), now)
      : [`${path}：存下的里面没有这个文件`];
    if (lines.length > 0) {
      reports.push(lines);
    }
  }
  if (values.page === undefined && values.lang === undefined) {
    const lost = routes(LANGUAGE_CODES)
      .map(({ path }) => `${path}index.html`)
      .filter((path) => existsSync(join(directory, path)) && !files.has(path));
    reports.push(...lost.map((path) => [`${path}：现在没有生成`]));
  }
  if (problems.length > 0) {
    reports.push(['链接等检查报的问题：', ...problems]);
  }
  print(reports);
  console.log(
    reports.length === 0
      ? `${files.size} 个文件全部相同，比较用了 ${seconds(from)}。`
      : `${files.size} 个文件里有 ${reports.length} 个不同，比较用了 ${seconds(from)}。`,
  );
  return reports.length === 0;
}

const [first, second] = positionals;
const target = first === 'save' ? second : first;
if (target === undefined) {
  throw new Error('要写存放的目录，用法见 scripts/wiki/compare.ts 开头。');
}
const directory = resolve(target);
if (first === 'save') {
  if (!relative(root, directory).startsWith('..')) {
    throw new Error(`${directory} 在仓库里面，换一个仓库外面的目录。`);
  }
  await save(directory);
} else {
  process.exitCode = (await compare(directory)) ? 0 : 1;
}
