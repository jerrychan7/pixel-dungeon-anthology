// 对应 [Enchanting.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Enchanting.java)。
// 原版记着角色，这里记角色的精灵。原版的字段 phase 在这里叫 stage：父类已经有同名的私有字段。

import type { ItemLook } from '@logic/GameEvent';
import { Game } from '@platform/Game';
import type { Group } from '@render/noosa/Group';
import { ItemSprite } from '@render/sprites/ItemSprite';
import { present } from '@shared/at';
import type { PointF } from '@shared/PointF';

export interface EnchantingTarget {
  readonly visible: boolean;
  readonly y: number;
  readonly parent: Group | null;
  center(): PointF;
}

type Stage = 'fadeIn' | 'static' | 'fadeOut';

export class Enchanting extends ItemSprite {
  private static readonly FADE_IN_TIME = 0.2;
  private static readonly STATIC_TIME = 1.0;
  private static readonly FADE_OUT_TIME = 0.4;

  private static readonly ALPHA = 0.6;

  private readonly glowColor: number;
  private readonly target: EnchantingTarget;

  private stage: Stage = 'fadeIn';
  private duration = Enchanting.FADE_IN_TIME;
  private passed = 0;

  constructor(target: EnchantingTarget, item: ItemLook) {
    super(item.image, null);
    this.originToCenter();

    this.target = target;
    this.glowColor = present(item.glowing, '附魔物品的光').color;
  }

  override update(): void {
    super.update();

    this.x = this.target.center().x - ItemSprite.SIZE / 2;
    this.y = this.target.y - ItemSprite.SIZE;

    const p = this.passed / this.duration;
    switch (this.stage) {
      case 'fadeIn':
        this.alpha(p * Enchanting.ALPHA);
        this.scale.set(p);
        break;
      case 'static':
        this.tint(this.glowColor, p * 0.8);
        break;
      case 'fadeOut':
        this.alpha((1 - p) * Enchanting.ALPHA);
        this.scale.set(1 + p);
        break;
    }

    this.passed += Game.elapsed;
    if (this.passed > this.duration) {
      switch (this.stage) {
        case 'fadeIn':
          this.stage = 'static';
          this.duration = Enchanting.STATIC_TIME;
          break;
        case 'static':
          this.stage = 'fadeOut';
          this.duration = Enchanting.FADE_OUT_TIME;
          break;
        case 'fadeOut':
          this.kill();
          break;
      }

      this.passed = 0;
    }
  }

  static show(target: EnchantingTarget, item: ItemLook): void {
    if (!target.visible) {
      return;
    }

    present(target.parent, '角色精灵所在的层').add(new Enchanting(target, item));
  }
}
