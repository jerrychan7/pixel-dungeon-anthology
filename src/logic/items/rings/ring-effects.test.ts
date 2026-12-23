// 覆盖：[Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#actions,isEquipped,info,toString,price,buff)、[RingOfAccuracy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfAccuracy.java#buff)、[RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#buff)、[RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#buff)、[RingOfEvasion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfEvasion.java#buff)、[RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#buff)、[RingOfHaste.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaste.java#buff)、[RingOfHerbalism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHerbalism.java#buff)、[RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#buff)、[RingOfPower.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfPower.java#buff)、[RingOfSatiety.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfSatiety.java#buff)、[RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#buff)、[RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#buff)、[Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#spend,resistances)。

import type { Ring } from '@logic/items/rings/Ring';
import type { ItemScene } from '@logic/testing/item-scene';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { RingOfAccuracy, Accuracy } from '@logic/items/rings/RingOfAccuracy';
import { Detection, RingOfDetection } from '@logic/items/rings/RingOfDetection';
import { Resistance, RingOfElements } from '@logic/items/rings/RingOfElements';
import { Evasion, RingOfEvasion } from '@logic/items/rings/RingOfEvasion';
import { Haggling, RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { Haste, RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { Herbalism, RingOfHerbalism } from '@logic/items/rings/RingOfHerbalism';
import { Rejuvenation, RingOfMending } from '@logic/items/rings/RingOfMending';
import { Power, RingOfPower } from '@logic/items/rings/RingOfPower';
import { RingOfSatiety, Satiety } from '@logic/items/rings/RingOfSatiety';
import { RingOfShadows, RingShadows } from '@logic/items/rings/RingOfShadows';
import { RingOfThorns, Thorns } from '@logic/items/rings/RingOfThorns';
import { openMagicScene } from '@logic/testing/magic-scene';
import { useRolls } from '@logic/testing/rolls';
import { Bundle } from '@platform/Bundle';
import { present } from '@shared/at';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  // 盗贼戴上戒指会立即认出来，也有自己的回避规则，这里用战士。
  scene.hero.heroClass = HeroClass.WARRIOR;
});

// level 是负数时表示降级过的戒指。
function wear<T extends Ring>(ring: T, level = 0): T {
  ring.setLevel(level);
  ring.collect(scene.hero.belongings.backpack);
  ring.doEquip(scene.hero);
  return ring;
}

test.each([
  [RingOfAccuracy, Accuracy],
  [RingOfDetection, Detection],
  [RingOfElements, Resistance],
  [RingOfEvasion, Evasion],
  [RingOfHaggler, Haggling],
  [RingOfHaste, Haste],
  [RingOfHerbalism, Herbalism],
  [RingOfMending, Rejuvenation],
  [RingOfPower, Power],
  [RingOfSatiety, Satiety],
  [RingOfShadows, RingShadows],
  [RingOfThorns, Thorns],
])('戴上 %o 挂上它自己的效果，等级抄自戒指', (RingClass, BuffClass) => {
  wear(new RingClass(), 2);
  expect(present(scene.hero.buff(BuffClass), '效果').level).toBe(2);
});

describe('戒指改变的数值', () => {
  // 原版的命中 10，回避 5。
  test('精准之戒：命中乘 1.4 的等级次方，两枚的等级相加', () => {
    expect(scene.hero.attackSkill(null)).toBe(10);
    wear(new RingOfAccuracy(), 2);
    expect(scene.hero.attackSkill(null)).toBe(19);
    wear(new RingOfAccuracy(), 1);
    expect(scene.hero.attackSkill(null)).toBe(27);
  });

  test('闪避之戒：回避乘 1.2 的等级次方', () => {
    wear(new RingOfEvasion(), 2);
    expect(scene.hero.defenseSkill(scene.hero)).toBe(7);
  });

  test('急速之戒：花的时间除以 1.1 的等级次方', () => {
    const spend = vi.spyOn(Actor.prototype, 'spend');
    wear(new RingOfHaste(), 2);
    spend.mockClear();
    scene.hero.spend(1);
    expect(spend).toHaveBeenCalledWith(1 * 1.1 ** -2);
  });

  test('暗影之戒：潜行加上等级', () => {
    const base = scene.hero.stealth();
    wear(new RingOfShadows(), 3);
    expect(scene.hero.stealth()).toBe(base + 3);
  });

  test.each<[number, number]>([
    [0, 10],
    [2, 8],
    [-1, 11],
  ])('饱食之戒 %i 级：每回合饥饿增加 %i', (level, growth) => {
    const hunger = new Hunger();
    hunger.attachTo(scene.hero);
    wear(new RingOfSatiety(), level);
    hunger.act();
    const bundle = new Bundle();
    hunger.storeInBundle(bundle);
    expect(bundle.getFloat('level')).toBe(growth);
  });

  test.each<[number, number]>([
    [0, 10],
    [1, 10 / 1.2],
    [-1, 12],
  ])('愈合之戒 %i 级：回血的间隔是 %f', (level, delay) => {
    const regeneration = new Regeneration();
    regeneration.attachTo(scene.hero);
    wear(new RingOfMending(), level);
    const spend = vi.spyOn(regeneration, 'spend');
    regeneration.act();
    expect(spend).toHaveBeenCalledWith(delay);
  });

  test('元素之戒：英雄的抗性由效果取随机数决定', () => {
    expect(scene.hero.resistances().size).toBe(0);
    wear(new RingOfElements(), 6);
    // Random.Int(6 + 3) 得 8，不小于 3。
    useRolls(scene.view, [8.5 / 9]);
    expect(scene.hero.resistances().size).toBe(7);
  });
});

describe('戒指的菜单和说明', () => {
  test('没戴时能装备，戴着时能摘下', () => {
    const ring = new RingOfAccuracy();
    expect(ring.isEquipped(scene.hero)).toBe(false);
    expect(ring.actions(scene.hero)).toEqual(['DROP', 'THROW', 'EQUIP']);
    wear(ring);
    expect(ring.isEquipped(scene.hero)).toBe(true);
    expect(ring.actions(scene.hero)).toEqual(['DROP', 'THROW', 'UNEQUIP']);
  });

  test('第二格里的戒指也算戴着', () => {
    wear(new RingOfAccuracy());
    const second = wear(new RingOfEvasion());
    expect(scene.hero.belongings.ring2).toBe(second);
    expect(second.isEquipped(scene.hero)).toBe(true);
  });

  // 原版带等级的名字是 "%s%+d"，名字和等级之间没有空格。
  test('知道等级又损坏时名字前面加 broken', () => {
    const ring = new RingOfAccuracy().identify();
    ring.setLevel(2);
    expect(ring.toString()).toBe('Ring of Accuracy+2');
    vi.spyOn(ring, 'isBroken').mockReturnValue(true);
    expect(ring.toString()).toBe('broken Ring of Accuracy+2');
    ring.levelKnown = false;
    expect(ring.toString()).toBe('Ring of Accuracy');
  });

  test('说明按戴着、知道有诅咒、其他分三种', () => {
    const ring = new RingOfAccuracy().identify();
    const desc = 'This ring increases your chance to hit the enemy.';
    ring.cursedKnown = false;
    expect(ring.info()).toBe(desc);
    ring.cursed = true;
    expect(ring.info()).toBe(desc);
    ring.cursedKnown = true;
    expect(ring.info()).toBe(
      `${desc}\n\nYou can feel a malevolent magic lurking within the Ring of Accuracy.`,
    );
    ring.cursed = false;
    wear(ring);
    expect(ring.info()).toBe(`${desc}\n\nThe Ring of Accuracy is on your finger.`);
    ring.cursed = true;
    expect(ring.info()).toBe(
      `${desc}\n\nThe Ring of Accuracy is on your finger, and because it is cursed, you are powerless to remove it.`,
    );
  });

  // 原版 considerState：诅咒减半；升级乘（等级 + 1），降级除以（1 - 等级）。
  test.each<[number, boolean, number]>([
    [0, false, 80],
    [2, false, 240],
    [-3, false, 20],
    [0, true, 40],
  ])('%i 级、诅咒 %s 的价格是 %i', (level, cursed, price) => {
    const ring = new RingOfAccuracy().identify();
    ring.setLevel(level);
    ring.cursed = cursed;
    ring.cursedKnown = true;
    expect(ring.price()).toBe(price);
  });
});
