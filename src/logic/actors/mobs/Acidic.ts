// 对应 [Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#Acidic,defenseProc,die)。

import { t } from '@logic/actors/mobs/i18n';
import type { Char } from '@logic/actors/Char';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Badges } from '@logic/Badges';
import { Random } from '@logic/outside';

const NAME = () => t('Acidic.name');

export class Acidic extends Scorpio {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'AcidicSprite';
  }

  override defenseProc(enemy: Char, damage: number): number {
    const dmg = Random.IntRange(0, damage);
    if (dmg > 0) {
      enemy.damage(dmg, this);
    }

    return super.defenseProc(enemy, damage);
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }
}
