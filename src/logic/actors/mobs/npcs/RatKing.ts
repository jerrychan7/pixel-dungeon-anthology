// 对应 [RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#RatKing,defenseSkill,speed,chooseEnemy,damage,add,reset,interact,description)。

import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';

export class RatKing extends NPC {
  constructor() {
    super();
    this.name = 'rat king';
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
      this.yell("I'm not sleeping!");
      this.state = this.WANDERING;
    } else {
      this.yell("What is it? I have no time for this nonsense. My kingdom won't rule itself!");
    }
  }

  override description(): string {
    return (
      'This rat is a little bigger than a regular marsupial rat ' +
      "and it's wearing a tiny crown on its head."
    );
  }
}
