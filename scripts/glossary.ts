// 术语对照表的命令。实现在 scripts/lib/i18n/glossary.ts 和 glossary-lines.ts。新写的。
//
// 用法：pnpm run glossary [命令] [选项]
//   （不写命令）  列出译文里没按表翻译的地方，每种语言一节；有词形变化的语言只供参考
//   table         打印给人看的对照表（Markdown）
//   --lang=ru,de  只看这些语言
//   --variant=x   叠加 glossary.x.json 里的补充和覆盖
//   --accept      把严查语言现在不符合的地方重写进 glossary-remaining.json。只在改了术语表以后用，看过差异再提交

import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { isLanguageCode } from '../src/shared/languages.ts';
import { glossaryOf, markdown, STRICT, violations } from './lib/i18n/glossary.ts';
import { BASELINE, idOf, translatedLines } from './lib/i18n/glossary-lines.ts';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: 'string' },
    variant: { type: 'string', default: '' },
    accept: { type: 'boolean', default: false },
  },
});

const root = resolve('.');
const entries = glossaryOf(values.variant);
const lines = await translatedLines(root);
const asked: readonly string[] = values.lang?.split(',') ?? [...lines.keys()];
const langs = asked.filter((code) => isLanguageCode(code));

if (positionals[0] === 'table') {
  console.log(markdown(entries, langs));
} else if (values.accept) {
  const known = STRICT.flatMap((lang) =>
    violations(lang, lines.get(lang) ?? [], glossaryOf()).map((one) => idOf(lang, one)),
  );
  writeFileSync(BASELINE, `${JSON.stringify(known.toSorted(), null, 2)}\n`);
  console.log(`写了 ${known.length} 条`);
} else {
  for (const lang of langs) {
    const found = violations(lang, lines.get(lang) ?? [], entries);
    console.log(
      `\n${lang}${STRICT.includes(lang) ? '（严查）' : '（只供参考）'}：${found.length} 处`,
    );
    for (const one of found) {
      console.log(`  ${one.where}  ${one.term} 应当是「${one.use}」：${JSON.stringify(one.text)}`);
    }
  }
}
