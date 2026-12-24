// 覆盖：[Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#Fire,TXT_BLAZING,ORANGE,proc,glowing,name)、[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Poison.java#Poison,TXT_VENOMOUS,PURPLE,proc,glowing,name)、[Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#Death,TXT_GRIM,BLACK,proc,glowing,name)、[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#Paralysis,TXT_STUNNING,YELLOW,proc,glowing,name)、[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#Slow,TXT_CHILLING,BLUE,proc,glowing,name)、[Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#Leech,TXT_VAMPIRIC,RED,proc,glowing,name)、[Shock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Shock.java#Shock,TXT_SHOCKING,proc,name,affected,points,nPoints,hit)、[Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#Instability,TXT_UNSTABLE,proc,name)、[Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#Horror,TXT_ELDRITCH,GREY,proc,glowing,name)、[Luck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Luck.java#Luck,TXT_LUCKY,GREEN,proc,glowing,name)、[Tempering.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Tempering.java#Tempering,TXT_TEMPERED,GRAY,proc,glowing,name)。
// 1.9.2a 的部分对照 [Slowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slowness.java#proc)。

import type { Enchantment } from '@logic/items/weapon/Weapon';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { enchantmentChances } from '@content/enchantments';
import { Actor } from '@logic/actors/Actor';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis as ParalysisBuff } from '@logic/actors/buffs/Paralysis';
import { Poison as PoisonBuff } from '@logic/actors/buffs/Poison';
import { Slow as SlowBuff } from '@logic/actors/buffs/Slow';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Mob } from '@logic/actors/mobs/Mob';
import { Badges } from '@logic/Badges';
import { OpenLevel } from '@logic/testing/actors';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Ring } from '@logic/items/rings/Ring';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { itemsRings } from '@logic/register/items-rings';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { itemsWeaponEnchantments } from '@logic/register/items-weapon-enchantments';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { pick, useRolls, type Rolls } from '@logic/testing/rolls';
import { Death } from './Death';
import { Fire } from './Fire';
import { Horror } from './Horror';
import { Instability } from './Instability';
import { Leech } from './Leech';
import { Luck } from './Luck';
import { Paralysis } from './Paralysis';
import { Poison } from './Poison';
import { Shock } from './Shock';
import { Bundle } from '@platform/Bundle';
import { registerStored } from '@logic/testing/register-stored';
import { storedClasses } from '@logic/register-all';
import { Slowness } from './Slowness';
import { Tempering } from './Tempering';

class Dummy extends Mob {
  readonly hits: { dmg: number; src: object }[] = [];
  rolls: number[] = [];
  immune: unknown[] = [];

  constructor(pos: number) {
    super();
    this.pos = pos;
    this.HP = 100;
    this.HT = 100;
    this.spriteOrNull = new CharSprite(this);
    Actor.add(this);
    Actor.occupyCell(this);
  }

  override damage(dmg: number, src: object): void {
    this.hits.push({ dmg, src });
    super.damage(dmg, src);
  }

  override damageRoll(): number {
    const value = this.rolls.shift();
    if (value === undefined) {
      throw new Error('掷伤害的次数多了。');
    }
    return value;
  }

  override immunities(): ReadonlySet<unknown> {
    return new Set(this.immune);
  }
}

function newHero(pos: number): Hero {
  const hero = new Hero();
  hero.pos = pos;
  hero.HP = 60;
  hero.HT = 60;
  hero.spriteOrNull = new CharSprite(hero);
  Dungeon.hero = hero;
  Actor.add(hero);
  Actor.occupyCell(hero);
  return hero;
}

const A = 5 * LevelGrid.WIDTH + 5;
const B = A + 1;

let view: FakeView;
let rolls: Rolls;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  // 减速附魔的时长要查元素戒指的效果。
  fillClasses({ ...actorsBuffs.classes(), ...itemsRings.classes() });
  // 打死怪物时要从这一层里删掉它。
  Dungeon.level = new OpenLevel();
  Badges.loadGlobal();
  roll();
});

// 每条测试都要正好用完写好的随机数。
afterEach(() => {
  expect(rolls.rest()).toEqual([]);
});

function roll(...values: number[]): void {
  rolls = useRolls(view, values);
}

// 等级是 level 的武器。
function weaponOf(level: number): Dagger {
  const weapon = new Dagger();
  weapon.setLevel(level);
  return weapon;
}

function particles(): unknown[] {
  return view.events.filter(({ kind }) => kind === 'particles');
}

const looks: [string, new () => Enchantment, string, number, number][] = [
  ['Fire', Fire, 'blazing dagger', 0xff4400, 1],
  ['Poison', Poison, 'venomous dagger', 0x4400aa, 1],
  ['Death', Death, 'grim dagger', 0x000000, 1],
  ['Paralysis', Paralysis, 'stunning dagger', 0xccaa44, 1],
  ['Leech', Leech, 'vampiric dagger', 0x660022, 1],
  ['Slowness', Slowness, 'chilling dagger', 0x0044ff, 1],
  ['Shock', Shock, 'shocking dagger', 0xffffff, 0.6],
  ['Instability', Instability, 'unstable dagger', 0xffffff, 0.6],
  ['Horror', Horror, 'eldritch dagger', 0x222222, 1],
  ['Luck', Luck, 'lucky dagger', 0x00ff00, 1],
  ['Tempering', Tempering, 'tempered dagger', 0xcc8888, 1],
];

test.each(looks)('%s 的名字和发光颜色', (_, Kind, name, color, period) => {
  const weapon = weaponOf(0).enchantWith(new Kind());
  expect(weapon.name()).toBe(name);
  expect(weapon.glowing()).toEqual({ color, period });
});

// 每种附魔触发需要的最小随机数：Random.Int(等级 + n) >= n - 1。
describe('触发的边界', () => {
  const chances: [string, new () => Enchantment, number, number, number[]][] = [
    ['Fire', Fire, 3, 2, [0.9, 0]],
    ['Poison', Poison, 3, 2, []],
    ['Death', Death, 100, 92, []],
    ['Paralysis', Paralysis, 8, 7, [0]],
    ['Slowness', Slowness, 4, 3, [0]],
    ['Shock', Shock, 4, 3, [0]],
    ['Horror', Horror, 5, 4, []],
  ];

  test.each(chances)('%s', (_, Kind, n, least, after) => {
    for (const level of [0, 2]) {
      const attacker = new Dummy(A);
      const defender = new Dummy(B);
      newHero(A + 200);
      roll(pick(least, n + level), ...after);
      expect(new Kind().proc(weaponOf(level), attacker, defender, 2)).toBe(true);
      expect(rolls.rest()).toEqual([]);

      roll(pick(least - 1, n + level));
      expect(new Kind().proc(weaponOf(level), attacker, defender, 2)).toBe(false);
      expect(rolls.rest()).toEqual([]);
    }
  });

  test.each(chances)('%s：负的等级按 0 算', (_, Kind, n, least, after) => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    newHero(A + 200);
    roll(pick(least, n), ...after);
    expect(new Kind().proc(weaponOf(-3), attacker, defender, 2)).toBe(true);
  });
});

describe('Fire', () => {
  test('一半的可能点燃，不管点没点燃都有伤害，来源是附魔自己', () => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    const fire = new Fire();

    // 等级 2：伤害是 Random.Int(1, 4)。
    roll(pick(4, 5), 0.6, 0.99);
    fire.proc(weaponOf(2), attacker, defender, 10);
    expect(defender.buff(Burning)).toBeNull();
    expect(defender.hits).toEqual([{ dmg: 3, src: fire }]);
    expect(particles()).toEqual([
      {
        kind: 'particles',
        at: { char: defender.sprite.ref, part: 'area' },
        name: 'flame',
        count: 3,
        interval: 0,
      },
    ]);

    roll(pick(4, 5), 0.4, 0);
    fire.proc(weaponOf(2), attacker, defender, 10);
    expect(defender.buff(Burning)).not.toBeNull();
    expect(defender.hits[1]).toEqual({ dmg: 1, src: fire });
  });
});

test('Poison：时长直接覆盖，可以变短', () => {
  const defender = new Dummy(B);
  roll(pick(5, 6), pick(2, 3));
  new Poison().proc(weaponOf(3), new Dummy(A), defender, 1);
  const buff = defender.buff(PoisonBuff);
  expect(buff).toHaveProperty('left', 4);
  new Poison().proc(weaponOf(0), new Dummy(A), defender, 1);
  expect(defender.buff(PoisonBuff)).toBe(buff);
  expect(buff).toHaveProperty('left', 1);
});

describe('Death', () => {
  test('造成等于当前生命的伤害；英雄打死时检查徽章', () => {
    const hero = newHero(A);
    const defender = new Dummy(B);
    defender.HP = 37;
    const death = new Death();
    roll(pick(92, 100));
    expect(death.proc(weaponOf(0), hero, defender, 1)).toBe(true);
    expect(defender.hits).toEqual([{ dmg: 37, src: death }]);
    expect(defender.isAlive()).toBe(false);
    expect(view.events).toContainEqual({
      kind: 'particles',
      at: { char: defender.sprite.ref, part: 'area' },
      name: 'shadowUp',
      count: 5,
      interval: 0,
    });
    expect(Badges.filtered(false)).toContain('GRIM_WEAPON');
  });

  test('没打死，或者不是英雄打死的，没有徽章', () => {
    const hero = newHero(A + 200);
    const immune = new Dummy(B);
    immune.immune = [Death];
    roll(pick(99, 100), pick(99, 100));
    expect(new Death().proc(weaponOf(0), hero, immune, 1)).toBe(true);
    expect(immune.isAlive()).toBe(true);

    const other = new Dummy(B);
    new Death().proc(weaponOf(0), new Dummy(A), other, 1);
    expect(other.isAlive()).toBe(false);
    expect(Badges.filtered(false)).not.toContain('GRIM_WEAPON');
  });
});

test.each([
  ['Paralysis', Paralysis, ParalysisBuff, 8, 2.25],
  ['Slowness', Slowness, SlowBuff, 4, 2.5],
] as const)('%s：时长随等级变长，取较大值', (_, Kind, Effect, n, turns) => {
  const defender = new Dummy(B);
  roll(pick(n + 1, n + 2), 0.5, pick(n - 1, n), 0);
  new Kind().proc(weaponOf(2), new Dummy(A), defender, 1);
  expect(defender.buff(Effect)?.cooldown()).toBeCloseTo(turns);
  // 新的时长更短，不变。
  new Kind().proc(weaponOf(0), new Dummy(A), defender, 1);
  expect(defender.buff(Effect)?.cooldown()).toBeCloseTo(turns);
});

test('Slowness：时长还要乘元素戒指的折扣', () => {
  // 分戒指外观要取随机数，先给够。
  roll(...Array.from({ length: 50 }, () => 0));
  itemsRings.register();
  Ring.initGems();
  const defender = new Dummy(B);
  new RingOfElements().upgradeBy(2).activate(defender);
  // 等级 2：Random.Float(1, 4) 掷到一半是 2.5；+2 的戒指打七五折。
  roll(pick(5, 6), 0.5);
  new Slowness().proc(weaponOf(2), new Dummy(A), defender, 1);
  expect(defender.buff(SlowBuff)?.cooldown()).toBeCloseTo(1.875);
});

test('1.9.1 存档里类名是 Slow 的附魔读回来是 Slowness', () => {
  registerStored(storedClasses());
  const saved = new Bundle();
  saved.put('enchantment', new Slowness());
  const text = Bundle.write(saved);
  expect(text).toContain('items.weapon.enchantments.Slowness');
  const old = text.replace('enchantments.Slowness', 'enchantments.Slow');
  expect(Bundle.read(old)?.get('enchantment')).toBeInstanceOf(Slowness);
});

describe('Leech', () => {
  test('上限先乘后除再截断；回血不超过缺的生命', () => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    attacker.HP = 50;
    // 7 * 3 / 7 = 3
    roll(0.99);
    expect(new Leech().proc(weaponOf(1), attacker, defender, 7)).toBe(true);
    expect(attacker.HP).toBe(53);
    expect(view.events).toEqual([
      {
        kind: 'particles',
        at: { char: attacker.sprite.ref, part: 'area' },
        name: 'healing',
        count: 1,
        interval: 0.4,
      },
      { kind: 'text', char: attacker.sprite.ref, text: '3', tone: 'positive' },
    ]);

    // 8 * 2 / 6 截断成 2
    roll(0.99);
    new Leech().proc(weaponOf(0), attacker, defender, 8);
    expect(attacker.HP).toBe(55);

    attacker.HP = 99;
    roll(0.99);
    new Leech().proc(weaponOf(0), attacker, defender, 60);
    expect(attacker.HP).toBe(100);
    expect(defender.hits).toEqual([]);
  });

  test('满血或者取到 0 时返回假，随机数照样取', () => {
    const attacker = new Dummy(A);
    roll(0.99);
    expect(new Leech().proc(weaponOf(0), attacker, new Dummy(B), 60)).toBe(false);
    attacker.HP = 50;
    roll(0);
    expect(new Leech().proc(weaponOf(0), attacker, new Dummy(B), 60)).toBe(false);
    expect(attacker.HP).toBe(50);
  });
});

describe('Shock', () => {
  test('依次传给没打过的相邻角色，传的是没有加倍的伤害', () => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    const third = new Dummy(B + 1);
    writableGrid.water[B] = true;

    // 起始伤害 Int(1, 10) 得到 8；选第三个；传 Int(4, 8) 得到 6。它旁边没有新的角色。
    roll(pick(3, 4), pick(7, 9), 0, pick(2, 4));
    expect(new Shock().proc(weaponOf(0), attacker, defender, 20)).toBe(true);
    expect(attacker.hits).toEqual([]);
    expect(defender.hits).toEqual([{ dmg: 16, src: LightningTrap.LIGHTNING }]);
    expect(third.hits).toEqual([{ dmg: 6, src: LightningTrap.LIGHTNING }]);
    expect(view.events.at(-1)).toEqual({ kind: 'lightning', cells: [A, B, B + 1] });
    expect(view.events).toContainEqual({
      kind: 'particles',
      at: { char: third.sprite.ref, part: 'center' },
      name: 'spark',
      count: 3,
      interval: 0,
    });
    expect(view.events).toContainEqual({ kind: 'flash', char: third.sprite.ref });
  });

  test('飞着的不加倍', () => {
    const defender = new Dummy(B);
    defender.flying = true;
    writableGrid.water[B] = true;
    roll(pick(3, 4), pick(3, 9));
    new Shock().proc(weaponOf(0), new Dummy(A), defender, 20);
    expect(defender.hits[0]?.dmg).toBe(4);
  });

  test.each([0, 1, 2, 3])('伤害是 %d 时起始伤害也是 1，传下去就停', (damage) => {
    const defender = new Dummy(B);
    const third = new Dummy(B + 1);
    roll(pick(3, 4), 0.99, 0, 0.99);
    new Shock().proc(weaponOf(0), new Dummy(A), defender, damage);
    expect(defender.hits[0]?.dmg).toBe(1);
    expect(third.hits).toEqual([]);
    expect(view.events.at(-1)).toEqual({ kind: 'lightning', cells: [A, B] });
  });

  test('同一个附魔再触发时从头记', () => {
    const shock = new Shock();
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    roll(pick(3, 4), 0, pick(3, 4), 0);
    shock.proc(weaponOf(0), attacker, defender, 2);
    shock.proc(weaponOf(0), attacker, defender, 2);
    expect(defender.hits).toHaveLength(2);
    expect(view.events.filter(({ kind }) => kind === 'lightning')).toEqual([
      { kind: 'lightning', cells: [A, B] },
      { kind: 'lightning', cells: [A, B] },
    ]);
  });

  // 每个角色只和前后两个相邻，伤害每次减 1，电到第 20 个时折线放不下。
  test('电到第 20 个角色时抛错', () => {
    const start = 3 * LevelGrid.WIDTH + 3;
    for (let i = 2; i <= 20; i += 1) {
      new Dummy(start + i);
    }
    const chain = Array.from({ length: 19 }, () => [0, 0.999]).flat();
    roll(pick(3, 4), pick(19, 20), ...chain);
    expect(() => new Shock().proc(weaponOf(0), new Dummy(start), new Dummy(start + 1), 42)).toThrow(
      RangeError,
    );
  });
});

describe('Instability', () => {
  test('按权重抽一个附魔替它触发', () => {
    itemsWeaponEnchantments.register();
    const attacker = new Dummy(A);
    attacker.HP = 1;
    const total = enchantmentChances.reduce((sum, { chance }) => sum + chance, 0);
    const before = (id: string): number => {
      const index = enchantmentChances.findIndex((entry) => entry.id.endsWith(`.${id}`));
      return enchantmentChances.slice(0, index).reduce((sum, { chance }) => sum + chance, 0);
    };
    const chosen = (id: string): number => (before(id) + 0.5) / total;

    roll(chosen('Leech'), 0.99);
    expect(new Instability().proc(weaponOf(0), attacker, new Dummy(B), 6)).toBe(true);
    expect(attacker.HP).toBe(3);

    // 抽到自己时再抽一次。
    roll(chosen('Instability'), chosen('Leech'), 0);
    expect(new Instability().proc(weaponOf(0), attacker, new Dummy(B), 6)).toBe(false);
  });
});

describe('Horror', () => {
  test('怪物害怕攻击者，时长累加', () => {
    const attacker = newHero(A);
    const defender = new Dummy(B);
    roll(pick(4, 5), pick(4, 5));
    new Horror().proc(weaponOf(0), attacker, defender, 1);
    expect(defender.buff(Terror)?.object).toBe(attacker.id());
    expect(defender.buff(Terror)?.cooldown()).toBe(10);
    new Horror().proc(weaponOf(0), attacker, defender, 1);
    expect(defender.buff(Terror)?.cooldown()).toBe(20);
  });

  test('刚加上的恐惧，同一击接着扣血时还在', () => {
    const defender = new Dummy(B);
    newHero(A + 200);
    roll(pick(4, 5));
    new Horror().proc(weaponOf(0), new Dummy(A), defender, 1);
    defender.damage(5, defender);
    expect(defender.buff(Terror)).not.toBeNull();
  });

  test('英雄眩晕', () => {
    const hero = newHero(B);
    roll(pick(4, 5));
    new Horror().proc(weaponOf(0), new Dummy(A), hero, 1);
    expect(hero.buff(Vertigo)?.cooldown()).toBe(10);
    expect(hero.buff(Terror)).toBeNull();
  });
});

describe('Luck', () => {
  test('重掷等级加 1 次，第 i 次减 i，多出来的另外打', () => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    const luck = new Luck();
    attacker.rolls = [8, 12, 12];
    expect(luck.proc(weaponOf(2), attacker, defender, 6)).toBe(true);
    // 8 - 1、12 - 2、12 - 3 里最大的是 10。
    expect(defender.hits).toEqual([{ dmg: 4, src: luck }]);
    expect(attacker.rolls).toEqual([]);
  });

  test('没有更大时不打', () => {
    const attacker = new Dummy(A);
    const defender = new Dummy(B);
    attacker.rolls = [7];
    expect(new Luck().proc(weaponOf(0), attacker, defender, 6)).toBe(false);
    expect(defender.hits).toEqual([]);
  });
});

test('Tempering：满耐久的第一下降一点，以后不变', () => {
  const attacker = newHero(A);
  const weapon = weaponOf(1);
  weapon.fix();
  weapon.enchantWith(new Tempering());
  expect(new Tempering().proc(weapon, attacker, attacker, 1)).toBe(true);
  const full = weapon.maxDurability();
  for (let i = 0; i < 3; i += 1) {
    weapon.proc(attacker, new Dummy(B), 1);
    expect(weapon.durability()).toBe(full - 1);
  }
});
