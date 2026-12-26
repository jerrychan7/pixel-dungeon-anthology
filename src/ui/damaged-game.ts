// 游戏文件坏了的处理，见 [文件坏了](/docs/research/original/dungeon-and-badges.md#文件坏了)。新写的。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GamesInProgressInfo } from '@logic/GamesInProgress';
import { files } from '@logic/outside';
import { NotRegisteredError } from '@shared/NotRegisteredError';

/** 这个职业有游戏文件，但是读不出摘要。没有文件时是假。 */
export function isGameDamaged(heroClass: HeroClass): boolean {
  try {
    const bundle = files.read(DungeonSaves.gameFile(heroClass));
    if (bundle !== null) {
      DungeonSaves.preview(new GamesInProgressInfo(), bundle);
    }
    return false;
  } catch (error) {
    // 漏登记是程序写错，文件本身可能是好的。
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    return true;
  }
}

/** 开新局之前调用：坏的游戏文件另存一份，免得被新局盖掉。 */
export function setAsideDamagedGame(heroClass: HeroClass): void {
  if (isGameDamaged(heroClass)) {
    const name = DungeonSaves.gameFile(heroClass);
    console.error(`游戏文件 ${name} 读不出来，另存一份以后开新局`);
    files.setAside(name);
  }
}
