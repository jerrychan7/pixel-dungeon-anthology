// 对应 [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/Fire.java#Fire,evolve,burn,seed,tileDesc)。
// 原版的 use 归画面。

import { t } from '@logic/actors/blobs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { at, setAt } from '@shared/at';

function burn(pos: number): void {
  const ch = Actor.findChar(pos);
  if (ch !== null) {
    Buff.affect(ch, Burning).reignite(ch);
  }

  Dungeon.level.heaps.get(pos)?.burn();
}

// 地上烧着的火。
export class Fire extends Blob {
  protected override evolve(): void {
    const { WIDTH, LENGTH } = LevelGrid;
    const { cur, off } = this;

    // 和扩散的范围不同：中间各行最左、最右的格子也算。
    const from = WIDTH + 1;
    const to = LENGTH - WIDTH - 1;

    let observe = false;

    for (let pos = from; pos < to; pos += 1) {
      let fire = 0;

      if (at(cur, pos) > 0) {
        burn(pos);

        fire = at(cur, pos) - 1;
        // 每次现读 flamable：烧毁地形会当场改它。
        if (fire <= 0 && at(LevelGrid.flamable, pos)) {
          const oldTile = at(Dungeon.level.map, pos);
          Dungeon.level.destroy(pos);

          observe = true;
          GameScene.updateMap(pos);
          if (at(Dungeon.visible, pos)) {
            GameScene.discoverTile(pos, oldTile);
          }
        }
      } else if (
        at(LevelGrid.flamable, pos) &&
        (at(cur, pos - 1) > 0 ||
          at(cur, pos + 1) > 0 ||
          at(cur, pos - WIDTH) > 0 ||
          at(cur, pos + WIDTH) > 0)
      ) {
        fire = 4;
        burn(pos);
      }

      off[pos] = fire;
      this.volume += fire;
    }

    if (observe) {
      Dungeon.observe();
    }
  }

  // 已经在烧的格子不变。
  override seed(cell: number, amount: number): void {
    if (at(this.cur, cell) === 0) {
      this.volume += amount;
      setAt(this.cur, cell, amount);
    }
  }

  override tileDesc(): string {
    return t('Fire.tileDesc');
  }
}
