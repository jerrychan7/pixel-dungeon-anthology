// 对应 [PotionOfPurity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfPurity.java#PotionOfPurity,TXT_FRESHNESS,TXT_NO_SMELL,DISTANCE,shatter,apply,desc,price)。

import type { Blob } from '@logic/actors/blobs/Blob';
import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Potion } from '@logic/items/potions/Potion';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { at } from '@shared/at';
import { BArray } from '@shared/BArray';

const TXT_FRESHNESS = 'You feel uncommon freshness in the air.';
const TXT_NO_SMELL = "You've stopped sensing any smells!";

const DISTANCE = 2;

export class PotionOfPurity extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Purification';
  }

  override shatter(cell: number): void {
    PathFinder.buildDistanceMap(cell, BArray.not(LevelGrid.losBlocking, null), DISTANCE);

    const procd = PotionOfPurity.clearGases();

    const heroAffected = at(PathFinder.distance, Dungeon.hero.pos) < PathFinder.UNREACHABLE;

    if (procd) {
      if (at(Dungeon.visible, cell)) {
        this.splash(cell);
        notify({ kind: 'sound', name: Assets.SND_SHATTER });
      }

      this.setKnown();

      if (heroAffected) {
        GLog.p(TXT_FRESHNESS);
      }
    } else {
      super.shatter(cell);

      if (heroAffected) {
        GLog.i(TXT_FRESHNESS);
        this.setKnown();
      }
    }
  }

  // 从 shatter 里抽出来的：清掉算好的范围里的毒气和麻痹气，返回有没有清掉过。
  private static clearGases(): boolean {
    let procd = false;

    for (const blob of [Dungeon.level.blobOf(ToxicGas), Dungeon.level.blobOf(ParalyticGas)]) {
      if (blob === null) {
        continue;
      }

      for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
        if (at(PathFinder.distance, i) < PathFinder.UNREACHABLE && at(blob.cur, i) > 0) {
          PotionOfPurity.clearCell(blob, i);
          procd = true;
        }
      }
    }

    return procd;
  }

  private static clearCell(blob: Blob, cell: number): void {
    blob.volume -= at(blob.cur, cell);
    blob.cur[cell] = 0;

    if (at(Dungeon.visible, cell)) {
      notify({
        kind: 'particles',
        at: { cell, part: 'area' },
        name: 'discover',
        count: 1,
        interval: 0,
      });
    }
  }

  protected override apply(hero: Hero): void {
    GLog.w(TXT_NO_SMELL);
    Buff.prolong(hero, GasesImmunity, GasesImmunity.DURATION);
    this.setKnown();
  }

  override desc(): string {
    return (
      'This reagent will quickly neutralize all harmful gases in the area of effect. ' +
      'Drinking it will give you a temporary immunity to such gases.'
    );
  }

  override price(): number {
    return this.isKnown() ? 50 * this.quantityValue : super.price();
  }
}
