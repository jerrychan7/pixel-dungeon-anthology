// 覆盖：[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#Bat,attackProc)、[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#Brute,damage)、[Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#Crab)、[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#DM300,move,die)、[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#Elemental,attackProc,add)、[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#Eye,attack)、[Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#Gnoll)、[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#Goo,attackProc)、[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#Monk,attackProc)、[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#Scorpio,attackProc,canAttack)、[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#Shaman,canAttack,doAttack)、[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Spinner,attackProc,move)、[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#Succubus,attackProc,getCloser)、[Thief.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Thief.java#Thief)、[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#Warlock,canAttack,doAttack)、[Acidic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Acidic.java#defenseProc,die)、[Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#attackProc)、[Bandit.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bandit.java#steal,die)、[Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#attackProc)、[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#dropLoot)、[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#defenseProc,dropLoot)、[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#canAttack,die)、[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#spawnAround)、[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#attackProc,adjustStats)、[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#act,die)、[Statue.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Statue.java#Statue,attackSkill,attackProc)、[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#act,attackProc)。
// 各种怪物掉什么、几率多大，攻击时附带效果的几率和数值，以及几个按条件触发的行为。期望值按原版。

import type { Mob } from '@logic/actors/mobs/Mob';
import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Web } from '@logic/actors/blobs/Web';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Char as CharClass } from '@logic/actors/Char';
import { Acidic } from '@logic/actors/mobs/Acidic';
import { Albino } from '@logic/actors/mobs/Albino';
import { Bandit } from '@logic/actors/mobs/Bandit';
import { Bat } from '@logic/actors/mobs/Bat';
import { Brute } from '@logic/actors/mobs/Brute';
import { Crab } from '@logic/actors/mobs/Crab';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { Eye } from '@logic/actors/mobs/Eye';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { RatSkull } from '@logic/items/quest/RatSkull';
import { Journal } from '@logic/Journal';
import { Shielded } from '@logic/actors/mobs/Shielded';
import { Golem } from '@logic/actors/mobs/Golem';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { Goo } from '@logic/actors/mobs/Goo';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Monk } from '@logic/actors/mobs/Monk';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Senior } from '@logic/actors/mobs/Senior';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { Spinner } from '@logic/actors/mobs/Spinner';
import { Statue } from '@logic/actors/mobs/Statue';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Swarm } from '@logic/actors/mobs/Swarm';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { Thief } from '@logic/actors/mobs/Thief';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { Wraith } from '@logic/actors/mobs/Wraith';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Gold } from '@logic/items/Gold';
import { Generator } from '@logic/items/Generator';
import { GameScene } from '@logic/GameScene';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { Dewdrop } from '@logic/items/Dewdrop';
import { LloydsBeacon } from '@logic/items/LloydsBeacon';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfLullaby } from '@logic/items/scrolls/ScrollOfLullaby';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { files, Random } from '@logic/outside';
import { registerAll } from '@logic/register-all';
import { putMob } from '@logic/testing/item-scene';
import { openMagicScene } from '@logic/testing/magic-scene';

const W = LevelGrid.WIDTH;

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  registerAll();
  Badges.loadGlobal();
  Generator.reset();
  scene.hero.live();
  scene.hero.HP = scene.hero.HT = 1000;
});

afterEach(() => {
  vi.restoreAllMocks();
});

const at = (offset: number): number => scene.center + offset;
const spawn = <T extends Mob>(mob: T, offset = 2): T => putMob(mob, at(offset));
const dropped = (offset = 2): object[] => [...(scene.level.heaps.get(at(offset))?.items ?? [])];

// 让每个 Random.Int(n) 都返回 n 的 fraction 倍，于是“掷 n 面掷到 0”在 fraction 小于 1/n 时成立。
function rollAt(fraction: number): void {
  vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
    b === undefined ? Math.floor(fraction * a) : a,
  );
}

describe('掉落', () => {
  test.each([
    [Bat, PotionOfHealing, 0.125],
    [Brute, Gold, 0.5],
    [Crab, MysteryMeat, 0.167],
    [DM300, RingOfThorns, 0.333],
    [Elemental, PotionOfLiquidFlame, 0.1],
    [Eye, Dewdrop, 0.5],
    [Gnoll, Gold, 0.5],
    [Goo, LloydsBeacon, 0.333],
    [Monk, Food, 0.083],
    [Shaman, Scroll, 0.33],
    [Spinner, MysteryMeat, 0.125],
    [Succubus, ScrollOfLullaby, 0.05],
    [Thief, RingOfHaggler, 0.01],
    [Warlock, Potion, 0.83],
  ] as const)('%o 按几率掉东西', (Kind, Loot, chance) => {
    // 首领层的几件事另有测试。
    vi.spyOn(Dungeon.level, 'press').mockImplementation(() => {});
    for (const [roll, drops] of [
      [chance - 0.001, true],
      [chance + 0.001, false],
    ] as const) {
      const mob = spawn(new Kind());
      vi.spyOn(Random, 'Float').mockReturnValue(roll);
      // 只看 dropLoot，死亡时别的后果由各自的测试查。
      mob['dropLoot']();
      expect(dropped().some((item) => item instanceof Loot)).toBe(drops);
      scene.level.heaps.get(at(2))?.destroy();
      mob.destroy();
    }
  });

  test.each([
    [1 / 8 - 0.001, [PotionOfHealing]],
    [1 / 8 + 0.001, [MysteryMeat]],
    [1 / 6 + 0.001, []],
  ])('蝎子掷到 %d 时掉的东西', (roll, loot) => {
    rollAt(roll);
    spawn(new Scorpio())['dropLoot']();
    expect(dropped().map((item) => item.constructor)).toEqual(loot);
  });

  test('骷髅五分之一掉一件武器', () => {
    rollAt(0.19);
    spawn(new Skeleton())['dropLoot']();
    expect(dropped()).toHaveLength(1);
  });

  test('骷髅掷不中时不掉', () => {
    rollAt(0.21);
    spawn(new Skeleton())['dropLoot']();
    expect(dropped()).toHaveLength(0);
  });

  test.each([
    [0, 0.19, 1],
    [0, 0.21, 0],
    [1, 0.09, 1],
    [1, 0.11, 0],
  ])('苍蝇群第 %i 代掷到 %d 时掉 %i 瓶药', (generation, roll, count) => {
    const swarm = spawn(new Swarm());
    swarm.generation = generation;
    rollAt(roll);
    swarm['dropLoot']();
    expect(dropped()).toHaveLength(count);
  });
});

describe('打中时的附带效果', () => {
  test.each([
    ['白化鼠流血', Albino, Bleeding, 2],
    ['元素点火', Elemental, Burning, 2],
    ['高级僧侣麻痹', Senior, Paralysis, 10],
    ['魅魔魅惑', Succubus, Charm, 3],
    ['蜘蛛下毒', Spinner, Poison, 2],
    ['蝎子致残', Scorpio, Cripple, 2],
    ['软泥怪沾上淤泥', Goo, Ooze, 3],
  ] as const)('%s的几率', (_name, Kind, Effect, sides) => {
    for (const [roll, hits] of [
      [1 / sides - 0.001, true],
      [1 / sides + 0.001, false],
    ] as const) {
      Buff.detach(scene.hero, Effect);
      rollAt(roll);
      spawn(new Kind(), 1).attackProc(scene.hero, 5);
      expect(scene.hero.buff(Effect) !== null).toBe(hits);
    }
  });

  test('高级僧侣的麻痹是 1.1 回合', () => {
    rollAt(0);
    const prolong = vi.spyOn(Buff, 'prolong');
    spawn(new Senior(), 1).attackProc(scene.hero, 5);
    expect(prolong).toHaveBeenCalledWith(scene.hero, Paralysis, 1.1);
  });

  test.each([
    ['min', 3],
    ['max', 7],
  ] as const)('魅惑时长掷到 %s 是 %i 回合', (end, turns) => {
    rollAt(0);
    vi.spyOn(Random, 'IntRange').mockImplementation((low, high) => (end === 'min' ? low : high));
    const affect = vi.spyOn(Buff, 'affect');
    spawn(new Succubus(), 1).attackProc(scene.hero, 5);
    expect(affect).toHaveBeenCalledWith(
      scene.hero,
      Charm,
      Charm.durationFactor(scene.hero) * turns,
    );
  });

  test('蜘蛛的毒从 7 回合起掷，逃跑时走过的地方结网', () => {
    rollAt(0);
    const set = vi.spyOn(Poison.prototype, 'set');
    const spider = spawn(new Spinner(), 1);
    const int = vi.spyOn(Random, 'Int');
    spider.attackProc(scene.hero, 5);
    expect(set).toHaveBeenCalledWith(7 * Poison.durationFactor(scene.hero));
    expect(int).toHaveBeenCalledWith(7, 9);
    spider.move(at(2));
    expect(int).toHaveBeenCalledWith(5, 7);
    expect(Dungeon.level.blobs.get(Web)?.cur[at(1)]).toBe(5);
  });

  test('僧侣六分之一把英雄的武器打掉，打别人不会', () => {
    const weapon = new Dagger();
    const monk = spawn(new Monk(), 1);
    scene.hero.belongings.weapon = weapon;
    rollAt(1 / 6 + 0.001);
    monk.attackProc(scene.hero, 5);
    expect(scene.hero.belongings.weapon).toBe(weapon);
    rollAt(0);
    monk.attackProc(spawn(new Gnoll(), 3), 5);
    expect(scene.hero.belongings.weapon).toBe(weapon);
    rollAt(1 / 6 - 0.001);
    monk.attackProc(scene.hero, 5);
    expect(scene.hero.belongings.weapon).toBeNull();
  });

  test('蝙蝠缺 1 点生命时吸回 1 点', () => {
    const bat = spawn(new Bat(), 1);
    bat.HP = bat.HT - 1;
    bat.attackProc(scene.hero, 5);
    expect(bat.HP).toBe(bat.HT);
  });

  test.each([
    [0, false],
    [1, true],
  ])('酸蝎反弹掷到 %i 点时是否伤到对方', (reflected, hurts) => {
    const range = vi.spyOn(Random, 'IntRange').mockReturnValue(reflected);
    const damage = vi.spyOn(scene.hero, 'damage');
    spawn(new Acidic(), 1).defenseProc(scene.hero, 5);
    expect(range).toHaveBeenCalledWith(0, 5);
    expect(damage.mock.calls.length > 0).toBe(hurts);
  });

  test('宝箱怪三分之一偷钱，数目在身上钱的十分之一到一半之间', () => {
    Dungeon.gold = 100;
    const mimic = spawn(new Mimic(), 1);
    mimic.adjustStats(1);
    rollAt(1 / 3 + 0.001);
    mimic.attackProc(scene.hero, 5);
    expect(Dungeon.gold).toBe(100);
    rollAt(1 / 3 - 0.001);
    const int = vi.spyOn(Random, 'Int');
    mimic.attackProc(scene.hero, 5);
    expect(int).toHaveBeenCalledWith(10, 50);
    expect(Dungeon.gold).toBe(90);
  });

  test('宝箱怪的经验按层数算', () => {
    const mimic = new Mimic();
    mimic.adjustStats(11);
    expect([mimic.HT, mimic['EXP']]).toEqual([56, 6]);
  });

  test('诅咒化身把身边的对手推开一格', () => {
    const ghost = spawn(new CursePersonification(), -1);
    const press = vi.spyOn(Dungeon.level, 'press');
    ghost.attackProc(scene.hero, 1);
    expect(scene.hero.pos).toBe(at(1));
    expect(press).toHaveBeenCalledWith(at(1), scene.hero);
  });

  test.each([
    [-1, 1],
    [0, 0],
  ])('诅咒化身生命差 %i 时每回合回 %i 点', (missing, healed) => {
    const ghost = spawn(new CursePersonification(), 5);
    ghost.HP = ghost.HT + missing;
    ghost.act();
    expect(ghost.HP).toBe(ghost.HT + missing + healed);
  });
});

describe('远处的攻击', () => {
  test.each([Shaman, Warlock, Tengu, Scorpio, Eye])('%o 打得到直线上 3 格外的英雄', (Kind) => {
    expect(spawn(new Kind(), 3).canAttack(scene.hero)).toBe(true);
  });

  // 萨满放出电光的同一次调用里就判命中，术士等电光放完才判。两个返回假都只是在等动画。
  test.each([
    [Shaman, 1],
    [Warlock, 0],
  ])('%o 只要有一头看得见就放电光，这时判过 %i 次命中', (Kind, judged) => {
    const mob = spawn(new Kind(), 3);
    mob.aggro(scene.hero);
    writableGrid.fieldOfView[mob.pos] = false;
    const hit = vi.spyOn(CharClass, 'hit');
    scene.view.events.length = 0;
    expect(mob.doAttack(scene.hero)).toBe(false);
    expect(scene.view.events.some((e) => e.kind === 'act' && e.pose === 'zap')).toBe(true);
    expect(hit).toHaveBeenCalledTimes(judged);
  });

  test.each([Shaman, Warlock])('%o 的法术按魔法算命中', (Kind) => {
    const mob = spawn(new Kind(), 3);
    mob.aggro(scene.hero);
    const hit = vi.spyOn(CharClass, 'hit');
    mob.doAttack(scene.hero);
    if (mob instanceof Warlock) mob.onZapComplete();
    expect(hit).toHaveBeenCalledWith(mob, scene.hero, true);
  });

  test('邪眼的视线打中路上的每个角色，按魔法算命中', () => {
    const eye = spawn(new Eye(), 4);
    const near = spawn(new Gnoll(), 3);
    expect(eye.canAttack(scene.hero)).toBe(true);
    const hit = vi.spyOn(CharClass, 'hit').mockReturnValue(true);
    eye.attack(scene.hero);
    expect(hit.mock.calls).toEqual([
      [eye, near, true],
      [eye, scene.hero, true],
    ]);
  });
});

describe('别的行为', () => {
  test('雕像的命中按层数乘武器的命中系数，打中时让武器生效', () => {
    Dungeon.depth = 6;
    const statue = spawn(new Statue(), 1);
    const weapon = statue['weapon'];
    expect(statue.attackSkill(scene.hero)).toBe(Math.trunc(15 * weapon.ACU));
    const proc = vi.spyOn(weapon, 'proc');
    statue.attackProc(scene.hero, 5);
    expect(proc).toHaveBeenCalledWith(statue, scene.hero, 5);
    expect(statue['EXP']).toBe(0);
  });

  test('雕像手里可以是 0 级的武器', () => {
    const weapon = new Dagger();
    vi.spyOn(Generator, 'randomOf').mockReturnValueOnce(weapon);
    const statue = new Statue();
    expect(statue['weapon']).toBe(weapon);
  });

  test.each([
    [10, 8, 18],
    [9, 10, 40],
  ])('蛮兵剩 %i 点生命时伤害是 %i 到 %i', (left, low, high) => {
    const brute = spawn(new Brute());
    brute.damage(brute.HT - left, scene.hero);
    const roll = vi.spyOn(Random, 'NormalIntRange');
    brute.damageRoll();
    expect(roll).toHaveBeenCalledWith(low, high);
  });

  test('强盗偷到东西时让英雄失明 5 到 11 回合，并重新看一遍', () => {
    new Food().collect(scene.hero.belongings.backpack);
    const int = vi.spyOn(Random, 'Int');
    const observe = vi.spyOn(Dungeon, 'observe');
    const bandit = spawn(new Bandit(), 1);
    bandit.attackProc(scene.hero, 1);
    expect(bandit.item).not.toBeNull();
    expect(scene.hero.buff(Blindness)).not.toBeNull();
    expect(int).toHaveBeenCalledWith(5, 12);
    expect(observe).toHaveBeenCalled();
    expect(bandit.state).toBe(bandit.FLEEING);
  });

  test('强盗没偷到东西时不失明也不逃', () => {
    scene.hero.belongings.backpack.clear();
    const bandit = spawn(new Bandit(), 1);
    bandit.attackProc(scene.hero, 1);
    expect(scene.hero.buff(Blindness)).toBeNull();
    expect(bandit.state).not.toBe(bandit.FLEEING);
  });

  test.each([Acidic, Bandit])('%o 死掉时检查稀有怪徽章', (Kind) => {
    const badge = vi.spyOn(Badges, 'validateRare');
    const mob = spawn(new Kind());
    mob.die(null);
    expect(badge).toHaveBeenCalledWith(mob);
  });

  test.each([Acidic, Bandit, Crab, Gnoll, Monk])('%o 死掉时从这一层拿掉', (Kind) => {
    const mob = spawn(new Kind());
    mob.die(null);
    expect([mob.isAlive(), scene.level.mobs.has(mob)]).toEqual([false, false]);
  });

  test('食人鱼离开水就死，检查击杀食人鱼的徽章', () => {
    const fish = spawn(new Piranha());
    const badge = vi.spyOn(Badges, 'validatePiranhasKilled');
    expect(fish.act()).toBe(true);
    expect(fish.isAlive()).toBe(false);
    expect(badge).toHaveBeenCalled();
  });

  // 元素的生命上限是 65，冰冻伤害掷 1 到它的三分之二。
  test('元素被冰冻时受伤', () => {
    const elemental = spawn(new Elemental());
    const roll = vi.spyOn(Random, 'NormalIntRange').mockReturnValue(1);
    Buff.affect(elemental, Frost);
    expect(roll).toHaveBeenCalledWith(1, 43);
    expect(elemental.buff(Frost)).not.toBeNull();
  });

  test.each([
    [2, false],
    [3, true],
  ])('魅魔离目标 %i 格时是否闪现过去', (distance, blinks) => {
    const appear = vi.spyOn(WandOfBlink, 'appear');
    spawn(new Succubus(), distance).getCloser(scene.center);
    expect(appear.mock.calls.length > 0).toBe(blinks);
  });

  test('幽灵只生成在四个方向的空地上', () => {
    spawn(new Gnoll(), 1);
    scene.level.set(at(-W), Terrain.WALL);
    Wraith.spawnAround(scene.center);
    const wraiths = [...scene.level.mobs].filter((m) => m instanceof Wraith);
    expect(new Set(wraiths.map((w) => w.pos))).toEqual(new Set([at(-1), at(W)]));
  });

  test('苍蝇群的生命刚好够时分裂，分出去的拿走一半', () => {
    const swarm = spawn(new Swarm());
    swarm.HP = 12;
    swarm.defenseProc(scene.hero, 10);
    const clones = [...scene.level.mobs].filter((m) => m instanceof Swarm && m !== swarm);
    expect(clones).toHaveLength(1);
    expect([swarm.HP, clones[0]?.HP]).toEqual([11, 1]);
  });

  test('苍蝇群只有一个空位时也分裂到那里', () => {
    for (const offset of [1, W, -W]) {
      scene.level.set(at(2 + offset), Terrain.WALL);
    }
    const swarm = spawn(new Swarm());
    swarm.defenseProc(scene.hero, 1);
    const clone = [...scene.level.mobs].find((m) => m instanceof Swarm && m !== swarm);
    expect(clone?.pos).toBe(at(1));
  });

  test.each([DM300, Tengu])('%o 死掉时记下首领被打败并检查徽章', (Kind) => {
    const badge = vi.spyOn(Badges, 'validateBossSlain').mockImplementation(() => {});
    const slain = vi.spyOn(GameScene, 'bossSlain');
    const mob = spawn(new Kind());
    mob.die(null);
    expect(badge).toHaveBeenCalled();
    expect(slain).toHaveBeenCalled();
  });

  test.each([0, 1, 2, 3, 4, 5, 6, 7])(
    'DM300 走动时第 %i 处相邻格子落石，那里的角色麻痹',
    (index) => {
      const offsets = [-1, 1, -W, W, -1 - W, -1 + W, 1 - W, 1 + W];
      const boss = spawn(new DM300(), 8);
      const step = at(6 * W);
      const offset = offsets[index] ?? 0;
      const victim = putMob(new Gnoll(), step + offset);
      vi.spyOn(Random, 'Int').mockReturnValue(index);
      const prolong = vi.spyOn(Buff, 'prolong');
      boss.move(step);
      expect(prolong).toHaveBeenCalledWith(victim, Paralysis, 2);
      expect(scene.view.events).toContainEqual({ kind: 'mapChanged', cell: step + offset });
    },
  );
});

describe('死掉以后', () => {
  test.each([FetidRat, Golem, Shielded, Tengu])('%o 死掉时从这一层拿掉', (Kind) => {
    const mob = spawn(new Kind());
    mob.die(null);
    expect([mob.isAlive(), scene.level.mobs.has(mob)]).toEqual([false, false]);
  });

  test('臭老鼠死掉时掉老鼠头骨', () => {
    spawn(new FetidRat()).die(null);
    expect(dropped().some((item) => item instanceof RatSkull)).toBe(true);
  });

  test('雕像挨打以后开始追，拿掉时从冒险笔记里划掉', () => {
    const statue = spawn(new Statue());
    statue.damage(1, scene.hero);
    expect(statue.state).toBe(statue.HUNTING);
    const remove = vi.spyOn(Journal, 'remove');
    statue.destroy();
    expect(remove).toHaveBeenCalledWith('STATUE');
  });
});

describe('读档以后和看不见的地方', () => {
  test.each([
    [10, 8, 18],
    [9, 10, 40],
  ])('读回剩 %i 点生命的蛮兵，伤害是 %i 到 %i', (left, low, high) => {
    const brute = spawn(new Brute());
    brute.HP = left;
    const bundle = files.newBundle();
    brute.storeInBundle(bundle);
    const loaded = new Brute();
    loaded.restoreFromBundle(bundle);
    const roll = vi.spyOn(Random, 'NormalIntRange');
    loaded.damageRoll();
    expect(roll).toHaveBeenCalledWith(low, high);
  });

  test.each([
    [0.49, true],
    [0.51, false],
  ])('双方都看不见时术士当场结算，掷到 %d 时英雄是否虚弱：%s', (roll, weakened) => {
    const warlock = spawn(new Warlock(), 3);
    warlock.aggro(scene.hero);
    writableGrid.fieldOfView[warlock.pos] = false;
    writableGrid.fieldOfView[scene.hero.pos] = false;
    vi.spyOn(CharClass, 'hit').mockReturnValue(true);
    vi.spyOn(Random, 'Int').mockImplementation((a: number, b?: number) =>
      b === undefined ? Math.floor(roll * a) : a,
    );
    expect(warlock.doAttack(scene.hero)).toBe(true);
    expect(scene.hero.HP).toBe(scene.hero.HT - 12);
    expect(scene.hero.buff(Weakness) !== null).toBe(weakened);
  });

  test('幽灵出现 2 回合以后才行动', () => {
    const add = vi.spyOn(GameScene, 'addMob');
    const wraith = Wraith.spawnAt(at(2));
    expect(add.mock.calls[0]?.[1]).toBe(2);
    expect(wraith).not.toBeNull();
  });
});
