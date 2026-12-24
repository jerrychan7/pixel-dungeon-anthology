// 对应 [AcidicSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/AcidicSprite.java)。
// 对应 [BurningFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BurningFistSprite.java)。
// 对应 [CursePersonificationSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CursePersonificationSprite.java)。
// 对应 [DM300Sprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/DM300Sprite.java)。
// 对应 [ElementalSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ElementalSprite.java)。
// 对应 [EyeSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/EyeSprite.java)。
// 对应 [FetidRatSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/FetidRatSprite.java)。
// 对应 [GolemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GolemSprite.java)。
// 对应 [GooSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GooSprite.java)。
// 对应 [LarvaSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/LarvaSprite.java)。
// 对应 [MonkSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MonkSprite.java)。
// 对应 [PiranhaSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/PiranhaSprite.java)。
// 对应 [RottingFistSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/RottingFistSprite.java)。
// 对应 [ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java)。
// 对应 [SeniorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SeniorSprite.java)。
// 对应 [ShamanSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShamanSprite.java)。
// 对应 [SheepSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SheepSprite.java)。
// 对应 [SkeletonSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SkeletonSprite.java)。
// 对应 [SuccubusSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/SuccubusSprite.java)。
// 对应 [TenguSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/TenguSprite.java)。
// 对应 [UndeadSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/UndeadSprite.java)。
// 对应 [WarlockSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WarlockSprite.java)。
// 对应 [YogSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/YogSprite.java)。
// 1.9.2a 的改动见 [SheepSprite.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/sprites/SheepSprite.java#SheepSprite,die,update)。

import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Dungeon } from '@logic/Dungeon';
import type { CharState, WaitId } from '@logic/GameEvent';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { CellEmitter } from '@render/effects/CellEmitter';
import { DeathRay } from '@render/effects/DeathRay';
import { Lightning } from '@render/effects/Lightning';
import { MagicMissile } from '@render/effects/MagicMissile';
import { ElmoParticle } from '@render/effects/particles/ElmoParticle';
import { ShadowParticle } from '@render/effects/particles/ShadowParticle';
import { Speck } from '@render/effects/Speck';
import { Splash } from '@render/effects/Splash';
import { Camera } from '@render/noosa/Camera';
import { Animation } from '@render/noosa/MovieClip';
import type { Emitter } from '@render/noosa/particles/Emitter';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';
import { playSound } from '@render/sound';
import { at, present } from '@shared/at';
import { PointF } from '@shared/PointF';
import type { ViewChar } from './CharSprite';
import { particleFactory } from '../effects/particle-factory';
import { MissileSprite } from './MissileSprite';
import {
  parseFrames,
  SPRITE_SPECS,
  type AnimSpec,
  type MobSpriteName,
  type SpriteSpec,
} from './mob-specs';
import { MobSprite } from './MobSprite';

/** 按 mob-specs.ts 里的一项建出来的精灵。 */
export class TableSprite extends MobSprite {
  private readonly bloodColor: number | undefined;

  constructor(name: MobSpriteName) {
    super();

    const spec: SpriteSpec = SPRITE_SPECS[name];
    this.bloodColor = spec.blood;
    this.setTexture(spec.sheet);
    const film = new TextureFilm(this.texture, spec.width, spec.height);
    const make = ([fps, looped, frames]: AnimSpec): Animation =>
      new Animation(fps, looped).setFrames(film, ...parseFrames(frames));

    const idle = make(spec.idle);
    this.idleAnim = idle;
    if (spec.run !== undefined) {
      this.runAnim = spec.run === 'idle' ? idle.clone() : make(spec.run);
    }
    if (spec.attack !== undefined) {
      this.attackAnim = spec.attack === 'idle' ? idle.clone() : make(spec.attack);
    }
    this.dieAnim = make(spec.die);
    if (spec.zap === true) {
      this.zapAnim = present(this.attackAnim, `${name} 的攻击动画`).clone();
    }

    this.play(this.idleAnim);
  }

  override blood(): number {
    return this.bloodColor ?? super.blood();
  }

  protected get pos(): number {
    return present(this.ch, '精灵还没有连到角色').pos;
  }

  /** 向 cell 射出一个飞行物。 */
  protected missile(cell: number, image: number, callback: () => void): void {
    const missile = present(this.parent, '精灵所在的层').recycle(MissileSprite);
    missile.fly(this.pos, cell, { image, glowing: null }, callback);
  }
}

/**
 * 出手动画放完以后才把东西射出去的精灵。射出去之前编号存在这里：
 * 这时死亡、移除或者被新的动作顶掉，马上交还。
 */
export class DelayedShotSprite extends TableSprite {
  private shot: { readonly cell: number; readonly wait: WaitId | null } | null = null;

  protected prepareShot(anim: Animation | null, cell: number, wait?: WaitId): void {
    this.act(anim, cell, wait);
    this.shot = { cell, wait: this.takeActWait() };
  }

  /** 取走要射的目标；没有时返回 null，一次出手只射一次。 */
  protected takeShot(): { cell: number; done: () => void } | null {
    const shot = this.shot;
    if (shot === null) {
      return null;
    }
    this.shot = null;
    const { wait } = shot;
    return {
      cell: shot.cell,
      done: () => {
        if (wait !== null) {
          GameScene.finish(wait);
        }
      },
    };
  }

  protected override act(anim: Animation | null, cell: number, wait?: WaitId): void {
    this.takeShot()?.done();
    super.act(anim, cell, wait);
  }

  override die(): void {
    this.takeShot()?.done();
    super.die();
  }

  override kill(): void {
    this.takeShot()?.done();
    super.kill();
  }
}

export class ScorpioSprite extends DelayedShotSprite {
  constructor(name: MobSpriteName = 'ScorpioSprite') {
    super(name);
  }

  override attack(cell: number, wait?: WaitId): void {
    if (!LevelGrid.adjacent(cell, this.pos)) {
      this.prepareShot(this.zapAnim, cell, wait);
    } else {
      super.attack(cell, wait);
    }
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.zapAnim) {
      this.idle();
      const shot = this.takeShot();
      if (shot !== null) {
        this.missile(shot.cell, ItemSpriteSheet.DART, shot.done);
      }
    } else {
      super.onAnimComplete(anim);
    }
  }
}

export class AcidicSprite extends ScorpioSprite {
  constructor() {
    super('AcidicSprite');
  }
}

export class BurningFistSprite extends DelayedShotSprite {
  constructor() {
    super('BurningFistSprite');
  }

  override attack(cell: number, wait?: WaitId): void {
    this.prepareShot(this.attackAnim, cell, wait);
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.attackAnim) {
      const shot = this.takeShot();
      if (shot !== null) {
        playSound(Assets.SND_ZAP);
        MagicMissile.shadow(present(this.parent, '精灵所在的层'), this.pos, shot.cell, shot.done);
      }
      this.idle();
    } else {
      super.onAnimComplete(anim);
    }
  }
}

export class TenguSprite extends TableSprite {
  private readonly castAnim: Animation;

  constructor() {
    super('TenguSprite');
    this.castAnim = present(this.attackAnim, '天狗的攻击动画').clone();
    // 出场放跑动动画的副本，放完停在最后一帧。
    this.play(present(this.runAnim, '天狗的跑动动画').clone());
  }

  override move(from: number, to: number, wait: WaitId): void {
    this.place(to);

    this.play(this.runAnim);
    this.turnTo(from, to);

    this.isMoving = true;

    if (LevelGrid.water[to] === true) {
      GameScene.ripple(to);
    }

    GameScene.finish(wait);
  }

  override attack(cell: number, wait?: WaitId): void {
    if (!LevelGrid.adjacent(cell, this.pos)) {
      this.act(this.castAnim, cell, wait);
      const taken = this.takeActWait();
      this.missile(cell, ItemSpriteSheet.SHURIKEN, () => {
        if (taken !== null) {
          GameScene.finish(taken);
        }
      });
    } else {
      super.attack(cell, wait);
    }
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.runAnim) {
      this.isMoving = false;
      this.idle();
    } else {
      super.onAnimComplete(anim);
    }
  }
}

export class WarlockSprite extends TableSprite {
  constructor() {
    super('WarlockSprite');
  }

  override zap(cell: number, wait?: WaitId): void {
    this.act(this.zapAnim, cell, wait);
    const taken = this.takeActWait();

    MagicMissile.shadow(present(this.parent, '精灵所在的层'), this.pos, cell, () => {
      if (taken !== null) {
        GameScene.finish(taken);
      }
    });
    playSound(Assets.SND_ZAP);
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.zapAnim) {
      this.idle();
    }
    super.onAnimComplete(anim);
  }
}

export class ShamanSprite extends TableSprite {
  constructor() {
    super('ShamanSprite');
  }

  override zap(cell: number, wait?: WaitId): void {
    this.act(this.zapAnim, cell, wait);
    const taken = this.takeActWait();

    present(this.parent, '精灵所在的层').add(
      new Lightning([this.pos, cell], 2, () => {
        if (taken !== null) {
          GameScene.finish(taken);
        }
      }),
    );
  }
}

export class EyeSprite extends TableSprite {
  private attackPos = 0;

  constructor() {
    super('EyeSprite');
  }

  override attack(cell: number, wait?: WaitId): void {
    this.attackPos = cell;
    super.attack(cell, wait);
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);

    if (anim === this.attackAnim) {
      if (at(Dungeon.visible, this.pos) || at(Dungeon.visible, this.attackPos)) {
        present(this.parent, '精灵所在的层').add(
          new DeathRay(this.center(), DungeonTilemap.tileCenterToWorld(this.attackPos)),
        );
      }
    }
  }
}

/** 出手时按概率改放踢的动画，踢放完当作攻击放完。 */
class KickingSprite extends TableSprite {
  private readonly kickAnim: Animation;

  constructor(
    name: MobSpriteName,
    private readonly chance: number,
    frames: readonly number[],
  ) {
    super(name);
    const film = new TextureFilm(this.texture, 15, 14);
    this.kickAnim = new Animation(10, false).setFrames(film, ...frames);
  }

  override attack(cell: number, wait?: WaitId): void {
    super.attack(cell, wait);
    if (renderRandom.Float() < this.chance) {
      this.play(this.kickAnim);
    }
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim === this.kickAnim ? present(this.attackAnim, '攻击动画') : anim);
  }
}

export class MonkSprite extends KickingSprite {
  constructor() {
    super('MonkSprite', 0.5, [5, 6, 5]);
  }
}

export class SeniorSprite extends KickingSprite {
  constructor() {
    super('SeniorSprite', 0.3, [22, 23, 22]);
  }
}

export class GooParticle extends ShrinkingParticle {
  static readonly FACTORY = particleFactory(GooParticle, (p, x, y) => {
    p.reset(x, y);
  });

  constructor() {
    super();
    this.color(0x000000);
    this.lifespan = 0.3;
    this.acc.set(0, 50);
  }

  reset(x: number, y: number): void {
    this.revive();

    this.x = x;
    this.y = y;

    this.left = this.lifespan;

    this.initialSize = 4;
    this.speed.polar(-renderRandom.Float(PointF.PI), renderRandom.Float(32, 48));
  }

  override update(): void {
    super.update();
    const p = this.left / this.lifespan;
    this.am = p > 0.5 ? (1 - p) * 2 : 1;
  }
}

export class GooSprite extends TableSprite {
  private readonly pumpAnim: Animation;
  private spray?: Emitter | null;

  constructor() {
    super('GooSprite');
    const film = new TextureFilm(this.texture, 20, 14);
    this.pumpAnim = new Animation(20, true).setFrames(film, 0, 1);
  }

  pumpUp(): void {
    this.play(this.pumpAnim);
  }

  // 基类的构造里就会调用到这里，那时本类的字段还没有值。
  override play(anim: Animation | null, force = false): void {
    super.play(anim, force);

    if (anim !== null && anim === this.pumpAnim) {
      this.spray = this.centerEmitter();
      this.spray.pour(GooParticle.FACTORY, 0.04);
    } else if (this.spray) {
      this.spray.on = false;
      this.spray = null;
    }
  }
}

export class RottingFistSprite extends TableSprite {
  private static readonly FALL_SPEED = 64;

  constructor() {
    super('RottingFistSprite');
  }

  override attack(cell: number, wait?: WaitId): void {
    super.attack(cell, wait);

    this.speed.set(0, -RottingFistSprite.FALL_SPEED);
    this.acc.set(0, RottingFistSprite.FALL_SPEED * 4);
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);
    if (anim === this.attackAnim) {
      this.speed.set(0);
      this.acc.set(0);
      this.place(this.pos);

      present(Camera.main, '主镜头').shake(4, 0.2);
    }
  }
}

export class PiranhaSprite extends TableSprite {
  constructor() {
    super('PiranhaSprite');
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);
    if (anim === this.attackAnim) {
      GameScene.ripple(this.pos);
    }
  }
}

export class DM300Sprite extends TableSprite {
  constructor() {
    super('DM300Sprite');
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);
    if (anim === this.dieAnim) {
      this.emitter().burst(Speck.factory(Speck.WOOL), 15);
    }
  }
}

export class GolemSprite extends TableSprite {
  constructor() {
    super('GolemSprite');
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.dieAnim) {
      this.emitter().burst(ElmoParticle.FACTORY, 4);
    }
    super.onAnimComplete(anim);
  }
}

export class ElementalSprite extends TableSprite {
  constructor() {
    super('ElementalSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);
    this.add('burning' satisfies CharState);
  }

  override die(): void {
    super.die();
    this.remove('burning');
  }
}

export class LarvaSprite extends TableSprite {
  constructor() {
    super('LarvaSprite');
  }

  override die(): void {
    Splash.at(this.center(), this.blood(), 10);
    super.die();
  }
}

export class YogSprite extends TableSprite {
  constructor() {
    super('YogSprite');
  }

  override die(): void {
    super.die();
    Splash.at(this.center(), this.blood(), 12);
  }
}

/** 死亡时看得见就喷几块骨头。 */
class BoneSprite extends TableSprite {
  constructor(
    name: MobSpriteName,
    private readonly bones: number,
  ) {
    super(name);
  }

  override die(): void {
    super.die();
    if (at(Dungeon.visible, this.pos)) {
      this.emitter().burst(Speck.factory(Speck.BONE), this.bones);
    }
  }
}

export class SkeletonSprite extends BoneSprite {
  constructor() {
    super('SkeletonSprite', 6);
  }
}

export class UndeadSprite extends BoneSprite {
  constructor() {
    super('UndeadSprite', 3);
  }
}

export class SuccubusSprite extends TableSprite {
  constructor() {
    super('SuccubusSprite');
  }

  override die(): void {
    super.die();
    this.emitter().burst(Speck.factory(Speck.HEART), 6);
    this.emitter().burst(ShadowParticle.UP, 8);
  }
}

export class CursePersonificationSprite extends TableSprite {
  private cloud: Emitter | null = null;

  constructor() {
    super('CursePersonificationSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);

    if (this.cloud === null) {
      this.cloud = this.emitter();
      this.cloud.pour(ShadowParticle.UP, 0.1);
    }
  }

  override update(): void {
    super.update();
    if (this.cloud !== null) {
      this.cloud.visible = this.visible;
    }
  }

  override kill(): void {
    super.kill();
    if (this.cloud !== null) {
      this.cloud.on = false;
    }
  }
}

export class FetidRatSprite extends TableSprite {
  private cloud: Emitter | null = null;

  constructor() {
    super('FetidRatSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);

    if (this.cloud === null) {
      this.cloud = this.emitter();
      this.cloud.pour(Speck.factory(Speck.PARALYSIS), 0.7);
    }
  }

  override update(): void {
    super.update();
    if (this.cloud !== null) {
      this.cloud.visible = this.visible;
    }
  }

  override die(): void {
    super.die();
    if (this.cloud !== null) {
      this.cloud.on = false;
    }
  }
}

export class SheepSprite extends TableSprite {
  constructor() {
    super('SheepSprite');
    this.curFrame = renderRandom.Int(present(this.curAnim, '待机动画').frames.length);
  }

  override die(): void {
    if (this.visible) {
      CellEmitter.get(present(this.ch, '精灵还没有连到角色').pos).burst(
        Speck.factory(Speck.WOOL),
        4,
      );
    }
    super.die();
  }

  // 总是面朝英雄。
  override update(): void {
    if (this.ch !== null) {
      this.turnTo(this.ch.pos, present(Dungeon.hero, '英雄').pos);
    }
    super.update();
  }
}
