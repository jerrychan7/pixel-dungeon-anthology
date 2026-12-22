// 覆盖：[Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#TXT_DESC,activate,desc)、[Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#TXT_DESC,activate,desc)、[Sorrowmoss.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sorrowmoss.java#TXT_DESC,activate,desc)、[Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#TXT_DESC,activate,desc)、[Sungrass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Sungrass.java#TXT_DESC,activate,desc,STEP,pos,attachTo,act,icon,toString,POS,storeInBundle,restoreFromBundle)、[Earthroot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Earthroot.java#TXT_DESC,activate,desc,STEP,pos,level,attachTo,act,absorb,icon,toString,POS,LEVEL,storeInBundle,restoreFromBundle)、[Fadeleaf.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Fadeleaf.java#TXT_DESC,activate,desc)、[Rotberry.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Rotberry.java#TXT_DESC,activate,desc,collect)。
// 八种植物放在一个文件里测，因为准备工作相同。预期值从 Java 推出来，不取实现里的常量。

import type { SmallScene } from '@logic/testing/small-level';
import type { PlantSeed } from '@logic/plants/Plant';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { Fire } from '@logic/actors/blobs/Fire';
import { Freezing } from '@logic/actors/blobs/Freezing';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Blob } from '@logic/actors/blobs/Blob';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { ScrollOfTeleportation } from '@logic/items/scrolls/ScrollOfTeleportation';
import { Terrain } from '@logic/levels/Terrain';
import { files } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { Dreamweed, DreamweedSeed } from '@logic/plants/Dreamweed';
import { Earthroot, EarthrootArmor, EarthrootSeed } from '@logic/plants/Earthroot';
import { Fadeleaf, FadeleafSeed } from '@logic/plants/Fadeleaf';
import { Firebloom, FirebloomSeed } from '@logic/plants/Firebloom';
import { Icecap, IcecapSeed } from '@logic/plants/Icecap';
import { Rotberry, RotberrySeed } from '@logic/plants/Rotberry';
import { Sorrowmoss, SorrowmossSeed } from '@logic/plants/Sorrowmoss';
import { Sungrass, SungrassHealth, SungrassSeed } from '@logic/plants/Sungrass';
import { Dweller, eventsOf, HERO_POS, place, setScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const CELL = 330;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
});

function grow(seed: PlantSeed) {
  return scene.level.plant(seed, CELL);
}

test.each([
  [FirebloomSeed, Firebloom, 'Firebloom', 0, 88, PotionOfLiquidFlame],
  [IcecapSeed, Icecap, 'Icecap', 1, 89, PotionOfFrost],
  [SorrowmossSeed, Sorrowmoss, 'Sorrowmoss', 2, 90, PotionOfToxicGas],
  [DreamweedSeed, Dreamweed, 'Dreamweed', 3, 91, PotionOfInvisibility],
  [SungrassSeed, Sungrass, 'Sungrass', 4, 92, PotionOfHealing],
  [EarthrootSeed, Earthroot, 'Earthroot', 5, 93, PotionOfParalyticGas],
  [FadeleafSeed, Fadeleaf, 'Fadeleaf', 6, 94, PotionOfMindVision],
  [RotberrySeed, Rotberry, 'Rotberry', 7, 95, PotionOfStrength],
])('%o 种出什么、炼出什么', (seedClass, plantClass, name, ...[image, seedImage, potion]) => {
  const seed = new seedClass();
  expect([seed.name(), seed.image()]).toEqual([`seed of ${name}`, seedImage]);
  expect(seed.alchemyClass).toBe(potion);
  const plant = grow(seed);
  expect(plant).toBeInstanceOf(plantClass);
  expect([plant.plantName, plant.image, plant.pos]).toEqual([name, image, CELL]);
  expect(seed.desc()).toBe(plant.desc());
  // 名字用在种子的说明里。
  expect(seed.info()).toContain(name);
});

test('说明', () => {
  expect(
    [Firebloom, Icecap, Sorrowmoss, Dreamweed, Sungrass, Earthroot, Fadeleaf, Rotberry].map((c) =>
      new c().desc(),
    ),
  ).toEqual([
    'When something touches a Firebloom, it bursts into flames.',
    'Upon touching an Icecap excretes a pollen, which freezes everything in its vicinity.',
    'A Sorrowmoss is a flower (not a moss) with razor-sharp petals, coated with a deadly venom.',
    'Upon touching a Dreamweed it secretes a glittering cloud of confusing gas.',
    "Sungrass is renowned for its sap's healing properties.",
    'When a creature touches an Earthroot, its roots create a kind of natural armor around it.',
    'Touching a Fadeleaf will teleport any creature to a random place on the current level.',
    'Berries of this shrub taste like sweet, sweet death.',
  ]);
});

test.each([
  [FirebloomSeed, [['area', 'flame', 5, 0]]],
  [SorrowmossSeed, [['center', 'poisonSplash', 3, 0]]],
  [SungrassSeed, [['area', 'shaft', 3, 0.2]]],
  [EarthrootSeed, [['bottom', 'earth', 8, 0.05]]],
  [FadeleafSeed, [['area', 'light', 3, 0.2]]],
] as const)('%o 看得见时才有粒子，踩的是物品也有', (seedClass, expected) => {
  const seen = grow(new seedClass());
  const events = eventsOf(scene.view, () => {
    seen.activate(null);
  });
  expect(
    events.flatMap((event) =>
      event.kind === 'particles' && 'cell' in event.at && event.at.cell === CELL
        ? [[event.at.part, event.name, event.count, event.interval]]
        : [],
    ),
  ).toEqual(expected);
  expect(scene.level.plants.get(CELL)).toBeNull();

  Dungeon.visible.fill(false);
  const unseen = grow(new seedClass());
  expect(
    eventsOf(scene.view, () => {
      unseen.activate(null);
    }),
  ).toEqual([]);
});

test('火焰花放火，踩的是物品也放', () => {
  grow(new FirebloomSeed()).activate(null);
  const fire = scene.level.blobOf(Fire);
  expect(fire?.cur[CELL]).toBe(2);
  expect(Actor.all().has(fire ?? scene.hero)).toBe(true);
});

test('梦草只对角色放眩晕气', () => {
  grow(new DreamweedSeed()).activate(null);
  expect(scene.level.blobOf(ConfusionGas)).toBeNull();
  grow(new DreamweedSeed()).activate(place(new Dweller(), CELL));
  expect(scene.level.blobOf(ConfusionGas)?.cur[CELL]).toBe(400);
});

describe('冰帽草', () => {
  test('冰冻自己和周围不挡视线的格子，次序按编号', () => {
    scene.level.set(CELL + 1, Terrain.WALL);
    const fire = Blob.seed(CELL, 1, Fire);
    const affect = vi.spyOn(Freezing, 'affect').mockReturnValue(true);
    grow(new IcecapSeed()).activate(null);
    expect(affect.mock.calls).toEqual(
      [-33, -32, -31, -1, 0, 31, 32, 33].map((offset) => [CELL + offset, fire]),
    );
  });

  test('没有火时传 null；途中距离被改写，后面的格子按新的来', () => {
    const affect = vi.spyOn(Freezing, 'affect').mockImplementation(() => {
      PathFinder.distance.fill(PathFinder.UNREACHABLE);
      return true;
    });
    grow(new IcecapSeed()).activate(null);
    expect(affect.mock.calls).toEqual([[CELL - 33, null]]);
  });
});

test.each([
  [3, 5],
  [4, 6],
])('悲伤苔在第 %i 层的中毒是 %i，直接覆盖', (depth, expected) => {
  Dungeon.depth = depth;
  const ch = place(new Dweller(), CELL);
  Buff.affect(ch, Poison).set(100);
  const set = vi.spyOn(Poison.prototype, 'set');
  grow(new SorrowmossSeed()).activate(ch);
  expect(set).toHaveBeenCalledExactlyOnceWith(expected);
});

describe('阳光草', () => {
  test('站着不动时每 5 个时间单位回血量上限的十分之一', () => {
    const ch = place(new Dweller(), CELL);
    ch.HT = 49;
    ch.HP = 40;
    grow(new SungrassSeed()).activate(ch);
    const health = ch.buff(SungrassHealth);
    expect(health?.cooldown()).toBe(0);

    const events = eventsOf(scene.view, () => health?.act());
    expect(ch.HP).toBe(44);
    expect(health?.cooldown()).toBe(5);
    expect(events).toEqual([
      {
        kind: 'particles',
        at: { char: ch.sprite.ref, part: 'area' },
        name: 'healing',
        count: 1,
        interval: 0,
      },
    ]);
    health?.act();
    health?.act();
    expect(ch.HP).toBe(49);
    expect(ch.buff(SungrassHealth)).toBe(health);

    // 满了以后去掉。
    health?.act();
    expect(ch.buff(SungrassHealth)).toBeNull();
  });

  test('走开以后去掉，不回血', () => {
    const ch = place(new Dweller(), CELL);
    ch.HP = 10;
    const health = Buff.affect(ch, SungrassHealth);
    ch.pos = CELL + 1;
    expect(health.act()).toBe(true);
    expect(ch.HP).toBe(10);
    expect(ch.buff(SungrassHealth)).toBeNull();
  });

  test('踩的是物品时没有角色可治', () => {
    expect(() => {
      grow(new SungrassSeed()).activate(null);
    }).not.toThrow();
  });

  test('存下位置；挂到角色身上时改成角色当时的', () => {
    const ch = place(new Dweller(), CELL);
    ch.HP = 10;
    const bundle = files.newBundle();
    Buff.affect(ch, SungrassHealth).storeInBundle(bundle);
    expect(bundle.getInt('pos')).toBe(CELL);

    const other = place(new Dweller(), CELL + 3);
    other.HP = 10;
    const health = new SungrassHealth();
    health.restoreFromBundle(bundle);
    const again = files.newBundle();
    health.storeInBundle(again);
    expect(again.getInt('pos')).toBe(CELL);
    health.attachTo(other);
    health.act();
    expect(other.HP).toBe(14);
  });

  test('图标和名字', () => {
    const health = new SungrassHealth();
    expect([health.icon(), health.toString()]).toEqual([19, 'Herbal healing']);
  });
});

describe('地缚根', () => {
  test('护甲等于血量上限，直接赋值；看得见时震屏', () => {
    const ch = place(new Dweller(), CELL);
    Buff.affect(ch, EarthrootArmor).raiseLevel(100);
    const plant = grow(new EarthrootSeed());
    const events = eventsOf(scene.view, () => {
      plant.activate(ch);
    });
    expect(ch.buff(EarthrootArmor)?.levelValue).toBe(40);
    expect(events).toContainEqual({ kind: 'shake', strength: 1, seconds: 0.4 });
  });

  test('raiseLevel 只在更大时改', () => {
    const armor = new EarthrootArmor();
    armor.raiseLevel(5);
    armor.raiseLevel(3);
    expect(armor.levelValue).toBe(5);
    armor.raiseLevel(7);
    expect(armor.levelValue).toBe(7);
  });

  test('挡住伤害，用完就去掉', () => {
    const ch = place(new Dweller(), CELL);
    const armor = Buff.affect(ch, EarthrootArmor);
    armor.levelValue = 10;
    expect(armor.absorb(4)).toBe(0);
    expect(armor.levelValue).toBe(6);
    expect(ch.buff(EarthrootArmor)).toBe(armor);
    expect(armor.absorb(6)).toBe(0);
    expect(ch.buff(EarthrootArmor)).toBeNull();
    armor.levelValue = 10;
    expect(armor.absorb(13)).toBe(3);
  });

  test('每回合检查，走开就去掉', () => {
    const ch = place(new Dweller(), CELL);
    const armor = Buff.affect(ch, EarthrootArmor);
    expect(armor.act()).toBe(true);
    expect(armor.cooldown()).toBe(1);
    expect(ch.buff(EarthrootArmor)).toBe(armor);
    ch.pos = CELL + 1;
    armor.act();
    expect(ch.buff(EarthrootArmor)).toBeNull();
  });

  test('存下位置和护甲', () => {
    const ch = place(new Dweller(), CELL);
    const armor = Buff.affect(ch, EarthrootArmor);
    armor.levelValue = 8;
    const bundle = files.newBundle();
    armor.storeInBundle(bundle);
    expect([bundle.getInt('pos'), bundle.getInt('level')]).toEqual([CELL, 8]);
    const back = new EarthrootArmor();
    back.restoreFromBundle(bundle);
    expect(back.levelValue).toBe(8);
    const again = files.newBundle();
    back.storeInBundle(again);
    expect(again.getInt('pos')).toBe(CELL);
  });

  test('图标和名字', () => {
    const armor = new EarthrootArmor();
    expect([armor.icon(), armor.toString()]).toEqual([20, 'Herbal armor']);
  });
});

describe('消隐叶', () => {
  test('英雄用传送卷轴的办法，再清掉动作', () => {
    const { hero } = scene;
    const clear = vi.fn<(value: unknown) => void>();
    const teleport = vi.spyOn(ScrollOfTeleportation, 'teleportHero').mockImplementation(() => {
      Object.defineProperty(hero, 'curAction', { set: clear, configurable: true });
    });
    grow(new FadeleafSeed()).activate(hero);
    expect(teleport).toHaveBeenCalledExactlyOnceWith(hero);
    expect(clear).toHaveBeenCalledExactlyOnceWith(null);
  });

  test('怪物直接换格子，不经过 move', () => {
    const ch = place(new Dweller(), CELL);
    const cells = [-1, -1, CELL + 50];
    vi.spyOn(scene.level, 'randomRespawnCell').mockImplementation(() => cells.shift() ?? -1);
    const move = vi.spyOn(ch, 'move');
    const plant = grow(new FadeleafSeed());
    const events = eventsOf(scene.view, () => {
      plant.activate(ch);
    });
    expect(ch.pos).toBe(CELL + 50);
    expect(cells).toEqual([]);
    expect(move).not.toHaveBeenCalled();
    expect(events).toContainEqual({ kind: 'place', char: ch.sprite.ref, cell: CELL + 50 });
  });

  test('最多试 11 次，都不行就留在原地', () => {
    const ch = place(new Dweller(), CELL);
    const random = vi.spyOn(scene.level, 'randomRespawnCell').mockReturnValue(-1);
    grow(new FadeleafSeed()).activate(ch);
    expect(random).toHaveBeenCalledTimes(11);
    expect(ch.pos).toBe(CELL);
  });
});

describe('腐莓', () => {
  test('放毒气，掉一颗种子，缠住角色 3 回合', () => {
    const ch = place(new Dweller(), CELL);
    grow(new RotberrySeed()).activate(ch);
    expect(scene.level.blobOf(ToxicGas)?.cur[CELL]).toBe(100);
    expect(scene.level.heaps.get(CELL)?.peek()).toBeInstanceOf(RotberrySeed);
    expect(scene.level.plants.get(CELL)).toBeNull();
    expect(ch.buff(Roots)?.cooldown()).toBe(3);
  });

  test('踩的是物品也放毒气、掉种子', () => {
    grow(new RotberrySeed()).activate(null);
    expect(scene.level.blobOf(ToxicGas)?.cur[CELL]).toBe(100);
    expect(scene.level.heaps.get(CELL)?.peek()).toBeInstanceOf(RotberrySeed);
  });

  test('捡起种子时引来全部怪物', () => {
    const ch = place(new Dweller(), CELL);
    const beckon = vi.spyOn(ch, 'beckon').mockImplementation(() => {});
    const { backpack } = scene.hero.belongings;
    const events = eventsOf(scene.view, () => {
      expect(new RotberrySeed().collect(backpack)).toBe(true);
    });
    expect(beckon).toHaveBeenCalledExactlyOnceWith(HERO_POS);
    expect(events).toContainEqual({
      kind: 'particles',
      at: { cell: HERO_POS, part: 'center' },
      name: 'scream',
      count: 3,
      interval: 0.3,
    });
    expect(events).toContainEqual({ kind: 'sound', name: Assets.SND_CHALLENGE });
    expect(scene.log).toEqual([
      { kind: 'warning', text: 'The seed emits a roar that echoes throughout the dungeon!' },
    ]);
  });

  test('背包放不下，或者还没有关卡时不吼', () => {
    const { backpack } = scene.hero.belongings;
    const roars = () => scene.log.filter((message) => message.kind === 'warning');
    backpack.size = 0;
    expect(new RotberrySeed().collect(backpack)).toBe(false);
    expect(roars()).toEqual([]);

    backpack.size = 10;
    Dungeon.levelOrNull = null;
    expect(new RotberrySeed().collect(backpack)).toBe(true);
    expect(roars()).toEqual([]);
  });
});
