// 对应 [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#WandOfFirebolt,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { GameScene } from '@logic/GameScene';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { Utils } from '@shared/Utils';
import { at } from '@shared/at';

export class WandOfFirebolt extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Firebolt';
  }

  protected override onZap(cell: number): void {
    const level = this.power();

    for (let i = 1; i < Ballistica.distance - 1; i++) {
      const c = at(Ballistica.trace, i);
      if (at(LevelGrid.flamable, c)) {
        GameScene.addBlob(Blob.seed(c, 1, Fire));
      }
    }

    GameScene.addBlob(Blob.seed(cell, 1, Fire));

    const ch = Actor.findChar(cell);
    if (ch !== null) {
      ch.damage(Random.Int(1, 8 + level * level), this);
      Buff.affect(ch, Burning).reignite(ch);

      ch.sprite.burst('flame', 5);

      if (ch === Item.curUser && !ch.isAlive()) {
        Dungeon.fail(Utils.format(ResultDescriptions.WAND, this.nameValue, Dungeon.depth));
        GLog.n('You killed yourself with your own Wand of Firebolt...');
      }
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'fire', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'This wand unleashes bursts of magical fire. It will ignite ' +
      'flammable terrain, and will damage and burn a creature it hits.'
    );
  }
}
