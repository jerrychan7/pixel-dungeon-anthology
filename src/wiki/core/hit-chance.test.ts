import { describe, expect, it } from 'vitest';
import { Char } from '@logic/actors/Char';
import { ANCHORS } from './anchors';
import { firstDepth, hitChance, referenceScene } from './hit-chance';
import { Target } from './measure';
import { withRandom, seededRandom } from './random';

class Fixed extends Target {
  attack_ = 0;
  defense_ = 0;
  override attackSkill(): number {
    return this.attack_;
  }
  override defenseSkill(): number {
    return this.defense_;
  }
}

describe('hitChance', () => {
  // 期望值照原版 Char.hit：两边各取 Random.Float(数值)，攻击方不小于防守方算命中。
  it.each([
    [10, 5, false, 0.75],
    [5, 10, false, 0.25],
    [7, 7, false, 0.5],
    [5, 10, true, 0.5],
    [0, 3, false, 0],
    [3, 0, false, 1],
  ])('命中 %s 对闪避 %s（magic=%s）是 %s，和 Char.hit 抽样相符', (attack, defense, magic, p) => {
    expect(hitChance(attack, defense, magic)).toBe(p);
    referenceScene(1);
    const attacker = new Fixed();
    attacker.attack_ = attack;
    const defender = new Fixed();
    defender.defense_ = defense;
    let hits = 0;
    withRandom(seededRandom(3), () => {
      for (let i = 0; i < 20_000; i += 1) {
        hits += Char.hit(attacker, defender, magic) ? 1 : 0;
      }
    });
    expect(hits / 20_000).toBeCloseTo(p, 1);
  });
});

describe('参照英雄', () => {
  it('是没有装备的战士，等级等于层数', () => {
    const { hero } = referenceScene(12);
    expect(hero.lvl).toBe(12);
    expect(hero.belongings.weapon).toBeNull();
    expect(hero.belongings.armor).toBeNull();
    // 原版 Hero 初始命中 10、闪避 5，每升一级各加一（Hero.earnExp）。
    const enemy = new Fixed();
    expect(hero.attackSkill(enemy)).toBe(21);
    expect(hero.defenseSkill(enemy)).toBe(16);
  });

  it('每种怪物和首领都查得到最早出现的层数', () => {
    const mobs = Object.entries(ANCHORS).filter(([, [page]]) =>
      ['monsters', 'bosses'].includes(page),
    );
    expect(() => mobs.map(([id]) => firstDepth(id))).not.toThrow();
    expect(firstDepth('actors.mobs.Albino')).toBe(1);
    expect(firstDepth('actors.mobs.Statue')).toBeNull();
    expect(firstDepth('actors.mobs.Goo')).toBe(5);
  });
});
