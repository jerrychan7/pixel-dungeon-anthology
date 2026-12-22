// 对应 [IceBlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java)。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Gizmo } from '@render/noosa/Gizmo';
import type { Visual } from '@render/noosa/Visual';
import { playSound } from '@render/sound';
import { present } from '@shared/at';
import { Splash } from './Splash';

export class IceBlock extends Gizmo {
  private phase = 0;

  private readonly target: Visual;

  constructor(target: Visual) {
    super();
    this.target = target;
  }

  override update(): void {
    super.update();

    this.phase += Game.elapsed * 2;
    this.target.tint(0.83, 1.17, 1.33, this.phase < 1 ? this.phase * 0.6 : 0.6);
  }

  melt(): void {
    this.target.resetColor();
    this.killAndErase();

    if (this.visible) {
      Splash.at(this.target.center(), 0xffb2d6ff, 5);
      playSound(Assets.SND_SHATTER);
    }
  }

  static freeze(sprite: Visual): IceBlock {
    const iceBlock = new IceBlock(sprite);
    present(sprite.parent, '冰冻的精灵要在层里').add(iceBlock);

    return iceBlock;
  }
}
