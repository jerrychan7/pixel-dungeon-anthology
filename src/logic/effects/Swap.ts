// 对应 [Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap,ch1,ch2,eff1,eff2,delay,act,finish)。
// 两个角色交换位置：两边都滑到以后才真正换位、踩格子、更新视野。滑动时每一帧的位置由画面算。

import type { Char } from '@logic/actors/Char';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';

function pressCell(ch: Char): void {
  if (ch.flying) {
    return;
  }
  if (ch.isMob()) {
    Dungeon.level.mobPress(ch);
  } else {
    Dungeon.level.press(ch.pos, ch);
  }
}

export class Swap extends Actor {
  private readonly ch1: Char;
  private readonly ch2: Char;

  // 还没有滑到的有几个，代替原版的 eff1、eff2。
  private sliding = 2;

  // 造的时候就开始滑动，不等轮到自己行动。
  constructor(ch1: Char, ch2: Char) {
    super();
    this.ch1 = ch1;
    this.ch2 = ch2;

    const delay = LevelGrid.distance(ch1.pos, ch2.pos) * 0.1;
    const arrived = (): void => {
      this.finish();
    };
    ch1.sprite.slide(ch1.pos, ch2.pos, delay, arrived);
    ch2.sprite.slide(ch2.pos, ch1.pos, delay, arrived);
    notify({ kind: 'sound', name: Assets.SND_TELEPORT });
  }

  override act(): boolean {
    return false;
  }

  private finish(): void {
    this.sliding -= 1;
    if (this.sliding > 0) {
      return;
    }

    Actor.remove(this);
    this.next();

    const { ch1, ch2 } = this;
    const pos = ch1.pos;
    ch1.pos = ch2.pos;
    ch2.pos = pos;

    pressCell(ch1);
    pressCell(ch2);

    if (ch1 === Dungeon.hero || ch2 === Dungeon.hero) {
      Dungeon.observe();
    }
  }
}
