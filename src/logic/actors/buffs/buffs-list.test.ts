// 覆盖：[Amok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Amok.java#icon,toString)、[Awareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Awareness.java#DURATION,detach)、[Barkskin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Barkskin.java#level:24-24,act,level:44-46,level:48-52,icon,toString)、[Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#level,LEVEL,storeInBundle,restoreFromBundle,set,icon,toString,act)、[Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#detach,icon,toString)、[Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#object,OBJECT,storeInBundle,restoreFromBundle,icon,toString,durationFactor)、[Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#TXT_COMBO,count,icon,toString,hit,act)、[Cripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Cripple.java#DURATION,icon,toString)、[Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#LEVEL,act,icon,toString)、[GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#DURATION,icon,toString,IMMUNITIES)、[Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#STEP,HUNGRY,STARVING,TXT_HUNGRY,TXT_STARVING,TXT_DEATH,level,LEVEL,storeInBundle,restoreFromBundle,act,satisfy,isStarving,icon,toString,onDeath)、[Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#DURATION,attachTo,detach,icon,toString,dispel)、[Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#DURATION,attachTo,detach,icon,toString)、[Light.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Light.java#DURATION,DISTANCE,attachTo,detach,icon,toString)、[MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#DURATION,distance,detach,icon,toString)、[Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#TXT_HERO_KILLED,damage,icon,toString,act)、[Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#DURATION,attachTo,detach,icon,toString,duration,unfreeze)、[Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#left,LEFT,storeInBundle,restoreFromBundle,set,icon,toString,act,durationFactor,onDeath)、[Rage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Rage.java#icon,toString)、[Regeneration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Regeneration.java#REGENERATION_DELAY,act)、[Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#attachTo,detach,icon,toString)、[Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#left,LEFT,storeInBundle,restoreFromBundle,attachTo,detach,act,prolong,icon,toString)、[Sleep.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Sleep.java#SWS)、[Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#DURATION,icon,toString,duration)、[SnipersMark.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/SnipersMark.java#object,OBJECT,storeInBundle,restoreFromBundle,icon,toString)、[Speed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Speed.java#DURATION)、[Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#DURATION,object,OBJECT,storeInBundle,restoreFromBundle,icon,toString,recover)、[Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#DURATION,icon,toString,duration)、[Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#DURATION,icon,toString,attachTo,detach,duration)。
// 29 个具体状态放在一个文件里测，因为准备工作相同。预期值从 Java 推出来，不取实现里的常量。

import type { Buff } from '@logic/actors/buffs/Buff';
import type { GameEvent } from '@logic/GameEvent';
import type { LogMessage } from '@logic/GLog';
import { Assets } from '@content/Assets';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Amok } from '@logic/actors/buffs/Amok';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Charm } from '@logic/actors/buffs/Charm';
import { Combo } from '@logic/actors/buffs/Combo';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { Fury } from '@logic/actors/buffs/Fury';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Levitation } from '@logic/actors/buffs/Levitation';
import { Light } from '@logic/actors/buffs/Light';
import { MindVision } from '@logic/actors/buffs/MindVision';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Rage } from '@logic/actors/buffs/Rage';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Roots } from '@logic/actors/buffs/Roots';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Slow } from '@logic/actors/buffs/Slow';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { Speed } from '@logic/actors/buffs/Speed';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { fillClasses } from '@logic/classes';
import { Ring } from '@logic/items/rings/Ring';
import { itemsRings } from '@logic/register/items-rings';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Resistance, RingOfElements } from '@logic/items/rings/RingOfElements';
import { Rejuvenation, RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfSatiety, Satiety } from '@logic/items/rings/RingOfSatiety';
import { Level } from '@logic/levels/Level';
import { writableGrid } from '@logic/levels/LevelGrid';
import { files, Random } from '@logic/outside';
import { actorsBuffs } from '@logic/register/actors-buffs';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { beforeEach, describe, expect, test, vi } from 'vitest';

class TestLevel extends Level {
  protected build(): boolean {
    return true;
  }
  protected decorate(): void {}
  protected createMobs(): void {}
  protected createItems(): void {}
}

class Someone extends Char {}

// 免疫麻痹、隐身、照明、漂浮、阴影，用来看挂不上时什么也不改。
class Immune extends Char {
  override immunities(): ReadonlySet<unknown> {
    return new Set([Paralysis, Invisibility, Light, Levitation, Shadows, Roots]);
  }
}

const POS = 100;

let view: FakeView;
let hero: Hero;
let level: Level;
let log: LogMessage[];
let fail: string[];
// 每次更新视野时，执行它，用来看那一刻的状态。
let onObserve: () => void;
let observed: number;

function place<T extends Char>(ch: T, hp = 20): T {
  ch.HP = hp;
  ch.HT = 20;
  ch.pos = POS;
  ch.spriteOrNull = new CharSprite(ch);
  Actor.add(ch);
  return ch;
}

beforeEach(() => {
  vi.restoreAllMocks();
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  fillClasses({ ...actorsBuffs.classes(), ...itemsRings.classes() });
  itemsRings.register();
  Ring.initGems();

  level = new TestLevel();
  Dungeon.level = level;
  hero = new Hero();
  hero.heroClass = HeroClass.WARRIOR;
  Dungeon.hero = hero;
  Dungeon.depth = 3;
  place(hero);

  log = [];
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      log.push({ kind, text });
    },
  });
  fail = [];
  vi.spyOn(Dungeon, 'fail').mockImplementation((text) => {
    fail.push(text);
  });
  observed = 0;
  onObserve = () => {};
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
    observed += 1;
    onObserve();
  });
});

function attach<T extends Buff>(target: Char, buff: T): T {
  expect(buff.attachTo(target)).toBe(true);
  return buff;
}

function eventsOf(call: () => void): GameEvent[] {
  const before = view.events.length;
  call();
  return view.events.slice(before);
}

// 存进容器，看写了哪些键、什么值。
function stored(buff: Buff, key: string): number {
  const bundle = files.newBundle();
  buff.storeInBundle(bundle);
  return bundle.getFloat(key);
}

function withValue<T extends Buff>(buff: T, key: string, value: number): T {
  const bundle = files.newBundle();
  buff.storeInBundle(bundle);
  bundle.put(key, value);
  buff.restoreFromBundle(bundle);
  return buff;
}

function wearElements(ch: Char, ringLevel: number): void {
  const ring = new Resistance(new RingOfElements());
  ring.level = ringLevel;
  attach(ch, ring);
}

function setEnemies(count: number): void {
  vi.spyOn(hero, 'visibleEnemies').mockReturnValue(count);
}

// 英雄的 die 会走完整的死亡流程，这里只看状态自己做什么。
function keepDead(): void {
  vi.spyOn(hero, 'die').mockImplementation(() => {});
}

describe('固定的内容', () => {
  test('图标和名字', () => {
    const rows: readonly (readonly [new () => Buff, number, string])[] = [
      [Amok, 9, 'Amok'],
      [Barkskin, 24, 'Barkskin'],
      [Bleeding, 26, 'Bleeding'],
      [Blindness, 16, 'Blinded'],
      [Charm, 21, 'Charmed'],
      [Combo, 17, 'Combo'],
      [Cripple, 23, 'Crippled'],
      [Fury, 18, 'Fury'],
      [GasesImmunity, 25, 'Immune to gases'],
      [Invisibility, 12, 'Invisible'],
      [Levitation, 1, 'Levitating'],
      [Light, 22, 'Illuminated'],
      [MindVision, 0, 'Mind vision'],
      [Ooze, 8, 'Caustic ooze'],
      [Paralysis, 4, 'Paralysed'],
      [Poison, 3, 'Poisoned'],
      [Rage, 30, 'Blinded with rage'],
      [Roots, 11, 'Rooted'],
      [Shadows, 13, 'Shadowmelded'],
      [Slow, 7, 'Slowed'],
      [SnipersMark, 27, 'Zeroed in'],
      [Terror, 10, 'Terror'],
      [Vertigo, 29, 'Vertigo'],
      [Weakness, 14, 'Weakened'],
    ];
    for (const [c, icon, name] of rows) {
      const buff = new c();
      // oxlint-disable-next-line typescript/no-base-to-string -- Buff 自己没有写 toString，这些子类都写了。
      expect([c.name, buff.icon(), String(buff)]).toEqual([c.name, icon, name]);
    }
    for (const c of [Awareness, Sleep, Speed, Regeneration]) {
      expect(new c().icon()).toBe(-1);
    }
  });

  test('公开的时长和其他常量', () => {
    expect({
      awareness: Awareness.DURATION,
      cripple: Cripple.DURATION,
      gases: GasesImmunity.DURATION,
      invisibility: Invisibility.DURATION,
      levitation: Levitation.DURATION,
      light: [Light.DURATION, Light.DISTANCE],
      mind: MindVision.DURATION,
      sleep: Sleep.SWS,
      speed: Speed.DURATION,
      terror: Terror.DURATION,
      vertigo: Vertigo.DURATION,
      fury: Fury.LEVEL,
      hunger: [Hunger.HUNGRY, Hunger.STARVING],
    }).toEqual({
      awareness: 2,
      cripple: 10,
      gases: 5,
      invisibility: 15,
      levitation: 20,
      light: [250, 4],
      mind: 20,
      sleep: 1.5,
      speed: 10,
      terror: 10,
      vertigo: 10,
      fury: 0.4,
      hunger: [260, 360],
    });
    expect(new MindVision().distance).toBe(2);
    expect(new Ooze().damage).toBe(1);
  });

  test('记住的编号存进 object，默认是 0', () => {
    for (const c of [Charm, SnipersMark, Terror]) {
      const buff = new c();
      expect(buff.object).toBe(0);
      buff.object = 7;
      expect(stored(buff, 'object')).toBe(7);
      expect(withValue(new c(), 'object', 9).object).toBe(9);
    }
  });

  test('元素戒指按等级缩短时长，没有戒指或等级是负数时不变', () => {
    const durations = (): number[] => [
      Slow.duration(hero),
      Paralysis.duration(hero),
      Vertigo.duration(hero),
      Weakness.duration(hero),
      Charm.durationFactor(hero),
      Poison.durationFactor(hero),
    ];
    expect(durations()).toEqual([10, 10, 10, 40, 1, 1]);
    wearElements(hero, 2);
    expect(durations()).toEqual([7.5, 7.5, 7.5, 30, 0.75, 0.75]);
  });

  test('气体免疫的集合是麻痹、毒气、眩晕，每次是同一个', () => {
    expect(GasesImmunity.IMMUNITIES()).toEqual(new Set([Paralysis, ToxicGas, Vertigo]));
    expect(GasesImmunity.IMMUNITIES()).toBe(GasesImmunity.IMMUNITIES());
  });
});

describe('限制行动', () => {
  test('麻痹：挂上时不能行动，去掉时恢复；免疫时不改', () => {
    const buff = attach(hero, new Paralysis());
    expect(hero.paralysed).toBe(true);
    buff.detach();
    expect(hero.paralysed).toBe(false);

    const immune = place(new Immune());
    expect(new Paralysis().attachTo(immune)).toBe(false);
    expect(immune.paralysed).toBe(false);
  });

  test('还有另一个麻痹或冰冻时，不恢复行动', () => {
    const first = attach(hero, new Paralysis());
    const second = attach(hero, new Paralysis());
    first.detach();
    expect(hero.paralysed).toBe(true);
    second.detach();
    expect(hero.paralysed).toBe(false);

    const mob = place(new Someone());
    const frost = attach(mob, new Frost());
    const paralysis = attach(mob, new Paralysis());
    paralysis.detach();
    expect(mob.paralysed).toBe(true);
    frost.detach();
    expect(mob.paralysed).toBe(false);
  });

  test('缠绕：在飞的挂不上，免疫的也不改', () => {
    const buff = attach(hero, new Roots());
    expect(hero.rooted).toBe(true);
    buff.detach();
    expect(hero.rooted).toBe(false);
    expect(hero.buff(Roots)).toBeNull();

    hero.flying = true;
    expect(new Roots().attachTo(hero)).toBe(false);
    expect(hero.rooted).toBe(false);

    const immune = place(new Immune());
    expect(new Roots().attachTo(immune)).toBe(false);
    expect(immune.rooted).toBe(false);
  });

  test('恐惧：剩余时间不到 DURATION 才会被打断', () => {
    const mob = place(new Someone());
    Terror.recover(mob);

    const terror = attach(mob, new Terror());
    terror.spend(10);
    Terror.recover(mob);
    expect(mob.buff(Terror)).toBe(terror);

    terror.spend(-0.5);
    Terror.recover(mob);
    expect(mob.buff(Terror)).toBeNull();
  });

  test('虚弱：标记英雄，放掉法杖的充能；挂到别人身上抛错', () => {
    const discharge = vi.spyOn(hero.belongings, 'discharge').mockReturnValue(0);
    const buff = attach(hero, new Weakness());
    expect(hero.weakened).toBe(true);
    expect(discharge).toHaveBeenCalledTimes(1);
    buff.detach();
    expect(hero.weakened).toBe(false);
    expect(hero.buff(Weakness)).toBeNull();

    expect(() => new Weakness().attachTo(place(new Someone()))).toThrow(TypeError);
  });
});

describe('持续扣血', () => {
  test('流血：先换程度再扣血，扣的是新的程度', () => {
    const mob = place(new Someone());
    const buff = attach(mob, new Bleeding());
    buff.set(7);
    const int = vi.spyOn(Random, 'Int').mockReturnValue(5);
    const events = eventsOf(() => {
      expect(buff.act()).toBe(true);
    });
    expect(int).toHaveBeenCalledWith(3, 7);
    expect(mob.HP).toBe(15);
    expect(stored(buff, 'level')).toBe(5);
    expect(buff.cooldown()).toBe(1);
    expect(events.filter((event) => event.kind === 'splash')).toEqual([
      {
        kind: 'splash',
        at: { char: mob.sprite.ref, part: 'center' },
        color: { bloodOf: mob.sprite.ref },
        count: 2,
        narrow: true,
      },
    ]);
  });

  test('流血：溅血最多 10 滴', () => {
    const mob = place(new Someone(), 100);
    const buff = attach(mob, new Bleeding());
    buff.set(60);
    vi.spyOn(Random, 'Int').mockReturnValue(50);
    const events = eventsOf(() => buff.act());
    expect(events).toContainEqual(expect.objectContaining({ kind: 'splash', count: 10 }));
  });

  test('流血：程度变成 0 时去掉自己，不扣血也不花时间；程度是 0 时也取一个随机数', () => {
    const mob = place(new Someone());
    const buff = attach(mob, new Bleeding());
    buff.set(0);
    const int = vi.spyOn(Random, 'Int');
    buff.act();
    expect(int).toHaveBeenCalledTimes(1);
    expect(mob.HP).toBe(20);
    expect(buff.cooldown()).toBe(0);
    expect(mob.buff(Bleeding)).toBeNull();
  });

  test('流血、中毒：更轻的也直接覆盖；存进存档', () => {
    const bleeding = new Bleeding();
    bleeding.set(9);
    bleeding.set(4);
    expect(stored(bleeding, 'level')).toBe(4);
    expect(stored(withValue(new Bleeding(), 'level', 6), 'level')).toBe(6);

    const poison = new Poison();
    poison.set(9);
    poison.set(4.5);
    expect(stored(poison, 'left')).toBe(4.5);
    expect(stored(withValue(new Poison(), 'left', 6.5), 'left')).toBe(6.5);
  });

  test('流血致死：英雄记死因，别人不记', () => {
    keepDead();
    vi.spyOn(Random, 'Int').mockReturnValue(5);
    hero.HP = 5;
    const buff = attach(hero, new Bleeding());
    buff.set(6);
    log = [];
    buff.act();
    expect(fail).toEqual(['Bled to death on level 3']);
    expect(log).toContainEqual({ kind: 'negative', text: 'You bled to death...' });

    const mob = place(new Someone(), 5);
    const other = attach(mob, new Bleeding());
    other.set(6);
    other.act();
    expect(mob.isAlive()).toBe(false);
    expect(fail).toHaveLength(1);

    hero.HP = 20;
    buff.set(6);
    buff.act();
    expect(hero.HP).toBe(15);
    expect(fail).toHaveLength(1);

    const dead = place(new Someone(), 0);
    const late = attach(dead, new Bleeding());
    late.set(6);
    late.act();
    expect([dead.buff(Bleeding), late.cooldown()]).toEqual([null, 0]);
  });

  test('中毒：伤害按剩余时长算，每回合减 1，用完去掉', () => {
    const mob = place(new Someone());
    const buff = attach(mob, new Poison());
    buff.set(3);
    const hp: number[] = [];
    while (mob.buff(Poison) !== null) {
      expect(buff.act()).toBe(true);
      hp.push(mob.HP);
    }
    expect(hp).toEqual([18, 17, 16]);
    expect(buff.cooldown()).toBe(3);
  });

  test('中毒毒死英雄：徽章、死因、日志', () => {
    const badge = vi.spyOn(Badges, 'validateDeathFromPoison').mockImplementation(() => {});
    new Poison().onDeath();
    expect(badge).toHaveBeenCalledTimes(1);
    expect(fail).toEqual(['Died from poison on level 3']);
    expect(log).toEqual([{ kind: 'negative', text: 'You died from poison...' }]);
  });

  test('腐蚀黏液：先扣血再看水，飞着也能洗掉', () => {
    const mob = place(new Someone());
    const buff = attach(mob, new Ooze());
    expect(buff.act()).toBe(true);
    expect([mob.HP, buff.cooldown(), mob.buff(Ooze)]).toEqual([19, 1, buff]);

    mob.flying = true;
    writableGrid.water[POS] = true;
    buff.act();
    expect([mob.HP, mob.buff(Ooze)]).toEqual([18, null]);
  });

  test('腐蚀黏液杀死英雄：记死因，日志写它自己的名字', () => {
    keepDead();
    hero.HP = 1;
    const buff = attach(hero, new Ooze());
    log = [];
    buff.act();
    expect(fail).toEqual(['Killed by a caustic ooze on level 3']);
    expect(log).toContainEqual({ kind: 'negative', text: 'Caustic ooze killed you...' });

    const mob = place(new Someone(), 1);
    attach(mob, new Ooze()).act();
    expect(fail).toHaveLength(1);

    hero.HP = 20;
    buff.act();
    expect(fail).toHaveLength(1);
  });

  test('目标已经死了时，去掉自己；腐蚀黏液不花时间也不去掉', () => {
    const classes: readonly (new () => Buff)[] = [Bleeding, Poison, Barkskin, Shadows];
    for (const c of classes) {
      const mob = place(new Someone(), 0);
      const buff = attach(mob, new c());
      expect(buff.act()).toBe(true);
      expect([c.name, mob.buff(c), buff.cooldown()]).toEqual([c.name, null, 0]);
    }
    const mob = place(new Someone(), 0);
    const ooze = attach(mob, new Ooze());
    ooze.act();
    expect([mob.buff(Ooze), ooze.cooldown()]).toEqual([ooze, 0]);
  });
});

describe('视野和隐藏', () => {
  test('失明、察觉、心灵视野：先去掉自己，再更新视野；挂上时不更新', () => {
    for (const c of [Blindness, Awareness, MindVision]) {
      observed = 0;
      const buff = attach(hero, new c());
      expect(observed).toBe(0);
      let present: unknown = 'none';
      onObserve = () => {
        present = hero.buff(c);
      };
      buff.detach();
      expect([observed, present]).toEqual([1, null]);
    }
  });

  test('照明：视野取关卡和 4 里大的，去掉时换回关卡的', () => {
    level.viewDistance = 2;
    hero.viewDistance = 2;
    const seen: unknown[] = [];
    onObserve = () => {
      seen.push([hero.viewDistance, hero.buff(Light) !== null]);
    };
    const buff = attach(hero, new Light());
    buff.detach();
    expect(seen).toEqual([
      [4, true],
      [2, true],
    ]);
    expect(hero.buff(Light)).toBeNull();

    level.viewDistance = 8;
    attach(hero, new Light());
    expect(hero.viewDistance).toBe(8);
  });

  test('照明：没有关卡时只挂上；免疫时不改', () => {
    level.viewDistance = 2;
    const immune = place(new Immune());
    expect(new Light().attachTo(immune)).toBe(false);

    Dungeon.levelOrNull = null;
    hero.viewDistance = 3;
    attach(hero, new Light());
    expect([hero.viewDistance, immune.viewDistance, observed]).toEqual([3, 8, 0]);
  });

  test('隐身按层数算，最后一层去掉时才关掉效果', () => {
    const first = attach(hero, new Invisibility());
    const second = attach(hero, new Invisibility());
    expect(hero.invisible).toBe(2);
    const off = { kind: 'state', char: hero.sprite.ref, state: 'invisible', on: false };
    expect(
      eventsOf(() => {
        first.detach();
      }),
    ).not.toContainEqual(off);
    expect(
      eventsOf(() => {
        second.detach();
      }),
    ).toContainEqual(off);
    expect(hero.invisible).toBe(0);

    const immune = place(new Immune());
    expect(new Invisibility().attachTo(immune)).toBe(false);
    expect(immune.invisible).toBe(0);
  });

  test('dispel 在附近有敌人时去掉一个，阴影也算', () => {
    setEnemies(1);
    Invisibility.dispel();

    attach(hero, new Shadows());
    attach(hero, new Invisibility());
    setEnemies(0);
    Invisibility.dispel();
    expect(hero.invisible).toBe(2);

    setEnemies(1);
    Invisibility.dispel();
    expect([hero.invisible, hero.buff(Shadows)]).toEqual([1, null]);
    Invisibility.dispel();
    expect(hero.invisible).toBe(0);
  });

  test('阴影：挂上时先放声音再更新视野，去掉以后再更新', () => {
    const order: string[] = [];
    onObserve = () => {
      const sounds = view.events.filter((event) => event.kind === 'sound');
      order.push(`${sounds.length} ${hero.invisible} ${hero.buff(Shadows) !== null}`);
    };
    const buff = attach(hero, new Shadows());
    expect(view.events).toContainEqual({ kind: 'sound', name: Assets.SND_MELD });
    buff.detach();
    expect(order).toEqual(['1 1 true', '1 0 false']);

    const immune = place(new Immune());
    expect(new Shadows().attachTo(immune)).toBe(false);
    expect([observed, immune.invisible]).toEqual([2, 0]);
  });

  test('阴影：每次花两个回合，次数用完或者附近有敌人就去掉', () => {
    setEnemies(0);
    const buff = attach(hero, new Shadows());
    buff.prolong();
    expect(stored(buff, 'left')).toBe(2);
    expect(buff.act()).toBe(true);
    expect([hero.buff(Shadows), buff.cooldown()]).toEqual([buff, 2]);
    buff.act();
    expect([hero.buff(Shadows), buff.cooldown()]).toEqual([null, 4]);

    const other = attach(hero, withValue(new Shadows(), 'left', 5));
    setEnemies(1);
    other.act();
    expect([hero.buff(Shadows), stored(other, 'left')]).toEqual([null, 4]);
  });

  test('漂浮：挂上时去掉缠绕，去掉时先落地触发格子、再去掉自己', () => {
    attach(hero, new Roots());
    const buff = attach(hero, new Levitation());
    expect([hero.flying, hero.rooted, hero.buff(Roots)]).toEqual([true, false, null]);

    const seen: unknown[] = [];
    vi.spyOn(level, 'press').mockImplementation((cell, ch) => {
      seen.push(cell, ch === hero, hero.flying, hero.buff(Levitation) !== null);
    });
    buff.detach();
    expect(seen).toEqual([POS, true, false, true]);
    expect(hero.buff(Levitation)).toBeNull();

    const immune = place(new Immune());
    expect(new Levitation().attachTo(immune)).toBe(false);
    expect(immune.flying).toBe(false);
  });
});

describe('只属于英雄', () => {
  test('树皮：等级只升不降，每回合减 1，到 0 去掉；不存进存档', () => {
    const buff = attach(hero, new Barkskin());
    buff.raiseLevel(2);
    buff.raiseLevel(1);
    expect(buff.level()).toBe(2);
    expect(buff.act()).toBe(true);
    expect([buff.level(), buff.cooldown(), hero.buff(Barkskin)]).toEqual([1, 1, buff]);

    const bundle = files.newBundle();
    buff.storeInBundle(bundle);
    const restored = new Barkskin();
    restored.restoreFromBundle(bundle);
    expect(restored.level()).toBe(0);

    buff.act();
    expect(hero.buff(Barkskin)).toBeNull();
  });

  test('连击：第三下起加伤害、写日志、查徽章，续的时间越来越短', () => {
    const badge = vi.spyOn(Badges, 'validateMasteryCombo').mockImplementation(() => {});
    const enemy = place(new Someone());
    log = [];
    const rows: number[][] = [];
    for (let i = 0; i < 5; i += 1) {
      // 每次用新的，才看得出这一次续了多久。
      const buff = attach(hero, new Combo());
      buff.count = i;
      rows.push([buff.hit(enemy, 9), buff.count, Number(buff.cooldown().toFixed(3))]);
    }
    expect(rows).toEqual([
      [0, 1, 1.1],
      [0, 2, 1.1],
      [1, 3, 1.11],
      [3, 4, 1.01],
      [5, 5, 0.91],
    ]);
    expect(badge.mock.calls).toEqual([[3], [4], [5]]);
    expect(log.map((message) => [message.kind, message.text])).toEqual([
      ['positive', '3 hit combo!'],
      ['positive', '4 hit combo!'],
      ['positive', '5 hit combo!'],
    ]);
  });

  test('连击：不缩短剩余时间；轮到时去掉；次数不存', () => {
    vi.spyOn(Badges, 'validateMasteryCombo').mockImplementation(() => {});
    const buff = attach(hero, new Combo());
    expect(buff.count).toBe(0);
    buff.spend(3);
    buff.count = 20;
    buff.hit(hero, 1);
    expect(buff.cooldown()).toBe(3);

    const bundle = files.newBundle();
    buff.storeInBundle(bundle);
    const restored = new Combo();
    restored.restoreFromBundle(bundle);
    expect(restored.count).toBe(0);

    expect(buff.act()).toBe(true);
    expect(hero.buff(Combo)).toBeNull();
  });

  test('狂怒：血量正好是四成时还在，再高就去掉', () => {
    const buff = attach(hero, new Fury());
    hero.HP = 8;
    expect(buff.act()).toBe(true);
    expect([hero.buff(Fury), buff.cooldown()]).toEqual([buff, 1]);
    hero.HP = 9;
    buff.act();
    expect(hero.buff(Fury)).toBeNull();
  });

  test('恢复：没满又没饿坏时加 1，满了也照样花时间', () => {
    const starving = vi.spyOn(hero, 'isStarving').mockReturnValue(false);
    const buff = attach(hero, new Regeneration());
    hero.HP = 18;
    expect(buff.act()).toBe(true);
    expect([hero.HP, buff.cooldown()]).toEqual([19, 10]);
    starving.mockReturnValue(true);
    buff.act();
    expect([hero.HP, buff.cooldown()]).toEqual([19, 20]);
    starving.mockReturnValue(false);
    buff.act();
    buff.act();
    expect([hero.HP, buff.cooldown()]).toEqual([20, 40]);
  });

  test('恢复：治愈戒指的等级相加，按 1.2 的次方缩短间隔，负数变长', () => {
    for (const [levels, wait] of [
      [[1, 1], 6.944],
      [[-1], 12],
    ] as const) {
      for (const ringLevel of levels) {
        const ring = new Rejuvenation(new RingOfMending());
        ring.level = ringLevel;
        attach(hero, ring);
      }
      const buff = attach(hero, new Regeneration());
      buff.act();
      expect(buff.cooldown()).toBeCloseTo(wait, 3);
      for (const ring of hero.buffsOf(Rejuvenation)) {
        ring.detach();
      }
    }
  });

  test('恢复、饥饿：英雄死了就停用自己，不去掉；挂在别人身上抛错', () => {
    hero.HP = 0;
    for (const c of [Regeneration, Hunger]) {
      const buff = attach(hero, new c());
      expect(buff.act()).toBe(true);
      expect(hero.buff(c)).toBe(buff);
      expect(buff.cooldown()).toBe(Number.MAX_VALUE);

      const other = attach(place(new Someone(), 10), new c());
      expect(() => other.act()).toThrow(TypeError);
    }
  });
});

describe('饥饿', () => {
  const changed = { kind: 'heroBuffsChanged' };

  function hungerAt(value: number): Hunger {
    const buff = attach(hero, withValue(new Hunger(), 'level', value));
    log = [];
    return buff;
  }

  test('图标和名字随等级变', () => {
    const rows = [0, 259, 260, 359, 360].map((value) => {
      const buff = withValue(new Hunger(), 'level', value);
      return [buff.icon(), String(buff), buff.isStarving()];
    });
    expect(rows).toEqual([
      [-1, 'Hungry', false],
      [-1, 'Hungry', false],
      [5, 'Hungry', false],
      [5, 'Hungry', false],
      [6, 'Starving', true],
    ]);
  });

  test('每次加 10，花 10；盗贼花 12，阴影再乘 1.5', () => {
    const buff = hungerAt(0);
    const events = eventsOf(() => {
      expect(buff.act()).toBe(true);
    });
    expect([stored(buff, 'level'), buff.cooldown(), events, log]).toEqual([10, 10, [], []]);

    hero.heroClass = HeroClass.ROGUE;
    buff.act();
    expect(buff.cooldown()).toBe(22);
    attach(hero, new Shadows());
    buff.act();
    expect(buff.cooldown()).toBe(40);
    hero.heroClass = HeroClass.WARRIOR;
    buff.act();
    expect(buff.cooldown()).toBe(55);
  });

  test('饱食戒指的等级相加，能减到负数', () => {
    const buff = hungerAt(1);
    for (const ringLevel of [8, 5]) {
      const ring = new Satiety(new RingOfSatiety());
      ring.level = ringLevel;
      attach(hero, ring);
    }
    buff.act();
    expect(stored(buff, 'level')).toBe(-2);
  });

  test('刚到 260 时提示一次，不打断；到 360 时提示并打断', () => {
    const interrupt = vi.spyOn(hero, 'interrupt').mockImplementation(() => {});
    const buff = hungerAt(250);
    expect(eventsOf(() => buff.act())).toEqual([changed]);
    expect(log).toEqual([{ kind: 'warning', text: 'You are hungry.' }]);
    expect(eventsOf(() => buff.act())).toEqual([]);
    expect(log).toHaveLength(1);
    expect(interrupt).not.toHaveBeenCalled();

    const later = hungerAt(355);
    expect(eventsOf(() => later.act())).toEqual([changed]);
    expect(log).toEqual([{ kind: 'negative', text: 'You are starving!' }]);
    expect(interrupt).toHaveBeenCalledTimes(1);
    expect(stored(later, 'level')).toBe(365);
  });

  test('饿坏以后按概率扣 1 点血；血量只剩 1 又麻痹时不扣，随机数照取', () => {
    const interrupt = vi.spyOn(hero, 'interrupt').mockImplementation(() => {});
    const random = vi.spyOn(Random, 'Float').mockReturnValue(0.3);
    const buff = hungerAt(360);
    hero.HP = 2;
    buff.act();
    expect([hero.HP, log, buff.cooldown()]).toEqual([2, [], 10]);

    random.mockReturnValue(0.29);
    buff.act();
    expect(hero.HP).toBe(1);
    expect(log).toEqual([{ kind: 'negative', text: 'You are starving!' }]);
    expect(interrupt).toHaveBeenCalledTimes(1);

    hero.paralysed = true;
    random.mockClear();
    buff.act();
    expect(hero.HP).toBe(1);
    expect(random).toHaveBeenCalledTimes(1);
    expect(stored(buff, 'level')).toBe(360);

    keepDead();
    hero.paralysed = false;
    buff.act();
    expect(hero.HP).toBe(0);
  });

  test('satisfy 限制在 0 到 360，每次都通知界面，不写日志', () => {
    const buff = hungerAt(100);
    const values = [30, 100, -500, 0].map((energy) => {
      const events = eventsOf(() => {
        buff.satisfy(energy);
      });
      return [stored(buff, 'level'), events];
    });
    expect(values).toEqual([
      [70, [changed]],
      [0, [changed]],
      [360, [changed]],
      [360, [changed]],
    ]);
    expect(log).toEqual([]);
  });

  test('饿死：徽章、死因、日志', () => {
    const badge = vi.spyOn(Badges, 'validateDeathFromHunger').mockImplementation(() => {});
    new Hunger().onDeath();
    expect(badge).toHaveBeenCalledTimes(1);
    expect(fail).toEqual(['Starved to death on level 3']);
    expect(log).toEqual([{ kind: 'negative', text: 'You starved to death...' }]);
  });
});
