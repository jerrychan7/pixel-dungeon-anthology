// 覆盖：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#terrain,water,ripples,tiles,fog,emitters,effects,gases,mobs,spells,statuses,emoicons,cellSelector,scene,create:119-206,destroy,pause,update,brightness,add:487-489,effect,ripple,spellSprite,emitter,status,updateMap:523-527,updateMap:529-533,discoverTile,afterObserve,flash)。

import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Disguise } from '@logic/actors/buffs/Disguise';
import type { Mob } from '@logic/actors/mobs/Mob';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { GameScene as LogicScene } from '@logic/GameScene';
import { Dungeon } from '@logic/Dungeon';
import type { GameEvent } from '@logic/GameEvent';
import { GameInput } from '@logic/GameInput';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { Heap } from '@logic/items/Heap';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Play } from '@logic/testing/play';
import { Game } from '@platform/Game';
import { present } from '@shared/at';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { DungeonTilemap } from '../DungeonTilemap';
import { SleepIcon } from '../effects/EmoIcon';
import { FloatingText } from '../effects/FloatingText';
import { Flare } from '../effects/Flare';
import { Identification } from '../effects/Identification';
import { Splash } from '../effects/Splash';
import { FogOfWar } from '../FogOfWar';
import { HealthIndicator } from '../HealthIndicator';
import { Camera } from '../noosa/Camera';
import type { Gizmo } from '../noosa/Gizmo';
import { Group } from '../noosa/Group';
import { SkinnedBlock } from '../noosa/SkinnedBlock';
import { Visual } from '../noosa/Visual';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { Bitmap } from '../textures/Bitmap';
import { CellSelector } from './CellSelector';
import { Fader } from './Fader';
import { GameScene } from './GameScene';
import { PixelScene } from './PixelScene';

const assetValues: readonly unknown[] = Object.values(Assets);
for (const name of assetValues) {
  if (typeof name === 'string' && name.endsWith('.png')) {
    TextureCache.add(name, new SmartTexture(512, 512, { kind: 'image', name }));
  }
}

class TestScene extends GameScene {
  get list(): Gizmo[] {
    return this.members.filter((g) => g !== null);
  }

  get sprites() {
    return this['registry'];
  }
}

function children(group: Group): Gizmo[] {
  return group['members'].filter((g) => g !== null);
}

// 第 index 个节点，并且确认它的类。
function nodeAt<T extends Gizmo>(
  list: readonly Gizmo[],
  index: number,
  type: abstract new (...args: never[]) => T,
): T {
  const node = list.at(index);
  if (!(node instanceof type)) {
    throw new Error(`第 ${index} 个节点不是 ${type.name}`);
  }
  return node;
}

let zooms: number[];
let play: Play;
let scene: TestScene | null = null;

function create(zoomOffset = 0, brightness = false): TestScene {
  const made = new TestScene({
    onCell: () => {},
    onZoomChanged: (offset) => zooms.push(offset),
    zoomOffset,
    scaleUp: false,
    brightness,
    bitmap: () => new Bitmap({ width: 128, height: 128, data: new Uint8Array(128 * 128 * 4) }),
  });
  // 逻辑发出的事件交给画面，同时照旧记下来。
  play.view.notify = (event) => {
    play.view.events.push(event);
    made.handleEvent(event);
  };
  scene = made;
  made.create();
  return made;
}

beforeEach(() => {
  zooms = [];
  [Game.width, Game.height, Game.density] = [2000, 3000, 2];
  vi.spyOn(FloatingText, 'show').mockImplementation(() => {});
  play = new Play(1);
  GameInput.startGame('WARRIOR', 0, true);
});

afterEach(() => {
  scene?.destroy();
  scene = null;
  vi.restoreAllMocks();
  [Game.width, Game.height, Game.density, Game.elapsed] = [0, 0, 1, 0];
});

function frames(s: TestScene, count: number): void {
  Game.elapsed = 0.1;
  for (let i = 0; i < count; i += 1) {
    s.update();
  }
}

const hero = (): number => Dungeon.hero.sprite.ref;

function anyMob(): Mob {
  return present([...Dungeon.level.mobs][0], '第一层应该有怪物');
}

test('英雄精灵按装扮取图，收到换图事件再换；镜像不受装扮影响', () => {
  Buff.affect(Dungeon.hero, Disguise, Disguise.DURATION).costume = 'HUNTRESS';
  const s = create();
  const sheet = () => s.sprites.char(hero()).sprite.texture;
  expect(sheet()).toBe(TextureCache.get(Assets.HUNTRESS));
  Buff.detach(Dungeon.hero, Disguise);
  expect(sheet()).toBe(TextureCache.get(Assets.WARRIOR));
  const mirror = new MirrorImage();
  mirror.duplicate(Dungeon.hero);
  Buff.affect(Dungeon.hero, Disguise, Disguise.DURATION).costume = 'MAGE';
  LogicScene.addMob(mirror);
  expect(s.sprites.char(mirror.sprite.ref).sprite.texture).toBe(TextureCache.get(Assets.WARRIOR));
});

// 换贴图以后取图范围是整张图，下一次 idle 要从按现在护甲新切的帧里取。
test('换图以后再站立，取到的是新图里现在护甲那一行的一帧', () => {
  Buff.affect(Dungeon.hero, Disguise, Disguise.DURATION).costume = 'MAGE';
  const s = create();
  const { sprite } = s.sprites.char(hero());
  vi.spyOn(Dungeon.hero, 'tier').mockReturnValue(3);
  Buff.detach(Dungeon.hero, Disguise);
  sprite.idle();
  expect([sprite.width, sprite.height]).toEqual([12, 15]);
  expect(sprite.getFrame().top * sprite.texture.height).toBe(3 * 15);
});

test('装扮着换护甲：还是装扮那张图，换到新护甲那一行', () => {
  Buff.affect(Dungeon.hero, Disguise, Disguise.DURATION).costume = 'MAGE';
  const s = create();
  const { sprite } = s.sprites.char(hero());
  expect(new PlateArmor().doEquip(Dungeon.hero)).toBe(true);
  sprite.idle();
  expect(sprite.texture).toBe(TextureCache.get(Assets.MAGE));
  expect([sprite.width, sprite.height]).toEqual([12, 15]);
  expect(sprite.getFrame().top * sprite.texture.height).toBe(5 * 15);
});

test('没有地牢画面时，静态方法抛错', () => {
  expect(() => GameScene.emitter()).toThrow('没有地牢画面');
  create().destroy();
  scene = null;
  expect(() => GameScene.mobLayer()).toThrow('没有地牢画面');
});

test('图层从下到上的次序；建好以后结算，再跟随英雄', () => {
  const enter = vi.spyOn(GameInput, 'enterLevel');
  const s = create();
  const { list } = s;
  const terrain = nodeAt(list, 0, Group);
  const i = list.indexOf(GameScene.mobLayer());
  expect(list).toHaveLength(i + 11);
  expect(list[i + 1]).toBe(GameScene.emitter().parent);
  expect(list[i + 4]).toBeInstanceOf(FogOfWar);
  expect(list[i + 8]).toBeInstanceOf(HealthIndicator);
  expect(list[i + 9]).toBeInstanceOf(CellSelector);
  expect(list[i + 10]).toBeInstanceOf(Fader);
  expect(GameScene.ripple(0).parent?.parent).toBe(terrain);
  expect(GameScene.spellSprite().parent).toBe(list[i + 5]);
  expect(GameScene.status().parent).toBe(list[i + 6]);
  const icon = new Visual(0, 0, 0, 0);
  GameScene.effect(icon);
  expect(icon.parent).toBe(list[i + 2]);
  expect(new SleepIcon(new Visual(0, 0, 16, 16)).parent).toBe(list[i + 7]);
  expect(enter).toHaveBeenCalledOnce();
  expect(Camera.main?.target).toBe(s.sprites.char(hero()).sprite);
});

test('按现状建一层：英雄、怪物、物品堆都有精灵，怪物按视野决定看不看得见', () => {
  const s = create();
  expect(s.sprites.chars.size).toBe(Dungeon.level.mobs.size + 1);
  expect(s.sprites.heaps.size).toBe([...Dungeon.level.heaps.values()].length);
  for (const mob of Dungeon.level.mobs) {
    expect(GameScene.isCharVisible(mob.sprite.ref)).toBe(Dungeon.visible[mob.pos] === true);
  }
  expect(GameScene.isCharVisible(hero())).toBe(true);
});

test('每次 process 以后按现在的格子刷新怪物看不看得见', () => {
  const s = create();
  vi.spyOn(GameInput, 'process').mockImplementation(() => {});
  const mob = anyMob();
  const { sprite } = s.sprites.char(mob.sprite.ref);
  Dungeon.visible[mob.pos] = true;
  frames(s, 1);
  expect(sprite.visible).toBe(true);
  Dungeon.visible[mob.pos] = false;
  frames(s, 1);
  expect(sprite.visible).toBe(false);
});

test('和逻辑接起来走几步：编号都交还，英雄走到了', () => {
  const s = create();
  const finish = vi.spyOn(GameInput, 'finish');
  frames(s, 30);
  for (let step = 0; step < 6; step += 1) {
    const from = Dungeon.hero.pos;
    const to = present(
      LevelGrid.NEIGHBOURS8.map((ofs) => from + ofs).find(
        (cell) => LevelGrid.passable[cell] === true,
      ),
      '旁边能走的格子',
    );
    GameInput.tapCell(to);
    frames(s, 30);
    expect(Dungeon.hero.ready).toBe(true);
  }
  const waits = play.view.events.flatMap((e) =>
    'wait' in e && e.wait !== undefined ? [e.wait] : [],
  );
  expect(waits.length).toBeGreaterThan(0);
  expect(new Set(finish.mock.calls.map(([w]) => w))).toEqual(new Set(waits));
});

// 每种事件至少一条。漏掉一种，类型检查会报错。
function everyEvent(): Record<GameEvent['kind'], GameEvent[]> {
  const mob = anyMob();
  const char = mob.sprite.ref;
  const me = hero();
  const cell = Dungeon.hero.pos;
  const look = { image: 1, glowing: null };
  const glow = { image: 1, glowing: { color: 0xff0000, period: 1 } };
  let wait = 1000;
  const next = (): number => (wait += 1);
  const free = present(
    Array.from({ length: LevelGrid.LENGTH }, (_, i) => i).find(
      (i) => LevelGrid.passable[i] === true && !Dungeon.level.heaps.get(i),
    ),
    '空格子',
  );
  const heap = new Heap();
  heap.pos = free;
  Dungeon.level.heaps.put(free, heap);
  const act = (who: number, pose: 'attack' | 'zap' | 'operate' | 'read'): GameEvent => ({
    kind: 'act',
    char: who,
    pose,
    cell: cell + 1,
    wait: next(),
  });
  return {
    text: [{ kind: 'text', char, text: '1', tone: 'negative' }],
    move: [
      { kind: 'move', char, from: mob.pos, to: mob.pos + 1, wait: next() },
      // 马上被顶掉。
      { kind: 'move', char, from: mob.pos + 1, to: mob.pos, wait: next() },
      { kind: 'move', char: me, from: cell, to: cell, wait: next() },
    ],
    jump: [{ kind: 'jump', char, from: mob.pos, to: cell, wait: next() }],
    slide: [{ kind: 'slide', char, from: mob.pos, to: cell, seconds: 0.2, wait: next() }],
    act: [act(char, 'attack'), act(char, 'zap'), act(me, 'operate'), act(me, 'read')],
    place: [{ kind: 'place', char, cell: mob.pos, fadeIn: 0.1 }],
    turn: [{ kind: 'turn', char, from: cell, to: cell + 1 }],
    mirror: [{ kind: 'mirror', char, of: me }],
    idle: [{ kind: 'idle', char }],
    shown: [
      { kind: 'shown', char: me, on: false },
      { kind: 'shown', char: me, on: true },
    ],
    alert: [
      { kind: 'alert', char, on: true },
      { kind: 'alert', char, on: false },
    ],
    armor: [{ kind: 'armor', char: me, tier: 2 }],
    sprint: [{ kind: 'sprint', char: me, on: true }],
    texture: [{ kind: 'texture', char: me, sheet: Assets.MAGE }],
    state: (
      ['burning', 'levitating', 'invisible', 'paralysed', 'frozen', 'illuminated'] as const
    ).flatMap((state) => [
      { kind: 'state', char, state, on: true },
      { kind: 'state', char, state, on: false },
    ]),
    flash: [{ kind: 'flash', char }],
    particles: [
      { kind: 'particles', at: { cell, part: 'area' }, name: 'healing', count: 2, interval: 0 },
      {
        kind: 'particles',
        at: { char: me, part: 'above' },
        name: 'flame',
        count: { min: 1, max: 3 },
        interval: 0.1,
      },
    ],
    splash: [
      { kind: 'splash', at: { cell, part: 'center' }, count: 3, color: 0xffffff },
      { kind: 'splash', at: { char, part: 'center' }, count: 3, color: { bloodOf: char } },
      { kind: 'splash', at: { cell, part: 'center' }, count: 3, color: { itemImage: 1 } },
    ],
    bleed: [{ kind: 'bleed', char, from: me, damage: 2, maxHp: 8 }],
    wound: [{ kind: 'wound', cell }],
    rays: [
      { kind: 'rays', at: { char: me, part: 'center' }, count: 5, color: 0xff, additive: true },
      { kind: 'rays', at: { cell, part: 'center' }, count: 5, color: 0xff, additive: false },
    ],
    spellIcon: [{ kind: 'spellIcon', char: me, icon: 'food' }],
    enchanting: [{ kind: 'enchanting', char: me, look: glow }],
    identified: [{ kind: 'identified', at: { char: me, part: 'above' } }],
    broken: [{ kind: 'broken', at: { char: me, part: 'above' }, shape: 'wand' }],
    searched: [{ kind: 'searched', cell }],
    lightning: [{ kind: 'lightning', cells: [cell, cell + 1], wait: next() }],
    deathRay: [{ kind: 'deathRay', char, to: cell }],
    missile: [{ kind: 'missile', from: cell, to: cell + 3, look, wait: next() }],
    magic: [{ kind: 'magic', name: 'fire', from: cell, to: cell + 3, wait: next() }],
    mapChanged: [{ kind: 'mapChanged', cell }],
    tileDiscovered: [{ kind: 'tileDiscovered', cell, oldTile: 1 }],
    ripple: [{ kind: 'ripple', cell }],
    observed: [{ kind: 'observed' }],
    heapAdded: [{ kind: 'heapAdded', cell: free, look }],
    heapChanged: [{ kind: 'heapChanged', cell: free, look: glow }],
    heapDropped: [{ kind: 'heapDropped', cell: free, from: free, gold: false }],
    heapFadeIn: [{ kind: 'heapFadeIn', cell: free, seconds: 0.1 }],
    heapRemoved: [{ kind: 'heapRemoved', cell: free }],
    itemFell: [{ kind: 'itemFell', cell, look }],
    plantAdded: [{ kind: 'plantAdded', cell, image: 1 }],
    plantRemoved: [{ kind: 'plantRemoved', cell }],
    blobAdded: [],
    shake: [{ kind: 'shake', strength: 1, seconds: 1 }],
    screenFlash: [{ kind: 'screenFlash', color: 0xffffff }],
    target: [
      { kind: 'target', char, by: 'attack' },
      { kind: 'target', char: null, by: 'item' },
    ],
    aim: [
      { kind: 'aim', slot: 1, char },
      { kind: 'aim', slot: 1, char: null },
    ],
    sound: [{ kind: 'sound', name: 'x' }],
    badge: [{ kind: 'badge', badge: 'x' }],
    bossSlain: [{ kind: 'bossSlain' }],
    gameOver: [{ kind: 'gameOver' }],
    story: [{ kind: 'story', chapter: 1 }],
    pickedUp: [{ kind: 'pickedUp', look }],
    bagOpened: [{ kind: 'bagOpened', bag: 1 }],
    quickslotChanged: [{ kind: 'quickslotChanged' }],
    heroBuffsChanged: [{ kind: 'heroBuffsChanged' }],
    heroTurn: [{ kind: 'heroTurn' }],
    leave: [{ kind: 'leave', to: 'descend' }],
    // 角色出现和消失放在最后：移除以后的动作只交还编号。
    charAdded: [],
    charRemoved: [
      { kind: 'charRemoved', char, how: 'die' },
      { kind: 'move', char, from: mob.pos, to: mob.pos + 1, wait: next() },
    ],
  };
}

test('每种事件都能处理，每个等待编号都交还', () => {
  const s = create();
  vi.spyOn(GameInput, 'process').mockImplementation(() => {});
  const finish = vi.spyOn(GameInput, 'finish').mockImplementation(() => {});
  frames(s, 1);
  const events = Object.values(everyEvent()).flat();
  for (const event of events) {
    s.handleEvent(event);
  }
  frames(s, 60);
  const waits = events.flatMap((e) => ('wait' in e && e.wait !== undefined ? [e.wait] : []));
  expect(finish.mock.calls.map(([w]) => w).toSorted((a, b) => a - b)).toEqual(waits);
});

test('charAdded 建精灵，移除掉深坑的怪物也交还', () => {
  const s = create();
  const mob = anyMob();
  const old = mob.sprite.ref;
  s.sprites.chars.delete(old);
  s.handleEvent({
    kind: 'charAdded',
    char: old,
    look: mob.look(),
    cell: mob.pos,
    states: [],
    fadeIn: 0.1,
  });
  expect(s.sprites.char(old).sprite.parent).toBe(GameScene.mobLayer());
  s.handleEvent({ kind: 'charRemoved', char: old, how: 'fall' });
  expect(GameScene.isCharVisible(old)).toBe(Dungeon.visible[mob.pos] === true);
});

test('光芒和鉴定图标按写的是角色还是格子放进不同的层', () => {
  const s = create();
  const mobs = GameScene.mobLayer();
  const i = s.list.indexOf(mobs);
  const effects = nodeAt(s.list, i + 2, Group);
  const gases = nodeAt(s.list, i + 3, Group);
  const me = hero();
  const cell = Dungeon.hero.pos;
  const rays = { kind: 'rays', count: 5, color: 0xff, additive: true } as const;
  s.handleEvent({ ...rays, at: { char: me, part: 'center' } });
  expect(children(mobs)[0]).toBeInstanceOf(Flare);
  s.handleEvent({ ...rays, at: { cell, part: 'center' } });
  expect(children(effects).at(-1)).toBeInstanceOf(Flare);
  s.handleEvent({ kind: 'identified', at: { cell, part: 'center' } });
  expect(children(gases).at(-1)).toBeInstanceOf(Identification);
  s.handleEvent({ kind: 'identified', at: { char: me, part: 'above' } });
  expect(children(mobs).at(-1)).toBeInstanceOf(Identification);
});

test.each([true, false])('mirror：全透明，朝向和给的角色一样（朝左=%s）', (flip) => {
  const s = create();
  const mob = anyMob();
  const { sprite } = s.sprites.char(mob.sprite.ref);
  s.sprites.char(hero()).sprite.flipHorizontal = flip;
  sprite.flipHorizontal = !flip;
  s.handleEvent({ kind: 'mirror', char: mob.sprite.ref, of: hero() });
  expect([sprite.am, sprite.flipHorizontal]).toEqual([0, flip]);
});

test('narrow 的溅射方向向上、锥角更窄', () => {
  const s = create();
  const cone = vi.spyOn(Splash, 'atCone');
  const at = { char: hero(), part: 'center' } as const;
  s.handleEvent({ kind: 'splash', at, count: 3, color: 0xffffff, narrow: true });
  expect(cone.mock.calls[0]?.slice(1, 3)).toEqual([-3.1415926 / 2, 3.1415926 / 6]);
});

test('进场时隐身的英雄直接是半透明的；看得见与否在 link 之前设好', () => {
  vi.spyOn(Dungeon.hero, 'spriteStates').mockReturnValue(['invisible']);
  const s = create();
  const { sprite } = s.sprites.char(hero());
  expect(sprite.am).toBeCloseTo(0.4);
  expect(sprite.visible).toBe(true);
});

test('没有登记过的角色编号抛错', () => {
  const s = create();
  expect(() => {
    s.handleEvent({ kind: 'idle', char: -1 });
  }).toThrow('没有角色');
});

test('血条的目标', () => {
  const s = create();
  const ref = anyMob().sprite.ref;
  s.setTargetChar(ref);
  expect(s.targetChar).toBe(ref);
  s.setTargetChar(null);
  expect(s.targetChar).toBeNull();
  s.focusOnChar(ref);
  expect(Camera.main?.target).toBeNull();
  s.focusHeroIfHidden();
});

function water(s: TestScene): SkinnedBlock {
  return nodeAt(children(nodeAt(s.list, 0, Group)), 0, SkinnedBlock);
}

test('进场时倍数是默认加上存着的差，限制在上下限之间', () => {
  scene = create(2);
  expect([scene.defaultZoom, scene.minZoom, scene.maxZoom, scene.zoom]).toEqual([5, 1, 10, 7]);
  scene.destroy();
  scene = null;
  GameInput.closeLevel();
  GameInput.startGame('WARRIOR', 0, true);
  scene = create(-20);
  expect(scene.zoom).toBe(1);
});

test('setZoom 记下差，窗口变了以后按它算', () => {
  scene = create();
  scene.setZoom(9);
  expect(scene.zoom).toBe(9);
  [Game.width, Game.height] = [200, 300];
  scene.fitCanvas();
  expect(scene.zoom).toBe(2);
  [Game.width, Game.height] = [2000, 3000];
  scene.fitCanvas();
  expect(scene.zoom).toBe(9);
});

test('高亮模式改水、地砖和雾的颜色，关掉时还原', () => {
  scene = create(0, true);
  const block = water(scene);
  const fog = nodeAt(scene.list, scene.list.indexOf(GameScene.mobLayer()) + 4, FogOfWar);
  expect([block.rm, block.gm, block.bm, fog.am, fog.aa]).toEqual([1.5, 1.5, 1.5, 2, -1]);
  scene.setBrightness(false);
  expect([block.rm, block.gm, block.bm, fog.am, fog.aa]).toEqual([1, 1, 1, 1, 0]);
});

test('每帧：移动水面，推进回合', () => {
  const s = create();
  const process = vi.spyOn(GameInput, 'process').mockImplementation(() => {});
  Game.elapsed = 0.5;
  s.update();
  expect(water(s).offsetY).toBe(-2.5);
  expect(process).toHaveBeenCalledOnce();
});

test('处理事件途中放完的编号，下一帧更新之前交还', () => {
  const s = create();
  const log: string[] = [];
  vi.spyOn(GameInput, 'process').mockImplementation(() => {
    log.push('process');
  });
  vi.spyOn(GameInput, 'finish').mockImplementation((wait) => {
    log.push(`finish ${wait}`);
  });
  s.handleEvent({ kind: 'lightning', cells: [], wait: 3 });
  GameScene.finish(3);
  s.update();
  s.update();
  expect(log).toEqual(['process', 'finish 3', 'process']);
});

test('没有英雄时整帧跳过', () => {
  const s = create();
  const process = vi.spyOn(GameInput, 'process');
  Dungeon.heroOrNull = null;
  s.update();
  expect(process).not.toHaveBeenCalled();
});

test('切到后台时存档', () => {
  const save = vi.spyOn(GameInput, 'save');
  create().pause();
  expect(save).toHaveBeenCalledOnce();
});

test('地图变了登记要重画的格子；揭开暗门盖一张旧地砖', () => {
  scene = create();
  const terrain = nodeAt(scene.list, 0, Group);
  const tiles = nodeAt(children(terrain), 2, DungeonTilemap);
  tiles.updated.setEmpty();
  scene.handleEvent({ kind: 'mapChanged', cell: 34 });
  expect([tiles.updated.left, tiles.updated.top, tiles.updated.right]).toEqual([2, 1, 3]);
  scene.handleEvent({ kind: 'mapChanged' });
  expect([tiles.updated.left, tiles.updated.right, tiles.updated.bottom]).toEqual([0, 32, 32]);
  const before = terrain.length;
  scene.handleEvent({ kind: 'tileDiscovered', cell: 34, oldTile: 1 });
  expect(terrain.length).toBe(before + 2);
});

test('视野更新：雾重算，刷新可见性；震动和闪光', () => {
  scene = create();
  const fog = nodeAt(scene.list, scene.list.indexOf(GameScene.mobLayer()) + 4, FogOfWar);
  const version = (): number =>
    fog.texture.source.kind === 'pixels' ? fog.texture.source.version : NaN;
  const before = version();
  scene.handleEvent({ kind: 'observed' });
  expect(version()).toBe(before + 1);

  const shake = vi.spyOn(Camera.orMain(null), 'shake');
  scene.handleEvent({ kind: 'shake', strength: 3, seconds: 2 });
  expect(shake).toHaveBeenCalledWith(3, 2);

  scene.handleEvent({ kind: 'screenFlash', color: 0x123456 });
  const flash = nodeAt(scene.list, -1, Fader);
  expect(flash.texture.source).toMatchObject({ color: 0xff123456 });
  expect(flash.camera).toBe(PixelScene.uiCamera);
});

test('cameraCenter 是滚动加宽高的一半', () => {
  scene = create();
  const camera = Camera.orMain(null);
  camera.scroll.set(10, 20);
  const center = scene.cameraCenter();
  expect([center.x, center.y]).toEqual([
    10 + Math.trunc(camera.width / 2),
    20 + Math.trunc(camera.height / 2),
  ]);
});
