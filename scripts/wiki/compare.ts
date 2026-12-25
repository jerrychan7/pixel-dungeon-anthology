// 整理写 wiki 页面的代码时核对输出没有变：先存一份改以前的全部页面，改完再生成一遍，逐页比较。新写的。
// 哪些差别不算见 page-diff.ts，用法见 docs/operations/writing-wiki.md。
//
//   pnpm run wiki:compare --page monsters         生成怪物页的全部语言，和参照比；有不同时退出码是 1
//   pnpm run wiki:compare --page potions,scrolls --lang en,ar   只比这些页面、这些语言。首页写 home
//   pnpm run wiki:compare                         比全部语言的全部页面、搜索数据和样式表
//   pnpm run wiki:compare save                    生成全部页面，存成参照。已经有参照时要加 --replace
//   加 --all                                      列出每一处不同。不写时同一页的几种语言只列第一种的，每页最多 3 处
//   加 --reference 目录                           参照不放在默认的地方。要在仓库外面
//
// 参照放在家目录的 .cache/ 下，这台机器上的几个检出共用一份，由派任务的代理从改写以前的提交存一次。
// 比全部页面和存参照占的内存多，经 scripts/test-lock.ts 排队；带 --page 的不排队。
// 取数用各分类存下的 data.txt，不重新取。参照里有各语言的词条和大图的坐标表，比较时用那一份，所以只反映
// 写页面的代码、草稿和 data.txt 的改动。

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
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

/** 参照放在这里，除非写了 --reference。 */
const REFERENCE = join(homedir(), '.cache/pixel-dungeon-anthology/wiki-reference');

/** 正在排到的名额里运行。 */
const QUEUED = 'PD_WIKI_COMPARE_QUEUED';

type Inputs = Pick<SiteOptions, 'languages' | 'atlas'> & {
  /** 参照是哪个提交生成的。 */
  readonly commit: string;
};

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
    reference: { type: 'string', default: REFERENCE },
    replace: { type: 'boolean', default: false },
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
    const nameOf = (page: string | null): string => (page === '' ? 'home' : (page ?? ''));
    const wanted = all
      .filter(({ language }) => languages?.includes(language) ?? true)
      .filter(({ page }) => pages?.includes(nameOf(page)) ?? true);
    // 机制说明和打法只有部分语言有。
    const absent = (pages ?? []).flatMap((name) =>
      (languages ?? [])
        .filter((code) => !wanted.some((one) => nameOf(one.page) === name && one.language === code))
        .map((code) => `${name}（${code}）`),
    );
    if (absent.length > 0) {
      console.log(`这些页面没有这种语言，没有比：${absent.join('、')}`);
    }
    files = new Map(
      wanted.flatMap(({ page, language }) => {
        const made = page === null ? builder.directory(language) : builder.page(page, language);
        return made === null ? [] : [[made.path, made.html] as const];
      }),
    );
    if (files.size === 0) {
      throw new Error('一页都没有生成，没有东西可以比。');
    }
  }
  const memory = Math.round(process.memoryUsage().rss / 2 ** 20);
  console.log(`生成了 ${files.size} 个文件，用了 ${seconds(from)}，内存 ${memory} MB。`);
  return { files, problems };
}

const git = (...args: string[]): string =>
  execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();

async function save(directory: string): Promise<void> {
  if (!relative(root, directory).startsWith('..')) {
    throw new Error(`${directory} 在仓库里面，换一个仓库外面的目录。`);
  }
  // 改了一半再存，之后就是拿自己和自己比。
  const changed = git('status', '--porcelain', '--', 'src/wiki');
  if (changed !== '') {
    throw new Error(`src/wiki 里有没提交的改动，参照要从改写以前的提交生成：\n${changed}`);
  }
  if (existsSync(directory) && readdirSync(directory).length > 0) {
    if (!existsSync(join(directory, INPUTS))) {
      throw new Error(`${directory} 里有别的东西，换一个目录。`);
    }
    if (!values.replace) {
      throw new Error(`${directory} 里已经有参照，别的代理可能正在用。确定要换时加 --replace。`);
    }
  }
  const { atlas } = await spriteAtlas(root);
  const commit = git('log', '-1', '--format=%h %s');
  const inputs: Inputs = { languages: await wikiLanguages(root), atlas, commit };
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
  console.log(`存到了 ${directory}，提交 ${commit}`);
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
  if (!existsSync(join(directory, INPUTS))) {
    throw new Error(
      `${directory} 里没有参照，先在改写以前的提交上运行 pnpm run wiki:compare save。`,
    );
  }
  // 存这个文件的是上面的 save。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const inputs = JSON.parse(readFileSync(join(directory, INPUTS), 'utf8')) as Inputs;
  console.log(`参照来自提交 ${inputs.commit}`);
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

// 排到名额以后再运行一遍本文件，返回它的退出码。
function runQueued(): number {
  const command = [process.execPath, 'scripts/wiki/compare.ts', ...process.argv.slice(2)];
  const { status } = spawnSync(process.execPath, ['scripts/test-lock.ts', '--', ...command], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, [QUEUED]: '1' },
  });
  return status ?? 1;
}

const [action, ...others] = positionals;
if ((action !== undefined && action !== 'save') || others.length > 0) {
  throw new Error(`不认识 ${positionals.join(' ')}，用法见 scripts/wiki/compare.ts 开头。`);
}
const directory = resolve(values.reference);
if ((action === 'save' || values.page === undefined) && process.env[QUEUED] === undefined) {
  process.exitCode = runQueued();
} else if (action === 'save') {
  await save(directory);
} else {
  process.exitCode = (await compare(directory)) ? 0 : 1;
}
