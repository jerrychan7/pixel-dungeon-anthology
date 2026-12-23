// 对应 [Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#Light,DURATION,DISTANCE,attachTo,detach,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';
import { BuffIcon } from '@content/BuffIcon';

export class Light extends FlavourBuff {
  static readonly DURATION = 250;
  static readonly DISTANCE = 4;

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      // 读存档时还没有关卡，视野由 switchLevel 重新算。
      const level = Dungeon.levelOrNull;
      if (level !== null) {
        target.viewDistance = Math.max(level.viewDistance, Light.DISTANCE);
        Dungeon.observe();
      }
      return true;
    }
    return false;
  }

  override detach(): void {
    this.target.viewDistance = Dungeon.level.viewDistance;
    Dungeon.observe();
    super.detach();
  }

  override icon(): number {
    return BuffIcon.LIGHT;
  }

  override toString(): string {
    return t('Light.name');
  }
}
