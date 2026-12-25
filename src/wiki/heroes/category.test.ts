// 期望值照规则代码算。

import { describe, expect, it, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { Buff } from '@logic/actors/buffs/Buff';
import { Combo } from '@logic/actors/buffs/Combo';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Rat } from '@logic/actors/mobs/Rat';
import { Tengu } from '@logic/actors/mobs/Tengu';
import { HuntressArmor } from '@logic/items/armor/HuntressArmor';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { WarriorArmor } from '@logic/items/armor/WarriorArmor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Item } from '@logic/items/Item';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { answerQuestion } from '@logic/questions';
import { setLanguage } from '@shared/i18n';
import { contentsOf } from '../core/body';
import { createPageInfo } from '../core/page-info';
import { cellAt, putTarget } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place, settle } from '../core/scene';
import { storedCollect, TEST_ATLAS, testCategory } from '../core/testing';
import { collect } from './collect';
import { heroes } from '.';
import { WAYS } from './parts';

testCategory(heroes);

const data = collect();

describe('英雄页的取数', () => {
  it('开局的生命和力量', () => {
    expect(data.classes.map(({ health, strength }) => [health, strength])).toEqual([
      [20, 11],
      [20, 10],
      [20, 10],
      [15, 10],
    ]);
  });

  it('法师的 +0 法杖充能不比别人快', () => {
    expect(data.charging[0]).toEqual({ level: 0, mage: 40, other: 40 });
    expect(data.charging[2]).toEqual({ level: 3, mage: 20, other: 40 });
  });

  it('女猎手隔墙只看得见两格的怪物', () => {
    expect(data.sensed).toEqual({ huntress: [2], other: [] });
  });
});

const random = seededRandom(7);
const started = (heroClass: HeroClass, subClass: HeroSubClass = 'NONE', depth = 1) => {
  const scene = openScene({ heroClass, depth, equipped: true });
  scene.hero.subClass = subClass;
  return scene;
};
const call = (target: object, name: string, args: unknown[]): unknown => {
  const method: unknown = Reflect.get(target, name);
  if (typeof method !== 'function') {
    throw new TypeError(name);
  }
  return Reflect.apply(method, target, args);
};

describe('页面', () => {
  it('锚点发布以后不改', () => {
    openScene();
    setLanguage('en');
    const info = createPageInfo({
      language: 'en',
      page: 'heroes',
      shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
      category: 'heroes',
      drafts: new Map([['heroes', heroes.draft]]),
      atlas: TEST_ATLAS,
    });
    const html = storedCollect(heroes).render('heroes', info);
    expect(contentsOf(html).map(({ anchor }) => anchor)).toEqual([
      'compare',
      'subclasses',
      'warrior',
      'gladiator',
      'berserker',
      'mage',
      'battlemage',
      'warlock',
      'rogue',
      'assassin',
      'freerunner',
      'huntress',
      'sniper',
      'warden',
      'all-heroes',
    ]);
  });

  it('每个职业的两种专精和精通之书给的一样', () => {
    for (const heroClass of HeroClass.values) {
      const ways = [0, 1].map((option) => {
        const scene = started(heroClass);
        const tome = new TomeOfMastery();
        tome.collect(scene.hero.belongings.backpack);
        tome.execute(scene.hero, 'READ');
        const question = scene.questions.at(-1);
        if (question === undefined) {
          throw new Error('精通之书没有提问。');
        }
        answerQuestion(question.id, { option });
        return scene.hero.subClass;
      });
      expect(ways).toEqual(WAYS[heroClass]);
    }
  });
});

describe('职业特性', () => {
  it('多出的力量：女猎手只加在投掷上，别的职业只加在近战上', () => {
    const extra = (heroClass: HeroClass, thrown: boolean): boolean => {
      const { hero } = started(heroClass);
      const weapon = thrown ? new Dart() : new ShortSword();
      hero.STRValue = weapon.STR + 100;
      hero.rangedWeapon = thrown ? new Dart() : null;
      let most = 0;
      withRandom(seededRandom(1), () => {
        for (let i = 0; i < 100; i += 1) {
          most = Math.max(most, weapon.damageRoll(hero));
        }
      });
      return most > weapon.max();
    };
    expect([extra('HUNTRESS', true), extra('HUNTRESS', false)]).toEqual([true, false]);
    for (const heroClass of ['WARRIOR', 'MAGE', 'ROGUE'] as const) {
      expect([extra(heroClass, true), extra(heroClass, false)]).toEqual([false, true]);
    }
  });

  it('盗贼戴上戒指只认出种类，不知道几级', () => {
    const { hero } = started('ROGUE');
    const ring = new RingOfPower();
    ring.upgrade();
    ring.activate(hero);
    expect([ring.isKnown(), ring.levelKnown]).toEqual([true, false]);
  });
});

describe('专精', () => {
  it('角斗士第 n 下的额外伤害是原伤害 × (n − 2) / 5', () => {
    const scene = openScene();
    const target = putTarget(scene);
    const combo = Buff.affect(scene.hero, Combo);
    for (let i = 0; i < 100; i += 1) {
      const damage = random.IntRange(0, 50);
      const n = random.IntRange(1, 10);
      combo.count = n - 1;
      expect(combo.hit(target, damage)).toBe(n < 3 ? 0 : Math.trunc((damage * (n - 2)) / 5));
    }
  });

  it('读书或跳跃以后生命在线下，狂战士进入狂暴', () => {
    const scene = started('WARRIOR');
    scene.hero.HP = 8;
    const tome = new TomeOfMastery();
    tome.collect(scene.hero.belongings.backpack);
    Reflect.set(Item, 'curUser', scene.hero);
    tome.choose('BERSERKER');
    expect(scene.hero.buff(Fury)).not.toBeNull();

    const other = started('WARRIOR', 'BERSERKER');
    other.hero.HP = 11;
    const suit = ClassArmor.upgrade(other.hero, new ClothArmor());
    expect(suit).toBeInstanceOf(WarriorArmor);
    other.hero.belongings.armor = suit;
    suit.execute(other.hero, suit.special());
    const question = other.questions.at(-1);
    if (question === undefined) {
      throw new Error('没有提问。');
    }
    answerQuestion(question.id, { cell: cellAt(other, 3) });
    settle(other);
    expect(other.hero.buff(Fury)).not.toBeNull();
  });

  it('身边有人时投掷的耗时不变', () => {
    const delay = (around: boolean): number => {
      const scene = started('HUNTRESS', 'BERSERKER');
      if (around) {
        place(putTarget(scene, 3), cellAt(scene, 1));
        place(putTarget(scene, 4), cellAt(scene, -1));
      }
      return Number(call(new Dart(), 'throwDelay', [scene.hero, null]));
    };
    expect(delay(true)).toBe(delay(false));
  });

  it('不给经验的击杀不触发术士', () => {
    const healed = (heroLevel: number): number => {
      const scene = started('MAGE', 'WARLOCK');
      const { hero } = scene;
      hero.lvl = heroLevel;
      hero.HP = 1;
      const rat = new Rat();
      place(rat, cellAt(scene, 1));
      rat.die(null);
      return hero.HP - 1;
    };
    expect(healed(1)).toBeGreaterThan(0);
    expect(healed(30)).toBe(0);
  });

  it('术士的回复量是 1 + (层数 − 1) / 5 取整', () => {
    for (let depth = 1; depth <= 25; depth += 1) {
      const { hero } = started('MAGE', 'WARLOCK', depth);
      Buff.affect(hero, Hunger);
      hero.HP = 1;
      hero.earnExp(1);
      expect(hero.HP - 1).toBe(1 + Math.trunc((depth - 1) / 5));
    }
    expect(data.subclasses.warlock).toMatchObject({ min: 1, step: 1, every: 5, max: 5, from: 21 });
    expect(data.dew).toEqual({ near: 2, far: 6, otherNear: 1, otherFar: 5 });
  });

  it('战斗法师只给手里的法杖回复充能，投掷命中也做标记', () => {
    const scene = started('MAGE', 'BATTLEMAGE');
    const { hero } = scene;
    const held = new WandOfFirebolt();
    const other = new WandOfFirebolt();
    hero.belongings.weapon = held;
    other.collect(hero.belongings.backpack);
    held.curCharges = 0;
    other.curCharges = 0;
    const target = putTarget(scene, 1);
    hero.attackProc(target, 5);
    expect([held.curCharges, other.curCharges]).toEqual([1, 0]);
    hero.rangedWeapon = new Dart();
    hero.attackProc(target, 5);
    expect(hero.buff(SnipersMark)?.object).toBe(target.id());
  });

  it('刺客对蝇群和两种小偷没有追加伤害', () => {
    expect(data.assassinExempt).toEqual([
      'actors.mobs.Swarm',
      'actors.mobs.Thief',
      'actors.mobs.Bandit',
    ]);
    const scene = started('ROGUE', 'ASSASSIN');
    const target = putTarget(scene, 1);
    const seen = new Set<number>();
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < 500; i += 1) {
        seen.add(target.defenseProc(scene.hero, 10) - 10);
      }
    });
    expect([Math.min(...seen), Math.max(...seen)]).toEqual([1, 9]);
  });

  it('灵魂飞刃打穿不了护甲，也不做标记', () => {
    const scene = started('HUNTRESS', 'SNIPER');
    const { hero } = scene;
    const target = putTarget(scene, 3);
    vi.spyOn(target, 'dr').mockReturnValue(1000);
    const suit = ClassArmor.upgrade(hero, new ClothArmor());
    expect(suit).toBeInstanceOf(HuntressArmor);
    hero.belongings.armor = suit;
    suit.execute(hero, suit.special());
    settle(scene);
    expect([target.hits.length > 0, target.taken(), hero.buff(SnipersMark)]).toEqual([
      true,
      0,
      null,
    ]);
  });

  it('守望者的树肤在生命上限 15 和 30 时是 5 和 10', () => {
    for (const [health, bark] of [
      [15, 5],
      [30, 10],
    ] as const) {
      const scene = started('HUNTRESS', 'WARDEN');
      scene.hero.HT = health;
      HighGrass.trample(scene.level, scene.hero.pos, scene.hero);
      expect(scene.hero.dr() - (scene.hero.belongings.armor?.DR() ?? 0)).toBe(bark);
    }
    expect(data.subclasses.warden).toEqual({ seed: 0.2, dew: 0.2 });
  });
});

describe('精通之书', () => {
  it('没有精通徽章，或者已经有专精时天狗掉书', () => {
    const drops = (unlocked: boolean, subClass: HeroSubClass): boolean => {
      const scene = openScene({ depth: 10, visible: false });
      scene.hero.subClass = subClass;
      const spy = vi.spyOn(Badges, 'isUnlocked').mockReturnValue(unlocked);
      const tengu = new Tengu();
      const cell = cellAt(scene, 2);
      place(tengu, cell);
      tengu.die(null);
      spy.mockRestore();
      const heap = scene.level.heaps.get(cell);
      return heap !== null && heap.items.some((item) => item instanceof TomeOfMastery);
    };
    expect(drops(false, 'NONE')).toBe(true);
    expect(drops(true, 'SNIPER')).toBe(true);
    expect(drops(true, 'NONE')).toBe(false);
  });

  it('捡起来就拿到本职业的精通徽章', () => {
    const { hero } = started('ROGUE');
    const spy = vi.spyOn(Badges, 'validateMastery');
    new TomeOfMastery().doPickUp(hero);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
});

describe('搜索', () => {
  it('找到东西时花两倍回合的概率是 (1 − a)²', () => {
    const { other, rogue } = data.searching;
    for (const [shown, chance] of [
      [other.low, data.awareness.other.first],
      [other.high, data.awareness.other.high],
      [rogue.low, data.awareness.rogue.first],
      [rogue.high, data.awareness.rogue.high],
    ] as const) {
      expect(shown).toBeCloseTo((1 - chance) ** 2, 2);
    }
  });
});
