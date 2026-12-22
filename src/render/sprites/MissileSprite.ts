// 对应 [MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java)。
// 原版两个 reset 合成一个，叫 fly，参数是物品的外观，没有物品时传 null（用图 0）。回调是函数。

import type { ItemLook } from '@logic/GameEvent';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { PosTweener } from '@render/noosa/tweeners/PosTweener';
import type { Tweener, TweenerListener } from '@render/noosa/tweeners/Tweener';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';
import { ItemSprite } from './ItemSprite';

export class MissileSprite extends ItemSprite implements TweenerListener {
  private static readonly SPEED = 240;

  private callback: (() => void) | null = null;

  constructor() {
    super();
    this.originToCenter();
  }

  fly(from: number, to: number, look: ItemLook | null, callback: (() => void) | null): void {
    this.revive();

    const image = look?.image ?? 0;
    this.view(image, look?.glowing ?? null);

    this.callback = callback;
    this.point(DungeonTilemap.tileToWorld(from));
    const dest = DungeonTilemap.tileToWorld(to);

    const d = PointF.diff(dest, this.point());
    this.speed.set(d).normalize().scale(MissileSprite.SPEED);

    if (image === 31 || image === 108 || image === 109 || image === 110) {
      this.angularSpeed = 0;
      this.angle = 135 - (Math.atan2(d.x, d.y) / 3.1415926) * 180;
    } else {
      this.angularSpeed = image === 15 || image === 106 ? 1440 : 720;
    }

    const tweener = new PosTweener(this, dest, d.length() / MissileSprite.SPEED);
    tweener.listener = this;
    present(this.parent, '飞行物所在的层').add(tweener);
  }

  onTweenComplete(_tweener: Tweener): void {
    this.kill();
    this.callback?.();
  }
}
