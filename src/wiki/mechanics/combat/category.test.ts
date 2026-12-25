// 页面上的每条公式，和规则代码用固定种子跑很多次（或逐种情形调用）的结果比。

import { describe, expect, it } from 'vitest';
import { Buff } from '@logic/actors/buffs/Buff';
import { Combo } from '@logic/actors/buffs/Combo';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Eye } from '@logic/actors/mobs/Eye';
import { Shaman } from '@logic/actors/mobs/Shaman';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { BurningFist, Yog } from '@logic/actors/mobs/Yog';
import { Bomb } from '@logic/items/Bomb';
import { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import { Fury } from '@logic/actors/buffs/Fury';
import { Slow } from '@logic/actors/buffs/Slow';
import { Char } from '@logic/actors/Char';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { setLanguage } from '@shared/i18n';
import { createPageInfo } from '../../core/page-info';
import { hitChance } from '../../core/hit-chance';
import { markdownProblems, readMarkdown } from '../../core/markdown';
import { buffsOn, castWand, cellAt, putTarget, Target, upgradeTo } from '../../core/measure';
import { seededRandom, withRandom } from '../../core/random';
import { openScene, place, settle } from '../../core/scene';
import { TEST_ATLAS, testCategory } from '../../core/testing';
import { combat } from '.';
import { collect } from './collect';

testCategory(combat);

const data = collect();
const RUNS = 20_000;

class Fighter extends Target {
  attackValue = 0;
  defenseValue = 0;
  armorValue = 0;

  override attackSkill(_target: Char | null): number {
    return this.attackValue;
  }

  override defenseSkill(_enemy: Char): number {
    return this.defenseValue;
  }

  override dr(): number {
    return this.armorValue;
  }
}

describe('页面', () => {
  it('两种语言的占位符一样，正文里没有数字，都能渲染出来', () => {
    // 一和二是命中公式本身的常数（1 − D ÷ 2A），下面「打中的概率」对照规则代码核对。
    const sources = {
      en: readMarkdown(import.meta.url, 'en'),
      'zh-Hans': readMarkdown(import.meta.url, 'zh-Hans'),
    };
    expect(markdownProblems(sources, ['1', '2'])).toEqual([]);
    for (const language of ['en', 'zh-Hans'] as const) {
      openScene();
      setLanguage(language);
      const info = createPageInfo({
        language,
        page: 'mechanics/combat',
        shared: { drops: [], found: [], foundRuns: 0, buffSources: [] },
        category: 'mechanics/combat',
        drafts: new Map(),
        atlas: TEST_ATLAS,
      });
      const page = combat.restore(data).render('mechanics/combat', info);
      expect(page).not.toMatch(/\{[\w.-]+\}/);
      expect(page).toContain('<table>');
    }
  });
});

describe('打中的概率', () => {
  it.each([
    [20, 5, false],
    [10, 10, false],
    [10, 40, false],
    [10, 20, true],
    [10, 40, true],
    [12, 3, true],
  ])('命中 %i 对闪避 %i，魔法 %s', (accuracy, evasion, magic) => {
    openScene();
    const attacker = new Fighter();
    const defender = new Fighter();
    attacker.attackValue = accuracy;
    defender.defenseValue = evasion;
    let hits = 0;
    withRandom(seededRandom(7), () => {
      for (let i = 0; i < RUNS; i += 1) {
        hits += Char.hit(attacker, defender, magic) ? 1 : 0;
      }
    });
    // 页面上的两条公式。
    const a = magic ? accuracy * data.magicFactor : accuracy;
    const formula = a >= evasion ? 1 - evasion / (2 * a) : a / (2 * evasion);
    expect(hitChance(accuracy, evasion, magic)).toBe(formula);
    expect(hits / RUNS).toBeCloseTo(formula, 1);
    expect(Math.abs(hits / RUNS - formula)).toBeLessThan(0.012);
  });

  it('没发现英雄和被麻痹的怪物闪避是零', () => {
    const scene = openScene();
    const target = putTarget(scene, 1);
    Reflect.set(target, 'defenseSkillValue', 50);
    // 靶子没有覆盖闪避值，走 Mob 的实现。
    expect(target.defenseSkill(scene.hero)).toBe(0);
    target.enemySeen = true;
    expect(target.defenseSkill(scene.hero)).toBe(50);
    target.paralysed = true;
    expect(target.defenseSkill(scene.hero)).toBe(0);
  });
});

// 页面写的命中值和闪避值算法：几个倍数相乘后向下取整。
describe('英雄的命中值和闪避值', () => {
  it('等级、力量不够相乘', () => {
    for (let level = 1; level <= 12; level += 1) {
      for (const short of [0, 1, 2, 3, 4]) {
        const scene = openScene({ heroLevel: level });
        const { hero } = scene;
        const weapon = new ShortSword();
        const worn = new PlateArmor();
        hero.belongings.weapon = weapon;
        hero.STRValue = weapon.STR - short;
        const accuracy = data.base.accuracy + data.perLevel.accuracy * (level - 1);
        const row = data.shortfalls[short - 1];
        expect(hero.attackSkill(hero)).toBe(Math.trunc(accuracy / 1.5 ** short));
        hero.belongings.armor = worn;
        hero.STRValue = worn.STR - short;
        const evasion = data.base.evasion + data.perLevel.evasion * (level - 1);
        expect(hero.defenseSkill(hero)).toBe(Math.trunc(evasion / 1.5 ** short));
        if (row !== undefined) {
          expect(row.accuracy).toBeCloseTo(1 / 1.5 ** short, 3);
          expect(row.evasion).toBeCloseTo(1 / 1.5 ** short, 3);
          expect(row.delay).toBeCloseTo(1.2 ** short, 3);
          expect(row.step).toBeCloseTo(1.3 ** short, 3);
        }
      }
    }
  });

  it('盗贼力量有富余时每点加一闪避', () => {
    const { hero } = openScene({ heroClass: HeroClass.ROGUE });
    const worn = new PlateArmor();
    hero.belongings.armor = worn;
    hero.STRValue = worn.STR + 4;
    expect(hero.defenseSkill(hero)).toBe(data.base.evasion + 4 * data.roguePerPoint);
  });
});

// 页面写的护甲值公式。
describe('护甲值', () => {
  it('每个阶数、强化等级和有无刻印', () => {
    openScene();
    for (let level = 0; level <= 8; level += 1) {
      for (const glyph of [false, true]) {
        const worn = upgradeTo(new PlateArmor(), level);
        if (glyph) {
          worn.inscribe();
        }
        const each =
          data.armor.perTier + level * data.armor.perLevel + (glyph ? data.armor.glyph : 0);
        expect(worn.DR()).toBe(worn.tier * each);
      }
    }
  });
});

// 整个攻击流程：掷护甲、掷伤害、狂怒、相减。
describe('一次攻击的伤害', () => {
  it.each([
    { armor: 0, furious: false, spare: 0 },
    { armor: 4, furious: false, spare: 3 },
    { armor: 6, furious: true, spare: 2 },
    { armor: 20, furious: false, spare: 0 },
  ])('护甲 $armor，狂怒 $furious，多出力量 $spare', ({ armor, furious, spare }) => {
    const scene = openScene();
    const { hero } = scene;
    const weapon = new ShortSword();
    hero.belongings.weapon = weapon;
    hero.STRValue = weapon.STR + spare;
    if (furious) {
      Buff.affect(hero, Fury);
    }
    const target = putTarget(scene, 1);
    Reflect.set(target, 'dr', () => armor);
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < RUNS; i += 1) {
        hero.attack(target);
      }
    });

    // 照页面的说法另算一遍：同样很多次，只用页面写的步骤。
    const random = seededRandom(91);
    const expected: number[] = [];
    for (let i = 0; i < RUNS; i += 1) {
      const blocked = random.IntRange(0, armor);
      let damage = random.NormalIntRange(weapon.min(), weapon.max());
      damage += spare > 0 ? random.IntRange(0, spare) : 0;
      damage = furious ? Math.trunc(damage * data.fury.factor) : damage;
      expected.push(Math.max(damage - blocked, 0));
    }
    const dealt = target.hits.map((hit) => hit.amount);
    const mean = (list: readonly number[]): number =>
      list.reduce((sum, one) => sum + one, 0) / list.length;
    expect(dealt).toHaveLength(RUNS);
    expect(Math.abs(mean(dealt) - mean(expected))).toBeLessThan(0.15);
    expect(Math.min(...dealt)).toBe(Math.min(...expected));
    expect(Math.max(...dealt)).toBe(Math.max(...expected));
  });

  it('空手的伤害范围', () => {
    for (const strength of [8, 10, 11, 15, 18]) {
      const { hero } = openScene();
      hero.STRValue = strength;
      const seen = new Set<number>();
      withRandom(seededRandom(strength), () => {
        for (let i = 0; i < 2000; i += 1) {
          seen.add(hero.damageRoll());
        }
      });
      const max = strength > data.unarmed.threshold ? strength - data.unarmed.threshold + 1 : 1;
      expect([Math.min(...seen), Math.max(...seen)]).toEqual([1, max]);
    }
  });

  it('刺客追加的伤害是一到原伤害减一，每个数差不多一样多', () => {
    const scene = openScene();
    scene.hero.subClass = HeroSubClass.ASSASSIN;
    const target = putTarget(scene, 1);
    const counts = new Map<number, number>();
    withRandom(seededRandom(9), () => {
      for (let i = 0; i < 9000; i += 1) {
        const extra = target.defenseProc(scene.hero, 10) - 10;
        counts.set(extra, (counts.get(extra) ?? 0) + 1);
      }
    });
    expect([...counts.keys()].toSorted((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(Math.min(...counts.values())).toBeGreaterThan(900);
    expect([data.assassin.min, data.assassin.max, data.assassin.small]).toEqual([1, 9, 1]);
  });
});

describe('不掷命中、跳过护甲', () => {
  it('法杖打中闪避很高的目标，护甲不减伤', () => {
    for (let seed = 1; seed <= 50; seed += 1) {
      const scene = openScene();
      const target = putTarget(scene);
      target.enemySeen = true;
      Reflect.set(target, 'defenseSkillValue', 1_000_000);
      Reflect.set(target, 'dr', () => 1_000_000);
      const wand = new WandOfMagicMissile();
      withRandom(seededRandom(seed), () => {
        castWand(scene, wand, target.pos);
      });
      expect(target.taken()).toBeGreaterThan(0);
    }
  });

  it('狙击手投掷不掷目标的护甲', () => {
    const scene = openScene({ heroClass: HeroClass.HUNTRESS });
    const { hero } = scene;
    hero.subClass = HeroSubClass.SNIPER;
    const target = putTarget(scene);
    Reflect.set(target, 'dr', () => 1_000_000);
    withRandom(seededRandom(2), () => {
      for (let i = 0; i < 200; i += 1) {
        hero.shoot(target, new Dart());
      }
    });
    expect(target.taken()).toBeGreaterThan(0);
  });
});

describe('偷袭的例外', () => {
  it('逐个真的调用：只有蝇群、小偷和强盗不吃追加伤害', () => {
    expect(data.assassinExempt).toEqual([
      'actors.mobs.Swarm',
      'actors.mobs.Thief',
      'actors.mobs.Bandit',
    ]);
    const scene = openScene();
    scene.hero.subClass = HeroSubClass.ASSASSIN;
    const yog = place(new Yog(), cellAt(scene, 4));
    withRandom(seededRandom(1), () => {
      expect(yog.defenseProc(scene.hero, 10)).toBeGreaterThan(10);
    });
    expect(yog.enemySeen).toBe(false);
    expect(yog.defenseSkill(scene.hero)).toBe(0);
  });
});

// 页面说怪物的魔法攻击不被护甲减伤，身上的戒指、植物和刻印也不起作用。
describe('怪物的魔法攻击', () => {
  it.each([
    ['萨满', Shaman],
    ['术士', Warlock],
    ['邪眼', Eye],
    ['燃烧之拳', BurningFist],
  ])('%s隔着距离打中时不掷护甲、不走 defenseProc', (_name, Monster) => {
    let damaged = 0;
    for (let seed = 1; seed <= 20; seed += 1) {
      const scene = openScene();
      const { hero } = scene;
      hero.live();
      hero.HP = hero.HT = 1000;
      Reflect.set(hero, 'dr', () => 1_000_000);
      let procs = 0;
      Reflect.set(hero, 'defenseProc', (_enemy: Char, damage: number) => {
        procs += 1;
        return damage;
      });
      const mob: Mob = place(new Monster(), cellAt(scene, 3));
      mob.enemy = hero;
      withRandom(seededRandom(seed), () => {
        if (mob instanceof Eye) {
          expect(mob.canAttack(hero)).toBe(true);
          mob.attack(hero);
        } else if (mob instanceof BurningFist) {
          mob.attack(hero);
        } else {
          mob.doAttack(hero);
          settle(scene);
        }
      });
      expect(procs).toBe(0);
      damaged += hero.HP < 1000 ? 1 : 0;
    }
    expect(damaged).toBeGreaterThan(5);
  });
});

describe('算护甲值的三种例外', () => {
  it('夹人的陷阱、炸弹、骷髅的爆炸', () => {
    const bleeding = new Set<number>();
    const blast = new Set<number>();
    const bones = new Set<number>();
    for (let seed = 1; seed <= 200; seed += 1) {
      const scene = openScene({ depth: 7 });
      const { hero } = scene;
      hero.HP = hero.HT = 1000;
      Reflect.set(hero, 'dr', () => 8);
      withRandom(seededRandom(seed), () => {
        GrippingTrap.trigger(hero.pos, hero);
      });
      bleeding.add(buffsOn(hero).find(({ id }) => id === 'actors.buffs.Bleeding')?.strength ?? 0);

      const skeleton = place(new Skeleton(), cellAt(scene, 1));
      Reflect.set(skeleton, 'damageRoll', () => 20);
      withRandom(seededRandom(seed), () => {
        skeleton.die(null);
      });
      bones.add(1000 - hero.HP);

      hero.HP = 1000;
      const bomb = new Bomb();
      withRandom(seededRandom(seed), () => {
        bomb['hurt'](hero.pos);
      });
      blast.add(1000 - hero.HP);
    }
    const sorted = (set: Set<number>): number[] => [...set].toSorted((a, b) => a - b);
    // 七层：流血是层数加三减去零到四。
    expect(sorted(bleeding)).toEqual([6, 7, 8, 9, 10]);
    expect(sorted(bones)).toEqual([16, 17, 18, 19, 20]);
    // 爆炸掷 8 到 23，再减零到七。
    expect(Math.min(...blast)).toBe(1);
    expect(Math.max(...blast)).toBe(23);
  });
});

describe('角斗士和战斗法师', () => {
  it('连击允许的间隔越来越短', () => {
    expect(data.combo.windows).toEqual([1.1, 1.1, 1.11, 1.01, 0.91, 0.81]);
  });

  it('连击表的每一行和表后面的递推，都和规则算出来的一样', () => {
    const { from, first, step, windows } = data.combo;
    const shrink = (windows[4] ?? 0) - (windows[5] ?? 0);
    for (let hit = 1; hit <= 9; hit += 1) {
      const scene = openScene();
      const buff = Buff.affect(scene.hero, Combo);
      buff.count = hit - 1;
      const extra = buff.hit(putTarget(scene, 1), 100);
      expect(extra).toBe(hit < from ? 0 : Math.round(100 * (first + step * (hit - from))));
      const window = windows[hit - 1] ?? (windows[5] ?? 0) - shrink * (hit - 6);
      expect(buff.cooldown()).toBeCloseTo(window, 2);
    }
  });

  it('一回合一下最多到第五下，超过间隔就重数', () => {
    for (const delay of [1, 1.2]) {
      const scene = openScene();
      const target = putTarget(scene, 1);
      const buff = Buff.affect(scene.hero, Combo);
      let best = 0;
      let count = 0;
      for (let i = 0; i < 20; i += 1) {
        buff.hit(target, 10);
        count += 1;
        best = Math.max(best, count);
        // 过了 delay 回合才打下一下：把状态的到期时刻提前这么多，已经过期就从头数。
        buff.spend(-delay);
        if (buff.cooldown() < 0) {
          buff.count = 0;
          count = 0;
        }
      }
      expect(best).toBe(delay === 1 ? 5 : 1);
    }
  });

  it('战斗法师加法杖的充能，投掷时也做标记', () => {
    expect(data.battlemage.extra).toBe(data.battlemage.charges);
    const scene = openScene({ heroClass: HeroClass.MAGE });
    scene.hero.subClass = HeroSubClass.BATTLEMAGE;
    scene.hero.rangedWeapon = new Dart();
    scene.hero.attackProc(putTarget(scene), 1);
    expect(scene.hero.buff(SnipersMark)).not.toBeNull();
    expect(data.markLasts).toBe(1.1);
  });
});

describe('算例', () => {
  it('和页面的公式对得上', () => {
    const { examples } = data;
    // 第五下追加本次伤害的五分之三，它也是一回合一下能到的最后一下。
    expect(examples.combo).toEqual({ hit: 5, damage: 10, extra: 6 });
    expect(data.combo.windows.findIndex((window) => window < 1) + 1).toBe(examples.combo.hit);
    expect(examples.levelAccuracy).toBe(14);
    expect(examples.ringAccuracy).toBe(Math.trunc(14 * 1.4 ** 2));
    // 一级盗贼布甲以外的护甲，多两点力量：（五加二）乘一点二。
    expect(examples.rogueEvasion).toBe(Math.trunc((5 + 2) * 1.2));
    expect(examples.shortAccuracy).toBe(Math.trunc(10 / 1.5 ** 2));
    expect(examples.spear).toEqual({ fit: 1.5, short: 1.8 });
    expect(examples.plate).toEqual({ tier: 5, level: 2, value: 25 });
    expect(data.strike.plain).toEqual({ rolled: 10, blocked: 4, dealt: 6 });
    expect(data.strike.furious.dealt).toBe(11);
    expect(data.slow.divisor).toBe(5);
    expect(data.freerunner.evasionShort).toBe(1);
  });
});

describe('出手耗时和其他倍数', () => {
  it('狂战士身边两个起，每个角色少十六分之一', () => {
    const around = [
      [-1, -1],
      [0, -1],
      [1, -1],
      [-1, 0],
      [1, 0],
      [-1, 1],
      [0, 1],
      [1, 1],
    ] as const;
    for (let count = 0; count <= around.length; count += 1) {
      const scene = openScene();
      scene.hero.subClass = HeroSubClass.BERSERKER;
      for (const [dx, dy] of around.slice(0, count)) {
        place(new Target(), cellAt(scene, dx, dy));
      }
      const faster = count >= data.berserker.from ? count * data.berserker.perNeighbour : 0;
      expect(scene.hero.attackDelay()).toBeCloseTo(1 - faster, 6);
    }
  });

  it('减速剩得越多越慢', () => {
    for (const left of [1, 5, 10, 25]) {
      const { hero } = openScene();
      Buff.affect(hero, Slow, left);
      const before = hero.cooldown();
      hero.spend(1);
      // 页面写的是剩十回合时的倍数，算法是一加剩余回合的五分之一。
      expect(hero.cooldown() - before).toBeCloseTo(1 + left / 5, 6);
    }
    expect(data.slow).toMatchObject({ turns: 10, factor: 1 + 10 / 5 });
    expect(data.slow.half).toEqual({ turns: 5, factor: 1 + 5 / 5 });
  });

  it('配重、标记、投掷、连击、跑酷者', () => {
    expect(data.accurate).toEqual({ accuracy: 1.5, delay: 1 });
    expect(data.speedy).toEqual({ accuracy: 1, delay: 0.6 });
    expect(data.sniperMark).toBe(0.5);
    expect(data.adjacentThrow).toBe(0.5);
    expect(data.throwing).toEqual({ warriorAccuracy: 3, huntressAccuracy: 2 });
    expect(data.combo).toMatchObject({ from: 3, first: 0.2, step: 0.2 });
    expect(data.freerunner).toEqual({ evasion: 2, speed: 1.6, evasionShort: 1 });
    expect(data.rings).toEqual({ accuracy: 1.4, evasion: 1.2, haste: 1.1, paralysedEvasion: 0.5 });
    expect(data.fury).toEqual({ factor: 1.5, health: 0.4 });
    expect(data.magicFactor).toBe(2);
    expect(data.cripple).toBe(2);
  });
});
