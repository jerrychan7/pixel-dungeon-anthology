// 覆盖：[CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#CorpseDust)、[DarkGold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DarkGold.java#DarkGold)、[DwarfToken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DwarfToken.java#DwarfToken)、[RatSkull.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/RatSkull.java#RatSkull)、[DriedRose.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DriedRose.java#DriedRose)、[PhantomFish.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/PhantomFish.java#PhantomFish)、[Pickaxe.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/Pickaxe.java#Pickaxe)、[Keyring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/Keyring.java#Keyring)、[ScrollHolder.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/ScrollHolder.java#ScrollHolder)、[SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#SeedPouch)、[WandHolster.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/WandHolster.java#WandHolster)、[MysteryMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/MysteryMeat.java#MysteryMeat)、[FrozenCarpaccio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/FrozenCarpaccio.java#FrozenCarpaccio)、[ChargrilledMeat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/food/ChargrilledMeat.java#ChargrilledMeat)、[IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#IronKey)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Burning } from '@logic/actors/buffs/Burning';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Slow } from '@logic/actors/buffs/Slow';
import { Bat } from '@logic/actors/mobs/Bat';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { Keyring } from '@logic/items/bags/Keyring';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { IronKey } from '@logic/items/keys/IronKey';
import { CorpseDust } from '@logic/items/quest/CorpseDust';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DriedRose } from '@logic/items/quest/DriedRose';
import { Potion } from '@logic/items/potions/Potion';
import { Wand } from '@logic/items/wands/Wand';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { PhantomFish } from '@logic/items/quest/PhantomFish';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { registerAll } from '@logic/register-all';
import { newItemWorld } from '@logic/testing/item-world';
import { useRolls, pick } from '@logic/testing/rolls';
import { at } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  Potion.initColors();
  Wand.initWoods();
});

test('任务物品的价格和固定性质', () => {
  const ore = new DarkGold();
  ore.setQuantity(15);
  const token = new DwarfToken();
  token.setQuantity(3);
  expect([ore.price(), token.price(), new RatSkull().price(), new DriedRose().price()]).toEqual([
    15, 300, 100, 0,
  ]);
  const all = [new CorpseDust(), ore, token, new RatSkull(), new DriedRose(), new PhantomFish()];
  for (const item of all) {
    expect([item.unique, item.isUpgradable(), item.isIdentified()]).toEqual([true, false, true]);
  }
  const dust = new CorpseDust();
  expect([dust.cursed, dust.cursedKnown]).toEqual([true, true]);
});

test('幻影鱼吃了隐身，不在了', () => {
  const fish = new PhantomFish();
  fish.collectToBackpack();
  fish.execute(world.hero, 'EAT');
  expect(world.hero.buff(Invisibility)).not.toBeNull();
  expect(world.hero.belongings.backpack.items).toEqual([]);
});

describe('鹤嘴锄', () => {
  test('打蝙蝠且这一下打死时沾血', () => {
    const axe = new Pickaxe();
    const bat = new Bat();
    bat.HP = 10;
    axe.proc(world.hero, bat, 9);
    expect(axe.bloodStained).toBe(false);
    const rat = new Rat();
    rat.HP = 1;
    axe.proc(world.hero, rat, 9);
    expect(axe.bloodStained).toBe(false);
    axe.proc(world.hero, bat, 10);
    expect(axe.bloodStained).toBe(true);
    expect(axe.glowing()).not.toBeNull();
  });

  test('只在矿洞层挖得动', () => {
    const axe = new Pickaxe();
    const vein = world.hero.pos + at(LevelGrid.NEIGHBOURS8, 0);
    world.level.map[vein] = Terrain.WALL_DECO;
    const spend = vi.spyOn(world.hero, 'spend');
    Dungeon.depth = 10;
    axe.execute(world.hero, 'MINE');
    expect(spend).not.toHaveBeenCalled();
    Dungeon.depth = 11;
    axe.execute(world.hero, 'MINE');
    expect(spend).toHaveBeenCalledWith(2);
  });
});

test('四种小包各收一类，价格固定', () => {
  const bags = [new Keyring(), new ScrollHolder(), new SeedPouch(), new WandHolster()];
  expect(bags.map((bag) => bag.price())).toEqual([50, 50, 50, 50]);
  expect(bags.map((bag) => bag.size)).toEqual([12, 12, 8, 12]);
  expect(bags.map((bag) => bag.grab(new IronKey()))).toEqual([true, false, false, false]);
  expect(at(bags, 3).grab(new WandOfBlink())).toBe(true);
});

test('整个法杖袋丢下时里面的法杖停止充能', () => {
  const holster = new WandHolster();
  holster.collectToBackpack();
  const wand = new WandOfBlink();
  wand.collectToBackpack();
  expect(holster.items).toContain(wand);
  const stop = vi.spyOn(wand, 'stopCharging');
  holster.detachAll(world.hero.belongings.backpack);
  expect(stop).toHaveBeenCalledTimes(1);
});

test('铁钥匙只数当前层的', () => {
  Dungeon.depth = 3;
  const here = new IronKey();
  here.collectToBackpack();
  const other = new IronKey();
  other.depth = 2;
  other.collectToBackpack();
  expect(IronKey.curDepthQuantity).toBe(1);
  here.detachAll(world.hero.belongings.backpack);
  expect(IronKey.curDepthQuantity).toBe(0);
  expect(other.toString()).toBe('iron key from depth 2');
});

test('cook 造出同样数量的肉，不改原来的', () => {
  const meat = new MysteryMeat();
  meat.setQuantity(3);
  expect(ChargrilledMeat.cook(meat).quantity()).toBe(3);
  expect(FrozenCarpaccio.cook(meat).quantity()).toBe(3);
  expect(meat.quantity()).toBe(3);
});

describe('吃神秘的肉和冻肉片以后的随机结果', () => {
  function eat(food: MysteryMeat | FrozenCarpaccio, result: number): void {
    food.collectToBackpack();
    const rolls = useRolls(world.view, [pick(result, 5)]);
    food.execute(world.hero, 'EAT');
    expect(rolls.rest()).toEqual([]);
  }

  test.each([
    [0, Burning],
    [1, Roots],
    [2, Poison],
    [3, Slow],
  ] as const)('神秘的肉第 %i 种', (result, buff) => {
    eat(new MysteryMeat(), result);
    expect(world.hero.buff(buff)).not.toBeNull();
  });

  test('冻肉片：隐身', () => {
    eat(new FrozenCarpaccio(), 0);
    expect(world.hero.buff(Invisibility)).not.toBeNull();
  });

  test('冻肉片：回血是上限的四分之一，截断', () => {
    world.hero.HT = 22;
    world.hero.HP = 1;
    eat(new FrozenCarpaccio(), 3);
    expect(world.hero.HP).toBe(6);
  });
});
