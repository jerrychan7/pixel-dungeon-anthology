// 对应 [WandOfDisintegration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfDisintegration.java#WandOfDisintegration,onZap,distance,fx,desc)。

import type { Char } from '@logic/actors/Char';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Actor } from '@logic/actors/Actor';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';

export class WandOfDisintegration extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Disintegration';
    this.hitChars = false;
  }

  protected override onZap(_cell: number): void {
    let terrainAffected = false;

    const level = this.power();

    const maxDistance = this.distance();
    Ballistica.distance = Math.min(Ballistica.distance, maxDistance);

    const chars: Char[] = [];

    for (let i = 1; i < Ballistica.distance; i++) {
      const c = at(Ballistica.trace, i);

      const ch = Actor.findChar(c);
      if (ch !== null) {
        chars.push(ch);
      }

      const terr = at(Dungeon.level.map, c);
      if (terr === Terrain.DOOR || terr === Terrain.SIGN) {
        Dungeon.level.destroy(c);
        GameScene.updateMap(c);
        terrainAffected = true;
      } else if (terr === Terrain.HIGH_GRASS) {
        Dungeon.level.set(c, Terrain.GRASS);
        GameScene.updateMap(c);
        terrainAffected = true;
      }

      notify({
        kind: 'particles',
        at: { cell: c, part: 'center' },
        name: 'purpleBurst',
        count: { min: 1, max: 2 },
        interval: 0,
      });
    }

    if (terrainAffected) {
      Dungeon.observe();
    }

    const lvl = level + chars.length;
    const dmgMin = lvl;
    const dmgMax = 8 + Math.trunc((lvl * lvl) / 3);
    for (const ch of chars) {
      ch.damage(Random.NormalIntRange(dmgMin, dmgMax), this);
      ch.sprite.burst('purpleBurst', { min: 1, max: 2 }, 'center');
      ch.sprite.flash();
    }
  }

  // 用的是法杖自己的等级，力量之戒不加射程。
  private distance(): number {
    return this.level() + 4;
  }

  // 不等射线放完，马上执行后面的规则。
  protected override fx(_cell: number, callback: () => void): void {
    const last = at(Ballistica.trace, Math.min(Ballistica.distance, this.distance()) - 1);
    Item.curUser.sprite.deathRay(last);
    callback();
  }

  override desc(): string {
    return (
      'This wand emits a beam of destructive energy, which pierces all creatures in its way. ' +
      'The more targets it hits, the more damage it inflicts to each of them.'
    );
  }
}
