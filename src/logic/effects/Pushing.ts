// 对应 [Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing,sprite,from,to,effect,act,DELAY,update)。
// 把一个角色从 from 推到 to 的动画。位置由调用方事先改好，这里只让世界停到动画放完。
// 滑动时每一帧的位置由画面算。
// 1.9.2a 的改动见 [Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#sprite,act,effect,delay)。

import type { Char } from '@logic/actors/Char';
import type { CharSprite } from '@logic/actors/CharSprite';
import { Actor } from '@logic/actors/Actor';

const DELAY = 0.15;

export class Pushing extends Actor {
  // 造的时候就取，这时还没有登场的，以后登场了也不放动画，和原版一样。
  protected readonly sprite: CharSprite | null;
  private readonly from: number;
  private readonly to: number;

  private started = false;

  constructor(ch: Char, from: number, to: number) {
    super();
    this.sprite = ch.spriteOrNull;
    this.from = from;
    this.to = to;
  }

  override act(): boolean {
    if (this.sprite === null || !this.sprite.hasParent) {
      Actor.remove(this);
      return true;
    }

    if (!this.started) {
      this.started = true;
      this.effect(this.sprite);
    }
    return false;
  }

  // 开始放动画。子类覆盖它，在开始时多做别的事。
  protected effect(sprite: CharSprite): void {
    this.slide(sprite, false);
  }

  // fadesIn 是真时，滑动的同时从透明渐渐显出来。
  protected slide(sprite: CharSprite, fadesIn: boolean): void {
    sprite.slide(
      this.from,
      this.to,
      DELAY,
      () => {
        Actor.remove(this);
        this.next();
      },
      fadesIn,
    );
  }
}
