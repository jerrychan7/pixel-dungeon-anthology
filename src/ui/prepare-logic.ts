// 打开存档以后、进游戏以前，让规则代码能用起来。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GamesInProgress } from '@logic/GamesInProgress';
import { connect } from '@logic/outside';
import { registerAll, storedClasses } from '@logic/register-all';
import { Bundle } from '@platform/Bundle';
import { Random, seeded } from '@platform/Random';
import type { SaveStorage } from '@platform/SaveStorage';
import { gameOutput } from './game-output';
import { trialSeed } from './trial';

// 和 Badges.ts 里的文件名一致。
const BADGES_FILE = 'badges.dat';

// 徽章文件坏了时先另存一份，再从空的开始，见 [文件坏了](/docs/research/original/dungeon-and-badges.md#文件坏了)。
function loadBadges(saves: SaveStorage): void {
  try {
    Badges.loadGlobal();
  } catch (error) {
    console.error('徽章文件读不出来，另存一份以后重新开始', error);
    saves.setAside(BADGES_FILE);
    Badges.loadGlobal();
  }
}

/** 整个页面只能调用一次：类的编号登记两次会抛错。 */
export function prepareLogic(saves: SaveStorage): void {
  registerAll();
  for (const entry of storedClasses()) {
    if (entry.restorable) {
      Bundle.addClass(entry.cl, entry.id);
      for (const alias of entry.aliases ?? []) {
        Bundle.addAlias(entry.cl, alias);
      }
    } else {
      Bundle.addClassWithoutRestore(entry.cl, entry.id);
    }
  }
  connect({
    random: trialSeed === null ? new Random() : new Random(seeded(trialSeed)),
    clock: { now: () => Date.now(), hour: () => new Date().getHours() },
    files: saves,
    output: gameOutput,
  });
  DungeonSaves.version = PROJECT_VERSION;
  loadBadges(saves);
  // 存档打开以前如果查过摘要，记下的是「没有存档」。
  for (const heroClass of HeroClass.values) {
    GamesInProgress.setUnknown(heroClass);
  }
}
