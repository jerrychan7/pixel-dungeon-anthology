// 覆盖：[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452,add:454-459,add:461-465,discard,add:473-478,add:480-485,updateMap,discoverTile,gameOver,bossSlain)。

import type { CharLook, CharState } from './GameEvent';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { beforeEach, expect, test, vi } from 'vitest';
import { fillClassIds } from './class-ids';
import { Dungeon } from './Dungeon';
import { GameScene } from './GameScene';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

// 下面几个代替真正的物品堆、植物、气体和怪物，只有 GameScene 用到的部分。
const heap = { pos: 40, image: () => 3, glowing: () => ({ color: 0xff, period: 1 }) };
const plant = { pos: 41, image: 5 };

class Smoke extends Actor {
  override act(): boolean {
    return true;
  }
}

class Rat extends Char {
  look(): CharLook {
    return { kind: 'RatSprite' };
  }

  override spriteStates(): CharState[] {
    return ['burning'];
  }
}

// GameScene 的参数类型要求完整的对象，这里按只要是对象就行来调用。
const scene: {
  addPlant(plant: object): void;
  addBlob(gas: object): void;
  addHeap(heap: object): void;
  discardHeap(heap: object): void;
  addMob(mob: object, delay?: number, entrance?: object): void;
} = GameScene;

let view: FakeView;
let mobs: Set<unknown>;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  mobs = new Set();
  Reflect.set(Dungeon, 'levelOrNull', { mobs });
  fillClassIds([{ id: 'actors.blobs.Smoke', restorable: true, cl: Smoke }]);
});

test('场景开着时，植物、物品堆、掉进深坑的物品和地图各发一条事件', () => {
  GameScene.isOpen = true;
  const look = { image: 3, glowing: { color: 0xff, period: 1 } };
  scene.addPlant(plant);
  scene.addHeap(heap);
  scene.discardHeap(heap);
  GameScene.updateMap();
  GameScene.updateMap(0);
  GameScene.discoverTile(40, 16);
  expect(view.events).toEqual([
    { kind: 'plantAdded', cell: 41, image: 5 },
    { kind: 'heapAdded', cell: 40, look },
    { kind: 'itemFell', cell: 40, look },
    { kind: 'mapChanged' },
    { kind: 'mapChanged', cell: 0 },
    { kind: 'tileDiscovered', cell: 40, oldTile: 16 },
  ]);
});

test('场景没开时上面这些都不发事件，重置以后就是没开', () => {
  GameScene.isOpen = true;
  resetLogic({ seed: 1, output: view });
  scene.addPlant(plant);
  scene.addHeap(heap);
  scene.discardHeap(heap);
  GameScene.updateMap();
  GameScene.updateMap(5);
  GameScene.discoverTile(40, 16);
  expect(view.events).toEqual([]);
});

test('气体加进行动者，场景开着时才发事件；同一团再加一次不发', () => {
  const early = new Smoke();
  scene.addBlob(early);
  expect(Actor.all().has(early)).toBe(true);
  expect(view.events).toEqual([]);

  GameScene.isOpen = true;
  const late = new Smoke();
  scene.addBlob(late);
  scene.addBlob(late);
  expect(Actor.all().has(late)).toBe(true);
  expect(view.events).toEqual([{ kind: 'blobAdded', blob: 'actors.blobs.Smoke' }]);
});

test('怪物放进关卡、加进行动者、占住格子、有了 sprite，再发事件；场景没开也一样', () => {
  const rat = new Rat();
  rat.pos = 50;
  let atEvent: unknown[] = [];
  vi.spyOn(view, 'notify').mockImplementationOnce((event) => {
    atEvent = [mobs.has(rat), Actor.all().has(rat), Actor.findChar(50) === rat];
    view.events.push(event);
  });
  scene.addMob(rat);
  expect(atEvent).toEqual([true, true, true]);
  expect(rat.cooldown()).toBe(0);
  expect(view.events).toEqual([
    {
      kind: 'charAdded',
      char: rat.sprite.ref,
      look: { kind: 'RatSprite' },
      cell: 50,
      states: ['burning'],
    },
  ]);
});

test('怪物可以晚一点才行动、淡入、接替别的角色；已经有的 sprite 不换', () => {
  const rat = new Rat();
  const sprite = new CharSprite(rat);
  rat.spriteOrNull = sprite;
  scene.addMob(rat, 2, { fadeIn: 0.5, replaces: 9 });
  expect(rat.cooldown()).toBe(2);
  expect(rat.sprite).toBe(sprite);
  expect(view.events).toMatchObject([{ kind: 'charAdded', fadeIn: 0.5, replaces: 9 }]);
});

test('游戏结束和首领被击败，各发横幅和声音；英雄已经死了就不放首领的横幅', () => {
  GameScene.gameOver();
  Reflect.set(Dungeon, 'heroOrNull', { isAlive: () => false });
  GameScene.bossSlain();
  expect(view.events).toEqual([{ kind: 'gameOver' }, { kind: 'sound', name: 'snd_death.mp3' }]);
  Reflect.set(Dungeon, 'heroOrNull', { isAlive: () => true });
  GameScene.bossSlain();
  expect(view.events.slice(2)).toEqual([
    { kind: 'bossSlain' },
    { kind: 'sound', name: 'snd_boss.mp3' },
  ]);
});
