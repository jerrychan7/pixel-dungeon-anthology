// 对应 [CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#CharSprite,State,JumpTweener,DEFAULT,POSITIVE,NEGATIVE,WARNING,NEUTRAL,MOVE_INTERVAL,FLASH_INTERVAL,link,worldToCamera,place,showStatus,idle,move,interruptMotion,attack,operate,zap,turnTo,jump,die,emitter,centerEmitter,bottomEmitter,burst,bloodBurstA,blood,flash,add,remove,update,showSleep,hideSleep,showAlert,hideAlert,kill,onComplete,updateValues,INVISIBLE,BURNING,FROZEN,LEVITATING,PARALYSED,ILLUMINATED,run,animCallback,motion,burning,levitation,iceBlock,halo,emo,jumpTweener,jumpCallback,flashTime,sleeping,ch,isMoving,visual,start,end,height)和 [PotionOfInvisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfInvisibility.java#melt,ALPHA)。
//
// 这是画图的那一半，逻辑的那一半是 src/logic/actors/CharSprite.ts，只发事件。
// 和原版不同的地方：
// - 动作的回调换成等待编号，放完、被顶掉或者精灵移除时调用 GameScene.finish。
//   编号存在哪里见 [精灵和特效的调研](/docs/research/original/sprites-and-effects.md)。
// - move 不调用 onMotionComplete，逻辑自己调用。
// - place 先结束并移除移动补间。
// - 两个监听方法叫 onAnimComplete、onTweenComplete。
// 1.9.2a 的改动见 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#Effect,update)。

import { Assets } from '@content/Assets';
import { STATUS_COLORS } from '@content/interface-values';
import type { CharState, Tone, WaitId } from '@logic/GameEvent';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { DungeonTilemap } from '@render/DungeonTilemap';
import { AlertIcon, EmoIcon, SleepIcon } from '@render/effects/EmoIcon';
import { FloatingText } from '@render/effects/FloatingText';
import { IceBlock } from '@render/effects/IceBlock';
import { Slide } from '@render/effects/Slide';
import { Speck } from '@render/effects/Speck';
import { Splash } from '@render/effects/Splash';
import { TorchHalo } from '@render/effects/TorchHalo';
import { FlameParticle } from '@render/effects/particles/FlameParticle';
import { MovieClip, type Animation, type AnimationListener } from '@render/noosa/MovieClip';
import type { Emitter } from '@render/noosa/particles/Emitter';
import { AlphaTweener } from '@render/noosa/tweeners/AlphaTweener';
import { PosTweener } from '@render/noosa/tweeners/PosTweener';
import { Tweener, type TweenerListener } from '@render/noosa/tweeners/Tweener';
import type { Visual } from '@render/noosa/Visual';
import { renderRandom } from '@render/render-random';
import { GameScene } from '@render/scenes/GameScene';
import { playSound } from '@render/sound';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';

/** 精灵要从角色读的东西，逻辑里的 Char 满足它。 */
export interface ViewChar {
  readonly pos: number;
  readonly HT: number;
  readonly flying: boolean;
  spriteStates(): readonly CharState[];
  /** 只有怪物有这两个，相同表示在睡觉。 */
  readonly state?: unknown;
  readonly SLEEPEING?: unknown;
}

export class CharSprite extends MovieClip implements TweenerListener, AnimationListener {
  static readonly DEFAULT = STATUS_COLORS.default;
  static readonly POSITIVE = STATUS_COLORS.positive;
  static readonly NEGATIVE = STATUS_COLORS.negative;
  static readonly WARNING = STATUS_COLORS.warning;
  static readonly NEUTRAL = STATUS_COLORS.neutral;

  private static readonly MOVE_INTERVAL = 0.1;
  private static readonly FLASH_INTERVAL = 0.05;

  protected idleAnim: Animation | null = null;
  protected runAnim: Animation | null = null;
  protected attackAnim: Animation | null = null;
  protected operateAnim: Animation | null = null;
  protected zapAnim: Animation | null = null;
  protected dieAnim: Animation | null = null;

  /** 和动画记在一起的编号：放完这个动画时交还。 */
  private pendingAct: { readonly anim: Animation; readonly wait: WaitId } | null = null;

  protected motion: PosTweener | null = null;
  private moveWait: WaitId | null = null;
  /** 还在层里走着的移动补间，包括被新的移动顶掉的。 */
  private moveTweens: PosTweener[] = [];

  protected burning: Emitter | null = null;
  protected levitation: Emitter | null = null;

  protected iceBlock: IceBlock | null = null;
  protected halo: TorchHalo | null = null;

  protected emo: EmoIcon | null = null;

  private jumpTweener: Tweener | null = null;
  private jumpWait: WaitId | null = null;

  private sliding: Slide | null = null;
  private slideWait: WaitId | null = null;

  private flashTime = 0;

  protected sleeping = false;

  ch: ViewChar | null = null;

  isMoving = false;

  constructor() {
    super();
    this.listener = this;
  }

  link(ch: ViewChar): void {
    this.ch = ch;

    this.place(ch.pos);
    this.turnTo(ch.pos, renderRandom.Int(LevelGrid.LENGTH));

    for (const state of ch.spriteStates()) {
      this.add(state);
    }
  }

  worldToCamera(cell: number): PointF {
    const csize = DungeonTilemap.SIZE;

    return new PointF(
      ((cell % LevelGrid.WIDTH) + 0.5) * csize - this.width * 0.5,
      (Math.trunc(cell / LevelGrid.WIDTH) + 1.0) * csize - this.height,
    );
  }

  place(cell: number): void {
    this.interruptMotion();
    this.point(this.worldToCamera(cell));
  }

  showStatus(color: number, text: string): void {
    if (this.visible) {
      FloatingText.show(this.x + this.width * 0.5, this.y, text, color, this.ch?.pos);
    }
  }

  static toneColor(tone: Tone): number {
    const colors: Readonly<Record<Tone, number>> = {
      default: CharSprite.DEFAULT,
      positive: CharSprite.POSITIVE,
      negative: CharSprite.NEGATIVE,
      warning: CharSprite.WARNING,
      neutral: CharSprite.NEUTRAL,
    };
    return colors[tone];
  }

  idle(): void {
    this.play(this.idleAnim);
  }

  move(from: number, to: number, wait: WaitId): void {
    // 被顶掉的那次移动马上交还。旧的补间留在层里跑完，它的通知被忽略，和原版一样。
    this.finishMove();

    this.play(this.runAnim);

    this.motion = new PosTweener(this, this.worldToCamera(to), CharSprite.MOVE_INTERVAL);
    this.motion.listener = this;
    present(this.parent, '精灵所在的层').add(this.motion);
    this.moveTweens.push(this.motion);
    this.isMoving = true;
    this.moveWait = wait;

    this.turnTo(from, to);

    this.rippleAt(from);
  }

  /** 结束并移除全部移动补间。被顶掉的那些也要移除，否则闪现以后会被它们拖回去。 */
  interruptMotion(): void {
    for (const tween of this.moveTweens) {
      if (tween !== this.motion) {
        tween.killAndErase();
      }
    }
    this.moveTweens = this.moveTweens.filter((tween) => tween === this.motion);
    if (this.motion !== null) {
      this.onTweenComplete(this.motion);
    }
  }

  attack(cell: number, wait?: WaitId): void {
    this.act(this.attackAnim, cell, wait);
  }

  operate(cell: number, wait?: WaitId): void {
    this.act(this.operateAnim, cell, wait);
  }

  zap(cell: number, wait?: WaitId): void {
    this.act(this.zapAnim, cell, wait);
  }

  // 远程攻击的子类紧接着用 takeActWait 把编号取走，交给飞出去的东西，换动画就不会交还它。
  protected act(anim: Animation | null, cell: number, wait?: WaitId): void {
    this.finishAct();
    if (wait !== undefined) {
      if (anim === null) {
        // 没有要放的动画就没有人会通知，马上交还。
        GameScene.finish(wait);
      } else {
        this.pendingAct = { anim, wait };
      }
    }
    this.turnTo(present(this.ch, '精灵还没有连到角色').pos, cell);
    this.play(anim);
  }

  /** 取走和动画记在一起的编号，以后由调用方交还。 */
  protected takeActWait(): WaitId | null {
    const wait = this.pendingAct?.wait ?? null;
    this.pendingAct = null;
    return wait;
  }

  turnTo(from: number, to: number): void {
    const fx = from % LevelGrid.WIDTH;
    const tx = to % LevelGrid.WIDTH;
    if (tx > fx) {
      this.flipHorizontal = false;
    } else if (tx < fx) {
      this.flipHorizontal = true;
    }
  }

  jump(from: number, to: number, wait: WaitId): void {
    this.finishJump();
    this.jumpWait = wait;

    const distance = LevelGrid.distance(from, to);
    this.jumpTweener = new JumpTweener(this, this.worldToCamera(to), distance * 4, distance * 0.1);
    this.jumpTweener.listener = this;
    present(this.parent, '精灵所在的层').add(this.jumpTweener);

    this.turnTo(from, to);
  }

  /** 被推开、交换位置时的滑动。 */
  slide(from: number, to: number, seconds: number, wait: WaitId, fadesIn = false): void {
    // 旧的滑动要移走，否则两个一起写坐标。它的编号马上交还。
    this.sliding?.killAndErase();
    this.finishSlide();
    this.slideWait = wait;

    const slide = new Slide(this, this.worldToCamera(from), this.worldToCamera(to), seconds, () => {
      if (this.sliding === slide) {
        this.sliding = null;
        this.finishSlide();
      }
    });
    slide.fadesIn = fadesIn;
    this.sliding = slide;
    present(this.parent, '精灵所在的层').add(slide);
  }

  die(): void {
    this.sleeping = false;
    this.finishAll();
    this.play(this.dieAnim);

    this.emo?.killAndErase();
  }

  /** 在整个精灵的范围里发射，跟着精灵走。 */
  emitter(): Emitter {
    const emitter = GameScene.emitter();
    emitter.pos(this);
    return emitter;
  }

  /** 在调用这一刻的中心点发射。 */
  centerEmitter(): Emitter {
    const emitter = GameScene.emitter();
    emitter.pos(this.center());
    return emitter;
  }

  /** 在调用这一刻的底边发射。 */
  bottomEmitter(): Emitter {
    const emitter = GameScene.emitter();
    emitter.pos(this.x, this.y + this.height, this.width, 0);
    return emitter;
  }

  burst(color: number, n: number): void {
    if (this.visible) {
      Splash.at(this.center(), color, n);
    }
  }

  bloodBurstA(from: PointF, damage: number): void {
    if (this.visible) {
      const c = this.center();
      const ht = present(this.ch, '精灵还没有连到角色').HT;
      const n = Math.trunc(Math.min(9 * Math.sqrt(damage / ht), 9));
      Splash.atCone(c, PointF.angle(from, c), 3.1415926 / 2, this.blood(), n);
    }
  }

  blood(): number {
    return 0xffbb0000;
  }

  flash(): void {
    this.ra = this.ba = this.ga = 1;
    this.flashTime = CharSprite.FLASH_INTERVAL;
  }

  add(state: CharState): void {
    switch (state) {
      case 'burning':
        this.burning = this.emitter();
        this.burning.pour(FlameParticle.FACTORY, 0.06);
        if (this.visible) {
          playSound(Assets.SND_BURNING);
        }
        break;
      case 'levitating':
        this.levitation = this.emitter();
        this.levitation.pour(Speck.factory(Speck.JET), 0.02);
        break;
      case 'invisible':
        if (this.parent !== null) {
          this.parent.add(new AlphaTweener(this, 0.4, 0.4));
        } else {
          this.alpha(0.4);
        }
        break;
      case 'paralysed':
        this.paused = true;
        break;
      case 'frozen':
        this.iceBlock = IceBlock.freeze(this);
        this.paused = true;
        break;
      case 'illuminated':
        this.halo = new TorchHalo(this);
        GameScene.effect(this.halo);
        break;
    }
  }

  remove(state: CharState): void {
    switch (state) {
      case 'burning':
        if (this.burning !== null) {
          this.burning.on = false;
          this.burning = null;
        }
        break;
      case 'levitating':
        if (this.levitation !== null) {
          this.levitation.on = false;
          this.levitation = null;
        }
        break;
      case 'invisible':
        this.alpha(1);
        break;
      case 'paralysed':
        this.paused = false;
        break;
      case 'frozen':
        if (this.iceBlock !== null) {
          this.iceBlock.melt();
          this.iceBlock = null;
        }
        this.paused = false;
        break;
      case 'illuminated':
        this.halo?.putOut();
        break;
    }
  }

  override update(): void {
    super.update();

    // 暂停的精灵每帧都当作当前动画放完了，出手立刻结算。
    if (this.paused && this.listener !== null && this.curAnim !== null) {
      this.listener.onAnimComplete(this.curAnim);
    }

    if (this.flashTime > 0) {
      this.flashTime -= Game.elapsed;
      if (this.flashTime <= 0) {
        this.resetColor();
      }
    }

    if (this.burning !== null) {
      this.burning.visible = this.visible;
    }
    if (this.levitation !== null) {
      this.levitation.visible = this.visible;
    }
    if (this.iceBlock !== null) {
      this.iceBlock.visible = this.visible;
    }
    if (this.sleeping) {
      this.showSleep();
    } else {
      this.hideSleep();
    }
    if (this.emo !== null) {
      this.emo.visible = this.visible;
    }
  }

  showSleep(): void {
    if (!(this.emo instanceof SleepIcon)) {
      this.emo?.killAndErase();
      this.emo = new SleepIcon(this);
    }
  }

  hideSleep(): void {
    if (this.emo instanceof SleepIcon) {
      this.emo.killAndErase();
      this.emo = null;
    }
  }

  showAlert(): void {
    if (!(this.emo instanceof AlertIcon)) {
      this.emo?.killAndErase();
      this.emo = new AlertIcon(this);
    }
  }

  hideAlert(): void {
    if (this.emo instanceof AlertIcon) {
      this.emo.killAndErase();
      this.emo = null;
    }
  }

  override kill(): void {
    this.finishAll();
    super.kill();

    if (this.emo !== null) {
      this.emo.killAndErase();
      this.emo = null;
    }
  }

  onTweenComplete(tweener: Tweener): void {
    if (tweener === this.jumpTweener) {
      this.rippleAt(present(this.ch, '精灵还没有连到角色').pos);
      this.finishJump();
    } else if (tweener === this.motion) {
      this.isMoving = false;

      this.moveTweens = this.moveTweens.filter((tween) => tween !== this.motion);
      this.motion.killAndErase();
      this.motion = null;
      this.finishMove();
    }
  }

  // 一次更新跨过几帧、或者暂停时会通知好几次，多出来的通知没有编号可交还。
  onAnimComplete(anim: Animation): void {
    if (anim === this.attackAnim || anim === this.operateAnim) {
      this.idle();
    }
    if (this.pendingAct?.anim === anim) {
      this.finishAct();
    }
  }

  private rippleAt(cell: number): void {
    const flying = present(this.ch, '精灵还没有连到角色').flying;
    if (this.visible && LevelGrid.water[cell] === true && !flying) {
      GameScene.ripple(cell);
    }
  }

  private finishAct(): void {
    const wait = this.takeActWait();
    if (wait !== null) {
      GameScene.finish(wait);
    }
  }

  private finishMove(): void {
    const wait = this.moveWait;
    if (wait !== null) {
      this.moveWait = null;
      GameScene.finish(wait);
    }
  }

  private finishJump(): void {
    const wait = this.jumpWait;
    if (wait !== null) {
      this.jumpWait = null;
      GameScene.finish(wait);
    }
  }

  private finishSlide(): void {
    const wait = this.slideWait;
    if (wait !== null) {
      this.slideWait = null;
      GameScene.finish(wait);
    }
  }

  private finishAll(): void {
    this.finishAct();
    this.finishMove();
    this.finishJump();
    this.finishSlide();
  }
}

class JumpTweener extends Tweener {
  private readonly visual: Visual;

  private readonly start: PointF;
  private readonly end: PointF;

  private readonly height: number;

  constructor(visual: Visual, pos: PointF, height: number, time: number) {
    super(visual, time);

    this.visual = visual;
    this.start = visual.point();
    this.end = pos;
    this.height = height;
  }

  protected override updateValues(progress: number): void {
    this.visual.point(
      PointF.inter(this.start, this.end, progress).offset(
        0,
        -this.height * 4 * progress * (1 - progress),
      ),
    );
  }
}
