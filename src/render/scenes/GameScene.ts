// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#terrain,water,ripples,tiles,fog,emitters,effects,gases,mobs,spells,statuses,emoicons,cellSelector,scene,create:119-206,destroy,pause,update,brightness,add:487-489,effect,ripple,spellSprite,emitter,status,updateMap:523-527,updateMap:529-533,discoverTile,afterObserve,flash) 里和画面有关的部分。
// 1.9.2a 的改动（水面滚动速度）见 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#update)。
// 画布里的地牢：图层、按现状建一层、每一帧做什么、把事件转给各个精灵和特效。
//
// [src/logic/GameScene.ts](/src/logic/GameScene.ts) 是另一个类，和这里同名：原版的一个 GameScene 分成了两半。
// - 逻辑那一半是规则代码调用的，做规则、发事件，不知道画面。
// - 这一半是精灵、特效和界面调用的，只管画。不 import 那一半，也不要两个一起 import。
//
// 对应 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#addVisuals)（深坑风和落水）。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#GameScene,hero,plants,heaps,addHeapSprite,addPlantSprite,addBlobSprite,addMobSprite)。

import { Dungeon } from '@logic/Dungeon';
import type { Blob } from '@logic/actors/blobs/Blob';
import type { Char } from '@logic/actors/Char';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { idOfClass } from '@logic/class-ids';
import type { CharRef, GameEvent, WaitId } from '@logic/GameEvent';
import { GameInput } from '@logic/GameInput';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { BlobEmitter } from '@render/effects/BlobEmitter';
import { addLevelDecorations } from '@render/effects/level-decorations';
import { Flow } from '@render/effects/particles/FlowParticle';
import { Wind } from '@render/effects/particles/WindParticle';
import type { EmoIcon } from '@render/effects/EmoIcon';
import { FloatingText } from '@render/effects/FloatingText';
import { Ripple } from '@render/effects/Ripple';
import { SpellSprite } from '@render/effects/SpellSprite';
import { present } from '@shared/at';
import type { PointF } from '@shared/PointF';
import { DungeonTilemap } from '../DungeonTilemap';
import { FogOfWar } from '../FogOfWar';
import { HealthIndicator } from '../HealthIndicator';
import { Camera } from '../noosa/Camera';
import { Group } from '../noosa/Group';
import { Image } from '../noosa/Image';
import { AlphaTweener } from '../noosa/tweeners/AlphaTweener';
import { createCharSprite } from '../sprites/create-char-sprite';
import { ItemSprite } from '../sprites/ItemSprite';
import { PlantSprite } from '../sprites/PlantSprite';
import { Emitter } from '../noosa/particles/Emitter';
import { SkinnedBlock } from '../noosa/SkinnedBlock';
import type { Visual } from '../noosa/Visual';
import { CellSelector } from './CellSelector';
import { handleEvent, type EventTarget } from './handle-event';
import { SpriteRegistry, visibleNow, type CharEntry } from './sprite-registry';
import type { DungeonView, DungeonViewOptions } from './DungeonView';
import { PixelScene } from './PixelScene';
import { WaitReturns } from './wait-returns';

const { WIDTH, HEIGHT } = LevelGrid;

// 这些关卡改写了 addVisuals，没有调用基类的。
const NO_PIT_VISUALS: ReadonlySet<string> = new Set([
  'levels.SewerBossLevel',
  'levels.PrisonBossLevel',
  'levels.CavesBossLevel',
  'levels.CityBossLevel',
  'levels.HallsBossLevel',
  'levels.LastShopLevel',
  'levels.LastLevel',
]);

// create 建出来的东西。
interface Layers {
  readonly water: SkinnedBlock;
  readonly ripples: Group;
  readonly tiles: DungeonTilemap;
  readonly plants: Group;
  readonly heaps: Group;
  readonly mobs: Group;
  readonly emitters: Group;
  readonly effects: Group;
  readonly gases: Group;
  readonly fog: FogOfWar;
  readonly spells: Group;
  readonly statuses: Group;
  readonly emoicons: Group;
  readonly health: HealthIndicator<CharEntry>;
}

export class GameScene extends PixelScene implements DungeonView {
  private static current: GameScene | null = null;

  private static get scene(): GameScene {
    if (GameScene.current === null) {
      throw new Error('画面的 GameScene：没有地牢画面。');
    }
    return GameScene.current;
  }

  // ---- 精灵和特效用的静态方法。没有地牢画面时一律抛错；原版有的返回空、有的抛空指针。

  /**
   * 怪物、英雄和飞行物所在的那一层。没有精灵可以问 parent 时用它，例如只写了格子的飞行物、伤口、闪电。
   * 搜索扫过的方块和绕着精灵的光芒要用 addToBack 加进来，盖在怪物下面；觉醒之水的鉴定图标不在这一层，在气体层。
   */
  static mobLayer(): Group {
    return GameScene.scene.built.mobs;
  }

  /** 从粒子层取一个发射器，已经复活。 */
  static emitter(): Emitter {
    const emitter = GameScene.scene.built.emitters.recycle(Emitter);
    emitter.revive();
    return emitter;
  }

  /** 把一个特效加进特效层，在粒子上面、气体下面。 */
  static effect(effect: Visual): void {
    GameScene.scene.built.effects.add(effect);
  }

  /** 在一格的水面上放一圈水波，已经调用过 reset。 */
  static ripple(cell: number): Ripple {
    const ripple = GameScene.scene.built.ripples.recycle(Ripple);
    ripple.reset(cell);
    return ripple;
  }

  /** 取一个头顶的法术图标，由调用方复活和重设。 */
  static spellSprite(): SpellSprite {
    return GameScene.scene.built.spells.recycle(SpellSprite);
  }

  /** 取一个飘字，由调用方调用 reset。 */
  static status(): FloatingText {
    return GameScene.scene.built.statuses.recycle(FloatingText);
  }

  /** 加一个睡觉或警觉的标记。原版的 add(EmoIcon)。 */
  static addEmoIcon(icon: EmoIcon): void {
    GameScene.scene.built.emoicons.add(icon);
  }

  /**
   * 事件里的等待编号对应的动画放完了。被顶掉、角色看不见或者不用放时也要调用，多调用几次没有影响。
   * 什么时候真的交还给逻辑由 wait-returns.ts 决定，所以随时都能调用，处理事件的途中也行。
   */
  static finish(wait: WaitId): void {
    GameScene.scene.waits.finish(wait);
  }

  /**
   * 角色现在看不看得见。怪物按逻辑里现在的格子现查，英雄看 shown 事件，已经移除的用移除那一刻的结果。
   * 编号没有登记过时抛错。
   */
  static isCharVisible(char: CharRef): boolean {
    return visibleNow(GameScene.scene.registry.char(char));
  }

  // ---- 由主循环调用

  private readonly options: DungeonViewOptions;
  private readonly waits = new WaitReturns((wait) => {
    GameInput.finish(wait);
  });
  private layers: Layers | null = null;
  private readonly registry = new SpriteRegistry();
  // 两格快捷栏各一个准星。
  private readonly crosshairs = new Map<1 | 2, Image>();

  constructor(options: DungeonViewOptions) {
    super(options.scaleUp);
    this.options = options;
  }

  private get built(): Layers {
    return present(this.layers, '画面的 GameScene：还没有调用 create');
  }

  /**
   * 按逻辑的现状建好这一层，最后调用 GameInput.enterLevel()。
   * 图层从下到上的次序就是这里加进去的次序。
   */
  override create(): void {
    super.create();

    // 存着的倍数差可能是在更大的窗口里定的，限制在上下限之间；原版不限制。
    this.rememberZoomOffset(this.options.zoomOffset);
    const camera = Camera.orMain(null);
    camera.setZoom(this.wantedZoom());

    GameScene.current = this;

    const { level } = Dungeon;

    const terrain = new Group();
    this.add(terrain);
    const water = new SkinnedBlock(
      WIDTH * DungeonTilemap.SIZE,
      HEIGHT * DungeonTilemap.SIZE,
      present(level.waterTex(), '画面的 GameScene：本层的水面图'),
    );
    terrain.add(water);
    const ripples = new Group();
    terrain.add(ripples);
    const tiles = new DungeonTilemap(level);
    terrain.add(tiles);

    // 这三层要在造怪物之前造好，身上有状态的怪物连上精灵时马上要发射器和标记；造完怪物才加进页面。
    const emitters = new Group();
    const effects = new Group();
    const emoicons = new Group();

    const plants = new Group();
    const heaps = new Group();
    const mobs = new Group();
    const gases = new Group();
    const fog = new FogOfWar(WIDTH, HEIGHT);
    const health = new HealthIndicator<CharEntry>();
    const spells = new Group();
    const statuses = new Group();
    this.layers = {
      water,
      ripples,
      tiles,
      plants,
      heaps,
      mobs,
      emitters,
      effects,
      gases,
      fog,
      spells,
      statuses,
      emoicons,
      health,
    };

    this.addLevelVisuals();

    this.add(plants);
    this.addPlantSprites(plants);
    this.add(heaps);
    this.addHeapSprites(heaps);

    this.add(mobs);
    this.addMobSprites(mobs);

    this.add(emitters);
    this.add(effects);

    this.add(gases);
    this.addBlobEmitters(gases);

    fog.updateVisibility(Dungeon.visible, level.visited, level.mapped);
    this.add(fog);

    this.setBrightness(this.options.brightness);

    this.add(spells);
    this.add(statuses);
    this.add(emoicons);

    const hero = this.addCharSprite(mobs, Dungeon.hero, 'HeroSprite').sprite;

    this.add(health);

    this.add(
      new CellSelector(tiles, {
        onCell: this.options.onCell,
        onZoomChanged: (offset) => {
          this.rememberZoomOffset(offset);
          this.options.onZoomChanged(offset);
        },
      }),
    );

    GameInput.enterLevel();

    camera.target = hero;
    this.fadeIn();
  }

  // ---- 按现状建一层

  // 装饰直接加在页面上。深坑的风和落水是关卡基类放的，改写了 addVisuals 又不调用基类的那几层没有。
  private addLevelVisuals(): void {
    const { level } = Dungeon;
    const id = idOfClass(level.constructor);
    if (!NO_PIT_VISUALS.has(id)) {
      for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
        if (LevelGrid.pit[cell] === true) {
          this.add(new Wind(cell));
          if (cell >= WIDTH && LevelGrid.water[cell - WIDTH] === true) {
            this.add(new Flow(cell - WIDTH));
          }
        }
      }
    }
    addLevelDecorations(id, level.map, this);
  }

  private addPlantSprites(layer: Group): void {
    for (const plant of Dungeon.level.plants.values()) {
      const sprite = layer.recycle(PlantSprite);
      sprite.grow(plant.pos, plant.image);
      this.registry.plants.set(plant.pos, sprite);
    }
  }

  private addHeapSprites(layer: Group): void {
    for (const heap of Dungeon.level.heaps.values()) {
      const sprite = layer.recycle(ItemSprite);
      sprite.revive();
      sprite.link(heap);
      this.registry.heaps.set(heap.pos, sprite);
    }
  }

  private addMobSprites(layer: Group): void {
    for (const mob of Dungeon.level.mobs) {
      this.addCharSprite(layer, mob, mob.look().kind);
    }
  }

  // 怪物先加进层再 link：link 里有些状态要往精灵所在的层里加东西。
  // 英雄照原版先 link 再加进层，隐身时直接是半透明的，不会换层时闪一下。
  // 冰冻例外：冰块要加进精灵所在的层。
  private addCharSprite(layer: Group, char: Char, kind: string): CharEntry {
    const sprite = createCharSprite(
      kind,
      // 装扮只换英雄自己的图，镜像还是按职业。
      kind === 'HeroSprite'
        ? Disguise.heroSpritesheet(Dungeon.hero)
        : HeroClass.spritesheet(Dungeon.hero.heroClass),
    );
    const isHero = char === Dungeon.hero;
    const entry = this.registry.addChar(char, sprite, isHero);
    // link 加状态时会看 visible，例如着火要不要出声。
    sprite.visible = visibleNow(entry);
    if (isHero && !char.spriteStates().includes('frozen')) {
      sprite.link(char);
      layer.add(sprite);
    } else {
      layer.add(sprite);
      sprite.link(char);
    }
    return entry;
  }

  private addBlobEmitters(layer: Group): void {
    for (const blob of Dungeon.level.blobs.values()) {
      this.addBlobEmitter(layer, blob);
    }
  }

  private addBlobEmitter(layer: Group, blob: Blob): void {
    const id = idOfClass(blob.constructor);
    if (!this.registry.blobs.has(id)) {
      const emitter = new BlobEmitter(blob, id);
      layer.add(emitter);
      this.registry.blobs.set(id, emitter);
    }
  }

  /** 按现在的位置重设每个没移除的角色的精灵看不看得见。 */
  private refreshVisibility(): void {
    this.registry.refreshVisibility();
  }

  override update(): void {
    if (Dungeon.heroOrNull === null) {
      return;
    }
    this.waits.flush();
    super.update();
    this.built.water.offset(0, -4 * Game.elapsed);
    GameInput.process();
    this.waits.afterProcess();
    // 怪物走动没有事件告诉画面，process 和这一帧交还编号的回调都可能改了位置。
    this.refreshVisibility();
  }

  /** 切到后台时存档。 */
  override pause(): void {
    GameInput.save();
  }

  // 原版在这里还存徽章，网页版由 GameInput.closeLevel() 做。
  override destroy(): void {
    if (GameScene.current === this) {
      GameScene.current = null;
    }
    this.waits.clear();
    super.destroy();
  }

  // ---- 给界面用，见 DungeonView

  handleEvent(event: GameEvent): void {
    this.waits.handle(event, () => {
      this.apply(event);
    });
  }

  private apply(event: GameEvent): void {
    handleEvent(this.eventTarget(), event);
  }

  private eventTarget(): EventTarget {
    const { mobs, heaps, plants, effects, gases, tiles, fog, health } = this.built;
    return {
      registry: this.registry,
      mobs,
      heaps,
      plants,
      effects,
      gases,
      itemsBitmap: () => this.options.bitmap(Assets.ITEMS),
      finish: (wait) => {
        this.waits.finish(wait);
      },
      addCharFromEvent: (event) => {
        this.addCharFromEvent(mobs, event);
      },
      addBlob: (id) => {
        const blob = [...Dungeon.level.blobs.values()].find((b) => idOfClass(b.constructor) === id);
        this.addBlobEmitter(gases, present(blob, `本层的气体 ${id}`));
      },
      markTiles: (cell) => {
        this.markTiles(cell);
      },
      discoverTile: (cell, oldTile) => {
        tiles.discover(cell, oldTile);
      },
      observe: () => {
        const { level } = Dungeon;
        fog.updateVisibility(Dungeon.visible, level.visited, level.mapped);
        this.refreshVisibility();
      },
      ripple: (cell) => {
        GameScene.ripple(cell);
      },
      // 事件里的颜色没有透明度。
      flash: (color) => {
        this.fadeIn((0xff000000 | color) >>> 0, true);
      },
      setHealthTarget: (entry) => {
        health.target(entry);
      },
      aim: (slot, entry) => {
        this.aim(mobs, slot, entry);
      },
    };
  }

  private addCharFromEvent(
    layer: Group,
    event: Extract<GameEvent, { readonly kind: 'charAdded' }>,
  ): void {
    const mob = [...Dungeon.level.mobs].find((one) => one.spriteOrNull?.ref === event.char);
    const { sprite } = this.addCharSprite(
      layer,
      present(mob, `本层的角色 ${event.char}`),
      event.look.kind,
    );
    if (event.replaces !== undefined) {
      sprite.flipHorizontal = this.registry.char(event.replaces).sprite.flipHorizontal;
    }
    if (event.fadeIn !== undefined) {
      sprite.alpha(0);
      layer.add(new AlphaTweener(sprite, 1, event.fadeIn));
    }
  }

  // 准星停在发事件时目标所在的格子，不跟着走。
  private aim(layer: Group, slot: 1 | 2, entry: CharEntry | null): void {
    this.crosshairs.get(slot)?.killAndErase();
    this.crosshairs.delete(slot);
    if (entry !== null) {
      const cross = new Image(Assets.ICONS);
      // 原版 Icons.TARGET 在图标图里的那一块。
      cross.frame(cross.texture.uvRect(0, 13, 16, 29));
      cross.point(DungeonTilemap.tileToWorld(entry.char.pos));
      layer.add(cross);
      this.crosshairs.set(slot, cross);
    }
  }

  // 只登记，画的时候才重算。不给格子时整张重画。
  private markTiles(cell: number | undefined): void {
    const { updated } = this.built.tiles;
    if (cell === undefined) {
      updated.set(0, 0, WIDTH, HEIGHT);
    } else {
      updated.union(cell % WIDTH, Math.trunc(cell / WIDTH));
    }
  }

  get zoom(): number {
    return Camera.orMain(null).zoom;
  }

  get minZoom(): number {
    return PixelScene.minZoom;
  }

  get maxZoom(): number {
    return PixelScene.maxZoom;
  }

  get defaultZoom(): number {
    return PixelScene.defaultZoom;
  }

  setZoom(value: number): void {
    this.rememberZoomOffset(value - PixelScene.defaultZoom);
    Camera.orMain(null).setZoom(value);
  }

  setBrightness(on: boolean): void {
    const { water, tiles, fog } = this.built;
    const value = on ? 1.5 : 1;
    water.rm = water.gm = water.bm = value;
    tiles.rm = tiles.gm = tiles.bm = value;
    fog.am = on ? 2 : 1;
    fog.aa = on ? -1 : 0;
  }

  cameraCenter(): PointF {
    const camera = Camera.orMain(null);
    return camera.center().offset(camera.scroll);
  }

  cellCenter(cell: number): PointF {
    return DungeonTilemap.tileCenterToWorld(cell);
  }

  focusHeroIfHidden(): void {
    const { sprite } = this.registry.char(Dungeon.hero.sprite.ref);
    if (!sprite.isVisible()) {
      Camera.orMain(null).focusOn(sprite);
    }
  }

  focusOnChar(char: CharRef): void {
    const camera = Camera.orMain(null);
    camera.target = null;
    camera.focusOn(this.registry.char(char).sprite);
  }

  get targetChar(): CharRef | null {
    return this.built.health.target()?.char.sprite.ref ?? null;
  }

  setTargetChar(char: CharRef | null): void {
    this.built.health.target(char === null ? null : this.registry.char(char));
  }
}
