// 覆盖：[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#doEquip,activate,doUnequip,effectiveLevel,renewBuff,getBroken,fix,maxDurability,name,identify,random,allKnown,storeInBundle,restoreFromBundle,attachTo,act)、[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#EMPTY,FULL,resistances,durationFactor)、[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#doEquip)、[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#random,doPickUp,isUpgradable,use)、[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#random,doPickUp,isUpgradable,use)。

import { Badge } from '@content/Badge';
import { Evasion } from '@logic/items/rings/RingOfEvasion';
import { RingOfSatiety } from '@logic/items/rings/RingOfSatiety';
import { RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfShadows } from '@logic/items/rings/RingOfShadows';
import { present } from '@shared/at';
import { files } from '@logic/outside';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Badges } from '@logic/Badges';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { Ring } from '@logic/items/rings/Ring';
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

afterEach(() => {
  vi.restoreAllMocks();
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

describe('摘下、换戴和损坏', () => {
  const full = () => [wear(new RingOfAccuracy()), wear(new RingOfEvasion())] as const;

  function swap(option: number): RingOfHaste {
    const third = wear(new RingOfHaste());
    const question = present(scene.view.questions.at(-1), '问题');
    answerQuestion(question.id, { option });
    return third;
  }

  test('两格都满时先返回假', () => {
    full();
    const third = new RingOfHaste();
    third.collect(scene.hero.belongings.backpack);
    expect(third.doEquip(scene.hero)).toBe(false);
  });

  test('背包全满也换得下来：先取出新的再放回旧的，摘和戴各花一回合', () => {
    const [first] = full();
    const third = new RingOfHaste();
    const { backpack } = scene.hero.belongings;
    third.collect(backpack);
    while (backpack.items.length < backpack.size) {
      backpack.items.push(new RingOfThorns());
    }
    third.doEquip(scene.hero);
    const before = scene.hero.cooldown();
    answerQuestion(present(scene.view.questions.at(-1), '问题').id, { option: 0 });
    expect(scene.hero.belongings.ring1).toBe(third);
    expect(backpack.items).toContain(first);
    expect(backpack.items).not.toContain(third);
    expect(scene.hero.cooldown() - before).toBe(2);
  });

  test('要摘的那枚有诅咒时，新的放回背包', () => {
    const [first] = full();
    first.cursed = true;
    const third = swap(0);
    expect(scene.hero.belongings.ring1).toBe(first);
    expect(scene.hero.belongings.backpack.items).toContain(third);
  });

  test('戴上诅咒的戒指报一句话', () => {
    const ring = new RingOfAccuracy();
    ring.cursed = true;
    wear(ring);
    expect(texts().some((text) => text.endsWith('tightens around your finger painfully'))).toBe(
      true,
    );
  });

  test('第二格摘下以后空出来，之后修理不会把效果挂回去；诅咒的摘不下', () => {
    const [first, second] = full();
    const before = scene.hero.cooldown();
    scene.hero.ready = true;
    expect(second.doUnequip(scene.hero, true)).toBe(true);
    // 单独摘下时花一回合，并且让出回合。
    expect([scene.hero.cooldown() - before, scene.hero.ready]).toEqual([1, false]);
    expect(scene.hero.belongings.ring2).toBeNull();
    second.fix();
    expect(scene.hero.buff(Evasion)).toBeNull();
    first.cursed = true;
    expect(first.doUnequip(scene.hero, true)).toBe(false);
  });

  test('损坏时照物品的规矩处理', () => {
    const broken = vi.spyOn(EquipableItem.prototype, 'getBroken');
    wear(new RingOfAccuracy()).getBroken();
    expect(broken).toHaveBeenCalled();
  });

  // 原版 100 * (等级 < 16 ? 16 - 等级 : 1)。
  test.each<[number, number]>([
    [15, 100],
    [16, 100],
    [20, 100],
  ])('%i 级的耐久是 %i', (level, durability) => {
    expect(new RingOfAccuracy().maxDurabilityAt(level)).toBe(durability);
  });
});

describe('存档和外观', () => {
  // 原版读出的熟悉程度是 0 时补成 200。
  test.each<[number, number]>([
    [1, 1],
    [5, 5],
    [0, 200],
  ])('带着等级和熟悉程度 %i', (stored, loaded) => {
    const ring = new RingOfAccuracy();
    ring.upgradeBy(2);
    ring.ticksToKnow = stored;
    const bundle = files.newBundle();
    ring.storeInBundle(bundle);
    const read = new RingOfAccuracy();
    read.restoreFromBundle(bundle);
    expect([read.level(), read.ticksToKnow]).toEqual([2, loaded]);
  });

  test('读档以后这一局的宝石照旧，名字和图按它来', () => {
    const first = new RingOfAccuracy();
    const bundle = files.newBundle();
    Ring.save(bundle);
    Ring.initGems();
    Ring.restore(bundle);
    const again = new RingOfAccuracy();
    expect([again.name(), again.image()]).toEqual([first.name(), first.image()]);
    expect(again.name()).toMatch(/^[a-z]+ ring$/);
    expect(again.image()).not.toBe(0);
  });
});

describe('鉴定和随机生成', () => {
  test('种类认出时检查徽章；只认出种类不算鉴定过', () => {
    const badge = vi.spyOn(Badges, 'validateAllRingsIdentified');
    const ring = new RingOfAccuracy();
    ring.setKnown();
    expect(badge).toHaveBeenCalled();
    expect(ring.isIdentified()).toBe(false);
  });

  // 原版 lvl = Random.Int(1, 3)，小于 0.3 时诅咒。
  test('随机生成最多 2 级，正好 0.3 时不诅咒', () => {
    useRolls(scene.view, [pick(1, 2), 0.3]);
    const ring = new RingOfAccuracy().random();
    expect([ring.level(), ring.cursed]).toEqual([2, false]);
    useRolls(scene.view, [pick(0, 2), 0.5]);
    expect(new RingOfAccuracy().random().level()).toBe(1);
  });

  // 原版要求认出的种类数正好是总数减 2。
  test('认出 10 种时算全认出', () => {
    const kinds = [
      RingOfAccuracy,
      RingOfEvasion,
      RingOfHaste,
      RingOfDetection,
      RingOfElements,
      RingOfShadows,
      RingOfMending,
      RingOfPower,
      RingOfHerbalism,
      RingOfSatiety,
    ];
    const known = kinds.map((Kind) => {
      new Kind().setKnown();
      return Ring.allKnown();
    });
    expect(known).toEqual([...kinds.slice(1).map(() => false), true]);
  });

  // 认出来时查一次物品等级的徽章，3 级就能拿到第一枚。
  test('盗贼身上认出种类时拿到物品等级徽章', () => {
    scene.hero.heroClass = HeroClass.ROGUE;
    const ring = new RingOfAccuracy();
    ring.upgradeBy(3);
    ring.levelKnown = true;
    expect(Badges.isUnlocked(Badge.ITEM_LEVEL_1)).toBe(false);
    new Accuracy(ring).attachTo(scene.hero);
    expect(Badges.isUnlocked(Badge.ITEM_LEVEL_1)).toBe(true);
  });

  test('戴满回合鉴定时拿到物品等级徽章；效果每回合花 1 回合，鉴定过不再报', () => {
    const ring = new RingOfAccuracy();
    ring.upgradeBy(3);
    wear(ring);
    ring.ticksToKnow = 1;
    expect(Badges.isUnlocked(Badge.ITEM_LEVEL_1)).toBe(false);
    const spend = vi.spyOn(accuracy(), 'spend');
    expect(accuracy().act()).toBe(true);
    expect(Badges.isUnlocked(Badge.ITEM_LEVEL_1)).toBe(true);
    expect(spend).toHaveBeenCalledWith(1);
    scene.logs.length = 0;
    accuracy().act();
    expect(texts()).toEqual([]);
  });
});
