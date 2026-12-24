// 对应 [ToxicGas.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/ToxicGas.java#ToxicGas,evolve,tileDesc,onDeath)。
// 原版的 use 只设定粒子，归画面，不在这里。

import { t } from '@logic/actors/blobs/i18n';
import type { Doom } from '@logic/actors/hero/HeroDeath';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

export class ToxicGas extends Blob implements Doom {
  protected override evolve(): void {
    super.evolve();

    this.hurt();
    this.neutralize();
  }

  private hurt(): void {
    const levelDamage = 5 + Dungeon.depth * 5;

    // 途中会有角色死掉、掉东西、再放毒气，所以每一格都重新读浓度和角色。
    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      if (at(this.cur, i) > 0) {
        const ch = Actor.findChar(i);
        if (ch !== null) {
          let damage = Math.trunc((ch.HT + levelDamage) / 40);
          if (Random.Int(40) < (ch.HT + levelDamage) % 40) {
            damage += 1;
          }

          ch.damage(damage, this);
        }
      }
    }
  }

  // 和麻痹气抵消。毒气清的是马上要换下去的 cur，浓度其实没少，只有总和减了，和原版一样。
  private neutralize(): void {
    const blob = Dungeon.level.blobOf(ParalyticGas);
    if (blob !== null) {
      const par = blob.cur;

      for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
        const t = at(this.cur, i);
        const p = at(par, i);

        if (p >= t) {
          this.volume -= t;
          this.cur[i] = 0;
        } else {
          blob.volume -= p;
          par[i] = 0;
        }
      }
    }
  }

  override tileDesc(): string {
    return t('ToxicGas.tileDesc');
  }

  onDeath(): void {
    Badges.validateDeathFromGas();

    Dungeon.fail(Utils.format(ResultDescriptions.GAS, Dungeon.depth));
    GLog.n(() => t('ToxicGas.died'));
  }
}
