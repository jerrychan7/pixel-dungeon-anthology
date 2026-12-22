// 对应 [GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#GamesInProgress,state,check,set,setUnknown,delete,Info,depth,level,challenges)。
// 原版的内部类 Info 在这里叫 GamesInProgressInfo。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { DungeonSaves } from '@logic/DungeonSaves';
import { onReset } from '@logic/reset';
import { NotRegisteredError } from '@shared/NotRegisteredError';

export class GamesInProgressInfo {
  depth = 0;
  level = 0;
  challenges = false;
}

// 没有这个键表示不知道，要读文件；值是 null 表示知道没有存档。两者不能混。
const state = new Map<HeroClass, GamesInProgressInfo | null>();

function read(cl: HeroClass): GamesInProgressInfo | null {
  try {
    const bundle = DungeonSaves.gameBundle(DungeonSaves.gameFile(cl));
    const info = new GamesInProgressInfo();
    DungeonSaves.preview(info, bundle);
    return info;
  } catch (error) {
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    return null;
  }
}

// 每个职业进行中的游戏的摘要，给选职业页用。
export class GamesInProgress {
  // 没有存档，或者存档读不出来，返回 null。
  static check(cl: HeroClass): GamesInProgressInfo | null {
    const known = state.get(cl);
    if (known !== undefined) {
      return known;
    }
    const info = read(cl);
    state.set(cl, info);
    return info;
  }

  static set(cl: HeroClass, depth: number, level: number, challenges: boolean): void {
    const info = new GamesInProgressInfo();
    info.depth = depth;
    info.level = level;
    info.challenges = challenges;
    state.set(cl, info);
  }

  static setUnknown(cl: HeroClass): void {
    state.delete(cl);
  }

  static delete(cl: HeroClass): void {
    state.set(cl, null);
  }
}

onReset(() => {
  state.clear();
});
