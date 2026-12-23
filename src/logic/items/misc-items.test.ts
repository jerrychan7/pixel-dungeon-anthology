// 覆盖：[Gold.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Gold.java#Gold)、[DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#DewVial)、[Torch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Torch.java#Torch)、[Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#Ankh)、[Amulet.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Amulet.java#Amulet)、[ArmorKit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/ArmorKit.java#ArmorKit)、[Weightstone.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Weightstone.java#Weightstone)、[TomeOfMastery.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/TomeOfMastery.java#TomeOfMastery)、[Bomb.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Bomb.java#Bomb)、[Honeypot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Honeypot.java#Honeypot)、[LloydsBeacon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/LloydsBeacon.java#LloydsBeacon)。

import type { Bundlable } from '@logic/Bundlable';
import type { ItemWorld } from '@logic/testing/item-world';
import { Actor } from '@logic/actors/Actor';
import { Badges } from '@logic/Badges';
import { Light } from '@logic/actors/buffs/Light';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Dungeon } from '@logic/Dungeon';
import { itemRef } from '@logic/item-refs';
import { Amulet } from '@logic/items/Amulet';
import { Ankh } from '@logic/items/Ankh';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { ArmorKit } from '@logic/items/ArmorKit';
import { Bomb } from '@logic/items/Bomb';
import { Dewdrop } from '@logic/items/Dewdrop';
import { DewVial } from '@logic/items/DewVial';
import { Gold } from '@logic/items/Gold';
import { Honeypot } from '@logic/items/Honeypot';
import { LloydsBeacon } from '@logic/items/LloydsBeacon';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Torch } from '@logic/items/Torch';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { WeaponImbue } from '@logic/items/weapon/Weapon';
import { Weightstone } from '@logic/items/Weightstone';
import { answerQuestion } from '@logic/questions';
import { registerAll, storedClasses } from '@logic/register-all';
import { Statistics } from '@logic/Statistics';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { Bundle } from '@platform/Bundle';
import { at, present } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  registerStored(storedClasses());
  Badges.loadGlobal();
});

function reload<T extends Bundlable>(item: T, c: abstract new (...args: never[]) => T): T {
  const bundle = new Bundle();
  bundle.put('it', item);
  const read = present(Bundle.read(Bundle.write(bundle)), '容器').get('it');
  if (!(read instanceof c)) {
    throw new TypeError('读回来的不是同一类。');
  }
  return read;
}

function dew(n: number): Dewdrop {
  const drop = new Dewdrop();
  drop.setQuantity(n);
  return drop;
}

const leaveKinds = () => world.view.events.flatMap((e) => (e.kind === 'leave' ? [e.to] : []));

function answer(option: number): void {
  const q = present(world.view.questions.at(-1), '问题');
  answerQuestion(q.id, { option });
}

describe('金币', () => {
  test('数量可以是 0，说明分三种', () => {
    expect([new Gold().quantity(), new Gold(0).quantity(), new Gold(7).quantity()]).toEqual([
      1, 0, 7,
    ]);
    expect(new Gold(0).info()).toBe('Collect gold coins to spend them later in a shop.');
    expect(new Gold().info()).toMatch(/^One gold coin\./);
    expect(new Gold(7).info()).toMatch(/^A pile of 7 gold coins\./);
    expect(new Gold().actions(world.hero)).toEqual([]);
  });

  test('捡起加到总数和统计，不进背包', () => {
    Dungeon.gold = 5;
    expect(new Gold(7).doPickUp(world.hero)).toBe(true);
    expect([Dungeon.gold, Statistics.goldCollected]).toEqual([12, 7]);
    expect(world.hero.belongings.backpack.items).toEqual([]);
    expect(world.view.events).toContainEqual({
      kind: 'sound',
      name: 'snd_gold.mp3',
      volume: 1,
      rate: { min: 0.9, max: 1.1 },
    });
  });

  test('存档保住金额', () => {
    expect(reload(new Gold(33), Gold).quantity()).toBe(33);
  });

  test('随机金额按层数', () => {
    Dungeon.depth = 3;
    for (let i = 0; i < 50; i += 1) {
      const n = new Gold().random().quantity();
      expect(n).toBeGreaterThanOrEqual(50);
      expect(n).toBeLessThan(100);
    }
  });
});

describe('露水瓶', () => {
  test('空瓶不能喝，不花时间', () => {
    const vial = new DewVial();
    const spend = vi.spyOn(world.hero, 'spend');
    expect(vial.actions(world.hero)).not.toContain('DRINK');
    vial.executeDefault(world.hero);
    expect(spend).not.toHaveBeenCalled();
  });

  test('满瓶回血并清空，存档保住水量', () => {
    const vial = new DewVial();
    vial.fill();
    expect(reload(vial, DewVial).status()).toBe('10/10');
    expect(vial.toString()).toBe('dew vial (10/10)');
    expect(vial.glowing()).not.toBeNull();
    world.hero.HP = 1;
    vial.executeDefault(world.hero);
    expect(world.hero.HP).toBe(world.hero.HT);
    expect(vial.status()).toBe('0/10');
  });

  test('收露珠到上限为止；只有满瓶会自动喝', () => {
    const vial = new DewVial();
    vial.collectToBackpack();
    vial.collectDew(dew(9));
    world.hero.HP = 1;
    DewVial.autoDrink(world.hero);
    expect(world.hero.HP).toBe(1);
    vial.collectDew(dew(5));
    expect(vial.status()).toBe('10/10');
    DewVial.autoDrink(world.hero);
    expect(world.hero.HP).toBe(world.hero.HT);
  });

  test('半瓶按幂回血', () => {
    const vial = new DewVial();
    vial.collectDew(dew(5));
    world.hero.HT = 100;
    world.hero.HP = 1;
    vial.executeDefault(world.hero);
    expect(world.hero.HP).toBe(1 + Math.ceil((5 ** Math.log10(20) / 20) * 100));
  });
});

test('价格按数量算', () => {
  const prices = [new Ankh(), new Torch(), new Weightstone(), new Bomb(), new Honeypot()].map(
    (item) => {
      item.setQuantity(2);
      return item.price();
    },
  );
  expect(prices).toEqual([100, 20, 80, 20, 100]);
});

test('火把：取出一个，时间累加', () => {
  const torch = new Torch();
  torch.setQuantity(2);
  torch.collectToBackpack();
  torch.execute(world.hero, 'LIGHT');
  torch.execute(world.hero, 'LIGHT');
  expect(world.hero.buff(Light)).not.toBeNull();
  expect(world.hero.belongings.backpack.items).toEqual([]);
});

describe('护符', () => {
  test('第一次捡起切到护符页，以后不再切', () => {
    expect(new Amulet().doPickUp(world.hero)).toBe(true);
    expect(Statistics.amuletObtained).toBe(true);
    expect(leaveKinds()).toEqual(['amulet']);
    world.view.events.length = 0;
    new Amulet().doPickUp(world.hero);
    expect(leaveKinds()).toEqual([]);
  });

  test('结束游戏不显示文字', () => {
    new Amulet().execute(world.hero, 'END THE GAME');
    expect(world.view.events).toContainEqual({ kind: 'leave', to: 'amulet', noText: true });
  });
});

test('护甲工具包换掉正穿着的护甲', () => {
  const kit = new ArmorKit();
  kit.collectToBackpack();
  const armor = new ClothArmor();
  armor.cursed = true;
  world.hero.belongings.armor = armor;
  kit.execute(world.hero, 'APPLY');
  const q = present(world.view.questions.at(-1), '问题');
  answerQuestion(q.id, { item: itemRef(armor) });
  expect(world.hero.belongings.armor).not.toBe(armor);
  expect(world.hero.belongings.armor.DR()).toBe(armor.DR());
  expect(world.hero.belongings.backpack.items).toEqual([]);
});

describe('磨刀石', () => {
  function apply(imbue: WeaponImbue): Dagger {
    const stone = new Weightstone();
    stone.collectToBackpack();
    const dagger = new Dagger();
    dagger.imbue = imbue;
    dagger.collectToBackpack();
    stone.execute(world.hero, 'APPLY');
    const q = present(world.view.questions.at(-1), '问题');
    answerQuestion(q.id, { item: itemRef(dagger) });
    return dagger;
  }

  const labels = () => {
    const q = present(world.view.questions.at(-1), '问题');
    return q.kind === 'dialog' ? q.options.map((o) => o.label) : [];
  };

  test('没配过重列两项', () => {
    const dagger = apply(WeaponImbue.NONE);
    expect(labels()).toEqual(['For speed', 'For accuracy', 'Never mind']);
    answer(1);
    expect(dagger.imbue).toBe(WeaponImbue.ACCURACY);
    expect(world.hero.belongings.backpack.items).toEqual([dagger]);
  });

  test('配过的那一项不列；取消不消耗', () => {
    const dagger = apply(WeaponImbue.SPEED);
    expect(labels()).toEqual(['For accuracy', 'Never mind']);
    answer(1);
    expect(dagger.imbue).toBe(WeaponImbue.SPEED);
    expect(world.hero.belongings.backpack.items).toHaveLength(2);
  });
});

describe('精通之书', () => {
  test('按职业给两个子职业，选了以后取出书', () => {
    world.hero.heroClass = HeroClass.WARRIOR;
    const tome = new TomeOfMastery();
    tome.collectToBackpack();
    expect(tome.name()).toBe('Tome of Mastery');
    tome.execute(world.hero, 'READ');
    answer(2);
    expect(world.hero.subClass).toBe(HeroSubClass.NONE);
    tome.execute(world.hero, 'READ');
    answer(1);
    expect(world.hero.subClass).toBe(HeroSubClass.BERSERKER);
    expect(world.hero.belongings.backpack.items).toEqual([]);
    expect(new TomeOfMastery().name()).toBe('Tome of Remastery');
  });

  test('已经是其中一个时只给另一个', () => {
    world.hero.heroClass = HeroClass.MAGE;
    world.hero.subClass = HeroSubClass.BATTLEMAGE;
    const tome = new TomeOfMastery();
    tome.collectToBackpack();
    tome.execute(world.hero, 'READ');
    answer(0);
    expect(world.hero.subClass).toBe(HeroSubClass.WARLOCK);
  });
});

describe('炸弹', () => {
  test('伤到落点周围的角色，包括自己', () => {
    Dungeon.depth = 4;
    Actor.add(world.hero);
    Actor.occupyCell(world.hero);
    const damage = vi.spyOn(world.hero, 'damage');
    const bomb = new Bomb();
    bomb.onThrow(HERO_CELL + 1);
    expect(damage).toHaveBeenCalledTimes(1);
    expect(damage.mock.calls[0]?.[1]).toBe(bomb);
  });

  test('个数是 1 到 3', () => {
    const counts = new Set(Array.from({ length: 60 }, () => new Bomb().random().quantity()));
    expect([...counts].toSorted((a, b) => a - b)).toEqual([1, 2, 3]);
  });
});

describe('蜂蜜罐', () => {
  test('打碎放出一只满血的蜜蜂', () => {
    const pot = new Honeypot();
    pot.collectToBackpack();
    pot.onThrow(HERO_CELL + 3);
    const bee = at([...world.level.mobs], 0);
    expect(bee).toBeInstanceOf(Bee);
    expect([bee.pos, bee.HP]).toEqual([HERO_CELL + 3, bee.HT]);
  });

  test('脚下打碎时蜜蜂在旁边四格，罐子少一个', () => {
    Actor.add(world.hero);
    Actor.occupyCell(world.hero);
    const pot = new Honeypot();
    pot.collectToBackpack();
    pot.execute(world.hero, 'SHATTER');
    const bee = at([...world.level.mobs], 0);
    expect([1, -1, 32, -32]).toContain(bee.pos - HERO_CELL);
    expect(world.hero.belongings.backpack.items).toEqual([]);
  });
});

describe('信标', () => {
  function beacon(): LloydsBeacon {
    const item = new LloydsBeacon();
    item.collectToBackpack();
    Actor.add(world.hero);
    Actor.occupyCell(world.hero);
    return item;
  }

  test('头目层花时间但不能设置', () => {
    Dungeon.depth = 5;
    const item = beacon();
    const spend = vi.spyOn(world.hero, 'spend');
    item.execute(world.hero, 'SET');
    expect(spend).toHaveBeenCalledWith(1);
    expect(item.actions(world.hero)).not.toContain('RETURN');
  });

  test('旁边有角色时不能用，不花时间', () => {
    const item = beacon();
    const spy = vi.spyOn(Actor, 'findChar').mockReturnValue(world.hero);
    const spend = vi.spyOn(world.hero, 'spend');
    item.execute(world.hero, 'SET');
    expect(spend).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  test('设置、存档、返回别的层', () => {
    const item = beacon();
    item.execute(world.hero, 'SET');
    expect(item.info()).toMatch(/level 1 of Pixel Dungeon/);
    expect(item.actions(world.hero)).toContain('RETURN');
    const read = reload(item, LloydsBeacon);
    expect(read.glowing()).not.toBeNull();
    expect(read.actions(world.hero)).toContain('RETURN');
    Dungeon.depth = 2;
    item.execute(world.hero, 'RETURN');
    expect(leaveKinds()).toEqual(['return']);
    expect(item.glowing()).toBeNull();
    expect(reload(item, LloydsBeacon).actions(world.hero)).not.toContain('RETURN');
  });

  test('返回同一层：移过去并清掉设置', () => {
    const item = beacon();
    item.execute(world.hero, 'SET');
    world.hero.pos = HERO_CELL + 5;
    item.execute(world.hero, 'RETURN');
    expect(world.hero.pos).toBe(HERO_CELL);
    expect(item.glowing()).toBeNull();
  });
});
