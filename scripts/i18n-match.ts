// 给词条配来源译文，并查覆盖情况。实现在 scripts/lib/i18n-match/。新写的。
//
// 用法：pnpm run i18n-match <命令> [选项]
//   coverage    每种语言按目录：多少条、填了多少、缺的里面有现成译文的和完全没有的各多少
//   verify      不看项目里的译文，从头配一遍，和已提交的词条对照
//   candidates  列出缺的键和可用的来源译文，给人看
//   draft       把能自动配上的缺键写成 <代码>.ts 和 <代码>.sources.ts
// 译名取术语对照表（scripts/lib/i18n/glossary.json），核对它用 pnpm run glossary。
// 选项：
//   --lang=it,pl        语言代码，逗号分隔；不写时是项目里已经有词条的语言
//   --variant=remixed   在移植哪个变体，决定来源次序（见 variants.ts）；默认 pixel-dungeon
//   --sources=a,b       直接指定来源次序，盖过 --variant
//   --scope=logic/items 只看这个目录和它下面的
//   --out=<目录>        draft 写到哪里，默认 i18n-match.ignore（覆盖上次的草稿）；写 --out=. 直接写进 src，
//                       已经有的文件不改
//   --dirs              coverage 按词条目录分行
//   --list              verify 逐条列出不一致的
//   --root=<目录>       项目根目录，默认当前目录；它下面要有 src/ 和 pd.ignore/
//   --memory=<目录>     project 来源读哪个项目根目录的词条，默认同 --root

import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { Repo } from './lib/i18n/translations.ts';
import { isLanguageCode, LANGUAGES, type LanguageCode } from '../src/shared/languages.ts';
import { lacks, type Line, mayOverwrite, writeDraft } from './lib/i18n-match/draft.ts';
import {
  type Catalog,
  catalogs,
  commitOf,
  indexes,
  rejected,
  type Sources,
  startedCodes,
  terms,
  translated,
} from './lib/i18n-match/load.ts';
import { coverage, difference, groupOf, type Row, rows } from './lib/i18n-match/reports.ts';
import { isSource, isVariant, type Source, VARIANTS } from './lib/i18n-match/variants.ts';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: 'string' },
    variant: { type: 'string', default: 'pixel-dungeon' },
    sources: { type: 'string' },
    scope: { type: 'string', default: '' },
    out: { type: 'string', default: 'i18n-match.ignore' },
    root: { type: 'string', default: '.' },
    memory: { type: 'string' },
    dirs: { type: 'boolean', default: false },
    list: { type: 'boolean', default: false },
  },
});

function fail(message: string): never {
  console.error(`i18n-match：${message}`);
  process.exit(1);
}

const root = resolve(values.root);

function order(): readonly Source[] {
  if (values.sources !== undefined) {
    return values.sources
      .split(',')
      .map((one) => (isSource(one) ? one : fail(`没有这个来源：${one}`)));
  }
  return isVariant(values.variant)
    ? VARIANTS[values.variant]
    : fail(`没有这个变体：${values.variant}，可选 ${Object.keys(VARIANTS).join('、')}`);
}

function codes(): readonly LanguageCode[] {
  if (values.lang === undefined) {
    return startedCodes(root);
  }
  return values.lang
    .split(',')
    .map((one) => (isLanguageCode(one) && one !== 'en' ? one : fail(`没有这种语言：${one}`)));
}

function sources(): Sources {
  const { variant } = values;
  return {
    order: order(),
    own: variant === 'shattered' || variant === 'espd' ? variant : undefined,
    memoryRoot: resolve(values.memory ?? values.root),
  };
}

async function rowsOf(list: readonly Catalog[], code: LanguageCode): Promise<Row[]> {
  const from = sources();
  return rows(root, list, await indexes(root, code, from), {
    code,
    rejected: rejected(),
    terms: terms(code, values.variant),
    ranking: from.order.filter((source): source is Repo => source !== 'project'),
  });
}

function table(head: readonly string[], body: readonly (readonly (string | number)[])[]): void {
  console.log(`| ${head.join(' | ')} |`);
  console.log(`|${head.map(() => '---').join('|')}|`);
  for (const line of body) {
    console.log(`| ${line.join(' | ')} |`);
  }
}

function printCoverage(code: LanguageCode, list: readonly Row[]): void {
  const found = [...coverage(list, (row) => (values.dirs ? row.scope : groupOf(row.scope)))];
  const all = coverage(list, () => '合计').get('合计');
  console.log(`\n${code} ${LANGUAGES[code].name}`);
  table(
    ['目录', '条数', '已填', '缺：有现成译文要人看', '缺：完全没有'],
    [...found, ...(all === undefined ? [] : [['合计', all] as const])].map(([name, sum]) => [
      name,
      sum.total,
      sum.filled,
      sum.ready,
      sum.nothing,
    ]),
  );
}

const DIFFERENCES = [
  '一致',
  '人工改过或自译',
  '人从候选里挑的',
  '取了别的或没找到',
  '脚本多填',
] as const;

function verify(found: ReadonlyMap<LanguageCode, readonly Row[]>): void {
  const body = [...found].map(([code, list]) => {
    const kinds = list.map(difference);
    return [code, ...DIFFERENCES.map((name) => kinds.filter((kind) => kind === name).length)];
  });
  table(['语言', ...DIFFERENCES], body);
  if (!values.list) {
    return;
  }
  for (const [code, list] of found) {
    for (const row of list) {
      const kind = difference(row);
      if (kind === '取了别的或没找到' || kind === '脚本多填') {
        const auto = row.result.status === 'auto' ? row.result.picked : undefined;
        console.log(
          `${kind} ${code} ${row.scope}:${row.key}\n  英文 ${JSON.stringify(row.en)}\n  项目 ${JSON.stringify(row.current ?? null)}\n  脚本 ${JSON.stringify(auto?.text ?? null)} ${auto?.candidate.source ?? ''} ${auto?.candidate.key ?? ''}`,
        );
      }
    }
  }
}

function candidates(code: LanguageCode, list: readonly Row[]): void {
  for (const row of list.filter((one) => one.current === undefined)) {
    if (row.result.status === 'none') {
      console.log(`${code} ${row.scope}:${row.key}  没有来源  ${JSON.stringify(row.en)}`);
      continue;
    }
    const found =
      row.result.status === 'auto' ? [row.result.picked.candidate] : row.result.candidates;
    const why = row.result.status === 'auto' ? '可以自动填' : row.result.why;
    console.log(`${code} ${row.scope}:${row.key}  ${why}  ${JSON.stringify(row.en)}`);
    for (const one of found) {
      console.log(
        `    ${one.source} ${one.key}：${JSON.stringify(one.text)}（来源英文 ${JSON.stringify(one.en)}）`,
      );
    }
  }
}

async function draft(list: readonly Catalog[], code: LanguageCode): Promise<void> {
  const all = await rowsOf(list, code);
  const used = order().filter((source) =>
    source === 'project' ? true : source in LANGUAGES[code].upstream,
  );
  const today = new Date().toISOString().slice(0, 10);
  const header = `// ${LANGUAGES[code].name}。取用次序：${used.map((one) => commitOf(root, one)).join('、')}（均为 GPLv3）。
// 每一条取自哪里见同目录的 ${code}.sources.ts。${today} 整理。`;
  const out = resolve(root, values.out);
  for (const { dir } of list) {
    const current = (await translated(root, dir, code)).table;
    const lines = all.flatMap((row): Line[] =>
      row.dir === dir && row.result.status === 'auto' && lacks(current, row.key)
        ? [{ key: row.key, text: row.result.picked.text, origin: row.result.picked.origin }]
        : [],
    );
    if (lines.length > 0) {
      console.log(
        writeDraft(
          { root, out, code, name: LANGUAGES[code].name, header, overwrite: mayOverwrite(out) },
          dir,
          lines,
        ),
      );
    }
  }
  for (const row of all) {
    if (
      row.result.status === 'auto' &&
      row.current === undefined &&
      row.result.picked.remixedOnly
    ) {
      console.log(`只有 Remixed 有，多看一眼：${code} ${row.scope}:${row.key}`);
    }
  }
  console.log('写完以后跑 pnpm run fmt、pnpm run typecheck、pnpm run i18n 和 pnpm test。');
}

const [command = ''] = positionals;
const list = (await catalogs(root)).filter(
  ({ scope }) =>
    values.scope === '' || scope === values.scope || scope.startsWith(`${values.scope}/`),
);
const found = new Map<LanguageCode, Row[]>();
async function each(): Promise<Map<LanguageCode, Row[]>> {
  for (const code of codes()) {
    found.set(code, await rowsOf(list, code));
  }
  return found;
}

if (command === 'coverage') {
  for (const [code, one] of await each()) {
    printCoverage(code, one);
  }
} else if (command === 'verify') {
  verify(await each());
} else if (command === 'candidates') {
  for (const [code, one] of await each()) {
    candidates(code, one);
  }
} else if (command === 'draft') {
  if (values.lang === undefined) {
    fail('draft 要用 --lang 指明语言');
  }
  for (const code of codes()) {
    await draft(list, code);
  }
} else {
  fail('命令是 coverage、verify、candidates、draft 之一');
}
