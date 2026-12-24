// 对应 [WandOfFirebolt.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#WandOfFirebolt,onZap,fx,desc)。
// 1.9.2a 的改动见 [WandOfFirebolt.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfFirebolt.java#onZap)。

import { killedByWand } from '@logic/result-cause';
import { Assets } from '@content/Assets';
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
import { at } from '@shared/at';
import { t } from '@logic/items/wands/i18n';

const NAME = () => t('WandOfFirebolt.name');

export class WandOfFirebolt extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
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
      // 降级过的法杖威力是负数，乘方得 NaN；Java 把 NaN 取整得 0。
      const bonus = Math.trunc(2 * Math.pow(level, 1.5)) || 0;
      ch.damage(Random.Int(1, 6 + bonus), this);
      Buff.affect(ch, Burning).reignite(ch);

      ch.sprite.burst('flame', 5);

      if (ch === Item.curUser && !ch.isAlive()) {
        Dungeon.fail(killedByWand(this, Dungeon.depth));
        GLog.n(() => t('WandOfFirebolt.killed'));
      }
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'fire', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfFirebolt.info');
  }
}
