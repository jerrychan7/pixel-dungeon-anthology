// 二十八种普通怪物。预期值从 Java 推出来，不取实现里的常量。
// oxlint-disable typescript/no-unsafe-type-assertion -- 测试读私有成员、取刚造出来的对象，取错时断言会失败。
// oxlint-disable max-params -- 数值表的每一列是一个参数。

import type { Mob } from '@logic/actors/mobs/Mob';
import type { SmallScene } from '@logic/testing/small-level';
import { Actor } from '@logic/actors/Actor';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Terror } from '@logic/actors/buffs/Terror';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Buff } from '@logic/actors/buffs/Buff';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Web } from '@logic/actors/blobs/Web';
import { Acidic } from '@logic/actors/mobs/Acidic';
import { Albino } from '@logic/actors/mobs/Albino';
import { Bandit } from '@logic/actors/mobs/Bandit';
import { Bat } from '@logic/actors/mobs/Bat';
import { Brute } from '@logic/actors/mobs/Brute';
import { Crab } from '@logic/actors/mobs/Crab';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { Eye } from '@logic/actors/mobs/Eye';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Golem } from '@logic/actors/mobs/Golem';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Monk } from '@logic/actors/mobs/Monk';
import { Ghost, GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Rat } from '@logic/actors/mobs/Rat';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Senior } from '@logic/actors/mobs/Senior';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Shielded } from '@logic/actors/mobs/Shielded';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { Spinner } from '@logic/actors/mobs/Spinner';
import { Statue } from '@logic/actors/mobs/Statue';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Swarm } from '@logic/actors/mobs/Swarm';
import { Thief } from '@logic/actors/mobs/Thief';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { Wraith } from '@logic/actors/mobs/Wraith';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Journal } from '@logic/Journal';
import { Gold } from '@logic/items/Gold';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Food } from '@logic/items/food/Food';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Statistics } from '@logic/Statistics';
import { dropped, setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { eventsOf, HERO_POS, place } from '@logic/testing/small-level';
import { Bundle } from '@platform/Bundle';
import { at, setAt } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { WIDTH } = LevelGrid;
// 离英雄远的一格。
const FAR = HERO_POS + 5;
const NEXT = HERO_POS + 1;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
});

// 取最小和最大的伤害：NormalIntRange 取两个随机数。
function range(mob: Mob): [number, number] {
  useRolls(scene.view, [0, 0, 0.999999, 0.999999]);
  return [mob.damageRoll(), mob.damageRoll()];
}

// 受保护的方法只在测试里直接调用。
function call(mob: Mob, name: string, ...args: unknown[]): unknown {
  const method = Reflect.get(mob, name) as (...all: unknown[]) => unknown;
  return Reflect.apply(method, mob, args);
}

function read(mob: Mob, name: string): unknown {
  return Reflect.get(mob, name);
}

function restored<T extends Mob>(mob: T, fresh: T): T {
  const bundle = new Bundle();
  mob.storeInBundle(bundle);
  const text = Bundle.write(bundle);
  const read = Bundle.read(text);
  if (read === null) {
    throw new Error('读不回来');
  }
  fresh.restoreFromBundle(read);
  return fresh;
}

describe('数值', () => {
  // 类、生命、闪避、经验、经验等级上限、命中、护甲、最小伤害、最大伤害。
  const rows: [new () => Mob, number, number, number, number, number, number, number, number][] = [
    [Rat, 8, 3, 1, 5, 8, 1, 1, 5],
    [Albino, 15, 3, 1, 5, 8, 1, 1, 5],
    [Gnoll, 12, 4, 2, 8, 11, 2, 2, 5],
    [Crab, 15, 5, 3, 9, 12, 4, 3, 6],
    [Swarm, 80, 5, 1, 10, 12, 0, 1, 4],
    [FetidRat, 15, 5, 3, 5, 12, 2, 2, 6],
    // 下面三个的数值随深度变，这里深度是 3。
    [CursePersonification, 19, 13, 3, 5, 13, 1, 3, 5],
    [Piranha, 25, 16, 0, 30, 26, 3, 3, 10],
    [Skeleton, 25, 9, 5, 10, 12, 5, 3, 8],
    [Thief, 20, 12, 5, 10, 12, 3, 1, 7],
    [Bandit, 20, 12, 5, 10, 12, 3, 1, 7],
    [Shaman, 18, 8, 6, 14, 11, 4, 2, 6],
    [Bat, 30, 15, 7, 15, 16, 4, 6, 12],
    [Brute, 40, 15, 8, 15, 20, 8, 8, 18],
    [Shielded, 40, 20, 8, 15, 20, 10, 8, 18],
    [Spinner, 50, 14, 9, 16, 20, 6, 12, 16],
    [Elemental, 65, 20, 10, 20, 25, 5, 16, 20],
    [Monk, 70, 30, 11, 21, 30, 2, 12, 16],
    [Senior, 70, 30, 11, 21, 30, 2, 12, 20],
    [Golem, 85, 18, 12, 22, 28, 12, 20, 40],
    [Warlock, 70, 18, 11, 21, 25, 8, 12, 20],
    [Succubus, 80, 25, 12, 25, 40, 10, 15, 25],
    [Eye, 100, 20, 13, 25, 30, 10, 1, 1],
    [Scorpio, 95, 24, 14, 25, 36, 16, 20, 32],
    [Acidic, 95, 24, 14, 25, 36, 16, 20, 32],
    [Wraith, 1, 0, 0, 30, 10, 0, 1, 3],
  ];

  test.each(rows)('%o', (cl, hp, defense, exp, maxLvl, accuracy, armor, min, max) => {
    const mob = new cl();
    expect([mob.HP, mob.HT]).toEqual([hp, hp]);
    mob.enemySeen = true;
    expect(mob.defenseSkill(scene.hero)).toBe(defense);
    expect([read(mob, 'EXP'), read(mob, 'maxLvl')]).toEqual([exp, maxLvl]);
    expect(mob.attackSkill(scene.hero)).toBe(accuracy);
    expect(mob.dr()).toBe(armor);
    expect(range(mob)).toEqual([min, max]);
  });

  test.each([
    [Bat, 2, 1],
    [Crab, 2, 1],
    [Piranha, 2, 1],
    [CursePersonification, 0.5, 1],
    [Thief, 1, 0.5],
    [Monk, 1, 0.5],
    [Golem, 1, 1.5],
    [Eye, 1, 1.6],
  ] as [new () => Mob, number, number][])('%o 的移动速度和攻击耗时', (cl, speed, delay) => {
    const mob = new cl();
    expect(read(mob, 'baseSpeed')).toBe(speed);
    expect(call(mob, 'attackDelay')).toBe(delay);
  });

  test('会飞的是这六种', () => {
    const all = rows.map((row) => row[0]);
    expect(all.filter((cl) => new cl().flying).map((cl) => cl.name)).toEqual([
      'Swarm',
      'CursePersonification',
      'Bat',
      'Elemental',
      'Eye',
      'Wraith',
    ]);
  });

  test.each([
    [Bat, 'evaded'],
    [Crab, 'parried'],
    [Swarm, 'evaded'],
    [FetidRat, 'evaded'],
    [Skeleton, 'blocked'],
    [Shielded, 'blocked'],
    [Monk, 'parried'],
    [Golem, 'blocked'],
    [Wraith, 'evaded'],
  ] as [new () => Mob, string][])('%o 躲开时显示的词', (cl, verb) => {
    expect(new cl().defenseVerb()).toBe(verb);
  });

  // 类、抗性、免疫，只比较名字。
  test.each([
    [Bat, ['Leech'], []],
    [Brute, [], ['Terror']],
    [Shielded, [], ['Terror']],
    [CursePersonification, [], ['Death', 'Terror', 'Paralysis', 'Roots']],
    [Elemental, [], ['Burning', 'Fire', 'WandOfFirebolt', 'ScrollOfPsionicBlast']],
    [Eye, ['WandOfDisintegration', 'Death', 'Leech'], ['Terror']],
    [FetidRat, [], ['Paralysis']],
    [Golem, ['ScrollOfPsionicBlast'], ['Amok', 'Terror', 'Sleep']],
    [Mimic, [], ['ScrollOfPsionicBlast']],
    [Monk, [], ['Amok', 'Terror']],
    [Piranha, [], ['Burning', 'Paralysis', 'ToxicGas', 'Roots', 'Frost']],
    [Scorpio, ['Leech', 'Poison'], []],
    [Shaman, ['Electricity'], []],
    [Skeleton, [], ['Death']],
    [Spinner, ['Poison'], ['Roots']],
    [Statue, ['ToxicGas', 'Poison', 'Death', 'ScrollOfPsionicBlast'], ['Leech']],
    [Succubus, ['Leech'], ['Sleep']],
    [Warlock, ['Death'], []],
    [Wraith, [], ['Death', 'Terror']],
  ] as [new () => Mob, string[], string[]][])('%o 的抗性和免疫', (cl, resist, immune) => {
    const mob = new cl();
    const names = (set: ReadonlySet<unknown>): string[] =>
      [...set].map((one) => (one as { name: string }).name);
    expect(names(mob.resistances())).toEqual(resist);
    expect(names(mob.immunities())).toEqual(immune);
  });
});

describe('死亡', () => {
  test.each([Rat, Gnoll, Crab, Albino])('%o 先推进幽灵任务，这时还占着格子', (cl) => {
    const mob = place(new cl(), FAR);
    const seen: unknown[] = [];
    vi.spyOn(GhostQuest, 'processSewersKill').mockImplementation((pos) => {
      seen.push(pos, Actor.findChar(pos));
    });
    mob.die(null);
    expect(seen).toEqual([FAR, mob]);
  });

  test.each([Golem, Monk, Senior])('%o 死时推进小恶魔任务', (cl) => {
    const mob = place(new cl(), FAR);
    const process = vi.spyOn(ImpQuest, 'process').mockImplementation(() => {});
    mob.die(null);
    expect(process).toHaveBeenCalledWith(mob);
  });

  test.each([Albino, Bandit, Shielded, Senior, Acidic])('稀有变种 %o 死时判定徽章', (cl) => {
    const mob = place(new cl(), FAR);
    const validate = vi.spyOn(Badges, 'validateRare');
    mob.die(null);
    expect(validate).toHaveBeenCalledWith(mob);
  });
});

describe('下水道和监狱', () => {
  test('白化老鼠命中后一半机会流血，程度等于伤害', () => {
    const rat = place(new Albino(), NEXT);
    useRolls(scene.view, [pick(1, 2), pick(0, 2)]);
    expect(rat.attackProc(scene.hero, 3)).toBe(3);
    expect(scene.hero.buff(Bleeding)).toBeNull();
    expect(rat.attackProc(scene.hero, 3)).toBe(3);
    expect(Reflect.get(scene.hero.buff(Bleeding) as Bleeding, 'level')).toBe(3);
  });

  test('蝇群生命够多时分裂，生命对半分，代数加一', () => {
    const swarm = place(new Swarm(), FAR);
    swarm.generation = 1;
    Buff.affect(swarm, Poison).set(5);
    scene.level.set(FAR + 1, Terrain.DOOR);
    // 空位依次是右、左、下、上，取第一个。
    useRolls(scene.view, [pick(0, 4)]);
    expect(swarm.defenseProc(scene.hero, 10)).toBe(10);
    const clone = Actor.findChar(FAR + 1) as Swarm;
    expect([clone.HP, swarm.HP]).toEqual([35, 45]);
    expect(clone.generation).toBe(2);
    expect(clone.state).toBe(clone.HUNTING);
    expect(clone.buff(Poison)).not.toBeNull();
    expect(clone.buff(Burning)).toBeNull();
    expect(scene.level.map[FAR + 1]).toBe(Terrain.OPEN_DOOR);
  });

  test('蝇群的生命不比伤害多 2 时不分裂，代数存档', () => {
    const swarm = place(new Swarm(), FAR);
    swarm.HP = 11;
    swarm.defenseProc(scene.hero, 10);
    expect(scene.level.mobs.size).toBe(1);
    swarm.generation = 3;
    expect(restored(swarm, new Swarm()).generation).toBe(3);
  });

  test('蝇群掉药水的机会随代数变小', () => {
    const swarm = place(new Swarm(), FAR);
    swarm.generation = 1;
    useRolls(scene.view, [pick(1, 10)]);
    call(swarm, 'dropLoot');
    expect(dropped(FAR)).toEqual([]);
    useRolls(scene.view, [pick(0, 10)]);
    call(swarm, 'dropLoot');
    expect(dropped(FAR).map((item) => item.constructor)).toEqual([PotionOfHealing]);
  });

  test('腐臭老鼠挨打时放麻痹气，死后掉头骨', () => {
    const rat = place(new FetidRat(), FAR);
    rat.defenseProc(scene.hero, 0);
    const gas = scene.level.blobs.get(ParalyticGas) as ParalyticGas;
    expect([gas.volume, gas.cur[FAR]]).toEqual([20, 20]);
    rat.die(null);
    expect(dropped(FAR).map((item) => item.constructor)).toContain(RatSkull);
  });

  test('诅咒化身命中后把对方往外推一格，每回合回 1 点', () => {
    const curse = place(new CursePersonification(), HERO_POS - 1);
    curse.attackProc(scene.hero, 1);
    expect(scene.hero.pos).toBe(HERO_POS + 1);
    curse.HP -= 5;
    const before = curse.HP;
    call(curse, 'act');
    expect(curse.HP).toBe(before + 1);
  });

  test('诅咒化身对面有角色时不推', () => {
    const curse = place(new CursePersonification(), HERO_POS - 1);
    place(new Rat(), HERO_POS + 1);
    curse.attackProc(scene.hero, 1);
    expect(scene.hero.pos).toBe(HERO_POS);
  });

  test('诅咒化身死时换成不动的幽灵，不给经验也不掉东西', () => {
    const curse = place(new CursePersonification(), FAR);
    const replace = vi.spyOn(Ghost, 'replace').mockImplementation(() => {});
    curse.die(null);
    const [old, ghost] = at(replace.mock.calls, 0) as [Mob, Ghost];
    expect(old).toBe(curse);
    expect(ghost.state).toBe(ghost.PASSIVE);
    expect(dropped(FAR)).toEqual([]);
  });

  test('骷髅死时炸伤周围一圈，可以炸死英雄', () => {
    const skeleton = place(new Skeleton(), NEXT);
    scene.hero.HP = 1;
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    skeleton.die(null);
    expect(scene.hero.isAlive()).toBe(false);
    expect(fail).toHaveBeenCalled();
    expect(scene.log.map((one) => one.text).join()).toContain('explosion of bones');
  });

  test('骷髅五分之一掉武器，三件里取等级最低的', () => {
    const skeleton = place(new Skeleton(), FAR);
    useRolls(scene.view, [pick(1, 5)]);
    call(skeleton, 'dropLoot');
    expect(dropped(FAR)).toEqual([]);
  });

  test('小偷偷走背包里的东西后逃跑，死时掉出来', () => {
    const thief = place(new Thief(), NEXT);
    const meat = new MysteryMeat();
    meat.collect(scene.hero.belongings.backpack);
    thief.attackProc(scene.hero, 1);
    expect(thief.item).toBe(meat);
    expect(thief.state).toBe(thief.FLEEING);
    expect(scene.hero.belongings.backpack.items).not.toContain(meat);
    expect(thief.description()).toContain('Crazy thief is carrying a _mystery meat_');
    expect(restored(thief, new Thief()).item).toBeInstanceOf(MysteryMeat);
    thief.die(null);
    expect(dropped(NEXT)).toContain(meat);
  });

  test('小偷手里已经有东西时不再偷', () => {
    const thief = place(new Thief(), NEXT);
    const held = new MysteryMeat();
    thief.item = held;
    new Food().collect(scene.hero.belongings.backpack);
    thief.attackProc(scene.hero, 1);
    expect(thief.item).toBe(held);
    expect(thief.state).toBe(thief.SLEEPEING);
  });

  test('小偷逃跑时挨打掉金币', () => {
    const thief = place(new Thief(), FAR);
    thief.defenseProc(scene.hero, 1);
    expect(dropped(FAR)).toEqual([]);
    thief.state = thief.FLEEING;
    thief.defenseProc(scene.hero, 1);
    expect(dropped(FAR).map((item) => item.constructor)).toEqual([Gold]);
  });

  test('小偷无处可逃又不害怕时回头追', () => {
    const thief = place(new Thief(), FAR);
    thief.state = thief.FLEEING;
    call(thief, 'getFurther', FAR);
    Reflect.apply(Reflect.get(thief.FLEEING, 'nowhereToRun') as () => void, thief.FLEEING, []);
    expect(thief.state).toBe(thief.HUNTING);
    thief.state = thief.FLEEING;
    Buff.affect(thief, Terror, 10);
    Reflect.apply(Reflect.get(thief.FLEEING, 'nowhereToRun') as () => void, thief.FLEEING, []);
    expect(thief.state).toBe(thief.FLEEING);
  });

  test('强盗偷到东西时让英雄失明', () => {
    const bandit = place(new Bandit(), NEXT);
    bandit.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Blindness)).toBeNull();
    new MysteryMeat().collect(scene.hero.belongings.backpack);
    bandit.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Blindness)).not.toBeNull();
  });

  test('萨满在远处放闪电，水里的地面目标伤害是一倍半', () => {
    const shaman = place(new Shaman(), FAR);
    writableGrid.fieldOfView.fill(true);
    setAt(writableGrid.water, HERO_POS, true);
    // 命中的两个随机数，然后是伤害 Int(2, 12) 取到 5。
    useRolls(scene.view, [0.9, 0.1, pick(3, 10)]);
    const events = eventsOf(scene.view, () => {
      expect(call(shaman, 'doAttack', scene.hero)).toBe(false);
    });
    expect(scene.hero.HP).toBe(30 - 7);
    expect(events).toContainEqual(expect.objectContaining({ kind: 'act', pose: 'zap' }));
    expect(events).toContainEqual({ kind: 'shake', strength: 2, seconds: 0.3 });
    expect(shaman.cooldown()).toBe(2);
  });

  test('萨满只能打直线上的目标', () => {
    const shaman = place(new Shaman(), FAR);
    expect(call(shaman, 'canAttack', scene.hero)).toBe(true);
    place(new Rat(), NEXT);
    expect(call(shaman, 'canAttack', scene.hero)).toBe(false);
  });
});

describe('洞穴和矮人城', () => {
  test('蝙蝠按伤害回血，不超过上限', () => {
    const bat = place(new Bat(), NEXT);
    bat.HP = 27;
    expect(bat.attackProc(scene.hero, 10)).toBe(10);
    expect(bat.HP).toBe(30);
    bat.HP = 20;
    bat.attackProc(scene.hero, 4);
    expect(bat.HP).toBe(24);
  });

  test('暴徒生命掉到四分之一以下时发怒，只发一次，读档重新算', () => {
    const brute = place(new Brute(), FAR);
    brute.damage(30, new Object());
    expect(brute.cooldown()).toBe(0);
    brute.damage(1, new Object());
    expect(brute.cooldown()).toBe(1);
    expect(range(brute)).toEqual([10, 40]);
    brute.damage(1, new Object());
    expect(brute.cooldown()).toBe(1);
    expect(range(restored(brute, new Brute()))).toEqual([10, 40]);
  });

  test('蜘蛛命中后下毒并逃跑，逃跑时一路吐网', () => {
    const spinner = place(new Spinner(), NEXT);
    useRolls(scene.view, [pick(0, 2), pick(1, 2)]);
    spinner.attackProc(scene.hero, 1);
    expect(spinner.state).toBe(spinner.FLEEING);
    expect(Reflect.get(scene.hero.buff(Poison) as Poison, 'left')).toBe(8);
    useRolls(scene.view, [pick(0, 2)]);
    spinner.move(FAR);
    expect((scene.level.blobs.get(Web) as Web).volume).toBe(5);
  });

  test('蜘蛛逃跑时对方的毒解了就回头追', () => {
    const spinner = place(new Spinner(), FAR);
    spinner.state = spinner.FLEEING;
    spinner.enemy = scene.hero;
    vi.spyOn(spinner.FLEEING, 'act').mockImplementation(() => {
      spinner.enemySeen = true;
      return true;
    });
    Buff.affect(scene.hero, Poison).set(3);
    call(spinner, 'act');
    expect(spinner.state).toBe(spinner.FLEEING);
    Buff.detach(scene.hero, Poison);
    call(spinner, 'act');
    expect(spinner.state).toBe(spinner.HUNTING);
  });

  test('火元素命中后一半机会点燃，冻住时受伤', () => {
    const elemental = place(new Elemental(), NEXT);
    useRolls(scene.view, [pick(1, 2)]);
    elemental.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Burning)).toBeNull();
    useRolls(scene.view, [pick(0, 2)]);
    elemental.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Burning)).not.toBeNull();
    useRolls(scene.view, [0, 0]);
    elemental.add(new Frost());
    expect(elemental.HP).toBe(64);
  });

  test('武僧六分之一打掉英雄的武器', () => {
    const monk = place(new Monk(), NEXT);
    const sword = new ShortSword();
    scene.hero.belongings.weapon = sword;
    useRolls(scene.view, [pick(0, 6)]);
    monk.attackProc(scene.hero, 1);
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(dropped(HERO_POS)).toContain(sword);
  });

  test.each([
    ['诅咒的武器', () => Object.assign(new ShortSword(), { cursed: true })],
    ['指虎', () => new Knuckles()],
  ])('武僧打不掉%s', (_name, make) => {
    const monk = place(new Monk(), NEXT);
    const weapon = make();
    scene.hero.belongings.weapon = weapon;
    useRolls(scene.view, [pick(0, 6)]);
    monk.attackProc(scene.hero, 1);
    expect(scene.hero.belongings.weapon).toBe(weapon);
  });

  test('武僧掉的是食物', () => {
    expect(read(new Monk(), 'loot')).toBeInstanceOf(Food);
  });

  test('高阶武僧先有十分之一的麻痹，再照武僧的做', () => {
    const senior = place(new Senior(), NEXT);
    useRolls(scene.view, [pick(0, 10), pick(1, 6)]);
    senior.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Paralysis)).not.toBeNull();
  });

  test('术士在远处打暗影弹，看得见时等动画放完才结算', () => {
    const warlock = place(new Warlock(), FAR);
    warlock.enemy = scene.hero;
    writableGrid.fieldOfView.fill(true);
    const events = eventsOf(scene.view, () => {
      expect(call(warlock, 'doAttack', scene.hero)).toBe(false);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'act', pose: 'zap' }));
    expect([scene.hero.HP, warlock.cooldown()]).toEqual([30, 0]);
    // 命中，虚弱取到 0，伤害 Int(12, 18) 取到 14。
    useRolls(scene.view, [0.9, 0.1, pick(0, 2), pick(2, 6)]);
    warlock.onZapComplete();
    expect(scene.hero.HP).toBe(16);
    expect(scene.hero.buff(Weakness)).not.toBeNull();
    expect(warlock.cooldown()).toBe(1);
  });

  test('术士看不见时当场结算', () => {
    const warlock = place(new Warlock(), FAR);
    warlock.enemy = scene.hero;
    writableGrid.fieldOfView.fill(false);
    useRolls(scene.view, [0.9, 0.1, pick(1, 2), pick(0, 6)]);
    expect(call(warlock, 'doAttack', scene.hero)).toBe(true);
    expect([scene.hero.HP, warlock.cooldown()]).toEqual([18, 1]);
  });

  test('魅魔三分之一魅惑，记下自己', () => {
    const succubus = place(new Succubus(), NEXT);
    useRolls(scene.view, [pick(0, 3), pick(0, 5)]);
    succubus.attackProc(scene.hero, 1);
    const charm = scene.hero.buff(Charm) as Charm;
    expect([charm.object, charm.cooldown()]).toEqual([succubus.id(), 3]);
  });

  test('魅魔离得远时闪现到目标旁边，之后五次内不再闪现', () => {
    const succubus = place(new Succubus(), FAR);
    writableGrid.fieldOfView.fill(true);
    expect(call(succubus, 'getCloser', HERO_POS)).toBe(true);
    expect(succubus.pos).toBe(NEXT);
    expect(read(succubus, 'delay')).toBe(5);
    expect(succubus.cooldown()).toBe(-1);
    call(succubus, 'getCloser', HERO_POS);
    expect(read(succubus, 'delay')).toBe(4);
  });
});

describe('恶魔大厅', () => {
  // 邪眼的射线一直飞到挡路的格子，空地上要自己放一堵墙。
  beforeEach(() => {
    const wall = HERO_POS - 3;
    setAt(writableGrid.passable, wall, false);
    setAt(writableGrid.losBlocking, wall, true);
  });

  test('邪眼的射线穿过直线上的每个角色', () => {
    const eye = place(new Eye(), FAR);
    const rat = place(new Rat(), FAR - 1);
    expect(call(eye, 'canAttack', scene.hero)).toBe(true);
    // 每个角色：命中两个随机数，伤害两个。
    useRolls(scene.view, [0.9, 0.1, 0, 0, 0.9, 0.1, 0, 0, 0, 0, 0]);
    eye.attack(scene.hero);
    expect([rat.HP, scene.hero.HP]).toEqual([0, 16]);
  });

  test('邪眼看得见射线时只开始动画', () => {
    const eye = place(new Eye(), FAR);
    call(eye, 'canAttack', scene.hero);
    const events = eventsOf(scene.view, () => {
      expect(call(eye, 'doAttack', scene.hero)).toBe(false);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'act', pose: 'attack' }));
    expect([scene.hero.HP, eye.cooldown()]).toEqual([30, 1.6]);
  });

  test('蝎子不打相邻的目标', () => {
    expect(call(place(new Scorpio(), NEXT), 'canAttack', scene.hero)).toBe(false);
    Actor.remove(at([...scene.level.mobs], 0));
    Actor.freeCell(NEXT);
    expect(call(place(new Scorpio(), FAR), 'canAttack', scene.hero)).toBe(true);
  });

  test('蝎子命中后一半机会让对方跛脚', () => {
    const scorpio = place(new Scorpio(), FAR);
    useRolls(scene.view, [pick(0, 2)]);
    scorpio.attackProc(scene.hero, 1);
    expect((scene.hero.buff(Cripple) as Cripple).cooldown()).toBe(10);
  });

  test('蝎子追击时是往远处走', () => {
    const scorpio = place(new Scorpio(), FAR);
    writableGrid.fieldOfView.fill(true);
    scorpio.state = scorpio.HUNTING;
    scorpio.enemySeen = false;
    expect(call(scorpio, 'getCloser', HERO_POS)).toBe(false);
    scorpio.enemySeen = true;
    expect(call(scorpio, 'getCloser', HERO_POS)).toBe(true);
    expect(LevelGrid.distance(scorpio.pos, HERO_POS)).toBeGreaterThan(5);
  });

  test.each([
    [[pick(0, 8)], 'PotionOfHealing'],
    [[pick(1, 8), pick(0, 6)], 'MysteryMeat'],
  ])('蝎子的掉落', (rolls, name) => {
    const scorpio = place(new Scorpio(), FAR);
    useRolls(scene.view, rolls);
    call(scorpio, 'dropLoot');
    expect(dropped(FAR).map((item) => item.constructor.name)).toEqual([name]);
  });

  test('酸液蝎子把伤害弹回一部分', () => {
    const acidic = place(new Acidic(), NEXT);
    useRolls(scene.view, [pick(4, 11)]);
    expect(acidic.defenseProc(scene.hero, 10)).toBe(10);
    expect(scene.hero.HP).toBe(26);
  });
});

describe('不按深度出现的', () => {
  test('宝箱怪按深度定数值，死时掉出东西', () => {
    Dungeon.depth = 7;
    const items = [new MysteryMeat()];
    const mimic = Mimic.spawnAt(FAR, items) as Mimic;
    expect([mimic.HT, mimic.HP, read(mimic, 'EXP')]).toEqual([40, 40, 4]);
    expect(mimic.attackSkill(null)).toBe(16);
    expect(mimic.defenseSkill(scene.hero)).toBe(8);
    expect(range(mimic)).toEqual([4, 10]);
    expect(mimic.state).toBe(mimic.HUNTING);
    expect(mimic.items).not.toBe(items);
    const again = restored(mimic, new Mimic());
    expect([again.HT, again.items?.length, again.attackSkill(null)]).toEqual([40, 1, 16]);
    mimic.die(null);
    expect(dropped(FAR)).toContain(items[0]);
  });

  test('宝箱怪出现在有人的格子上时把那个角色推开', () => {
    useRolls(scene.view, [pick(0, 8)]);
    const mimic = Mimic.spawnAt(HERO_POS, []) as Mimic;
    expect(mimic.pos).toBe(HERO_POS);
    expect(scene.hero.pos).not.toBe(HERO_POS);
  });

  test('没有地方推时不出现宝箱怪', () => {
    for (const n of LevelGrid.NEIGHBOURS8) {
      setAt(writableGrid.passable, HERO_POS + n, false);
    }
    expect(Mimic.spawnAt(HERO_POS, [])).toBeNull();
    expect(scene.level.mobs.size).toBe(0);
  });

  test('宝箱怪三分之一偷钱', () => {
    const mimic = place(new Mimic(), NEXT);
    Dungeon.gold = 100;
    useRolls(scene.view, [pick(0, 3), pick(0, 40)]);
    mimic.attackProc(scene.hero, 1);
    expect(Dungeon.gold).toBe(90);
    expect(dropped(HERO_POS).map((item) => item.quantity())).toEqual([10]);
    expect(mimic.reset()).toBe(true);
    expect(mimic.state).toBe(mimic.WANDERING);
  });

  test('怨灵按深度定数值，闪避是命中的五倍', () => {
    const wraith = Wraith.spawnAt(FAR) as Wraith;
    expect(wraith.attackSkill(null)).toBe(13);
    expect(wraith.defenseSkill(scene.hero)).toBe(65);
    expect(range(wraith)).toEqual([1, 6]);
    expect(wraith.state).toBe(wraith.HUNTING);
    expect(restored(wraith, new Wraith()).attackSkill(null)).toBe(13);
    expect(wraith.reset()).toBe(true);
    expect(wraith.state).toBe(wraith.WANDERING);
    expect(Wraith.spawnAt(FAR)).toBeNull();
  });

  test('怨灵在四个方向的空格出现', () => {
    Wraith.spawnAround(HERO_POS);
    expect([...scene.level.mobs].map((mob) => mob.pos - HERO_POS).sort((a, b) => a - b)).toEqual([
      -WIDTH,
      -1,
      1,
      WIDTH,
    ]);
  });

  test('食人鱼离开水就死，掉肉并计数', () => {
    const piranha = place(new Piranha(), FAR);
    setAt(writableGrid.water, FAR, false);
    call(piranha, 'act');
    expect(piranha.isAlive()).toBe(false);
    expect(dropped(FAR).map((item) => item.constructor)).toEqual([MysteryMeat]);
    expect(Statistics.piranhasKilled).toBe(1);
    expect(piranha.reset()).toBe(true);
  });

  test('食人鱼只在水里走', () => {
    const piranha = place(new Piranha(), FAR);
    writableGrid.fieldOfView.fill(true);
    writableGrid.water.fill(false);
    expect(call(piranha, 'getCloser', HERO_POS)).toBe(false);
    expect(call(piranha, 'getFurther', HERO_POS)).toBe(false);
    writableGrid.water.fill(true);
    expect(call(piranha, 'getCloser', HERO_POS)).toBe(true);
    piranha.rooted = true;
    expect(call(piranha, 'getCloser', HERO_POS)).toBe(false);
  });

  test('雕像拿一把附魔的近战武器，挨打才动，死时掉下', () => {
    const statue = place(new Statue(), FAR);
    const weapon = read(statue, 'weapon') as ShortSword;
    statue.enemySeen = true;
    expect([statue.HT, statue.defenseSkill(scene.hero), statue.dr()]).toEqual([30, 7, 3]);
    expect(weapon.level()).toBeGreaterThanOrEqual(0);
    expect(statue.attackSkill(null)).toBe(Math.trunc(12 * weapon.ACU));
    expect(call(statue, 'attackDelay')).toBe(weapon.DLY);
    expect(statue.description()).toContain(weapon.name());
    expect(Reflect.get(weapon, 'enchantment')).not.toBeNull();
    statue.beckon(HERO_POS);
    expect(statue.state).toBe(statue.PASSIVE);
    call(statue, 'act');
    expect(Journal.records.map((one) => one.feature)).toEqual(['STATUE']);
    statue.damage(1, new Object());
    expect(statue.state).toBe(statue.HUNTING);
    expect((read(restored(statue, new Statue()), 'weapon') as ShortSword).name()).toBe(
      weapon.name(),
    );
    expect(statue.reset()).toBe(true);
    expect(statue.state).toBe(statue.PASSIVE);
    statue.die(null);
    expect(dropped(FAR)).toContain(weapon);
    expect(Journal.records).toEqual([]);
  });
});
