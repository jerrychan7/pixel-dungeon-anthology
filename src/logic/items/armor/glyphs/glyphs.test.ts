// 覆盖：[Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#Affection,TXT_AFFECTION,PINK,proc,name,glowing)、[AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#AntiEntropy,TXT_ANTI_ENTROPY,BLUE,proc,name,glowing)、[AutoRepair.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AutoRepair.java#AutoRepair,TXT_AUTO_REPAIR,GRAY,proc,name,glowing)、[Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#Bounce,TXT_BOUNCE,proc,name)、[Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#Displacement,TXT_DISPLACEMENT,BLUE,proc,name,glowing)、[Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#Entanglement,TXT_ENTANGLEMENT,GREEN,proc,name,glowing)、[Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#Metabolism,TXT_METABOLISM,RED,proc,name,glowing)、[Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#Multiplicity,TXT_MULTIPLICITY,PINK,proc,name,glowing)、[Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#Potential,TXT_POTENTIAL,BLUE,proc,name,glowing)、[Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#Stench,TXT_STENCH,GREEN,proc,name,glowing)、[Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#Viscosity,TXT_VISCOSITY,PURPLE,proc,name,glowing,DeferedDamage,damage,DAMAGE,storeInBundle,restoreFromBundle,attachTo,prolong,icon,toString,act)。

import type { Char } from '@logic/actors/Char';
import type { Glyph } from '@logic/items/armor/Armor';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Frost } from '@logic/actors/buffs/Frost';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Roots } from '@logic/actors/buffs/Roots';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { Mob } from '@logic/actors/mobs/Mob';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { Level } from '@logic/levels/Level';
import { GameScene } from '@logic/GameScene';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { files } from '@logic/outside';
import { EarthrootArmor } from '@logic/plants/Earthroot';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { pick, useRolls, type Rolls } from '@logic/testing/rolls';
import { Affection } from './Affection';
import { AntiEntropy } from './AntiEntropy';
import { AutoRepair } from './AutoRepair';
import { Bounce } from './Bounce';
import { Displacement } from './Displacement';
import { Entanglement } from './Entanglement';
import { Metabolism } from './Metabolism';
import { Multiplicity } from './Multiplicity';
import { Potential } from './Potential';
import { Stench } from './Stench';
import { DeferedDamage, Viscosity } from './Viscosity';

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

// 只记下踩了哪些格子、丢了什么，不处理地形。
class TestLevel extends Level {
  readonly presses: number[] = [];
  readonly mobPresses: number[] = [];

  protected override build(): boolean {
    return true;
  }

  protected override decorate(): void {}

  protected override createMobs(): void {}

  protected override createItems(): void {}

  override press(cell: number, _ch: Char | null): void {
    this.presses.push(cell);
  }

  override mobPress(mob: Mob): void {
    this.mobPresses.push(mob.pos);
  }
}

let level: TestLevel;

function newLevel(): void {
  level = new TestLevel();
  level.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.EMPTY);
  level.visited = Array.from({ length: LevelGrid.LENGTH }, () => false);
  level.mapped = Array.from({ length: LevelGrid.LENGTH }, () => false);
  Dungeon.level = level;
  Dungeon.depth = 1;
  writableGrid.passable.fill(true);
}

const HERO = 5 * LevelGrid.WIDTH + 5;
const NEAR = HERO + 1;
const FAR = HERO + 2;

let view: FakeView;
let rolls: Rolls;
let hero: Hero;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillClasses(actorsBuffs.classes());
  newLevel();
  hero = newHero(HERO);
  roll();
});

afterEach(() => {
  expect(rolls.rest()).toEqual([]);
});

function roll(...values: number[]): void {
  rolls = useRolls(view, values);
}

function armorOf(level: number): ClothArmor {
  const armor = new ClothArmor();
  armor.setLevel(level);
  return armor;
}

const looks: [string, new () => Glyph, string, number, number][] = [
  ['Affection', Affection, 'cloth armor of affection', 0xff4488, 1],
  ['AntiEntropy', AntiEntropy, 'cloth armor of anti-entropy', 0x0000ff, 1],
  ['AutoRepair', AutoRepair, 'cloth armor of auto-repair', 0xcc8888, 1],
  ['Bounce', Bounce, 'cloth armor of bounce', 0xffffff, 0.6],
  ['Displacement', Displacement, 'cloth armor of displacement', 0x66aaff, 1],
  ['Entanglement', Entanglement, 'cloth armor of entanglement', 0x448822, 1],
  ['Metabolism', Metabolism, 'cloth armor of metabolism', 0xcc0000, 1],
  ['Multiplicity', Multiplicity, 'cloth armor of multiplicity', 0xccaa88, 1],
  ['Potential', Potential, 'cloth armor of potential', 0x66ccee, 1],
  ['Stench', Stench, 'cloth armor of stench', 0x22cc44, 1],
  ['Viscosity', Viscosity, 'cloth armor of viscosity', 0x8844cc, 1],
];

test.each(looks)('%s 的名字和发光颜色', (_, Kind, name, color, period) => {
  const armor = armorOf(0).inscribeWith(new Kind());
  expect(armor.name()).toBe(name);
  expect(armor.glowing()).toEqual({ color, period });
});

test.each([
  ['Affection', Affection],
  ['AntiEntropy', AntiEntropy],
  ['Bounce', Bounce],
  ['Potential', Potential],
  ['Stench', Stench],
] as const)('%s：不贴身时不取随机数，伤害原样返回', (_, Kind) => {
  expect(new Kind().proc(armorOf(3), new Dummy(FAR), hero, 7)).toBe(7);
  expect(view.events).toEqual([]);
});

// 差一点没有触发：Random.Int(等级 + n) 得到 n - 2。
test.each([
  ['Affection', Affection, 4, 5],
  ['AntiEntropy', AntiEntropy, 5, 6],
  ['Bounce', Bounce, 4, 5],
  ['Entanglement', Entanglement, 4, 4],
  ['Metabolism', Metabolism, 4, 5],
  ['Multiplicity', Multiplicity, 5, 6],
  ['Potential', Potential, 6, 7],
  ['Stench', Stench, 4, 5],
  ['Viscosity', Viscosity, 6, 7],
] as const)('%s：没触发时伤害原样返回', (_, Kind, least, n) => {
  hero.HP = 30;
  roll(pick(least - 1, n));
  expect(new Kind().proc(armorOf(-2), new Dummy(NEAR), hero, 7)).toBe(7);
  expect(view.events).toEqual([]);
  expect(hero.HP).toBe(30);
});

describe('Affection', () => {
  test('两边互相魅惑，穿戴者的时长缩短以后截断', () => {
    const attacker = new Dummy(NEAR);
    // 等级 2：Int(6) >= 4。时长 5，再乘 0.75 截断成 3。
    roll(pick(4, 6), pick(2, 5), 0.5);
    expect(new Affection().proc(armorOf(2), attacker, hero, 7)).toBe(7);
    expect(attacker.buff(Charm)?.object).toBe(hero.id());
    expect(attacker.buff(Charm)?.cooldown()).toBe(5);
    expect(hero.buff(Charm)?.object).toBe(attacker.id());
    expect(hero.buff(Charm)?.cooldown()).toBe(3);
    for (const { ref } of [attacker.sprite, hero.sprite]) {
      expect(view.events).toContainEqual({
        kind: 'particles',
        at: { char: ref, part: 'center' },
        name: 'heart',
        count: 5,
        interval: 0.2,
      });
    }

    roll(pick(4, 6), pick(0, 5), 0);
    new Affection().proc(armorOf(3), attacker, hero, 7);
    expect(attacker.buff(Charm)?.cooldown()).toBe(8);
    expect(hero.buff(Charm)?.cooldown()).toBe(4);
  });

  test('等级最多按 6 算', () => {
    roll(pick(3, 8));
    new Affection().proc(armorOf(20), new Dummy(NEAR), hero, 7);
    expect(hero.buff(Charm)).toBeNull();
  });
});

test('AntiEntropy：冰冻攻击者，点燃穿戴者', () => {
  const attacker = new Dummy(NEAR);
  roll(pick(7, 8), 0.5);
  expect(new AntiEntropy().proc(armorOf(2), attacker, hero, 7)).toBe(7);
  expect(attacker.buff(Frost)?.cooldown()).toBe(6.25);
  expect(hero.buff(Burning)).not.toBeNull();
  expect(view.events).toContainEqual({
    kind: 'particles',
    at: { cell: NEAR, part: 'area' },
    name: 'snow',
    count: 6,
    interval: 0.2,
  });
  expect(view.events.at(-1)).toEqual({
    kind: 'particles',
    at: { char: hero.sprite.ref, part: 'area' },
    name: 'flame',
    count: 5,
    interval: 0,
  });
});

test('AutoRepair：金币够护甲的阶数才修，满耐久也扣', () => {
  const armor = new MailArmor();
  armor.setLevel(1);
  armor.fix();
  const attacker = new Dummy(NEAR);
  const full = armor.maxDurability();
  Dungeon.gold = 6;
  expect(new AutoRepair().proc(armor, attacker, hero, 7)).toBe(7);
  expect(Dungeon.gold).toBe(3);
  expect(armor.durability()).toBe(full);

  armor.use();
  armor.use();
  new AutoRepair().proc(armor, attacker, hero, 7);
  expect(Dungeon.gold).toBe(0);
  expect(armor.durability()).toBe(full - 1);
  new AutoRepair().proc(armor, attacker, hero, 7);
  expect(armor.durability()).toBe(full - 1);
});

describe('Bounce', () => {
  test('沿原方向推一格，让世界等，再踩格子', () => {
    const attacker = new Dummy(NEAR);
    roll(pick(6, 7));
    expect(new Bounce().proc(armorOf(2), attacker, hero, 7)).toBe(7);
    expect(attacker.pos).toBe(FAR);
    expect(level.mobPresses).toEqual([FAR]);
    expect(level.presses).toEqual([]);
    // 按格子查角色的表还没有更新。
    expect(Actor.findChar(FAR)).toBeNull();
    expect(Actor.findChar(NEAR)).toBe(attacker);

    const pushing = [...Actor.all()].find((actor) => actor instanceof Pushing);
    expect(pushing?.cooldown()).toBe(-1);
    pushing?.act();
    expect(view.events).toMatchObject([
      { kind: 'slide', char: attacker.sprite.ref, from: NEAR, to: FAR },
    ]);
  });

  test('那一格有角色或者不能站时不动；要避开的地形可以', () => {
    const attacker = new Dummy(NEAR);
    const other = new Dummy(FAR);
    roll(0.99);
    new Bounce().proc(armorOf(0), attacker, hero, 7);
    expect(attacker.pos).toBe(NEAR);

    other.destroy();
    writableGrid.passable[FAR] = false;
    roll(0.99);
    new Bounce().proc(armorOf(0), attacker, hero, 7);
    expect(attacker.pos).toBe(NEAR);
    expect(level.mobPresses).toEqual([]);

    writableGrid.avoid[FAR] = true;
    roll(0.99);
    new Bounce().proc(armorOf(0), attacker, hero, 7);
    expect(attacker.pos).toBe(FAR);
  });
});

describe('Displacement', () => {
  const target = 9 * LevelGrid.WIDTH + 9;
  const cell = (pos: number): number => pick(pos, LevelGrid.LENGTH);

  test('传到看得见、能走、没有角色的格子，移动时踩一次，再踩一次', () => {
    GameScene.isOpen = true;
    new Dummy(NEAR);
    Dungeon.visible[target] = true;
    Dungeon.visible[NEAR] = true;
    Dungeon.visible[target + 1] = true;
    writableGrid.passable[target + 1] = false;
    roll(cell(NEAR), cell(target + 1), cell(target + 2), cell(target));
    expect(new Displacement().proc(armorOf(0), new Dummy(FAR), hero, 7)).toBe(7);
    expect(hero.pos).toBe(target);
    expect(level.presses).toEqual([target, target]);
    expect(view.events).toContainEqual({ kind: 'observed' });
  });

  test.each([
    [-3, 5],
    [0, 5],
    [2, 15],
  ])('等级 %d 最多试 %d 次', (lvl, tries) => {
    roll(...Array.from({ length: tries }, () => cell(target)));
    new Displacement().proc(armorOf(lvl), new Dummy(NEAR), hero, 7);
    expect(hero.pos).toBe(HERO);
  });

  test('首领层不起作用', () => {
    Dungeon.depth = 10;
    expect(new Displacement().proc(armorOf(0), new Dummy(NEAR), hero, 7)).toBe(7);
  });
});

describe('Entanglement', () => {
  test('定住穿戴者，给泥土护甲；不要求贴身', () => {
    roll(pick(0, 4));
    expect(new Entanglement().proc(armorOf(6), new Dummy(FAR), hero, 7)).toBe(7);
    expect(hero.buff(Roots)?.cooldown()).toBe(4);
    expect(view.events.slice(-2)).toEqual([
      {
        kind: 'particles',
        at: { cell: HERO, part: 'bottom' },
        name: 'earth',
        count: 8,
        interval: 0.05,
      },
      { kind: 'shake', strength: 1, seconds: 0.4 },
    ]);
    // 吸收完会去掉护甲、发事件，所以放在核对事件以后。
    expect(hero.buff(EarthrootArmor)?.absorb(100)).toBe(65);
  });

  test('已有更厚的泥土护甲不变薄；等级很高时照样挂上定身', () => {
    roll(pick(0, 4), pick(0, 4));
    new Entanglement().proc(armorOf(25), new Dummy(NEAR), hero, 7);
    expect(hero.buff(Roots)?.cooldown()).toBe(0);
    new Entanglement().proc(armorOf(0), new Dummy(NEAR), hero, 7);
    expect(hero.buff(EarthrootArmor)?.absorb(200)).toBe(70);
  });
});

describe('Metabolism', () => {
  test('用饥饿换生命，不超过缺的生命', () => {
    hero.live();
    hero.HP = 30;
    const hunger = hero.buff(Hunger);
    // 等级 3：Int(6) >= 4。回血 Int(1, 12) 得到 9。
    roll(pick(4, 6), pick(8, 11));
    expect(new Metabolism().proc(armorOf(3), new Dummy(FAR), hero, 7)).toBe(7);
    expect(hero.HP).toBe(39);
    expect(view.events.slice(-3)).toEqual([
      { kind: 'heroBuffsChanged' },
      {
        kind: 'particles',
        at: { char: hero.sprite.ref, part: 'area' },
        name: 'healing',
        count: 1,
        interval: 0,
      },
      { kind: 'text', char: hero.sprite.ref, text: '9', tone: 'positive' },
    ]);

    hero.HP = 58;
    roll(pick(4, 6), pick(8, 11));
    new Metabolism().proc(armorOf(3), new Dummy(NEAR), hero, 7);
    expect(hero.HP).toBe(60);

    // 两次一共饿了 72，再饿 288 就到极点。
    hunger?.satisfy(-287);
    expect(hunger?.isStarving()).toBe(false);
    hunger?.satisfy(-1);
    expect(hunger?.isStarving()).toBe(true);

    hero.HP = 30;
    roll(pick(4, 6), pick(8, 11));
    new Metabolism().proc(armorOf(3), new Dummy(NEAR), hero, 7);
    expect(hero.HP).toBe(30);
  });

  test('满血时随机数照样取，不变饿', () => {
    hero.live();
    roll(pick(4, 5), 0.5);
    new Metabolism().proc(armorOf(0), new Dummy(NEAR), hero, 7);
    expect(view.events.filter(({ kind }) => kind === 'text')).toEqual([]);
  });
});

describe('Multiplicity', () => {
  test('造镜像放在旁边，穿戴者受伤', () => {
    // 只留两格能站。
    writableGrid.passable.fill(false);
    writableGrid.passable[HERO - 1] = true;
    writableGrid.avoid[HERO + LevelGrid.WIDTH] = true;
    // 空手、力量 10，掷伤害固定是 1，不取随机数。伤害 IntRange(1, 10) 得到 4。
    roll(pick(5, 7), pick(1, 2), pick(3, 10));
    expect(new Multiplicity().proc(armorOf(2), new Dummy(FAR), hero, 7)).toBe(7);
    const images = [...level.mobs].filter((mob) => mob instanceof MirrorImage);
    expect(images.map(({ pos }) => pos)).toEqual([HERO + LevelGrid.WIDTH]);
    expect(hero.HP).toBe(56);
    expect(hero.killerGlyph).toBeNull();
  });

  test('周围没有空格时什么也不发生', () => {
    writableGrid.passable.fill(false);
    roll(0.99);
    expect(new Multiplicity().proc(armorOf(0), new Dummy(NEAR), hero, 7)).toBe(7);
    expect(hero.HP).toBe(60);
    expect(level.mobs.size).toBe(0);
  });
});

describe('Potential', () => {
  test('攻击者先受伤，穿戴者受伤的上限是攻击者的伤害', () => {
    const attacker = new Dummy(NEAR);
    roll(pick(8, 9), pick(5, 10), pick(3, 6));
    expect(new Potential().proc(armorOf(2), attacker, hero, 10)).toBe(10);
    expect(attacker.hits).toEqual([{ dmg: 6, src: LightningTrap.LIGHTNING }]);
    expect(hero.HP).toBe(56);
    expect(view.events.slice(-2)).toEqual([
      { kind: 'shake', strength: 2, seconds: 0.3 },
      { kind: 'lightning', cells: [NEAR, HERO] },
    ]);
  });

  test('伤害是 0 时两边都受 1 点', () => {
    const attacker = new Dummy(NEAR);
    roll(pick(6, 7), 0.99, 0.99);
    new Potential().proc(armorOf(0), attacker, hero, 0);
    expect(attacker.hits[0]?.dmg).toBe(1);
    expect(hero.HP).toBe(59);
  });
});

test('Stench：在攻击者的格子放毒气', () => {
  roll(pick(4, 6));
  expect(new Stench().proc(armorOf(1), new Dummy(NEAR), hero, 7)).toBe(7);
  expect(level.blobOf(ToxicGas)?.cur[NEAR]).toBe(20);
  expect(Actor.all().has(level.blobOf(ToxicGas) ?? hero)).toBe(true);
});

describe('Viscosity', () => {
  test('全部伤害推迟，再触发时累加', () => {
    roll(pick(8, 9), pick(6, 7));
    expect(new Viscosity().proc(armorOf(2), new Dummy(FAR), hero, 3)).toBe(0);
    const debuff = hero.buff(DeferedDamage);
    expect(debuff?.toString()).toBe('Defered damage (3)');
    expect(debuff?.cooldown()).toBe(1);
    expect(debuff?.icon()).toBe(BuffIcon.DEFERRED);
    expect(view.events).toContainEqual({
      kind: 'text',
      char: hero.sprite.ref,
      text: 'deferred 3',
      tone: 'warning',
    });

    new Viscosity().proc(armorOf(0), new Dummy(FAR), hero, 4);
    expect(hero.buff(DeferedDamage)).toBe(debuff);
    expect(debuff?.toString()).toBe('Defered damage (7)');
  });

  test('伤害是 0 时不取随机数', () => {
    expect(new Viscosity().proc(armorOf(0), new Dummy(NEAR), hero, 0)).toBe(0);
    expect(hero.buff(DeferedDamage)).toBeNull();
  });

  test('每次行动扣 1 点，扣完就去掉', () => {
    const target = new Dummy(NEAR);
    const debuff = new DeferedDamage();
    debuff.attachTo(target);
    debuff.prolong(2);
    expect(debuff.act()).toBe(true);
    expect(target.hits).toEqual([{ dmg: 1, src: debuff }]);
    expect(debuff.cooldown()).toBe(2);
    expect(target.buff(DeferedDamage)).toBe(debuff);
    debuff.act();
    expect(target.hits).toHaveLength(2);
    expect(target.buff(DeferedDamage)).toBeNull();
  });

  test('目标已经死了就去掉，不再扣', () => {
    const target = new Dummy(NEAR);
    const debuff = new DeferedDamage();
    debuff.attachTo(target);
    debuff.prolong(2);
    target.HP = 0;
    expect(debuff.act()).toBe(true);
    expect(target.hits).toEqual([]);
    expect(target.buff(DeferedDamage)).toBeNull();
  });

  test('免疫时挂不上', () => {
    const target = new Dummy(NEAR);
    target.immune = [DeferedDamage];
    expect(new DeferedDamage().attachTo(target)).toBe(false);
  });

  test('存取', () => {
    const debuff = new DeferedDamage();
    debuff.prolong(5);
    const bundle = files.newBundle();
    debuff.storeInBundle(bundle);
    expect(bundle.getInt('damage')).toBe(5);
    const restored = new DeferedDamage();
    restored.restoreFromBundle(bundle);
    expect(restored.toString()).toBe('Defered damage (5)');
  });
});
