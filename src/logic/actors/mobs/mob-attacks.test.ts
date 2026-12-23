// 怪物的远程攻击、死亡掉落、追击和几个少走到的分支，以及说明文字。预期值从 Java 推出来，不取实现里的常量。
// 覆盖：[Eye.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Eye.java#canAttack,doAttack,attack,description)、[Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#canAttack,doAttack,zap,description)、[Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#doAttack,description)、[Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#canAttack,getCloser,die,jump,description)、[Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#die,dropLoot,description)。
// 覆盖：[King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#getCloser,canAttack,canTryToSummon,summon,defenseVerb,description,Undead)、[CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#attackProc,description)、[Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#doAttack,description)、[Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#defenseProc,notice,description,attack)、[DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#move,notice,description)、[Mimic.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mimic.java#spawnAt,description)、[Elemental.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Elemental.java#add,description)、[Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#getFurther,description)、[Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#getCloser,description)、[Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#split,description)、[Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Fleeing,description)。
// 覆盖：[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#description,Wandering,Fleeing,Passive)、[Bat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bat.java#description)、[Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#description)、[Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#description)、[FetidRat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/FetidRat.java#description)、[Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#description)、[Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#description)、[Monk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Monk.java#description)、[Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#description)、[Succubus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Succubus.java#description)、[Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#description)。
// 覆盖：[Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#description,damageRoll,spawn)、[Blacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Blacksmith.java#act,description)、[Ghost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Ghost.java#defenseVerb,description,immunities)、[Imp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Imp.java#defenseSkill,defenseVerb,description)、[WndImp.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndImp.java#takeReward)、[ImpShopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/ImpShopkeeper.java#description)、[MirrorImage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/MirrorImage.java#description)、[RatKing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/RatKing.java#description)、[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#description)、[Wandmaker.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Wandmaker.java#description)。
// oxlint-disable typescript/no-unsafe-type-assertion -- 测试调用受保护的方法。

import type { Item } from '@logic/items/Item';
import type { SmallScene } from '@logic/testing/small-level';
import { Bat } from '@logic/actors/mobs/Bat';
import { Brute } from '@logic/actors/mobs/Brute';
import { Crab } from '@logic/actors/mobs/Crab';
import { CursePersonification } from '@logic/actors/mobs/CursePersonification';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { Eye } from '@logic/actors/mobs/Eye';
import { FetidRat } from '@logic/actors/mobs/FetidRat';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Golem } from '@logic/actors/mobs/Golem';
import { Goo } from '@logic/actors/mobs/Goo';
import { King, Undead } from '@logic/actors/mobs/King';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Monk } from '@logic/actors/mobs/Monk';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { Rat } from '@logic/actors/mobs/Rat';
import { Scorpio } from '@logic/actors/mobs/Scorpio';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { Spinner } from '@logic/actors/mobs/Spinner';
import { Succubus } from '@logic/actors/mobs/Succubus';
import { Swarm } from '@logic/actors/mobs/Swarm';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { Wraith } from '@logic/actors/mobs/Wraith';
import { BurningFist, Larva, RottingFist, Yog } from '@logic/actors/mobs/Yog';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Blacksmith } from '@logic/actors/mobs/npcs/Blacksmith';
import { Ghost } from '@logic/actors/mobs/npcs/Ghost';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { ImpShopkeeper } from '@logic/actors/mobs/npcs/ImpShopkeeper';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Wandmaker } from '@logic/actors/mobs/npcs/Wandmaker';
import { Mob } from '@logic/actors/mobs/Mob';
import { Actor } from '@logic/actors/Actor';
import { Burning } from '@logic/actors/buffs/Burning';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Terror } from '@logic/actors/buffs/Terror';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Badges } from '@logic/Badges';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Char } from '@logic/actors/Char';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { dropped, setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, eventsOf, HERO_POS, place } from '@logic/testing/small-level';
import { at, present, setAt } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { WIDTH, NEIGHBOURS8 } = LevelGrid;
const FAR = HERO_POS + 5;
const NEXT = HERO_POS + 1;

let scene: SmallScene;

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setMobScene();
});

function call(mob: Mob, name: string, ...args: unknown[]): unknown {
  const method = Reflect.get(mob, name) as (...all: unknown[]) => unknown;
  return Reflect.apply(method, mob, args);
}

function wall(cell: number): void {
  setAt(writableGrid.passable, cell, false);
  setAt(writableGrid.losBlocking, cell, true);
}

function logText(): string {
  return scene.log.map((one) => one.text).join('\n');
}

function poses(events: readonly object[]): unknown[] {
  return events.flatMap((one) => ('pose' in one ? [one.pose] : []));
}

describe.each([Warlock, Shaman, Tengu])('%o 只能打弹道到得了的目标', (cl) => {
  test('直线上没有阻挡时打得到', () => {
    expect(call(place(new cl(), FAR), 'canAttack', scene.hero)).toBe(true);
  });

  test('中间有角色或墙时打不到', () => {
    const mob = place(new cl(), FAR);
    const rat = place(new Rat(), HERO_POS + 2);
    expect(call(mob, 'canAttack', scene.hero)).toBe(false);
    Actor.remove(rat);
    Actor.freeCell(rat.pos);
    wall(HERO_POS + 3);
    expect(call(mob, 'canAttack', scene.hero)).toBe(false);
  });
});

describe('邪眼的射线', () => {
  beforeEach(() => {
    wall(HERO_POS - 3);
  });

  test('中间的角色挡不住，墙挡得住', () => {
    const eye = place(new Eye(), FAR);
    place(new Rat(), HERO_POS + 2);
    expect(call(eye, 'canAttack', scene.hero)).toBe(true);
    wall(HERO_POS + 3);
    expect(call(eye, 'canAttack', scene.hero)).toBe(false);
  });

  test('整条射线都看不见时当场结算', () => {
    const eye = place(new Eye(), FAR);
    call(eye, 'canAttack', scene.hero);
    Dungeon.visible.fill(false);
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    let done: unknown;
    const events = eventsOf(scene.view, () => {
      done = call(eye, 'doAttack', scene.hero);
    });
    expect(done).toBe(true);
    expect(poses(events)).toEqual([]);
    expect(scene.hero.HP).toBeLessThan(30);
    expect(events.filter((one) => one.kind === 'flash' || one.kind === 'particles')).toEqual([]);
    expect(eye.cooldown()).toBe(1.6);
  });

  test('打中看得见的角色时闪白、冒紫色粒子', () => {
    const eye = place(new Eye(), FAR);
    call(eye, 'canAttack', scene.hero);
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const events = eventsOf(scene.view, () => {
      eye.attack(scene.hero);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'flash' }));
    expect(events).toContainEqual(
      expect.objectContaining({ kind: 'particles', name: 'purpleBurst' }),
    );
  });

  test('英雄被打死时记下死因', () => {
    const eye = place(new Eye(), FAR);
    call(eye, 'canAttack', scene.hero);
    scene.hero.HP = 1;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    eye.attack(scene.hero);
    expect(fail.mock.calls).toEqual([['Killed by an evil eye on level 3']]);
    expect(logText()).toContain("evil eye's deathgaze killed you...");
  });

  test('没打中时显示对方躲开的词，不掉血', () => {
    const eye = place(new Eye(), FAR);
    call(eye, 'canAttack', scene.hero);
    vi.spyOn(Char, 'hit').mockReturnValue(false);
    const events = eventsOf(scene.view, () => {
      eye.attack(scene.hero);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'text', text: 'dodged' }));
    expect(scene.hero.HP).toBe(30);
  });
});

describe('术士的暗影弹', () => {
  function shoot(target: Char): Warlock {
    const warlock = place(new Warlock(), FAR);
    warlock.enemy = target;
    writableGrid.fieldOfView.fill(false);
    return warlock;
  }

  test('相邻时用近战', () => {
    const warlock = place(new Warlock(), NEXT);
    const events = eventsOf(scene.view, () => {
      call(warlock, 'doAttack', scene.hero);
    });
    expect(poses(events)).toEqual(['attack']);
  });

  test('没打中时显示躲开的词，也照样花一回合', () => {
    const warlock = shoot(scene.hero);
    vi.spyOn(Char, 'hit').mockReturnValue(false);
    const events = eventsOf(scene.view, () => {
      call(warlock, 'doAttack', scene.hero);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'text', text: 'dodged' }));
    expect([scene.hero.HP, warlock.cooldown()]).toEqual([30, 1]);
  });

  test('虚弱只在取到 0 时给英雄；伤害从 12 到 17', () => {
    shoot(scene.hero);
    const warlock = at([...scene.level.mobs], 0) as Warlock;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    useRolls(scene.view, [pick(1, 2), pick(5, 6)]);
    call(warlock, 'doAttack', scene.hero);
    expect(scene.hero.buff(Weakness)).toBeNull();
    expect(scene.hero.HP).toBe(30 - 17);
  });

  test('打别的角色时不取虚弱的随机数', () => {
    const victim = place(new Dweller(), HERO_POS + 2);
    const warlock = shoot(victim);
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const rolls = useRolls(scene.view, [pick(0, 6)]);
    call(warlock, 'doAttack', victim);
    expect([victim.HP, victim.buff(Weakness), rolls.rest()]).toEqual([28, null, []]);
  });

  test('打死英雄时记下死因', () => {
    const warlock = shoot(scene.hero);
    scene.hero.HP = 1;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    call(warlock, 'doAttack', scene.hero);
    expect(fail.mock.calls).toEqual([['Killed by a dwarf warlock on level 3']]);
    expect(logText()).toContain("dwarf warlock's shadow bolt killed you...");
  });
});

describe('萨满', () => {
  test('相邻时用近战，不放闪电', () => {
    const shaman = place(new Shaman(), NEXT);
    const events = eventsOf(scene.view, () => {
      call(shaman, 'doAttack', scene.hero);
    });
    expect(poses(events)).toEqual(['attack']);
  });

  test('看不见时当场结算，不放动画', () => {
    const shaman = place(new Shaman(), HERO_POS + 2);
    writableGrid.fieldOfView.fill(false);
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    useRolls(scene.view, [pick(0, 10)]);
    let done: unknown;
    const events = eventsOf(scene.view, () => {
      done = call(shaman, 'doAttack', scene.hero);
    });
    expect([done, poses(events), scene.hero.HP]).toEqual([true, [], 28]);
  });

  test('水里飞着的目标不加伤害，打到别的角色时画面不晃', () => {
    const victim = place(new Dweller(), HERO_POS + 2);
    victim.flying = true;
    setAt(writableGrid.water, victim.pos, true);
    const shaman = place(new Shaman(), FAR);
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    useRolls(scene.view, [pick(9, 10)]);
    const events = eventsOf(scene.view, () => {
      call(shaman, 'doAttack', victim);
    });
    expect(victim.HP).toBe(40 - 11);
    expect(events.filter((one) => one.kind === 'shake')).toEqual([]);
  });

  test('没打中时显示躲开的词', () => {
    const shaman = place(new Shaman(), FAR);
    vi.spyOn(Char, 'hit').mockReturnValue(false);
    const events = eventsOf(scene.view, () => {
      call(shaman, 'doAttack', scene.hero);
    });
    expect(events).toContainEqual(expect.objectContaining({ kind: 'text', text: 'dodged' }));
    expect([scene.hero.HP, shaman.cooldown()]).toEqual([30, 2]);
  });

  test('闪电打死英雄时记下死因', () => {
    const shaman = place(new Shaman(), FAR);
    scene.hero.HP = 1;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    call(shaman, 'doAttack', scene.hero);
    expect(fail.mock.calls).toEqual([['Killed by a gnoll shaman on level 3']]);
    expect(logText()).toContain("gnoll shaman's lightning bolt killed you...");
  });
});

describe('骷髅', () => {
  test('爆炸伤害是一次攻击减去对方护甲一半以内的数，看得见时有声音', () => {
    const skeleton = place(new Skeleton(), FAR);
    const crab = place(new Crab(), FAR + WIDTH + 1);
    // 先掉落（不中），再伤害 NormalIntRange(3, 8) 取到 8，减去 IntRange(0, 2) 取到的 2。
    useRolls(scene.view, [pick(1, 5), 0.999999, 0.999999, pick(2, 3)]);
    const events = eventsOf(scene.view, () => {
      skeleton.die(null);
    });
    expect(crab.HP).toBe(15 - 6);
    expect(events).toContainEqual(
      expect.objectContaining({ kind: 'sound', name: 'snd_bones.mp3' }),
    );
  });

  test('掉武器是五分之一：0.22 在五选一里取到 1，什么都不掉', () => {
    const skeleton = place(new Skeleton(), FAR);
    useRolls(scene.view, [0.22]);
    call(skeleton, 'dropLoot');
    expect(dropped(FAR)).toEqual([]);
  });

  test.each([
    [[2, 1, 1], 1],
    [[0, 0, 0], 0],
    [[1, 2, 0], 2],
  ])('掉武器时三件的等级是 %o，掉第 %i 件', (levels, chosen) => {
    const swords = levels.map((level) => {
      const sword = new ShortSword();
      vi.spyOn(sword, 'level').mockReturnValue(level);
      return sword;
    });
    const left: Item[] = [...swords];
    const random = vi.spyOn(Generator, 'randomOf').mockImplementation(() => left.shift() as never);
    const skeleton = place(new Skeleton(), FAR);
    useRolls(scene.view, [pick(0, 5)]);
    call(skeleton, 'dropLoot');
    expect(random.mock.calls).toEqual([['WEAPON'], ['WEAPON'], ['WEAPON']]);
    expect(dropped(FAR)).toHaveLength(1);
    expect(dropped(FAR)[0]).toBe(swords[chosen]);
  });
});

describe('矮人国王和亡灵', () => {
  test('亡灵死时看得见才有骨头声，数目减一', () => {
    const sounds = (pos: number): unknown[] => {
      const undead = place(new Undead(), pos);
      return eventsOf(scene.view, () => {
        undead.die(null);
      }).filter((one) => one.kind === 'sound' && one.name === 'snd_bones.mp3');
    };
    expect(sounds(FAR)).toHaveLength(1);
    Dungeon.visible.fill(false);
    expect(sounds(FAR + 2)).toHaveLength(0);
    expect(Undead.count).toBe(0);
    expect(scene.level.mobs.size).toBe(0);
  });

  test('挡开时显示的词', () => {
    expect([new King().defenseVerb(), new Undead().defenseVerb()]).toEqual(['parried', 'blocked']);
  });

  // 原版的循环：这一步远找不到格子时把步数加一，步数到了要召唤的个数就放弃。
  test.each([
    [240, [1]],
    [180, [1, 2, 2]],
  ])('生命 %i 时只有一个相邻格子能走，亡灵离国王的步数是 %o', (hp, steps) => {
    const king = place(new King(), FAR);
    king.HP = hp;
    for (const ofs of NEIGHBOURS8) {
      if (ofs !== 1) {
        wall(FAR + ofs);
      }
    }
    call(king, 'summon');
    const raised = [...scene.level.mobs].filter((mob) => mob instanceof Undead);
    expect(raised.map((mob) => LevelGrid.distance(mob.pos, FAR))).toEqual(steps);
  });

  test('能召唤时走向基座、只在基座上出手；不能召唤时追对手、相邻就打', () => {
    const pedestal = CityBossLevel.pedestal(true);
    const start = pedestal + 4;
    const king = place(new King(), start);
    scene.hero.pos = start + 4;
    writableGrid.fieldOfView.fill(true);
    expect(call(king, 'canAttack', scene.hero)).toBe(false);
    call(king, 'getCloser', start + 4);
    expect(LevelGrid.distance(king.pos, pedestal)).toBe(3);
    king.pos = pedestal;
    expect(call(king, 'canAttack', scene.hero)).toBe(true);
    Undead.count = 1;
    expect(call(king, 'canAttack', scene.hero)).toBe(false);
    king.pos = start;
    call(king, 'getCloser', start + 4);
    expect(LevelGrid.distance(king.pos, start + 4)).toBe(3);
  });
});

describe('天狗', () => {
  test.each([
    ['NONE', false],
    ['GLADIATOR', true],
  ] as const)('精通徽章已解锁、子职业是 %s 时掉不掉书：%o', (subClass, dropsTome) => {
    vi.spyOn(Badges, 'isUnlocked').mockReturnValue(true);
    scene.hero.subClass = subClass;
    place(new Tengu(), FAR).die(null);
    expect(dropped(FAR).some((item) => item instanceof TomeOfMastery)).toBe(dropsTome);
  });

  test('跳的落点不挨着对手', () => {
    const tengu = place(new Tengu(), FAR);
    writableGrid.fieldOfView.fill(true);
    tengu.enemy = scene.hero;
    // 四次找陷阱取远处的格子；落点第一次取到英雄旁边，要重取。
    const cells = [100, 100, 100, 100, HERO_POS - 1, 200];
    useRolls(
      scene.view,
      cells.map((one) => pick(one, LevelGrid.LENGTH)),
    );
    call(tengu, 'jump');
    expect(tengu.pos).toBe(200);
  });
});

describe('追击和逃跑', () => {
  test('天狗看不见目标格子时走过去', () => {
    const tengu = place(new Tengu(), FAR);
    writableGrid.fieldOfView.fill(true);
    setAt(writableGrid.fieldOfView, HERO_POS, false);
    expect(call(tengu, 'getCloser', HERO_POS)).toBe(true);
    expect(tengu.pos).toBeOneOf([FAR - 1, FAR - 1 - WIDTH, FAR - 1 + WIDTH]);
  });

  test('蝎子没在追击时照常靠近', () => {
    const scorpio = place(new Scorpio(), FAR);
    writableGrid.fieldOfView.fill(true);
    scorpio.state = scorpio.WANDERING;
    expect(call(scorpio, 'getCloser', HERO_POS)).toBe(true);
    expect(LevelGrid.distance(scorpio.pos, HERO_POS)).toBe(4);
  });

  test('食人鱼只在水里逃，没有水格时不动', () => {
    const fish = place(new Piranha(), FAR);
    writableGrid.fieldOfView.fill(true);
    expect(call(fish, 'getFurther', HERO_POS)).toBe(false);
    expect(fish.pos).toBe(FAR);
  });

  test('食人鱼旁边有水时沿着水往远处逃', () => {
    const fish = place(new Piranha(), FAR);
    writableGrid.fieldOfView.fill(true);
    for (let cell = HERO_POS + 1; cell <= FAR + 3; cell += 1) {
      setAt(writableGrid.water, cell, true);
    }
    expect(call(fish, 'getFurther', HERO_POS)).toBe(true);
    expect(fish.pos).toBe(FAR + 1);
  });

  test('蜘蛛无处可逃又不害怕时回头追', () => {
    const spinner = place(new Spinner(), FAR);
    const fleeing = spinner.FLEEING;
    const cornered = Reflect.get(fleeing, 'nowhereToRun') as () => void;
    spinner.state = fleeing;
    Buff.affect(spinner, Terror, 10);
    Reflect.apply(cornered, fleeing, []);
    expect(spinner.state).toBe(fleeing);
    Buff.detach(spinner, Terror);
    Reflect.apply(cornered, fleeing, []);
    expect(spinner.state).toBe(spinner.HUNTING);
  });
});

describe('其他分支', () => {
  test('怨灵把正对着的目标推开一格，后面有人时推不动', () => {
    const curse = place(new CursePersonification(), NEXT);
    curse.attackProc(scene.hero, 1);
    expect(scene.hero.pos).toBe(HERO_POS - 1);
    const rat = place(new Rat(), NEXT + 2 * WIDTH);
    place(new Rat(), NEXT + 3 * WIDTH);
    curse.pos = NEXT + WIDTH;
    curse.attackProc(rat, 1);
    expect(rat.pos).toBe(NEXT + 2 * WIDTH);
  });

  test('软泥怪蓄力后跳不过去时放弃蓄力', () => {
    const goo = place(new Goo(), FAR);
    Reflect.set(goo, 'pumpedUp', true);
    wall(HERO_POS + 2);
    expect(call(goo, 'doAttack', scene.hero)).toBe(true);
    expect([Reflect.get(goo, 'pumpedUp'), goo.pos, scene.hero.HP]).toEqual([false, FAR, 30]);
  });

  test('尤格挨打时幼虫也可以出现在只能被推上去的格子', () => {
    const yog = place(new Yog(), FAR);
    for (const ofs of NEIGHBOURS8) {
      setAt(writableGrid.passable, FAR + ofs, false);
    }
    setAt(writableGrid.avoid, FAR - WIDTH, true);
    yog.defenseProc(scene.hero, 1);
    expect(
      [...scene.level.mobs].filter((mob) => mob instanceof Larva).map((mob) => mob.pos),
    ).toEqual([FAR - WIDTH]);
  });

  test('燃烧之拳远程打死英雄时记下死因', () => {
    const fist = place(new BurningFist(), FAR);
    scene.hero.HP = 1;
    vi.spyOn(Char, 'hit').mockReturnValue(true);
    const fail = vi.spyOn(Dungeon, 'fail').mockImplementation(() => {});
    expect(fist.attack(scene.hero)).toBe(true);
    expect(fail.mock.calls).toEqual([['Killed by the burning fist on level 3']]);
    expect(logText()).toContain('burning fist killed you...');
  });

  test('DM-300 落石砸到的角色麻痹', () => {
    const dm = place(new DM300(), FAR);
    const rat = place(new Rat(), FAR + 1);
    // 落石的格子取八个里的第二个，也就是走到的格子的右边。
    useRolls(scene.view, [pick(1, 8)]);
    dm.move(FAR);
    expect(rat.paralysed).toBe(true);
    expect(dm.paralysed).toBe(false);
  });

  test('宝箱怪出现的格子上有怪物时把它推到旁边', () => {
    const rat = place(new Rat(), FAR);
    const mimic = Mimic.spawnAt(FAR, []);
    expect(mimic?.pos).toBe(FAR);
    expect(rat.pos).not.toBe(FAR);
    expect(LevelGrid.adjacent(rat.pos, FAR)).toBe(true);
  });

  test('火元素加上燃烧时回一点血', () => {
    const elemental = place(new Elemental(), FAR);
    elemental.HP = 60;
    elemental.add(new Burning());
    expect(elemental.HP).toBe(61);
    elemental.HP = elemental.HT;
    elemental.add(new Burning());
    expect(elemental.HP).toBe(65);
  });

  test('燃烧和中毒的苍蝇分裂出来的也一样', () => {
    const swarm = place(new Swarm(), FAR);
    expect((call(swarm, 'split') as Swarm).buffs()).toHaveProperty('size', 0);
    Buff.affect(swarm, Burning).reignite(swarm);
    Buff.affect(swarm, Poison).set(5);
    const clone = call(swarm, 'split') as Swarm;
    expect(clone.buff(Burning)).not.toBeNull();
    expect(Reflect.get(present(clone.buff(Poison), '中毒'), 'left')).toBe(2);
  });

  test.each([
    [DM300, 'DM-300: "Unauthorised personnel detected." '],
    [Yog, 'Yog-Dzewa: "Hope is an illusion..." '],
  ] as [new () => Mob, string][])('%o 发现英雄时喊话', (cl, line) => {
    place(new cl(), FAR).notice();
    expect(logText()).toContain(line);
  });

  test.each([
    ['wandering', 'WANDERING'],
    ['fleeing', 'FLEEING'],
    ['passive', 'PASSIVE'],
  ] as const)('状态 %s 的说明', (word, state) => {
    const rat = new Rat();
    expect(rat[state].status()).toBe(`This marsupial rat is ${word}`);
  });
});

describe('城里的角色', () => {
  test('幽灵和小恶魔躲开时显示的词、闪避和免疫', () => {
    expect([new Ghost().defenseVerb(), new Imp().defenseVerb()]).toEqual(['evaded', 'evaded']);
    expect(new Imp().defenseSkill(scene.hero)).toBe(1000);
    const immune = [...new Ghost().immunities()].map((one) => (one as { name: string }).name);
    expect(immune).toEqual(['Paralysis', 'Roots']);
  });

  test('蜜蜂的伤害是生命上限的十分之一到四分之一', () => {
    const bee = new Bee();
    // 15 级：生命上限 90。
    bee.spawn(15);
    useRolls(scene.view, [0, 0, 0.999999, 0.999999]);
    expect([bee.HT, bee.damageRoll(), bee.damageRoll()]).toEqual([90, 9, 22]);
  });

  test('铁匠脚下的东西每回合被扔到旁边', () => {
    const blacksmith = place(new Blacksmith(), FAR);
    scene.level.drop(new Gold(), FAR);
    call(blacksmith, 'act');
    expect(dropped(FAR)).toEqual([]);
    expect(NEIGHBOURS8.flatMap((ofs) => dropped(FAR + ofs))).toHaveLength(1);
  });

  test('背包装不下时小恶魔把奖励放在自己脚下', () => {
    const imp = place(new Imp(), FAR);
    const reward = new RingOfHaggler();
    ImpQuest.reward = reward;
    scene.hero.belongings.backpack.size = 0;
    ImpQuest.takeReward(imp, new DwarfToken());
    expect(dropped(FAR)).toEqual([reward]);
    expect(scene.level.heaps.get(FAR)?.type).toBe(HeapType.HEAP);
    expect(ImpQuest.isCompleted()).toBe(true);
  });
});

// 文字照原版各个类的 description()。
describe('说明文字', () => {
  test.each([
    [
      Bat,
      'These brisk and tenacious inhabitants of cave domes may defeat much larger opponents by replenishing their health with each successful attack.',
    ],
    [
      Brute,
      'Brutes are the largest, strongest and toughest of all gnolls. When severely wounded, they go berserk, inflicting even more damage to their enemies.',
    ],
    [
      Crab,
      'These huge crabs are at the top of the food chain in the sewers. They are extremely fast and their thick exoskeleton can withstand heavy blows.',
    ],
    [
      CursePersonification,
      'This creature resembles the sad ghost, but it swirls with darkness. Its face bears an expression of despair.',
    ],
    [
      DM300,
      'This machine was created by the Dwarves several centuries ago. Later, Dwarves started to replace machines with golems, elementals and even demons. Eventually it led their civilization to the decline. The DM-300 and similar machines were typically used for construction and mining, and in some cases, for city defense.',
    ],
    [
      Elemental,
      'Wandering fire elementals are a byproduct of summoning greater entities. They are too chaotic in their nature to be controlled by even the most powerful demonologist.',
    ],
    [
      Eye,
      'One of this demon\'s other names is "orb of hatred", because when it sees an enemy, it uses its deathgaze recklessly, often ignoring its allies and wounding them.',
    ],
    [
      FetidRat,
      'This marsupial rat is much larger than a regular one. It is surrounded by a foul cloud.',
    ],
    [
      Gnoll,
      'Gnolls are hyena-like humanoids. They dwell in sewers and dungeons, venturing up to raid the surface from time to time. Gnoll scouts are regular members of their pack, they are not as strong as brutes and not as intelligent as shamans.',
    ],
    [
      Golem,
      'The Dwarves tried to combine their knowledge of mechanisms with their newfound power of elemental binding. They used spirits of earth as the "soul" for the mechanical bodies of golems, which were believed to be most controllable of all. Despite this, the tiniest mistake in the ritual could cause an outbreak.',
    ],
    [
      Goo,
      "Little known about The Goo. It's quite possible that it is not even a creature, but rather a conglomerate of substances from the sewers that gained rudiments of free will.",
    ],
    [
      King,
      'The last king of dwarves was known for his deep understanding of processes of life and death. He has persuaded members of his court to participate in a ritual, that should have granted them eternal youthfulness. In the end he was the only one, who got it - and an army of undead as a bonus.',
    ],
    [
      Undead,
      'These undead dwarves, risen by the will of the King of Dwarves, were members of his court. They appear as skeletons with a stunning amount of facial hair.',
    ],
    [
      Mimic,
      'Mimics are magical creatures which can take any shape they wish. In dungeons they almost always choose a shape of a treasure chest, because they know how to beckon an adventurer.',
    ],
    [
      Monk,
      "These monks are fanatics, who devoted themselves to protecting their city's secrets from all aliens. They don't use any armor or weapons, relying solely on the art of hand-to-hand combat.",
    ],
    [
      Piranha,
      'These carnivorous fish are not natural inhabitants of underground pools. They were bred specifically to protect flooded treasure vaults.',
    ],
    [
      Rat,
      'Marsupial rats are aggressive, but rather weak denizens of the sewers. They can be dangerous only in big numbers.',
    ],
    [
      Scorpio,
      'These huge arachnid-like demonic creatures avoid close combat by all means, firing crippling serrated spikes from long distances.',
    ],
    [
      Shaman,
      'The most intelligent gnolls can master shamanistic magic. Gnoll shamans prefer battle spells to compensate for lack of might, not hesitating to use them on those who question their status in a tribe.',
    ],
    [
      Skeleton,
      'Skeletons are composed of corpses bones from unlucky adventurers and inhabitants of the dungeon, animated by emanations of evil magic from the depths below. After they have been damaged enough, they disintegrate in an explosion of bones.',
    ],
    [
      Spinner,
      "These greenish furry cave spiders try to avoid direct combat, preferring to wait in the distance while their victim, entangled in the spinner's excreted cobweb, slowly dies from their poisonous bite.",
    ],
    [
      Succubus,
      'The succubi are demons that look like seductive (in a slightly gothic way) girls. Using its magic, the succubus can charm a hero, who will become unable to attack anything until the charm wears off.',
    ],
    [
      Swarm,
      'The deadly swarm of flies buzzes angrily. Every non-magical attack will split it into two smaller but equally dangerous swarms.',
    ],
    [
      Tengu,
      'Tengu are members of the ancient assassins clan, which is also called Tengu. These assassins are noted for extensive use of shuriken and traps.',
    ],
    [
      Warlock,
      "When dwarves' interests have shifted from engineering to arcane arts, warlocks have come to power in the city. They started with elemental magic, but soon switched to demonology and necromancy.",
    ],
    [
      Wraith,
      'A wraith is a vengeful spirit of a sinner, whose grave or tomb was disturbed. Being an ethereal entity, it is very hard to hit with a regular weapon.',
    ],
    [
      Yog,
      'Yog-Dzewa is an Old God, a powerful entity from the realms of chaos. A century ago, the ancient dwarves barely won the war against its army of demons, but were unable to kill the god itself. Instead, they then imprisoned it in the halls below their city, believing it to be too weak to rise ever again.',
    ],
    [
      RottingFist,
      'Yog-Dzewa is an Old God, a powerful entity from the realms of chaos. A century ago, the ancient dwarves barely won the war against its army of demons, but were unable to kill the god itself. Instead, they then imprisoned it in the halls below their city, believing it to be too weak to rise ever again.',
    ],
    [
      BurningFist,
      'Yog-Dzewa is an Old God, a powerful entity from the realms of chaos. A century ago, the ancient dwarves barely won the war against its army of demons, but were unable to kill the god itself. Instead, they then imprisoned it in the halls below their city, believing it to be too weak to rise ever again.',
    ],
    [
      Larva,
      'Yog-Dzewa is an Old God, a powerful entity from the realms of chaos. A century ago, the ancient dwarves barely won the war against its army of demons, but were unable to kill the god itself. Instead, they then imprisoned it in the halls below their city, believing it to be too weak to rise ever again.',
    ],
    [
      Bee,
      "Despite their small size, golden bees tend to protect their master fiercely. They don't live long though.",
    ],
    [
      Blacksmith,
      'This troll blacksmith looks like all trolls look: he is tall and lean, and his skin resembles stone in both color and texture. The troll blacksmith is tinkering with unproportionally small tools.',
    ],
    [
      Ghost,
      'The ghost is barely visible. It looks like a shapeless spot of faint light with a sorrowful face.',
    ],
    [
      Imp,
      'Imps are lesser demons. They are notable for neither their strength nor their magic talent, but they are quite smart and sociable. Many imps prefer to live among non-demons.',
    ],
    [
      ImpShopkeeper,
      'Imps are lesser demons. They are notable for neither their strength nor their magic talent. But they are quite smart and sociable, and many of imps prefer to live and do business among non-demons.',
    ],
    [
      MirrorImage,
      "This illusion bears a close resemblance to you, but it's paler and twitches a little.",
    ],
    [
      RatKing,
      "This rat is a little bigger than a regular marsupial rat and it's wearing a tiny crown on its head.",
    ],
    [
      Shopkeeper,
      'This stout guy looks more appropriate for a trade district in some large city than for a dungeon. His prices explain why he prefers to do business here.',
    ],
    [
      Wandmaker,
      'This old but hale gentleman wears a slightly confused expression. He is protected by a magic shield.',
    ],
  ] as [new () => Mob, string][])('%o', (cl, text) => {
    expect(new cl().description()).toBe(text);
  });

  test('没有自己写说明的怪物用基类的', () => {
    expect(new Dweller().description()).toBe('Real description is coming soon!');
  });
});
