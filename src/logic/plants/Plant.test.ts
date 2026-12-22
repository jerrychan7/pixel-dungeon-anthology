// 覆盖：[Plant.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Plant.java#pos,activate,wither,POS,restoreFromBundle,storeInBundle,desc:91-93,AC_PLANT,TXT_INFO,TIME_TO_PLANT,plantClass,alchemyClass,actions,onThrow,execute,couch,isUpgradable,isIdentified,price,info)。

import { beforeEach, expect, test, vi } from 'vitest';
import type { SmallScene } from '@logic/testing/small-level';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Generator } from '@logic/items/Generator';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { files, Random } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { Dweller, eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';

const CELL = 10 * LevelGrid.WIDTH + 10;

class Fern extends Plant {
  constructor() {
    super();
    this.plantName = 'Fern';
    this.image = 5;
  }
}

class FernSeed extends PlantSeed {
  constructor() {
    super();
    this.plantClass = Fern;
    this.plantName = 'Fern';
    this.nameValue = 'seed of Fern';
  }
  override desc(): string {
    return 'Green.';
  }
}

let scene: SmallScene;

beforeEach(() => {
  scene = setScene();
});

function growAt(cell: number): Plant {
  return scene.level.plant(new FernSeed(), cell);
}

test('枯萎：从关卡里拿掉，画面开着时通知', () => {
  growAt(CELL).wither();
  expect(scene.level.plants.get(CELL)).toBeNull();
  const again = growAt(CELL);
  GameScene.isOpen = true;
  expect(
    eventsOf(scene.view, () => {
      again.wither();
    }),
  ).toEqual([{ kind: 'plantRemoved', cell: CELL }]);
});

test('守望者踩到时得到树皮护甲，强度是生命上限的三分之一取整', () => {
  scene.hero.subClass = 'WARDEN';
  scene.hero.HT = 32;
  growAt(CELL).activate(scene.hero);
  expect(scene.hero.buff(Barkskin)?.level()).toBe(10);
  expect(scene.level.plants.get(CELL)).toBeNull();
});

test('别的专精、怪物、物品踩到时没有树皮护甲，照样枯萎', () => {
  const mob = place(new Dweller(), CELL + 5);
  for (const ch of [scene.hero, mob, null]) {
    growAt(CELL).activate(ch);
    expect(ch?.buff(Barkskin) ?? null).toBeNull();
    expect(scene.level.plants.get(CELL)).toBeNull();
  }
});

test('英雄是守望者时，不管谁踩的，种子和露水各抽一次', () => {
  scene.hero.subClass = 'WARDEN';
  const seed = new FernSeed();
  vi.spyOn(Generator, 'randomOf').mockReturnValue(seed);
  const rolls = vi.spyOn(Random, 'Int');

  rolls.mockReturnValue(1);
  growAt(CELL).activate(null);
  expect(rolls.mock.calls).toEqual([[5], [5]]);
  expect(scene.level.heaps.get(CELL)).toBeNull();

  rolls.mockReturnValueOnce(0).mockReturnValueOnce(1);
  growAt(CELL).activate(null);
  expect(scene.level.heaps.get(CELL)?.items).toEqual([seed]);

  rolls.mockReturnValueOnce(1).mockReturnValueOnce(0);
  growAt(CELL + 1).activate(null);
  expect(scene.level.heaps.get(CELL + 1)?.peek()).toBeInstanceOf(Dewdrop);
  vi.restoreAllMocks();
});

test('英雄不是守望者时不掉东西，也不取随机数', () => {
  const rolls = vi.spyOn(Random, 'Int');
  growAt(CELL).activate(null);
  expect(rolls).not.toHaveBeenCalled();
  vi.restoreAllMocks();
});

test('只存位置', () => {
  const bundle = files.newBundle();
  growAt(CELL).storeInBundle(bundle);
  expect(bundle.fields()).toEqual(['pos']);
  const restored = new Fern();
  restored.restoreFromBundle(bundle);
  expect(restored.pos).toBe(CELL);
  expect(restored.desc()).toBeNull();
});

test('种子：能堆叠、默认扔出去、归在种子一类', () => {
  const seed = new FernSeed();
  expect(seed.stackable).toBe(true);
  expect(seed.defaultAction).toBe('THROW');
  expect(seed.category()).toBe('SEED');
  expect(seed.alchemyClass).toBeNull();
  expect(seed.isUpgradable()).toBe(false);
  expect(seed.isIdentified()).toBe(true);
  expect(seed.actions(scene.hero)).toEqual(['DROP', 'THROW', 'PLANT']);
  seed.setQuantity(3);
  expect(seed.price()).toBe(30);
  expect(seed.info()).toBe('Throw this seed to the place where you want to grow a Fern.\n\nGreen.');
});

test('落地时种下；炼金锅和坑里按普通物品处理', () => {
  new FernSeed().onThrow(CELL);
  expect(scene.level.plants.get(CELL)).toBeInstanceOf(Fern);
  expect(scene.level.heaps.get(CELL)).toBeNull();

  scene.level.map[CELL + 1] = Terrain.ALCHEMY;
  new FernSeed().onThrow(CELL + 1);
  expect(scene.level.plants.get(CELL + 1)).toBeNull();

  scene.level.set(CELL + 2, Terrain.CHASM);
  const seed = new FernSeed();
  seed.onThrow(CELL + 2);
  expect(scene.level.plants.get(CELL + 2)).toBeNull();
  expect(Dungeon.droppedItems.get(Dungeon.depth + 1)).toEqual([seed]);
});

test('种下：分出一颗种在脚下，花一回合，等动作放完', () => {
  const seed = new FernSeed();
  seed.setQuantity(2);
  seed.collect(scene.hero.belongings.backpack);
  const before = scene.hero.cooldown();
  const events = eventsOf(scene.view, () => {
    seed.execute(scene.hero, PlantSeed.AC_PLANT);
  });
  expect(scene.level.plants.get(HERO_POS)).toBeInstanceOf(Fern);
  expect(seed.quantity()).toBe(1);
  expect(scene.hero.cooldown() - before).toBe(1);
  expect(scene.hero.ready).toBe(false);
  expect(events.at(-1)).toMatchObject({ kind: 'act', pose: 'operate', cell: HERO_POS });
  expect(events.at(-1)).toHaveProperty('wait');
});

test('别的动作交给普通物品', () => {
  const seed = new FernSeed();
  seed.collect(scene.hero.belongings.backpack);
  seed.execute(scene.hero, 'DROP');
  expect(scene.level.heaps.get(HERO_POS)?.items).toEqual([seed]);
  expect(scene.level.plants.get(HERO_POS)).toBeNull();
});

test('造植物：设好位置，看得见时放声音；格子不在地图里、没有写植物的类时抛错', () => {
  let plant: Plant | null = null;
  const events = eventsOf(scene.view, () => {
    plant = new FernSeed().couch(CELL);
  });
  expect(plant).toMatchObject({ pos: CELL, image: 5 });
  expect(events).toEqual([{ kind: 'sound', name: 'snd_plant.mp3' }]);

  Dungeon.visible[CELL] = false;
  expect(
    eventsOf(scene.view, () => {
      new FernSeed().couch(CELL);
    }),
  ).toEqual([]);

  expect(() => new FernSeed().couch(-1)).toThrow('越界');
  class Bare extends PlantSeed {}
  expect(() => new Bare().couch(CELL)).toThrow('plantClass');
});
