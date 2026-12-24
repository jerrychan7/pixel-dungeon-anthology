// 对应 [RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#RatKing,defenseSkill,speed,chooseEnemy,damage,add,reset,interact,description)。

import { t } from '@logic/actors/mobs/npcs/i18n';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';

const NAME = () => t('RatKing.name');

export class RatKing extends NPC {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'RatKingSprite';

    this.state = this.SLEEPEING;
  }

  override defenseSkill(_enemy: Char): number {
    return 1000;
  }

  // 固定的速度，不受减速影响。
  override speed(): number {
    return 2;
  }

  protected override chooseEnemy(): Char | null {
    return null;
  }

  override damage(_dmg: number, _src: object): void {
    // 不受伤。
  }

  override add(_buff: Buff): void {
    // 加不上状态。
  }

  override reset(): boolean {
    return true;
  }

  override interact(): void {
    this.sprite.turnTo(this.pos, Dungeon.hero.pos);
    if (this.state === this.SLEEPEING) {
      this.notice();
      this.yell(() => t('RatKing.notSleeping'));
      this.state = this.WANDERING;
    } else {
      this.yell(() => t('RatKing.nonsense'));
    }
  }

  override description(): string {
    return t('RatKing.desc');
  }
}
