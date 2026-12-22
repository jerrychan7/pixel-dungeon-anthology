// 对应 [Shielded.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shielded.java#Shielded,dr,defenseVerb,die)。

import { Brute } from '@logic/actors/mobs/Brute';
import { Badges } from '@logic/Badges';

export class Shielded extends Brute {
  constructor() {
    super();
    this.name = 'shielded brute';
    this.spriteId = 'ShieldedSprite';

    this.defenseSkillValue = 20;
  }

  override dr(): number {
    return 10;
  }

  override defenseVerb(): string {
    return 'blocked';
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }
}
