// 重新做关卡统计，写 src/wiki/levels/statistics.txt：node scripts/wiki/levels.ts
// 规则改了以后跑一次，看过差异再提交。

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const root = fileURLToPath(new URL('../../', import.meta.url));

// 规则代码按 tsconfig 的别名互相引用，node 直接跑解析不了，交给 vite。
const { module } = await runnerImport<typeof import('./levels-statistics.ts')>(
  `${root}scripts/wiki/levels-statistics.ts`,
  {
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
  },
);

const text = module.statisticsText(module.collectStatistics());
writeFileSync(`${root}src/wiki/levels/statistics.txt`, text);
console.log(`写了 ${text.length} 个字符`);
