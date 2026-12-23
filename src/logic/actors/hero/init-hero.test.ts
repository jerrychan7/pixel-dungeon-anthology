// 覆盖：[HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero,initCommon,initWarrior,initMage,initRogue,initHuntress)。
// 四种职业开局身上有什么。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Badges } from '@logic/Badges';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { initHero } from '@logic/actors/hero/init-hero';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Keyring } from '@logic/items/bags/Keyring';
import { Food } from '@logic/items/food/Food';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { RingOfShadows, RingShadows } from '@logic/items/rings/RingOfShadows';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { QuickSlot } from '@logic/QuickSlot';
import { openMagicScene } from '@logic/testing/magic-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
});

afterEach(() => {
  vi.restoreAllMocks();
});

const backpack = () => [...scene.hero.belongings.backpack];
const classes = () => backpack().map((item) => item.constructor);

test.each([HeroClass.WARRIOR, HeroClass.MAGE, HeroClass.ROGUE, HeroClass.HUNTRESS])(
  '%s 穿认出来的布甲，带口粮和钥匙串，没拿到精通徽章时没有精通之书',
  (cl) => {
    const awareness = vi.spyOn(scene.hero, 'updateAwareness');
    initHero(cl, scene.hero);
    expect(scene.hero.heroClass).toBe(cl);
    expect(scene.hero.belongings.armor).toBeInstanceOf(ClothArmor);
    expect(scene.hero.belongings.armor?.isIdentified()).toBe(true);
    expect(scene.hero.belongings.weapon?.isIdentified()).toBe(true);
    expect(classes()).toEqual(expect.arrayContaining([Food, Keyring]));
    expect(classes()).not.toContain(TomeOfMastery);
    expect(awareness).toHaveBeenCalled();
  },
);

test('拿到精通徽章的职业开局带精通之书', () => {
  vi.spyOn(Badges, 'isUnlocked').mockImplementation((badge) => badge === 'MASTERY_MAGE');
  initHero(HeroClass.MAGE, scene.hero);
  expect(classes()).toContain(TomeOfMastery);
});

describe('各职业的装备', () => {
  test('战士：力量加 1，短剑和 8 支飞镖，认得力量药水', () => {
    const strength = scene.hero.STRValue;
    initHero(HeroClass.WARRIOR, scene.hero);
    expect(scene.hero.STRValue).toBe(strength + 1);
    expect(scene.hero.belongings.weapon).toBeInstanceOf(ShortSword);
    expect(
      backpack()
        .find((item) => item instanceof Dart)
        ?.quantity(),
    ).toBe(8);
    expect(QuickSlot.primaryValue).toBe(Dart);
    expect(new PotionOfStrength().isKnown()).toBe(true);
  });

  test('法师：指虎和认出来的魔弹法杖，认得鉴定卷轴', () => {
    initHero(HeroClass.MAGE, scene.hero);
    expect(scene.hero.belongings.weapon).toBeInstanceOf(Knuckles);
    const wand = backpack().find((item) => item instanceof WandOfMagicMissile);
    expect(wand?.isIdentified()).toBe(true);
    expect(QuickSlot.primaryValue).toBe(wand);
    expect(new ScrollOfIdentify().isKnown()).toBe(true);
  });

  test('盗贼：匕首、8 支飞镖、戴着升过一级的暗影之戒，认得魔法地图卷轴', () => {
    initHero(HeroClass.ROGUE, scene.hero);
    expect(scene.hero.belongings.weapon).toBeInstanceOf(Dagger);
    const ring = scene.hero.belongings.ring1;
    expect(ring).toBeInstanceOf(RingOfShadows);
    expect([ring?.level(), ring?.isIdentified()]).toEqual([1, true]);
    // 戒指的效果已经挂上。
    expect(scene.hero.buff(RingShadows)).not.toBeNull();
    expect(
      backpack()
        .find((item) => item instanceof Dart)
        ?.quantity(),
    ).toBe(8);
    expect(QuickSlot.primaryValue).toBe(Dart);
    expect(new ScrollOfMagicMapping().isKnown()).toBe(true);
  });

  test('女猎手：生命上限少 5 且是满的，匕首和回旋镖', () => {
    const max = scene.hero.HT;
    initHero(HeroClass.HUNTRESS, scene.hero);
    expect([scene.hero.HT, scene.hero.HP]).toEqual([max - 5, max - 5]);
    expect(scene.hero.belongings.weapon).toBeInstanceOf(Dagger);
    const boomerang = backpack().find((item) => item instanceof Boomerang);
    expect(boomerang?.isIdentified()).toBe(true);
    expect(QuickSlot.primaryValue).toBe(boomerang);
  });
});
