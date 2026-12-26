// 检查多语言：没经过 t 的英文只许减少，每个键都要有人用，加载和构造时不取词。实现在 scripts/lib/i18n/。
// 每个文件还剩几处英文记在 scripts/lib/i18n/remaining.json。迁完一批以后用 --update 把记录改小（不会改大）。
// 加 --all 列出每一处英文。退出码：0 没有问题；1 有问题。
// --wiki <语言代码> 只查这一种语言的 wiki 词条和正文，缺一条、缺一篇也算问题，见
// docs/operations/writing-wiki.md。

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  actionNames,
  compareRemaining,
  earlyCalls,
  findText,
  lowerRemaining,
  translators,
  unusedKeys,
  type Remaining,
} from './lib/i18n/check.ts';
import { defaultExport, english } from './lib/i18n/bundle.ts';
import {
  duplicateNames,
  emptyKeys,
  exceptedName,
  NAME_GROUPS,
  extraKeys,
  i18nDirs,
  isWikiDir,
  keys,
  layoutProblems,
  leaves,
  missingForms,
  mirroredSymbols,
  missingKeys,
  sameAsEnglish,
  scopeOf,
  translatedCodes,
  typingProblems,
} from './lib/i18n/tables.ts';
import { glossaryOf } from './lib/i18n/glossary.ts';
import { compareBaseline, readBaseline, translatedLines } from './lib/i18n/glossary-lines.ts';
import { hantProblems, punctuationProblems } from './lib/i18n/punctuation.ts';
import { checkWiki, wikiDirs, wikiUnused } from './lib/i18n/wiki.ts';
import { checkBodies } from './lib/i18n/wiki-body.ts';
import { LANGUAGE_CODES, type LanguageCode, languageInfo } from '../src/shared/languages.ts';

const root = process.cwd();
const all = process.argv.includes('--all');

const wikiAt = process.argv.indexOf('--wiki');
if (wikiAt >= 0) {
  const code = LANGUAGE_CODES.find((one) => one === process.argv[wikiAt + 1] && one !== 'en');
  if (code === undefined) {
    console.error('i18n：--wiki 后面写一种语言的代码，例如 --wiki ru。');
    process.exit(1);
  }
  const { missing, problems, notes, total } = await checkWiki(root, code);
  const bodies = checkBodies(root, code, true);
  for (const [dir, lacking] of missing) {
    console.log(`${dir}/${code}.ts 缺 ${lacking.length} 条：${lacking.join(' ')}`);
  }
  for (const file of bodies.missing) {
    console.log(`缺正文 ${file}`);
  }
  console.log([...notes, ...bodies.notes, ...problems, ...bodies.problems].join('\n'));
  const lacking = [...missing.values()].flat().length;
  const wrong = problems.length + bodies.problems.length;
  console.log(
    `wiki ${code}：共 ${total} 条，缺 ${lacking} 条，缺 ${bodies.missing.length} 篇正文，${wrong} 处问题。`,
  );
  process.exit(lacking === 0 && bodies.missing.length === 0 && wrong === 0 ? 0 : 1);
}

const files = ['content', 'logic', 'platform', 'render', 'shared', 'ui']
  .flatMap((part) =>
    readdirSync(join(root, 'src', part), { recursive: true, encoding: 'utf8' }).map(
      (file) => `src/${part}/${file.replaceAll('\\', '/')}`,
    ),
  )
  .filter((file) => /\.tsx?$/.test(file) && !/\.test\.|\/testing\/|\/i18n\//.test(file));
const sources = files.map((file) => readFileSync(join(root, file), 'utf8'));

let failed = 0;
const hits = new Map(files.map((file, index) => [file, findText(file, sources[index] ?? '')]));
const found: Remaining = Object.fromEntries(
  [...hits].filter(([, list]) => list.length > 0).map(([file, list]) => [file, list.length]),
);
const record = join(root, 'scripts/lib/i18n/remaining.json');
function readRecord(): Remaining | null {
  if (!existsSync(record)) {
    return null;
  }
  const data: unknown = JSON.parse(readFileSync(record, 'utf8'));
  return typeof data === 'object' && data !== null
    ? Object.fromEntries(
        Object.entries(data).flatMap(([file, count]: [string, unknown]) =>
          typeof count === 'number' ? [[file, count] satisfies [string, number]] : [],
        ),
      )
    : null;
}
let recorded = readRecord();
// 记录不见了就停下：照现状重写一份，新写的英文会被当成本来就有。
if (recorded === null) {
  console.error(`i18n：读不到 ${record}。从版本库里取回它，不要重新生成。`);
  process.exit(1);
}
if (process.argv.includes('--update')) {
  recorded = lowerRemaining(recorded, found);
  writeFileSync(record, `${JSON.stringify(recorded, null, 2)}\n`);
}
const { more, fewer } = compareRemaining(recorded, found);
for (const file of more) {
  console.log(`${file}：没经过 t 的英文比记录的多（记录 ${recorded[file] ?? 0} 处）`);
  failed += 1;
}
for (const file of fewer) {
  console.log(`${file}：比记录的少了，跑 pnpm run i18n --update 把记录改小`);
  failed += 1;
}
for (const [file, list] of hits) {
  if (all || more.includes(file)) {
    for (const hit of list) {
      console.log(`${file}:${hit.line}  ${JSON.stringify(hit.text.slice(0, 80))}`);
    }
  }
}

for (const [index, file] of files.entries()) {
  for (const hit of earlyCalls(file, sources[index] ?? '')) {
    console.log(`${file}:${hit.line}  ${hit.text}`);
    failed += 1;
  }
}

for (const dir of i18nDirs(root)) {
  for (const problem of layoutProblems(root, dir)) {
    console.log(problem);
    failed += 1;
  }
  if (isWikiDir(dir)) {
    continue;
  }
  const users = files.flatMap((file, index) =>
    [...translators(file, sources[index] ?? '').values()].includes(dir)
      ? [sources[index] ?? '']
      : [],
  );
  // index.html 里的话由打包插件从 src/ui/i18n 取，那个文件不在 src/ 下。
  if (dir === 'src/ui/i18n') {
    users.push(readFileSync(join(root, 'scripts/entry-failure.plugin.ts'), 'utf8'));
  }
  for (const key of unusedKeys(keys(await english(root, dir)), users)) {
    console.log(`${dir} 里没人用的键：${key}`);
    failed += 1;
  }
}

// 各语言还差多少：按语言、按目录。标为完整的语言缺了算问题，多出来的键都算问题。
const missing = new Map<LanguageCode, string[]>();
const totals = new Map<LanguageCode, number>();
const started = new Set(i18nDirs(root).flatMap((dir) => translatedCodes(root, dir)));
const gameDirs = i18nDirs(root).filter((dir) => !isWikiDir(dir));
for (const dir of gameDirs) {
  const en = await english(root, dir);
  for (const code of started) {
    const file = join(root, dir, `${code}.ts`);
    const translation = existsSync(file) ? await defaultExport(file) : {};
    const lacking = missingKeys(en, translation);
    if (lacking.length > 0) {
      missing.set(code, [...(missing.get(code) ?? []), `${dir} ${lacking.length}`]);
      totals.set(code, (totals.get(code) ?? 0) + lacking.length);
    }
    const wrong = [
      ...extraKeys(en, translation).map((key) => `多出的键 ${key}`),
      ...(languageInfo(code).complete
        ? [
            ...lacking.map((key) => `缺键 ${key}`),
            ...missingForms(translation, code).map((key) => `缺复数形式 ${key}`),
          ]
        : []),
      ...emptyKeys(en, translation).map((key) => `空的译文 ${key}`),
      ...typingProblems(en, translation, code),
      ...mirroredSymbols(translation, code).map(
        (key) => `${key} 里紧挨参数的符号会错位，把符号和参数一起写在 U+2066、U+2069 中间`,
      ),
      ...(code === 'zh-Hans' || code === 'zh-Hant'
        ? leaves(translation).flatMap(([key, text]) =>
            punctuationProblems(scopeOf(dir), key, text).map(
              (mark) => `${key} 里有半角标点或单个省略号 ${mark}`,
            ),
          )
        : []),
      ...(code === 'zh-Hant'
        ? leaves(translation).flatMap(([key, text]) =>
            hantProblems(text).map((word) => `${key} 里有繁体中文不用的写法 ${word}`),
          )
        : []),
    ];
    // 和英文一字不差的只列出来：有的本来就该一样（专名），有的是漏译，要人看。
    for (const key of sameAsEnglish(en, translation)) {
      console.log(`和英文相同：${dir} ${code} ${key}`);
    }
    for (const problem of wrong) {
      console.log(`${dir}/${code}.ts：${problem}`);
      failed += 1;
    }
  }
}
for (const [code, dirs] of missing) {
  console.log(`${code} 还差 ${totals.get(code)} 条：${dirs.join('，')}`);
}

// wiki 的词条：简体中文缺了算问题，别的语言只报缺多少；写法不对的都算问题。
for (const problem of await wikiUnused(root)) {
  console.log(problem);
  failed += 1;
}
const wikiStarted = new Set(wikiDirs(root).flatMap((dir) => translatedCodes(root, dir)));
for (const code of wikiStarted) {
  const { missing: lacking, problems } = await checkWiki(root, code, { terms: false });
  const count = [...lacking.values()].flat().length;
  if (count > 0) {
    console.log(`wiki ${code} 还差 ${count} 条`);
    failed += code === 'zh-Hans' ? 1 : 0;
  }
  for (const problem of problems) {
    console.log(problem);
    failed += 1;
  }
}

// 机制说明和打法页的正文。没译的语言没有文件，不算问题；该有这几页的语言缺了算。
for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
  const { missing: lacking, problems } = checkBodies(root, code, false);
  for (const problem of [...lacking.map((file) => `缺正文 ${file}`), ...problems]) {
    console.log(problem);
    failed += 1;
  }
}

// 同一类里两样东西的名字不能译成一样的。没译完的语言只列出来。
for (const [group, { dirs, keys: pattern }] of Object.entries(NAME_GROUPS)) {
  for (const code of started) {
    const tables: [unknown, unknown][] = [];
    for (const dir of dirs) {
      const file = join(root, dir, `${code}.ts`);
      tables.push([await english(root, dir), existsSync(file) ? await defaultExport(file) : {}]);
    }
    for (const same of duplicateNames(tables, pattern)) {
      if (exceptedName(code, same)) {
        continue;
      }
      console.log(`${code} ${group}译名相同：${same.join('、')}`);
      failed += languageInfo(code).complete ? 1 : 0;
    }
  }
}

// 术语按对照表翻译。现有不符合的记在 glossary-remaining.json，只许减少。
const terms = compareBaseline(readBaseline(), await translatedLines(root), glossaryOf());
for (const { lang, violation } of terms.more) {
  console.log(
    `${violation.where} ${lang}：${violation.term} 在术语表里是「${violation.use}」：${violation.text}`,
  );
  failed += 1;
}
for (const one of terms.gone) {
  console.log(`glossary-remaining.json 里这条已经符合了，删掉：${one}`);
  failed += 1;
}

// 没有照抄来源的译文逐条列出来，让看的人知道哪些是本项目改过或自己写的。wiki 的全部是自己写的，不列。
for (const dir of gameDirs) {
  for (const code of translatedCodes(root, dir)) {
    const file = join(root, dir, `${code}.sources.ts`);
    const sources = existsSync(file) ? await defaultExport(file) : {};
    for (const [key, source] of Object.entries(
      typeof sources === 'object' && sources !== null ? sources : {},
    )) {
      if (typeof source === 'object' && source !== null && !Array.isArray(source)) {
        const reason: unknown = Reflect.get(source, 'own') ?? Reflect.get(source, 'reason');
        console.log(`没照抄：${dir} ${code} ${key}：${String(reason)}`);
      }
    }
  }
}
if (all) {
  const labels = readFileSync(join(root, 'src/ui/action-label.ts'), 'utf8');
  for (const [index, file] of files.entries()) {
    for (const action of actionNames(sources[index] ?? '')) {
      if (!new RegExp(`(^|\\s)'?${action}'?:`, 'm').test(labels)) {
        console.log(`${file}  动作名还没有按钮文字：${action}`);
      }
    }
  }
}

const total = Object.values(found).reduce((sum, count) => sum + count, 0);
console.log(`i18n：${failed} 处问题；还没迁的英文 ${total} 处。`);
process.exitCode = failed === 0 ? 0 : 1;
