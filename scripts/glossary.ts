// 术语对照表的命令。实现在 scripts/lib/i18n/ 的 glossary.ts、glossary-lines.ts 和 glossary-column.ts。新写的。
//
// 用法：pnpm run glossary [命令] [选项]
//   （不写命令）      列出译文里没按表翻译的地方，每种语言一节；有词形变化的语言只供参考
//   table             打印给人看的对照表（Markdown）
//   left              每种语言还有几条没有译法
//   column            把一种语言的一列写成一个文件给人填，已经有的译法填好。要写 --lang 和 --out
//   merge <文件>      核对填好的一列并写回 glossary.json。要写 --lang；有一处不对就什么都不写
//   --lang=ru,de      只看这些语言
//   --in=wiki         只看 src/ 下这个目录里的词条
//   --variant=x       叠加 glossary.x.json 里的补充和覆盖
//   --out=文件        column 写到哪里，已经有这个文件时不写
//   --check           merge 只核对，不写
//   --accept          把严查语言现在不符合的地方重写进 glossary-remaining.json。只在改了术语表以后用，看过差异再提交

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { isLanguageCode, LANGUAGE_CODES, type LanguageCode } from '../src/shared/languages.ts';
import { glossaryOf, markdown, STRICT, violations } from './lib/i18n/glossary.ts';
import {
  columnProblems,
  columnText,
  parseColumn,
  unfilled,
  updateTable,
  withColumn,
} from './lib/i18n/glossary-column.ts';
import { BASELINE, idOf, translatedLines } from './lib/i18n/glossary-lines.ts';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: 'string' },
    in: { type: 'string', default: '' },
    variant: { type: 'string', default: '' },
    out: { type: 'string' },
    check: { type: 'boolean', default: false },
    accept: { type: 'boolean', default: false },
  },
});

const root = resolve('.');
const entries = glossaryOf(values.variant);
const asked = values.lang?.split(',').filter((code) => isLanguageCode(code));
const [command = '', file = ''] = positionals;

function stop(message: string): never {
  console.error(message);
  process.exit(1);
}

/** 一次只处理一种语言的命令用。 */
function onlyLanguage(): LanguageCode {
  const [code, ...more] = asked ?? [];
  return code === undefined || code === 'en' || more.length > 0
    ? stop('要写一种语言，例如 --lang=ru')
    : code;
}

function writeColumn(): void {
  const code = onlyLanguage();
  const out = values.out ?? stop('要写 --out=文件');
  mkdirSync(dirname(out), { recursive: true });
  // wx：已经有这个文件时报错，不盖掉填好的。
  writeFileSync(out, columnText(entries, code), { flag: 'wx' });
  console.log(`${code}：写了 ${entries.length} 条，其中 ${unfilled(entries, code).length} 条要填`);
}

async function mergeColumn(): Promise<void> {
  const code = onlyLanguage();
  const { column, problems } = parseColumn(readFileSync(file, 'utf8'));
  const lines = (await translatedLines(root)).get(code) ?? [];
  const all = problems.length > 0 ? problems : columnProblems(glossaryOf(), code, column, lines);
  if (all.length > 0) {
    stop(`${all.join('\n')}\n${code}：${all.length} 处不对，没有写`);
  }
  if (values.check) {
    console.log(`${code}：核对通过，没有写`);
    return;
  }
  let changed: readonly string[] = [];
  updateTable(root, (now) => {
    const next = withColumn(now, code, column);
    changed = next.changed;
    return next.entries;
  });
  console.log([`${code}：写好了，改掉旧译法 ${changed.length} 条`, ...changed].join('\n'));
}

async function report(): Promise<void> {
  const lines = await translatedLines(root);
  for (const lang of asked ?? [...lines.keys()]) {
    const own = (lines.get(lang) ?? []).filter((line) => line.where.startsWith(values.in));
    const found = violations(lang, own, entries);
    console.log(
      `\n${lang}${STRICT.includes(lang) ? '（严查）' : '（只供参考）'}：${own.length} 条译文，${found.length} 处`,
    );
    for (const one of found) {
      console.log(`  ${one.where}  ${one.term} 应当是「${one.use}」：${JSON.stringify(one.text)}`);
    }
  }
}

async function accept(): Promise<void> {
  const lines = await translatedLines(root);
  const known = STRICT.flatMap((lang) =>
    violations(lang, lines.get(lang) ?? [], glossaryOf()).map((one) => idOf(lang, one)),
  );
  writeFileSync(BASELINE, `${JSON.stringify(known.toSorted(), null, 2)}\n`);
  console.log(`写了 ${known.length} 条`);
}

if (values.accept) {
  await accept();
} else if (command === 'table') {
  console.log(markdown(entries, asked ?? LANGUAGE_CODES.filter((code) => code !== 'en')));
} else if (command === 'left') {
  for (const code of LANGUAGE_CODES.filter((one) => one !== 'en')) {
    console.log(`${code}：${unfilled(entries, code).length} / ${entries.length}`);
  }
} else if (command === 'column') {
  writeColumn();
} else if (command === 'merge') {
  await mergeColumn();
} else if (command === '') {
  await report();
} else {
  stop(`没有 ${command} 这个命令`);
}
