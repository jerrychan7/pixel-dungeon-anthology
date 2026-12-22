// 覆盖：[Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#reset)。
// 存取的测试在 src/ui/statistics-subclass-bundle.test.ts，要用到平台服务的存档容器。

import { expect, test } from 'vitest';
import { Statistics } from '@logic/Statistics';

// 直接传类的话，toMatchObject 不比较静态字段。
function current(): Record<string, unknown> {
  return Object.fromEntries<unknown>(Object.entries(Statistics));
}

test('reset 清零全部统计，只有 completedWithNoKilling 保持原值', () => {
  Statistics.goldCollected = 1;
  Statistics.deepestFloor = 2;
  Statistics.enemiesSlain = 3;
  Statistics.foodEaten = 4;
  Statistics.potionsCooked = 5;
  Statistics.piranhasKilled = 6;
  Statistics.nightHunt = 7;
  Statistics.ankhsUsed = 8;
  Statistics.duration = 9.5;
  Statistics.qualifiedForNoKilling = true;
  Statistics.completedWithNoKilling = true;
  Statistics.amuletObtained = true;

  Statistics.reset();

  expect(current()).toMatchObject({
    goldCollected: 0,
    deepestFloor: 0,
    enemiesSlain: 0,
    foodEaten: 0,
    potionsCooked: 0,
    piranhasKilled: 0,
    nightHunt: 0,
    ankhsUsed: 0,
    duration: 0,
    qualifiedForNoKilling: false,
    completedWithNoKilling: true,
    amuletObtained: false,
  });
});
