// 对应 [ConfusionGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ConfusionGas.java#ConfusionGas,evolve,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。

import { t } from '@logic/actors/blobs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at } from '@shared/at';

export class ConfusionGas extends Blob {
  protected override evolve(): void {
    super.evolve();

    // 扩散后的浓度在 off 里，cur 还是扩散前的，照原版用 cur。
    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      if (at(this.cur, i) > 0) {
        const ch = Actor.findChar(i);
        if (ch !== null) {
          Buff.prolong(ch, Vertigo, Vertigo.duration(ch));
        }
      }
    }
  }

  override tileDesc(): string {
    return t('ConfusionGas.tileDesc');
  }
}
