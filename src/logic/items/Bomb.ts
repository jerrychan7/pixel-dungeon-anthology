// 对应 [Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#Bomb,onThrow,isUpgradable,isIdentified,random,price,info)。

import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

export class Bomb extends Item {
  constructor() {
    super();
    this.nameValue = 'bomb';
    this.imageValue = ItemSpriteSheet.BOMB;
    this.defaultAction = Item.AC_THROW;
    this.stackable = true;
  }

  override onThrow(cell: number): void {
    if (at(LevelGrid.pit, cell)) {
      super.onThrow(cell);
      return;
    }

    notify({ kind: 'sound', name: Assets.SND_BLAST, volume: 2 });

    if (at(Dungeon.visible, cell)) {
      notify({
        kind: 'particles',
        at: { cell, part: 'center' },
        name: 'blast',
        count: 30,
        interval: 0,
      });
    }

    let terrainAffected = false;
    for (const offset of LevelGrid.NEIGHBOURS9) {
      const c = cell + offset;
      if (c < 0 || c >= LevelGrid.LENGTH) {
        continue;
      }
      if (at(Dungeon.visible, c)) {
        notify({
          kind: 'particles',
          at: { cell: c, part: 'area' },
          name: 'smoke',
          count: 4,
          interval: 0,
        });
      }

      if (at(LevelGrid.flamable, c)) {
        Dungeon.level.destroy(c);
        GameScene.updateMap(c);
        terrainAffected = true;
      }

      this.hurt(c);
    }

    if (terrainAffected) {
      Dungeon.observe();
    }
  }

  private hurt(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch === null) {
      return;
    }

    // 左边的随机数先取。防御是 0 时右边不取。
    const dmg = Random.Int(1 + Dungeon.depth, 10 + Dungeon.depth * 2) - Random.Int(ch.dr());
    if (dmg <= 0) {
      return;
    }

    ch.damage(dmg, this);
    if (ch.isAlive()) {
      Buff.prolong(ch, Paralysis, 2);
    } else if (ch === Dungeon.hero) {
      Dungeon.fail(Utils.format(ResultDescriptions.BOMB, Dungeon.depth));
      GLog.n('You killed yourself with a bomb...');
    }
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override random(): this {
    this.quantityValue = Random.IntRange(1, 3);
    return this;
  }

  override price(): number {
    return 10 * this.quantityValue;
  }

  override info(): string {
    return 'This is a relatively small bomb, filled with black powder. Conveniently, its fuse is lit automatically when the bomb is thrown.';
  }
}
