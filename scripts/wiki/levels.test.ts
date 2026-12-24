// 存下的关卡统计和按现在的规则代码重新生成的一样。要生成一千局，约一分钟，所以放在 scripts/ 下，
// 推送钩子不跑。规则改了以后先看差异，再用 -u 更新。

import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';
import { collectStatistics, statisticsText } from './levels-statistics';

const FILE = fileURLToPath(new URL('../../src/wiki/levels/statistics.txt', import.meta.url));

it('关卡统计和存下的相同', { timeout: 600_000 }, async () => {
  await expect(statisticsText(collectStatistics())).toMatchFileSnapshot(FILE);
});
