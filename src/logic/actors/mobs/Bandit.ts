// 对应 [Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#Bandit,steal,die)。
// 原版重新声明的字段 item 没有代码读写，不移植：在这里重新声明会盖掉父类的值。

import { t } from '@logic/actors/mobs/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Thief } from '@logic/actors/mobs/Thief';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Random } from '@logic/outside';

const NAME = () => t('Bandit.name');

export class Bandit extends Thief {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'BanditSprite';
  }

  protected override steal(hero: Hero): boolean {
    if (super.steal(hero)) {
      Buff.prolong(hero, Blindness, Random.Int(5, 12));
      Dungeon.observe();

      return true;
    }
    return false;
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }
}
