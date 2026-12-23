// 对应 [Shielded.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shielded.java#Shielded,dr,defenseVerb,die)。

import { t } from '@logic/actors/mobs/i18n';
import { Brute } from '@logic/actors/mobs/Brute';
import { Badges } from '@logic/Badges';

const NAME = () => t('Shielded.name');

export class Shielded extends Brute {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'ShieldedSprite';

    this.defenseSkillValue = 20;
  }

  override dr(): number {
    return 10;
  }

  override defenseVerb(): string {
    return t('Shielded.defenseVerb');
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }
}
