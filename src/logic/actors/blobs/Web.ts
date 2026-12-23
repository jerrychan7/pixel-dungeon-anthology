// 对应 [Web.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Web.java#Web,evolve,seed,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。

import { t } from '@logic/actors/blobs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Roots } from '@logic/actors/buffs/Roots';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at, setAt } from '@shared/at';

export class Web extends Blob {
  protected override evolve(): void {
    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      const now = at(this.cur, i);
      const next = now > 0 ? now - 1 : 0;
      this.off[i] = next;

      if (next > 0) {
        this.volume += next;

        const ch = Actor.findChar(i);
        if (ch !== null) {
          Buff.prolong(ch, Roots, Actor.TICK);
        }
      }
    }
  }

  // 取较大的，不累加。
  override seed(cell: number, amount: number): void {
    const diff = amount - at(this.cur, cell);
    if (diff > 0) {
      setAt(this.cur, cell, amount);
      this.volume += diff;
    }
  }

  override tileDesc(): string {
    return t('Web.tileDesc');
  }
}
