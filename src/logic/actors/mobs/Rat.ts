// 对应 [Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#Rat,damageRoll,attackSkill,dr,die,description)。

import { t } from '@logic/actors/mobs/i18n';
import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf } from '@logic/classes';
import { Random } from '@logic/outside';

const NAME = () => t('Rat.name');

export class Rat extends Mob {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'RatSprite';

    this.HP = this.HT = 8;
    this.defenseSkillValue = 3;

    this.maxLvl = 5;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(1, 5);
  }

  override attackSkill(_target: Char | null): number {
    return 8;
  }

  override dr(): number {
    return 1;
  }

  override die(cause: object | null): void {
    classOf('GhostQuest').processSewersKill(this.pos);

    super.die(cause);
  }

  override description(): string {
    return t('Rat.desc');
  }
}
