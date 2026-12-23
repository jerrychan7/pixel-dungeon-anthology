// 对应 [Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#Barkskin,level:24-24,act,level:44-46,level:48-52,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { BuffIcon } from '@content/BuffIcon';

export class Barkskin extends Buff {
  // 和原版一样不存，读档后第一次行动就消失。
  private levelValue = 0;

  override act(): boolean {
    if (this.target.isAlive()) {
      this.spend(Actor.TICK);
      this.levelValue -= 1;
      if (this.levelValue <= 0) {
        this.detach();
      }
    } else {
      this.detach();
    }

    return true;
  }

  level(): number {
    return this.levelValue;
  }

  // 原版的 level(int)，只会提高，不会降低。
  raiseLevel(value: number): void {
    if (this.levelValue < value) {
      this.levelValue = value;
    }
  }

  override icon(): number {
    return BuffIcon.BARKSKIN;
  }

  override toString(): string {
    return t('Barkskin.name');
  }
}
