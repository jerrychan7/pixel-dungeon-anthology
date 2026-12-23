// 检查多语言：没经过 t 的英文只许减少，每个键都要有人用，加载和构造时不取词。实现在 scripts/lib/i18n/。
// 每个文件还剩几处英文记在 scripts/lib/i18n/remaining.json。迁完一批以后用 --update 把记录改小（不会改大）。
// 加 --all 列出每一处英文。退出码：0 没有问题；1 有问题。

import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runnerImport } from 'vite';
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
import { i18nDirs, layoutProblems, leaves } from './lib/i18n/tables.ts';

const root = process.cwd();
const all = process.argv.includes('--all');

const files = ['content', 'logic', 'render', 'ui']
  .flatMap((part) =>
    readdirSync(join(root, 'src', part), { recursive: true, encoding: 'utf8' }).map(
      (file) => `src/${part}/${file}`,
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
  const users = files.flatMap((file, index) =>
    [...translators(file, sources[index] ?? '').values()].includes(dir)
      ? [sources[index] ?? '']
      : [],
  );
  const { module } = await runnerImport<{ en: unknown }>(join(root, dir, 'en.ts'));
  const keys = leaves(module.en).map(([key]) => key);
  for (const key of unusedKeys(keys, users)) {
    console.log(`${dir} 里没人用的键：${key}`);
    failed += 1;
  }
}

// 没有照抄来源的中文逐条列出来，让看的人知道哪些是本项目改过或自己写的。
for (const dir of i18nDirs(root)) {
  const { module } = await runnerImport<{ zhSources?: unknown }>(join(root, dir, 'sources.ts'));
  const sourcesOfDir = module.zhSources;
  for (const [key, source] of Object.entries(
    typeof sourcesOfDir === 'object' && sourcesOfDir !== null ? sourcesOfDir : {},
  )) {
    if (typeof source === 'object' && source !== null && 'own' in source) {
      console.log(`没照抄：${dir} ${key}：${String(Reflect.get(source, 'own'))}`);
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
