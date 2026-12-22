// 覆盖：[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip,activate,doUnequip,effectiveLevel,renewBuff,getBroken,fix,maxDurability,name,identify,random,allKnown,storeInBundle,restoreFromBundle,attachTo,act)、[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#EMPTY,FULL,resistances,durationFactor)、[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#doEquip)、[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#random,doPickUp,isUpgradable,use)、[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random,doPickUp,isUpgradable,use)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import type { Ring } from '@logic/items/rings/Ring';
import { Burning } from '@logic/actors/buffs/Burning';
import { Poison } from '@logic/actors/buffs/Poison';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Accuracy, RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { Resistance, RingOfElements } from '@logic/items/rings/RingOfElements';
import { RingOfEvasion } from '@logic/items/rings/RingOfEvasion';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { answerQuestion } from '@logic/questions';
import { useRolls, pick } from '@logic/testing/rolls';
import { openMagicScene } from '@logic/testing/magic-scene';
import { Bundle } from '@platform/Bundle';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  scene.hero.heroClass = HeroClass.WARRIOR;
});

function wear<T extends Ring>(ring: T): T {
  ring.collect(scene.hero.belongings.backpack);
  ring.doEquip(scene.hero);
  return ring;
}

function accuracy(): Accuracy {
  const buff = scene.hero.buff(Accuracy);
  if (buff === null) {
    throw new Error('没有效果。');
  }
  return buff;
}

const texts = (): string[] => scene.logs.map((log) => log.text);

describe('戴上和摘下', () => {
  test('戴在第一个空位，挂上效果，离开背包，花一回合', () => {
    const ring = wear(new RingOfAccuracy());
    expect(scene.hero.belongings.ring1).toBe(ring);
    expect(scene.hero.belongings.backpack.items).not.toContain(ring);
    expect(accuracy().level).toBe(0);
    expect(scene.hero.cooldown()).toBe(1);
  });

  test('摘下时去掉效果', () => {
    const ring = wear(new RingOfAccuracy());
    ring.doUnequip(scene.hero, true);
    expect(scene.hero.belongings.ring1).toBeNull();
    expect(scene.hero.buff(Accuracy)).toBeNull();
    expect(scene.hero.belongings.backpack.items).toContain(ring);
  });

  test('两格都满时问摘哪个，选中的换下来', () => {
    const first = wear(new RingOfAccuracy());
    const second = wear(new RingOfEvasion());
    const third = wear(new RingOfHaste());
    expect(scene.hero.belongings.ring2).toBe(second);

    const question = scene.view.questions.at(-1);
    expect(question).toMatchObject({ kind: 'dialog', title: 'Unequip one ring' });
    answerQuestion(question?.id ?? -1, { option: 0 });
    expect(scene.hero.belongings.ring1).toBe(third);
    expect(scene.hero.belongings.backpack.items).toContain(first);
    expect(scene.hero.belongings.backpack.items).not.toContain(third);
  });

  test('不选就关掉：什么也不变', () => {
    wear(new RingOfAccuracy());
    wear(new RingOfEvasion());
    const third = wear(new RingOfHaste());
    const question = scene.view.questions.at(-1);
    answerQuestion(question?.id ?? -1, null);
    expect(scene.hero.belongings.backpack.items).toContain(third);
  });

  test('侦测之戒戴上以后搜索一次', () => {
    const search = vi.spyOn(scene.hero, 'search');
    wear(new RingOfDetection());
    expect(search).toHaveBeenCalledExactlyOnceWith(false);
  });
});

describe('等级、损坏和鉴定', () => {
  test('效果在造的时候抄下等级；损坏以后换一个按 1 级算的', () => {
    const ring = new RingOfAccuracy();
    ring.upgradeBy(3);
    wear(ring);
    expect(accuracy().level).toBe(3);
    const before = accuracy();
    while (!ring.isBroken()) {
      ring.use();
    }
    expect(accuracy()).not.toBe(before);
    expect(accuracy().level).toBe(1);
    ring.fix();
    expect(accuracy().level).toBe(3);
  });

  test('1 级以下不会损坏', () => {
    expect(new RingOfAccuracy().maxDurabilityAt(1)).toBe(2147483647);
    expect(new RingOfAccuracy().maxDurabilityAt(2)).toBe(1400);
  });

  test('戴上以后知道有没有诅咒', () => {
    const ring = new RingOfAccuracy();
    expect(ring.cursedKnown).toBe(false);
    wear(ring);
    expect(ring.cursedKnown).toBe(true);
  });

  test('戴着时每回合损耗耐久', () => {
    const ring = new RingOfAccuracy();
    ring.upgradeBy(2);
    wear(ring);
    const before = ring.durability();
    accuracy().act();
    expect(ring.durability()).toBe(before - 1);
  });

  test('别的职业戴上认不出种类', () => {
    expect(wear(new RingOfAccuracy()).name()).not.toBe('Ring of Accuracy');
  });

  test('盗贼戴上就认出种类', () => {
    scene.hero.heroClass = HeroClass.ROGUE;
    const ring = wear(new RingOfAccuracy());
    expect(ring.name()).toBe('Ring of Accuracy');
    expect(texts()).toContain('This is a Ring of Accuracy');
  });

  test('戴满 200 回合后鉴定', () => {
    const ring = wear(new RingOfAccuracy());
    for (let i = 0; i < 199; i += 1) {
      accuracy().act();
    }
    expect(ring.isIdentified()).toBe(false);
    const oldName = ring.name();
    accuracy().act();
    expect(ring.isIdentified()).toBe(true);
    expect(texts()).toContain(
      `you are now familiar enough with your ${oldName} to identify it. It is Ring of Accuracy.`,
    );
  });

  test('剩下的回合数写进存档', () => {
    const ring = wear(new RingOfAccuracy());
    accuracy().act();
    const bundle = new Bundle();
    ring.storeInBundle(bundle);
    expect(bundle.getInt('unfamiliarity')).toBe(199);
  });

  test.each<[number, boolean, number]>([
    [0, true, -1],
    [0.99, false, 1],
  ])('随机生成：随机数 %f 时诅咒 %s', (roll, cursed, sign) => {
    const ring = new RingOfAccuracy();
    useRolls(scene.view, [pick(0, 2), roll]);
    ring.random();
    expect(ring.cursed).toBe(cursed);
    expect(Math.sign(ring.level())).toBe(sign);
  });
});

describe('元素之戒', () => {
  test('抗性：每次取一个随机数，至少 3 才有', () => {
    wear(new RingOfElements());
    const buff = scene.hero.buff(Resistance);
    const rolls = useRolls(scene.view, [pick(2, 3), pick(2, 3)]);
    expect(buff?.resistances().size).toBe(0);
    expect(buff?.resistances().size).toBe(0);
    expect(rolls.rest()).toEqual([]);

    const ring = new RingOfElements();
    ring.upgradeBy(1);
    const strong = new Resistance(ring);
    useRolls(scene.view, [pick(3, 4)]);
    expect(strong.resistances().has(Burning)).toBe(true);
  });

  test.each<[number, number]>([
    [0, 1],
    [2, 0.75],
    [-1, 1],
  ])('%i 级时负面状态持续时间乘 %f', (level, factor) => {
    const ring = new RingOfElements();
    ring.setLevel(level);
    expect(new Resistance(ring).durationFactor()).toBe(factor);
  });

  test('戴上以后缩短中毒时间', () => {
    const ring = new RingOfElements();
    ring.upgradeBy(2);
    wear(ring);
    expect(Poison.durationFactor(scene.hero)).toBe(0.75);
  });
});

describe.each([RingOfHaggler, RingOfThorns])('不能升级的 %o', (RingClass) => {
  test('随机生成是 +1，不能升级，不会损耗', () => {
    const ring = new RingClass().random();
    expect(ring.level()).toBe(1);
    expect(ring.isUpgradable()).toBe(false);
    const before = ring.durability();
    ring.use();
    expect(ring.durability()).toBe(before);
  });

  test('捡起来就鉴定', () => {
    const ring = new RingClass();
    ring.doPickUp(scene.hero);
    expect(ring.isIdentified()).toBe(true);
  });
});
