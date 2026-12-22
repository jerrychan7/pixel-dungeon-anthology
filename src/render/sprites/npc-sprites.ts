// 对应 [BlacksmithSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/BlacksmithSprite.java)。
// 对应 [GhostSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/GhostSprite.java)。
// 对应 [ImpSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ImpSprite.java)。
// 对应 [MirrorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MirrorSprite.java)。
// 对应 [ShopkeeperSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ShopkeeperSprite.java)。
// 对应 [WandmakerSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/WandmakerSprite.java)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { Imp } from '@logic/actors/mobs/npcs/Imp';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { Halo } from '@render/effects/Halo';
import { ElmoParticle } from '@render/effects/particles/ElmoParticle';
import { ShaftParticle } from '@render/effects/particles/ShaftParticle';
import { Speck } from '@render/effects/Speck';
import { Animation } from '@render/noosa/MovieClip';
import { Emitter } from '@render/noosa/particles/Emitter';
import { PixelParticle } from '@render/noosa/particles/PixelParticle';
import { TextureFilm } from '@render/noosa/TextureFilm';
import type { Renderer } from '@render/Renderer';
import { playSound } from '@render/sound';
import { present } from '@shared/at';
import type { ViewChar } from './CharSprite';
import { heroFilm } from './HeroSprite';
import { TableSprite } from './mob-sprites';
import { MobSprite } from './MobSprite';

export class BlacksmithSprite extends TableSprite {
  private forgeEmitter: Emitter | null = null;

  constructor() {
    super('BlacksmithSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);

    const emitter = new Emitter();
    emitter.autoKill = false;
    emitter.pos(this.x + 7, this.y + 12);
    present(this.parent, '精灵所在的层').add(emitter);
    this.forgeEmitter = emitter;
  }

  override update(): void {
    super.update();
    if (this.forgeEmitter !== null) {
      this.forgeEmitter.visible = this.visible;
    }
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);

    if (this.visible && this.forgeEmitter !== null && anim === this.idleAnim) {
      this.forgeEmitter.burst(Speck.factory(Speck.FORGE), 3);
      const volume = 0.2 / LevelGrid.distance(this.pos, present(Dungeon.hero, '英雄').pos);
      playSound(Assets.SND_EVOKE, volume, volume, 0.8);
    }
  }
}

export class GhostSprite extends TableSprite {
  constructor() {
    super('GhostSprite');
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }

  override die(): void {
    super.die();
    this.emitter().start(ShaftParticle.FACTORY, 0.3, 4);
    this.emitter().start(Speck.factory(Speck.LIGHT), 0.2, 3);
  }
}

export class ImpSprite extends TableSprite {
  constructor() {
    super('ImpSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);

    // 店里的小恶魔不透明。
    if (ch instanceof Imp) {
      this.alpha(0.4);
    }
  }

  override onAnimComplete(anim: Animation): void {
    if (anim === this.dieAnim) {
      this.emitter().burst(Speck.factory(Speck.WOOL), 15);
      this.killAndErase();
    } else {
      super.onAnimComplete(anim);
    }
  }
}

export class ShopkeeperSprite extends TableSprite {
  private coin: PixelParticle | null = null;

  constructor() {
    super('ShopkeeperSprite');
  }

  override onAnimComplete(anim: Animation): void {
    super.onAnimComplete(anim);

    if (this.visible && anim === this.idleAnim) {
      if (this.coin === null) {
        this.coin = present(this.parent, '精灵所在的层').add(new PixelParticle());
      }
      this.coin.resetPixel(this.x + (this.flipHorizontal ? 0 : 13), this.y + 7, 0xffff00, 1, 0.5);
      this.coin.speed.y = -40;
      this.coin.acc.y = 160;
    }
  }
}

export class WandmakerSprite extends TableSprite {
  private shield: Shield | null = null;

  constructor() {
    super('WandmakerSprite');
  }

  override link(ch: ViewChar): void {
    super.link(ch);

    this.shield ??= present(this.parent, '精灵所在的层').add(new Shield(this));
  }

  override die(): void {
    super.die();

    this.shield?.putOut();
    this.emitter().start(ElmoParticle.FACTORY, 0.03, 60);

    if (this.visible) {
      playSound(Assets.SND_BURNING);
    }
  }
}

class Shield extends Halo {
  private phase = 1;

  constructor(private readonly owner: WandmakerSprite) {
    super(14, 0xbbaacc, 1);

    this.am = -1;
    this.aa = 1;
  }

  override update(): void {
    super.update();

    if (this.phase < 1) {
      if ((this.phase -= Game.elapsed) <= 0) {
        this.killAndErase();
      } else {
        this.scale.set(((2 - this.phase) * this.haloRadius) / Halo.RADIUS);
        this.am = -this.phase;
        this.aa = this.phase;
      }
    }

    this.visible = this.owner.visible;
    if (this.visible) {
      const p = this.owner.center();
      this.pointAt(p.x, p.y);
    }
  }

  override draw(renderer: Renderer): void {
    renderer.setBlend('add');
    super.draw(renderer);
    renderer.setBlend('normal');
  }

  putOut(): void {
    this.phase = 0.999;
  }
}

export class MirrorSprite extends MobSprite {
  constructor(spritesheet: string) {
    super();

    this.setTexture(spritesheet);
    this.updateArmor(0);
  }

  override link(ch: ViewChar & { readonly tier?: number }): void {
    super.link(ch);
    this.updateArmor(present(ch.tier, '镜像的护甲等级'));
  }

  updateArmor(tier: number): void {
    const film: TextureFilm = heroFilm(tier);

    this.idleAnim = new Animation(1, true).setFrames(film, 0, 0, 0, 1, 0, 0, 1, 1);
    this.runAnim = new Animation(20, true).setFrames(film, 2, 3, 4, 5, 6, 7);
    this.dieAnim = new Animation(20, false).setFrames(film, 0);
    this.attackAnim = new Animation(15, false).setFrames(film, 13, 14, 15, 0);

    this.idle();
  }
}
