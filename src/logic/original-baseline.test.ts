// 用固定的种子把游戏跑一遍，和 __baseline__/ 里存下的结果比。新写的。
//
// 存下的结果由网页版当时的代码生成：相同只说明结果没有变，不说明和 Java 原版一致。
// 不同时怎样处理、什么时候可以重新生成，见 [固定种子比对](/docs/conventions/testing.md#固定种子比对)。

import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Actor } from './actors/Actor';
import { HeroClass } from './actors/hero/HeroClass';
import { Dungeon } from './Dungeon';
import { DungeonSetup } from './DungeonSetup';
import { GameInput } from './GameInput';
import { Generator } from './items/Generator';
import {
  compareStored,
  heroFields,
  itemsField,
  levelFields,
  terrainCounts,
} from './testing/baseline-digest';
import * as scenes from './testing/baseline-scenes';
import { Run } from './testing/baseline-script';

const CLASSES = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'] as const;

function check(name: string, lines: readonly string[]): void {
  const path = fileURLToPath(new URL(`./__baseline__/${name}.txt`, import.meta.url));
  expect(compareStored(path, lines)).toBeNull();
}

beforeEach(() => {
  // 生成花园时两株植物抽到同一格，原版也会打印错误。
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('四个职业开局后逐层生成全部 26 层', () => {
  const lines: string[] = [];
  CLASSES.forEach((heroClass: HeroClass, index) => {
    const run = new Run(100 + index, heroClass);
    const record = (depth: number, extra: string[] = []): void => {
      const { level } = Dungeon;
      lines.push(
        [
          `${heroClass}-第${depth}层`,
          `类=${level.constructor.name}`,
          `氛围=${level.feeling}`,
          `入口=${level.entrance}`,
          `出口=${level.exit}`,
          ...extra,
          ...levelFields(),
          `地形=${terrainCounts()}`,
          `随机数=${run.rolls}`,
        ].join(' | '),
      );
    };
    record(1, [...heroFields(), itemsField()]);
    // 生成期间不能有地牢画面，和换层时一样先关掉当前这一层。
    GameInput.closeLevel();
    for (let depth = 2; depth <= 26; depth += 1) {
      Generator.reset();
      Actor.fixTime();
      const level = DungeonSetup.newLevel();
      DungeonSetup.switchLevel(level, level.entrance);
      record(depth);
    }
  });
  check('levels', lines);
});

test('四个职业按固定的办法从第 1 层玩起，最后死掉', () => {
  const lines = CLASSES.flatMap((heroClass, index) => {
    const run = new Run(200 + index, heroClass);
    let wentUp = false;
    // 回过第 3 层以后，在第 4 层走过的步数。
    let onLast = 0;
    // 每一步做什么只看当时的状态：探索到第 4 层，回第 3 层一次，再下来，最后等死。
    for (let step = 0; step < 100 && Dungeon.hero.isAlive(); step += 1) {
      if (wentUp && Dungeon.depth >= 4) {
        onLast += 1;
      }
      if (onLast > 10) {
        run.waitForDeath();
      } else if (!wentUp && Dungeon.depth === 3) {
        wentUp = true;
        run.goUp();
      } else {
        run.explore(step);
      }
      run.record(`${heroClass}-第${step + 1}步`);
    }
    expect(Dungeon.hero.isAlive()).toBe(false);
    return run.lines;
  });
  check('turns', lines);
});

test.each([
  ['法杖', 'wands', scenes.wands],
  ['武器附魔', 'enchantments', scenes.enchantments],
  ['护甲刻印', 'glyphs', scenes.glyphs],
  ['减速状态', 'slow', scenes.slowed],
  ['狂战士', 'berserker', scenes.berserker],
  ['狂战士周围有怪', 'berserker-surrounded', scenes.surrounded],
  ['献祭之火', 'sacrifice', scenes.sacrifice],
  ['镜像卷轴', 'mirror-images', scenes.mirrorImages],
  ['灭绝卷轴', 'wipe-out', scenes.wipeOut],
  ['嬗变井', 'transmutation', scenes.transmutation],
  ['小恶魔任务', 'imp-quest', scenes.impQuest],
  ['恶魔大厅的怪', 'halls-mobs', scenes.hallsMobs],
  ['恶魔大厅的楼层', 'halls-floors', scenes.hallsFloors],
])('场面：%s', (_title, name, scene) => {
  const lines = scene();
  // 标题重复时按标题比较会漏掉行。
  expect(new Set(lines.map((line) => line.split(' | ')[0])).size).toBe(lines.length);
  check(name, lines);
});
