// 覆盖：[Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#act,chooseEnemy,moveSprite,add,remove,canAttack,getCloser,getFurther,doAttack,onAttackComplete,defenseSkill,defenseProc,aggro,damage,destroy,die,dropLoot,reset,beckon,exp,storeInBundle,restoreFromBundle,Sleeping,Wandering,Hunting,Fleeing,Passive)和 [Bestiary.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Bestiary.java#mob,mutable,mobClass)。

import type { GameEvent } from '@logic/GameEvent';
import type { Loot } from '@logic/actors/mobs/Mob';
import type { SmallScene } from '@logic/testing/small-level';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Amok } from '@logic/actors/buffs/Amok';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Terror } from '@logic/actors/buffs/Terror';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Albino } from '@logic/actors/mobs/Albino';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Crab } from '@logic/actors/mobs/Crab';
import { Eye } from '@logic/actors/mobs/Eye';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Rat } from '@logic/actors/mobs/Rat';
import { Dungeon } from '@logic/Dungeon';
import { Food } from '@logic/items/food/Food';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Statistics } from '@logic/Statistics';
import { setMobScene } from '@logic/testing/mob-scene';
import { pick, useRolls } from '@logic/testing/rolls';
import { Dweller, HERO_POS, place } from '@logic/testing/small-level';
import { finishWait } from '@logic/waits';
import { Challenges } from '@content/Challenges';
import { Bundle } from '@platform/Bundle';

class Prey extends Dweller {
  constructor() {
    super();
    this.EXP = 3;
    this.maxLvl = 5;
    this.defenseSkillValue = 8;
  }

  setLoot(loot: Loot, chance: number): void {
    this.loot = loot;
    this.lootChance = chance;
  }
}

let scene: SmallScene;

beforeEach(() => {
  scene = setMobScene();
  scene.hero.live();
  writableGrid.fieldOfView.fill(true);
});

// 距离英雄 distance 格的怪物。自己的视野就是整张地图的那一份。
function mobAt(distance: number): Prey {
  return place(new Prey(), HERO_POS + distance);
}

// 让随机数依次是这几个，返回用剩几个。
function rolls(...values: number[]): () => number {
  const left = useRolls(scene.view, values);
  return () => left.rest().length;
}

function last<K extends GameEvent['kind']>(kind: K): Extract<GameEvent, { kind: K }> | undefined {
  return scene.view.events
    .filter((e): e is Extract<GameEvent, { kind: K }> => e.kind === kind)
    .at(-1);
}

describe('睡着', () => {
  test('发现英雄就醒来追击，花一回合', () => {
    const mob = mobAt(3);
    const left = rolls(pick(0, 3));
    expect(mob.act()).toBe(true);
    expect(left()).toBe(0);
    expect(mob.state).toBe(mob.HUNTING);
    expect(mob.target).toBe(HERO_POS);
    expect(mob.enemySeen).toBe(true);
    expect(mob.cooldown()).toBe(1);
    expect(last('alert')).toMatchObject({ on: true });
  });

  test('没发现就继续睡', () => {
    const mob = mobAt(3);
    rolls(pick(1, 3));
    mob.act();
    expect(mob.state).toBe(mob.SLEEPEING);
    expect(mob.enemySeen).toBe(false);
    expect(mob.HUNTING.status()).toBe('This dweller is hunting');
    expect(mob.state.status()).toBe('This dweller is sleeping');
  });

  test('会飞的对手更难发现', () => {
    const mob = mobAt(3);
    scene.hero.flying = true;
    rolls(pick(3, 5));
    mob.act();
    expect(mob.state).toBe(mob.SLEEPEING);
  });

  // 原版：Random.Int(距离 + 潜行 + (会飞 ? 2 : 0)) 取到 0 才醒。距离 4 时写 1 / 5：不飞时取到 0，会飞时取到 1。
  test.each([
    [false, true],
    [true, false],
  ])('睡着的怪物看对手是否会飞：%o，醒不醒：%o', (flying, wakes) => {
    const mob = mobAt(4);
    mob.enemy = scene.hero;
    scene.hero.flying = flying;
    vi.spyOn(scene.hero, 'stealth').mockReturnValue(0);
    useRolls(scene.view, [1 / 5]);
    mob.SLEEPEING.act(true, false);
    expect(mob.enemySeen).toBe(wakes);
  });

  test('群体智能挑战下叫醒其他怪物', () => {
    Dungeon.challenges = Challenges.SWARM_INTELLIGENCE;
    const mob = mobAt(3);
    const other = mobAt(-9);
    rolls(pick(0, 3));
    mob.act();
    expect(other.state).toBe(other.WANDERING);
    expect(other.target).toBe(HERO_POS);
  });
});

describe('游荡', () => {
  test('发现对手就追击，这一回合不花时间', () => {
    const mob = mobAt(4);
    mob.state = mob.WANDERING;
    rolls(pick(0, 2));
    expect(mob.act()).toBe(true);
    expect(mob.state).toBe(mob.HUNTING);
    expect(mob.cooldown()).toBe(0);
  });

  test('刚挨过打时不取随机数', () => {
    const mob = mobAt(4);
    mob.state = mob.WANDERING;
    mob.alerted = true;
    rolls();
    mob.act();
    expect(mob.state).toBe(mob.HUNTING);
  });

  test('没发现就朝目标走', () => {
    const mob = mobAt(4);
    mob.state = mob.WANDERING;
    mob.target = mob.pos + 3;
    rolls(pick(1, 2));
    mob.act();
    expect(mob.pos).toBe(HERO_POS + 5);
    expect(mob.cooldown()).toBe(1);
    expect(last('move')).toMatchObject({ from: HERO_POS + 4, to: HERO_POS + 5 });
  });

  test('没有目标就另选一个', () => {
    const mob = mobAt(4);
    mob.state = mob.WANDERING;
    rolls(pick(1, 2));
    scene.level.randomDestination = () => 77;
    mob.act();
    expect(mob.target).toBe(77);
    expect(mob.pos).toBe(HERO_POS + 4);
    expect(mob.cooldown()).toBe(1);
  });
});

describe('追击', () => {
  test('看得见时先放攻击动画，回合停下', () => {
    const mob = mobAt(1);
    mob.state = mob.HUNTING;
    expect(mob.act()).toBe(false);
    expect(mob.cooldown()).toBe(1);
    const act = last('act');
    expect(act).toMatchObject({ pose: 'attack', cell: HERO_POS });
    const hp = scene.hero.HP;
    finishWait(act?.wait ?? -1);
    expect(scene.hero.HP).toBeLessThanOrEqual(hp);
    expect(last('text')).toBeDefined();
  });

  test('看不见的怪物马上结算', () => {
    const mob = mobAt(1);
    mob.state = mob.HUNTING;
    Dungeon.visible.fill(false);
    expect(mob.act()).toBe(true);
    expect(last('act')).toBeUndefined();
  });

  test('够不着时走近', () => {
    const mob = mobAt(4);
    mob.state = mob.HUNTING;
    mob.act();
    expect(mob.pos).toBe(HERO_POS + 3);
    expect(mob.target).toBe(HERO_POS);
  });

  test('对手隐身后走到原地就丢失目标', () => {
    const mob = mobAt(4);
    mob.state = mob.HUNTING;
    mob.target = mob.pos;
    scene.hero.invisible = 1;
    scene.level.randomDestination = () => 77;
    mob.act();
    expect(mob.enemySeen).toBe(false);
    expect(mob.state).toBe(mob.WANDERING);
    expect(mob.target).toBe(77);
  });

  test('缠住时走不动', () => {
    const mob = mobAt(4);
    Buff.affect(mob, Roots, 3);
    expect(mob.getCloser(HERO_POS)).toBe(false);
  });
});

describe('逃跑和被动', () => {
  test('背着对手走', () => {
    const mob = mobAt(2);
    mob.state = mob.FLEEING;
    mob.act();
    expect(LevelGrid.distance(mob.pos, HERO_POS)).toBe(3);
  });

  test('没处可逃时原地待一回合', () => {
    const mob = mobAt(2);
    mob.state = mob.FLEEING;
    for (const ofs of LevelGrid.NEIGHBOURS8) {
      writableGrid.passable[mob.pos + ofs] = false;
    }
    expect(mob.act()).toBe(true);
    expect(mob.pos).toBe(HERO_POS + 2);
    expect(mob.cooldown()).toBe(1);
  });

  test('被动的怪物只花时间', () => {
    const mob = mobAt(1);
    mob.state = mob.PASSIVE;
    mob.act();
    expect(mob.pos).toBe(HERO_POS + 1);
    expect(mob.cooldown()).toBe(1);
  });

  test('瘫痪时只花时间', () => {
    const mob = mobAt(1);
    mob.state = mob.HUNTING;
    Buff.affect(mob, Paralysis, 3);
    mob.enemySeen = true;
    mob.act();
    expect(mob.enemySeen).toBe(false);
    expect(mob.cooldown()).toBe(1);
  });
});

describe('选对手', () => {
  test('默认是英雄；混乱时改打别的怪物', () => {
    const mob = mobAt(3);
    const other = mobAt(-3);
    mob.state = mob.HUNTING;
    Buff.affect(mob, Amok, 5);
    expect(mob.state).toBe(mob.HUNTING);
    mob.act();
    expect(mob.enemy).toBe(other);
  });

  test('恐惧的来源当对手，并且逃跑', () => {
    const mob = mobAt(3);
    // 要在放进行动者之前取过编号，findById 才找得到。
    const source = new Prey();
    const id = source.id();
    place(source, HERO_POS - 3);
    Buff.affect(mob, Terror, 5).object = id;
    expect(mob.state).toBe(mob.FLEEING);
    mob.act();
    expect(mob.enemy).toBe(source);
  });

  test('恐惧去掉以后追击', () => {
    const mob = mobAt(3);
    Buff.affect(mob, Terror, 5);
    mob.damage(1, {});
    Buff.detach(mob, Terror);
    expect(mob.state).toBe(mob.HUNTING);
  });

  test('催眠让怪物睡着', () => {
    const mob = mobAt(3);
    mob.state = mob.HUNTING;
    Buff.affect(mob, Sleep);
    expect(mob.state).toBe(mob.SLEEPEING);
  });

  test('aggro 换对手', () => {
    const mob = mobAt(3);
    const other = mobAt(-3);
    mob.aggro(other);
    expect(mob.enemy).toBe(other);
  });
});

describe('受伤、死亡、经验和掉落', () => {
  test('没发现对手时闪避为 0', () => {
    const mob = mobAt(1);
    expect(mob.defenseSkill(scene.hero)).toBe(0);
    mob.enemySeen = true;
    expect(mob.defenseSkill(scene.hero)).toBe(8);
  });

  test('刺客偷袭多一些伤害', () => {
    const mob = mobAt(1);
    scene.hero.subClass = HeroSubClass.ASSASSIN;
    rolls(pick(4, 9));
    expect(mob.defenseProc(scene.hero, 10)).toBe(15);
    expect(last('wound')).toBeDefined();
  });

  test('睡着时挨打变成游荡', () => {
    const mob = mobAt(3);
    mob.damage(1, {});
    expect(mob.state).toBe(mob.WANDERING);
    expect(mob.alerted).toBe(true);
  });

  test('打死给经验和统计', () => {
    const mob = mobAt(3);
    mob.damage(100, {});
    expect(scene.level.mobs.has(mob)).toBe(false);
    expect(scene.hero.exp).toBe(3);
    expect(Statistics.enemiesSlain).toBe(1);
  });

  test('英雄等级太高时没有经验', () => {
    const mob = mobAt(3);
    scene.hero.lvl = 6;
    expect(mob.exp()).toBe(0);
    // 原版的条件是英雄等级小于等于 maxLvl。
    scene.hero.lvl = 5;
    expect(mob.exp()).toBe(3);
  });

  test.each([
    ['一件现成的物品', (): Loot => new Food()],
    ['物品的类', (): Loot => Food],
    ['物品的大类', (): Loot => 'FOOD'],
  ])('掉落：%s', (_name, loot) => {
    const mob = mobAt(3);
    mob.setLoot(loot(), 1);
    mob.die(null);
    expect(scene.level.heaps.get(HERO_POS + 3)).not.toBeNull();
  });

  test('超过上限两级就不掉东西', () => {
    const mob = mobAt(3);
    mob.setLoot(new Food(), 1);
    scene.hero.lvl = 8;
    mob.die(null);
    expect(scene.level.heaps.get(HERO_POS + 3)).toBeNull();
  });

  test('看不见时只听到死掉', () => {
    const mob = mobAt(3);
    Dungeon.visible.fill(false);
    mob.die(null);
    expect(scene.log.map((m) => m.text)).toContain('You hear something died in the distance');
  });

  test('召唤和重置', () => {
    const mob = mobAt(3);
    mob.beckon(9);
    expect([mob.state, mob.target]).toEqual([mob.WANDERING, 9]);
    mob.state = mob.HUNTING;
    mob.beckon(10);
    expect([mob.state, mob.target]).toEqual([mob.HUNTING, 10]);
    expect(mob.reset()).toBe(false);
  });
});

test('状态和目标进存档', () => {
  for (const name of ['SLEEPEING', 'WANDERING', 'HUNTING', 'FLEEING', 'PASSIVE'] as const) {
    const mob = mobAt(3);
    mob.state = mob[name];
    mob.target = 12;
    const bundle = new Bundle();
    mob.storeInBundle(bundle);
    const copy = new Prey();
    copy.restoreFromBundle(bundle);
    expect(copy.state).toBe(copy[name]);
    expect(copy.target).toBe(12);
  }
});

describe('按层出怪', () => {
  test('权重决定种类', () => {
    rolls(0);
    expect(Bestiary.mob(1)).toBeInstanceOf(Rat);
    rolls(0.3);
    expect(Bestiary.mob(3)).toBeInstanceOf(Gnoll);
    rolls(0.9);
    expect(Bestiary.mob(3)).toBeInstanceOf(Crab);
  });

  test('没列出的层是邪眼', () => {
    rolls(0);
    expect(Bestiary.mob(21)).toBeInstanceOf(Eye);
  });

  test('三十分之一换成变种', () => {
    const left = rolls(0, pick(0, 30));
    expect(Bestiary.mutable(1)).toBeInstanceOf(Albino);
    expect(left()).toBe(0);
    rolls(0, pick(1, 30));
    expect(Bestiary.mutable(1)).toBeInstanceOf(Rat);
  });
});
