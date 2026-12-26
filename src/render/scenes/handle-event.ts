// 把一条事件交给画面里的对象，见 [每种事件由谁处理](/docs/research/original/game-scene.md#每种事件由谁处理)。
// 原版没有事件，这些是各处规则代码直接对精灵和特效做的调用，全新编写。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#addDiscardedSprite)。

import { Dungeon } from '@logic/Dungeon';
import type { Amount, GameEvent, ParticleName, Place, WaitId } from '@logic/GameEvent';
import { present } from '@shared/at';
import type { PointF } from '@shared/PointF';
import { DungeonTilemap } from '../DungeonTilemap';
import { CellEmitter } from '../effects/CellEmitter';
import { CheckedCell } from '../effects/CheckedCell';
import { DeathRay } from '../effects/DeathRay';
import { Degradation } from '../effects/Degradation';
import { Enchanting } from '../effects/Enchanting';
import { Flare } from '../effects/Flare';
import { Identification } from '../effects/Identification';
import { Lightning } from '../effects/Lightning';
import { MagicMissile } from '../effects/MagicMissile';
import { BlastParticle } from '../effects/particles/BlastParticle';
import { EarthParticle } from '../effects/particles/EarthParticle';
import { ElmoParticle } from '../effects/particles/ElmoParticle';
import { EnergyParticle } from '../effects/particles/EnergyParticle';
import { FlameParticle } from '../effects/particles/FlameParticle';
import { LeafParticle } from '../effects/particles/LeafParticle';
import { PoisonParticle } from '../effects/particles/PoisonParticle';
import { PurpleParticle } from '../effects/particles/PurpleParticle';
import { SacrificialParticle } from '../effects/particles/SacrificialParticle';
import { ShadowParticle } from '../effects/particles/ShadowParticle';
import { ShaftParticle } from '../effects/particles/ShaftParticle';
import { SmokeParticle } from '../effects/particles/SmokeParticle';
import { SnowParticle } from '../effects/particles/SnowParticle';
import { SparkParticle } from '../effects/particles/SparkParticle';
import { WrathParticle } from '../effects/particles/WrathParticle';
import { Speck } from '../effects/Speck';
import { SpellSprite } from '../effects/SpellSprite';
import { Splash } from '../effects/Splash';
import { Wound } from '../effects/Wound';
import { Camera } from '../noosa/Camera';
import type { Group } from '../noosa/Group';
import type { Emitter, EmitterFactory } from '../noosa/particles/Emitter';
import { AlphaTweener } from '../noosa/tweeners/AlphaTweener';
import { renderRandom } from '../render-random';
import { CharSprite } from '../sprites/CharSprite';
import { DiscardedItemSprite } from '../sprites/DiscardedItemSprite';
import { HeroSprite } from '../sprites/HeroSprite';
import { ItemSprite } from '../sprites/ItemSprite';
import { MissileSprite } from '../sprites/MissileSprite';
import { GooSprite } from '../sprites/mob-sprites';
import { MobSprite } from '../sprites/MobSprite';
import { MirrorSprite } from '../sprites/npc-sprites';
import { PlantSprite } from '../sprites/PlantSprite';
import type { Bitmap } from '../textures/Bitmap';
import { visibleNow, type CharEntry, type SpriteRegistry } from './sprite-registry';

/** 处理事件要用的画面对象。 */
export interface EventTarget {
  readonly registry: SpriteRegistry;
  readonly mobs: Group;
  readonly heaps: Group;
  readonly plants: Group;
  readonly effects: Group;
  readonly gases: Group;
  /** 物品图的像素，打碎药水时从里面取颜色。 */
  itemsBitmap(): Bitmap;
  finish(wait: WaitId): void;
  addCharFromEvent(event: Extract<GameEvent, { readonly kind: 'charAdded' }>): void;
  addBlob(id: string): void;
  markTiles(cell: number | undefined): void;
  discoverTile(cell: number, oldTile: number): void;
  observe(): void;
  ripple(cell: number): void;
  flash(color: number): void;
  setHealthTarget(entry: CharEntry | null): void;
  aim(slot: 1 | 2, entry: CharEntry | null): void;
}

const speck = (type: number) => (): EmitterFactory => Speck.factory(type);

const PARTICLES: Readonly<Record<ParticleName, () => EmitterFactory>> = {
  healing: speck(Speck.HEALING),
  star: speck(Speck.STAR),
  light: speck(Speck.LIGHT),
  up: speck(Speck.UP),
  scream: speck(Speck.SCREAM),
  wool: speck(Speck.WOOL),
  rock: speck(Speck.ROCK),
  note: speck(Speck.NOTE),
  heart: speck(Speck.HEART),
  bubble: speck(Speck.BUBBLE),
  steam: speck(Speck.STEAM),
  coin: speck(Speck.COIN),
  discover: speck(Speck.DISCOVER),
  evoke: speck(Speck.EVOKE),
  mastery: speck(Speck.MASTERY),
  kit: speck(Speck.KIT),
  rattle: speck(Speck.RATTLE),
  dust: speck(Speck.DUST),
  blast: () => BlastParticle.FACTORY,
  earth: () => EarthParticle.FACTORY,
  elmo: () => ElmoParticle.FACTORY,
  energy: () => EnergyParticle.FACTORY,
  flame: () => FlameParticle.FACTORY,
  leaf: () => LeafParticle.GENERAL,
  levelLeaf: () => LeafParticle.LEVEL_SPECIFIC,
  poisonSplash: () => PoisonParticle.SPLASH,
  purpleBurst: () => PurpleParticle.BURST,
  sacrificial: () => SacrificialParticle.FACTORY,
  shadowCurse: () => ShadowParticle.CURSE,
  shadowUp: () => ShadowParticle.UP,
  shaft: () => ShaftParticle.FACTORY,
  smoke: () => SmokeParticle.FACTORY,
  snow: () => SnowParticle.FACTORY,
  spark: () => SparkParticle.FACTORY,
  wrath: () => WrathParticle.FACTORY,
};

// 原版打碎、鉴定时的图案画在角色头顶：中心往上 16。
const ABOVE = 16;

// 原版各处放的光芒半径都是 32，放 2 秒。
const FLARE_RADIUS = 32;
const FLARE_SECONDS = 2;

/** 角色的精灵，调用前按现状设好看不看得见：飘字和溅血要看它。 */
function seen(target: EventTarget, ref: number): CharEntry {
  const entry = target.registry.char(ref);
  if (!entry.removed) {
    entry.sprite.visible = visibleNow(entry);
  }
  return entry;
}

function pointOf(target: EventTarget, at: Place): PointF {
  if ('cell' in at) {
    const p = DungeonTilemap.tileCenterToWorld(at.cell);
    return at.part === 'bottom' ? p.offset(0, DungeonTilemap.SIZE / 2) : p;
  }
  const center = target.registry.char(at.char).sprite.center();
  return at.part === 'above' ? center.offset(0, -ABOVE) : center;
}

function emitterAt(target: EventTarget, at: Place): Emitter {
  if ('cell' in at) {
    if (at.part === 'area') {
      return CellEmitter.get(at.cell);
    }
    return at.part === 'center' ? CellEmitter.center(at.cell) : CellEmitter.bottom(at.cell);
  }
  const { sprite } = target.registry.char(at.char);
  if (at.part === 'area') {
    return sprite.emitter();
  }
  const emitter = sprite.centerEmitter();
  if (at.part === 'above') {
    emitter.pos(pointOf(target, at));
  }
  return emitter;
}

function amount(value: Amount): number {
  return typeof value === 'number'
    ? value
    : value.min + renderRandom.Int(value.max - value.min + 1);
}

function fadeIn(sprite: CharSprite | ItemSprite, seconds: number): void {
  sprite.alpha(0);
  present(sprite.parent, '精灵所在的层').add(new AlphaTweener(sprite, 1, seconds));
}

type CharEvent = Extract<
  GameEvent,
  {
    readonly kind:
      | 'move'
      | 'jump'
      | 'slide'
      | 'mirror'
      | 'act'
      | 'place'
      | 'turn'
      | 'idle'
      | 'alert'
      | 'state';
  }
>;

// 动作、位置和外观。角色已经移除时不再做，带编号的马上交还。
// oxlint-disable-next-line eslint/complexity -- 按事件种类分支，每个分支只做转交，拆开反而要多查一层
function applyToChar(target: EventTarget, event: CharEvent): void {
  const entry = seen(target, event.char);
  if (entry.removed) {
    if ('wait' in event && event.wait !== undefined) {
      target.finish(event.wait);
    }
    return;
  }
  const { sprite } = entry;
  if (event.kind === 'state') {
    if (event.on) {
      sprite.add(event.state);
    } else {
      sprite.remove(event.state);
    }
    return;
  }
  switch (event.kind) {
    case 'move':
      sprite.move(event.from, event.to, event.wait);
      break;
    case 'jump':
      sprite.jump(event.from, event.to, event.wait);
      break;
    case 'slide':
      sprite.slide(event.from, event.to, event.seconds, event.wait, event.fadesIn);
      break;
    case 'mirror':
      sprite.am = 0;
      sprite.flipHorizontal = target.registry.char(event.of).sprite.flipHorizontal;
      break;
    case 'act':
      act(target, sprite, event);
      break;
    case 'place':
      sprite.place(event.cell);
      sprite.visible = visibleNow(entry);
      if (event.fadeIn !== undefined) {
        fadeIn(sprite, event.fadeIn);
      }
      break;
    case 'turn':
      sprite.turnTo(event.from, event.to);
      break;
    case 'idle':
      sprite.idle();
      break;
    case 'alert':
      if (event.on) {
        sprite.showAlert();
      } else {
        sprite.hideAlert();
      }
      break;
  }
}

function act(
  target: EventTarget,
  sprite: CharSprite,
  event: Extract<GameEvent, { readonly kind: 'act' }>,
): void {
  const { pose, cell, wait } = event;
  if (pose === 'attack') {
    sprite.attack(cell, wait);
  } else if (pose === 'zap') {
    sprite.zap(cell, wait);
  } else if (pose === 'operate') {
    sprite.operate(cell, wait);
  } else if (pose === 'read' && sprite instanceof HeroSprite) {
    sprite.read(cell, wait);
  } else if (pose === 'pumpUp' && sprite instanceof GooSprite) {
    sprite.pumpUp();
    if (wait !== undefined) {
      target.finish(wait);
    }
  } else {
    throw new Error(`这个精灵没有动作 ${pose}`);
  }
}

function remove(
  target: EventTarget,
  event: Extract<GameEvent, { readonly kind: 'charRemoved' }>,
): void {
  const entry = seen(target, event.char);
  if (entry.removed) {
    return;
  }
  entry.visibleWhenRemoved = visibleNow(entry);
  entry.removed = true;
  const { sprite } = entry;
  if (event.how === 'die') {
    sprite.die();
  } else if (event.how === 'vanish') {
    sprite.killAndErase();
  } else if (sprite instanceof MobSprite) {
    // 掉下深坑：先结束还在走的移动。
    sprite.interruptMotion();
    sprite.fall();
  } else {
    throw new Error('只有怪物的精灵会掉下去');
  }
}

type OnCharEvent = Extract<
  GameEvent,
  {
    readonly kind:
      | 'charRemoved'
      | 'move'
      | 'jump'
      | 'slide'
      | 'mirror'
      | 'act'
      | 'place'
      | 'turn'
      | 'idle'
      | 'alert'
      | 'state'
      | 'shown'
      | 'armor'
      | 'sprint'
      | 'texture'
      | 'flash'
      | 'text'
      | 'bleed'
      | 'spellIcon'
      | 'enchanting';
  }
>;

// oxlint-disable-next-line eslint/complexity -- 按事件种类分支，每个分支只做转交，拆开反而要多查一层
function onChar(target: EventTarget, event: OnCharEvent): void {
  const { registry } = target;
  switch (event.kind) {
    case 'charRemoved':
      remove(target, event);
      break;
    case 'move':
    case 'jump':
    case 'slide':
    case 'mirror':
    case 'act':
    case 'place':
    case 'turn':
    case 'idle':
    case 'alert':
    case 'state':
      applyToChar(target, event);
      break;
    case 'shown': {
      const entry = registry.char(event.char);
      entry.shown = event.on;
      entry.sprite.visible = event.on;
      break;
    }
    case 'armor': {
      const { sprite } = registry.char(event.char);
      if (sprite instanceof HeroSprite || sprite instanceof MirrorSprite) {
        sprite.updateArmor(event.tier);
      }
      break;
    }
    case 'texture': {
      const { sprite } = registry.char(event.char);
      if (sprite instanceof HeroSprite) {
        sprite.updateTexture(event.sheet);
      }
      break;
    }
    case 'sprint': {
      const { sprite } = registry.char(event.char);
      if (sprite instanceof HeroSprite) {
        sprite.sprint(event.on);
      }
      break;
    }
    case 'flash':
      registry.char(event.char).sprite.flash();
      break;
    case 'text':
      seen(target, event.char).sprite.showStatus(CharSprite.toneColor(event.tone), event.text);
      break;
    case 'bleed':
      seen(target, event.char).sprite.bloodBurstA(
        registry.char(event.from).sprite.center(),
        event.damage,
      );
      break;
    case 'spellIcon': {
      const icons = {
        food: SpellSprite.FOOD,
        map: SpellSprite.MAP,
        charge: SpellSprite.CHARGE,
        mastery: SpellSprite.MASTERY,
      };
      SpellSprite.show(seen(target, event.char).sprite, icons[event.icon]);
      break;
    }
    case 'enchanting':
      Enchanting.show(seen(target, event.char).sprite, event.look);
      break;
  }
}

type OnEffectEvent = Extract<
  GameEvent,
  {
    readonly kind:
      | 'particles'
      | 'splash'
      | 'wound'
      | 'rays'
      | 'identified'
      | 'broken'
      | 'searched'
      | 'lightning'
      | 'deathRay'
      | 'missile'
      | 'magic';
  }
>;

// oxlint-disable-next-line eslint/complexity -- 按事件种类分支，每个分支只做转交，拆开反而要多查一层
function onEffect(target: EventTarget, event: OnEffectEvent): void {
  const { registry } = target;
  switch (event.kind) {
    case 'particles': {
      const factory = PARTICLES[event.name]();
      emitterAt(target, event.at).start(factory, event.interval, amount(event.count));
      break;
    }
    case 'splash': {
      const { at, color, count, narrow } = event;
      let rgb: number;
      if (typeof color === 'number') {
        rgb = color;
      } else if ('bloodOf' in color) {
        rgb = seen(target, color.bloodOf).sprite.blood();
      } else {
        rgb = ItemSprite.pick(target.itemsBitmap(), color.itemImage, 8, 10);
      }
      if (narrow === true) {
        // 原版 Bleeding 的方向和锥角。
        Splash.atCone(pointOf(target, at), -3.1415926 / 2, 3.1415926 / 6, rgb, count);
      } else {
        Splash.at(pointOf(target, at), rgb, count);
      }
      break;
    }
    case 'wound':
      Wound.hit(target.mobs, event.cell);
      break;
    case 'rays': {
      const flare = new Flare(event.count, FLARE_RADIUS).tinted(event.color, event.additive);
      if ('char' in event.at) {
        flare.show(registry.char(event.at.char).sprite, FLARE_SECONDS);
      } else {
        // 写格子的只有献祭成功的光芒，原版加在特效层。
        flare.showAt(target.effects, pointOf(target, event.at), FLARE_SECONDS);
      }
      break;
    }
    case 'identified': {
      // 写格子的是觉醒之水，原版加在气体层；写角色的是鉴定卷轴，加在角色层。
      const layer = 'cell' in event.at ? target.gases : target.mobs;
      layer.add(new Identification(pointOf(target, event.at)));
      break;
    }
    case 'broken':
      target.mobs.add(Degradation[event.shape](pointOf(target, event.at)));
      break;
    case 'searched':
      target.mobs.addToBack(new CheckedCell(event.cell));
      break;
    case 'lightning': {
      const { wait } = event;
      const done =
        wait === undefined
          ? null
          : (): void => {
              target.finish(wait);
            };
      target.mobs.add(new Lightning(event.cells, event.cells.length, done));
      break;
    }
    case 'deathRay': {
      const from = registry.char(event.char).sprite.center();
      target.mobs.add(new DeathRay(from, DungeonTilemap.tileCenterToWorld(event.to)));
      break;
    }
    case 'missile': {
      const { wait } = event;
      const done =
        wait === undefined
          ? null
          : (): void => {
              target.finish(wait);
            };
      target.mobs.recycle(MissileSprite).fly(event.from, event.to, event.look, done);
      break;
    }
    case 'magic':
      MagicMissile.cast(event.name, target.mobs, event.from, event.to, () => {
        target.finish(event.wait);
      });
      break;
  }
}

type OnItemEvent = Extract<
  GameEvent,
  {
    readonly kind:
      | 'heapAdded'
      | 'heapChanged'
      | 'heapDropped'
      | 'heapFadeIn'
      | 'heapRemoved'
      | 'itemFell'
      | 'plantAdded'
      | 'plantRemoved';
  }
>;

function onItem(target: EventTarget, event: OnItemEvent): void {
  const { registry } = target;
  switch (event.kind) {
    case 'heapAdded': {
      const sprite = target.heaps.recycle(ItemSprite);
      sprite.revive();
      sprite.link(present(Dungeon.level.heaps.get(event.cell), `第 ${event.cell} 格的物品堆`));
      sprite.view(event.look.image, event.look.glowing);
      registry.heaps.set(event.cell, sprite);
      break;
    }
    case 'heapChanged':
      registry.heap(event.cell).view(event.look.image, event.look.glowing);
      break;
    case 'heapDropped':
      registry.heap(event.cell).dropFrom(event.from);
      break;
    case 'heapFadeIn':
      fadeIn(registry.heap(event.cell), event.seconds);
      break;
    case 'heapRemoved':
      registry.heap(event.cell).kill();
      registry.heaps.delete(event.cell);
      break;
    case 'itemFell': {
      const sprite = target.heaps.recycle(DiscardedItemSprite);
      sprite.revive();
      sprite.view(event.look.image, event.look.glowing);
      sprite.place(event.cell);
      sprite.drop();
      break;
    }
    case 'plantAdded': {
      const sprite = target.plants.recycle(PlantSprite);
      sprite.grow(event.cell, event.image);
      registry.plants.set(event.cell, sprite);
      break;
    }
    case 'plantRemoved':
      // kill 先放枯萎的动画。
      registry.plants.get(event.cell)?.kill();
      registry.plants.delete(event.cell);
      break;
  }
}

// oxlint-disable-next-line eslint/complexity -- 按事件种类分支，每个分支只做转交，拆开反而要多查一层
export function handleEvent(target: EventTarget, event: GameEvent): void {
  const { registry } = target;
  switch (event.kind) {
    case 'charRemoved':
    case 'move':
    case 'jump':
    case 'slide':
    case 'mirror':
    case 'act':
    case 'place':
    case 'turn':
    case 'idle':
    case 'alert':
    case 'state':
    case 'shown':
    case 'armor':
    case 'sprint':
    case 'texture':
    case 'flash':
    case 'text':
    case 'bleed':
    case 'spellIcon':
    case 'enchanting':
      onChar(target, event);
      break;
    case 'particles':
    case 'splash':
    case 'wound':
    case 'rays':
    case 'identified':
    case 'broken':
    case 'searched':
    case 'lightning':
    case 'deathRay':
    case 'missile':
    case 'magic':
      onEffect(target, event);
      break;
    case 'heapAdded':
    case 'heapChanged':
    case 'heapDropped':
    case 'heapFadeIn':
    case 'heapRemoved':
    case 'itemFell':
    case 'plantAdded':
    case 'plantRemoved':
      onItem(target, event);
      break;
    case 'charAdded':
      target.addCharFromEvent(event);
      break;
    case 'mapChanged':
      target.markTiles(event.cell);
      break;
    case 'tileDiscovered':
      target.discoverTile(event.cell, event.oldTile);
      break;
    case 'ripple':
      target.ripple(event.cell);
      break;
    case 'observed':
      target.observe();
      break;
    case 'blobAdded':
      target.addBlob(event.blob);
      break;
    case 'shake':
      Camera.orMain(null).shake(event.strength, event.seconds);
      break;
    case 'screenFlash':
      target.flash(event.color);
      break;
    case 'target':
      target.setHealthTarget(event.char === null ? null : registry.char(event.char));
      break;
    case 'aim':
      target.aim(event.slot, event.char === null ? null : registry.char(event.char));
      break;
    // 下面这些归 HTML 界面，声音归平台服务，画布不处理。
    case 'sound':
    case 'badge':
    case 'bossSlain':
    case 'gameOver':
    case 'story':
    case 'pickedUp':
    case 'bagOpened':
    case 'quickslotChanged':
    case 'heroBuffsChanged':
    case 'heroTurn':
    case 'leave':
      break;
    default:
      event satisfies never;
  }
}
