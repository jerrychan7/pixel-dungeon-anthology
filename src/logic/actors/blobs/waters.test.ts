// 覆盖：[WaterOfHealth.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfHealth.java#affectHero,affectItem,tileDesc)、[WaterOfAwareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfAwareness.java#affectHero,affectItem,tileDesc)、[WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#affectItem,changeWeapon,changeRing,changeWand,changeSeed,changeScroll,changePotion,tileDesc)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { Item } from '@logic/items/Item';
import type { SmallScene } from '@logic/testing/small-level';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Poison } from '@logic/actors/buffs/Poison';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DewVial } from '@logic/items/DewVial';
import { Generator } from '@logic/items/Generator';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { Ring } from '@logic/items/rings/Ring';
import { RingOfHaste } from '@logic/items/rings/RingOfHaste';
import { RingOfPower } from '@logic/items/rings/RingOfPower';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Journal, JournalFeature } from '@logic/Journal';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { FirebloomSeed } from '@logic/plants/Firebloom';
import { IcecapSeed } from '@logic/plants/Icecap';
import { registerAll } from '@logic/register-all';
import { HERO_POS, setScene } from '@logic/testing/small-level';

let scene: SmallScene;

function made<T extends Item>(item: Item | null, cl: abstract new (...args: never[]) => T): T {
  if (!(item instanceof cl)) {
    throw new TypeError(`嬗变的结果不是 ${cl.name}。`);
  }
  return item;
}

beforeEach(() => {
  vi.restoreAllMocks();
  scene = setScene();
  registerAll();
  Scroll.initLabels();
  Potion.initColors();
  Wand.initWoods();
  Ring.initGems();
});

// affectHero、affectItem 是受保护的，测试里打开。
class Health extends WaterOfHealth {
  drink(): boolean {
    return this.affectHero(Dungeon.hero);
  }
  give(item: Item): Item | null {
    return this.affectItem(item);
  }
}
class Knowledge extends WaterOfAwareness {
  drink(): boolean {
    return this.affectHero(Dungeon.hero);
  }
  give(item: Item): Item | null {
    return this.affectItem(item);
  }
}
class Change extends WaterOfTransmutation {
  give(item: Item): Item | null {
    return this.affectItem(item);
  }
}

describe('生命之井', () => {
  test('回满血、解毒、不再饥饿、打断英雄、从日志里去掉', () => {
    const { hero } = scene;
    hero.HP = 1;
    Buff.affect(hero, Poison).set(5);
    const hunger = Buff.affect(hero, Hunger);
    const satisfy = vi.spyOn(hunger, 'satisfy');
    const interrupt = vi.spyOn(hero, 'interrupt');
    Journal.add(JournalFeature.WELL_OF_HEALTH);
    const remove = vi.spyOn(Journal, 'remove');

    const well = new Health();
    well.seed(HERO_POS, 1);
    expect(well.drink()).toBe(true);
    expect(hero.HP).toBe(30);
    expect(hero.buff(Poison)).toBeNull();
    expect(satisfy).toHaveBeenCalledWith(Hunger.STARVING);
    expect(interrupt).toHaveBeenCalledOnce();
    expect(remove).toHaveBeenCalledWith(JournalFeature.WELL_OF_HEALTH);
    expect(scene.log.at(-1)?.kind).toBe('positive');
  });

  test('只装满没满的露水瓶', () => {
    const well = new Health();
    const vial = new DewVial();
    expect(well.give(vial)).toBe(vial);
    expect(vial.isFull()).toBe(true);
    expect(well.give(vial)).toBeNull();
    expect(well.give(new Dagger())).toBeNull();
    expect(well.tileDesc()).toContain('Power of health');
  });
});

describe('感知之井', () => {
  test('鉴定装备，现出全部暗门，先挂察觉再更新视野', () => {
    const { hero, level } = scene;
    const hidden = 10 * LevelGrid.WIDTH + 3;
    level.set(hidden, Terrain.SECRET_DOOR);
    const observeItems = vi.spyOn(hero.belongings, 'observe');
    const observe = vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
      expect(hero.buff(Awareness)).not.toBeNull();
    });

    expect(new Knowledge().drink()).toBe(true);
    expect(observeItems).toHaveBeenCalledOnce();
    expect(level.map[hidden]).toBe(Terrain.DOOR);
    expect(observe).toHaveBeenCalledOnce();
    expect(hero.buff(Awareness)?.cooldown()).toBe(Awareness.DURATION);
  });

  test('鉴定没鉴定过的物品，鉴定过的不起作用', () => {
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired').mockImplementation(() => {});
    const well = new Knowledge();
    const dagger = new Dagger();
    expect(well.give(dagger)).toBe(dagger);
    expect(dagger.isIdentified()).toBe(true);
    expect(badge).toHaveBeenCalledWith(dagger);
    expect(well.give(dagger)).toBeNull();
    expect(well.tileDesc()).toContain('Power of knowledge');
  });
});

describe('嬗变之井', () => {
  test('近战武器两两互换，等级和诅咒照抄，附魔重新附', () => {
    const old = new Knuckles();
    old.upgradeBy(2);
    old.enchant();
    old.cursed = true;
    old.cursedKnown = true;
    old.levelKnown = true;

    const dagger = made(new Change().give(old), Dagger);
    expect(dagger.level()).toBe(2);
    expect(dagger.isEnchanted()).toBe(true);
    expect([dagger.cursed, dagger.cursedKnown, dagger.levelKnown]).toEqual([true, true, true]);

    const down = new Dagger();
    down.degradeBy(2);
    const knuckles = made(new Change().give(down), MeleeWeapon);
    expect(knuckles).toBeInstanceOf(Knuckles);
    expect(knuckles.level()).toBe(-2);
    expect(knuckles.isEnchanted()).toBe(false);
  });

  test('短剑和别的物品不起作用，日志不动', () => {
    const remove = vi.spyOn(Journal, 'remove');
    const well = new Change();
    expect(well.give(new ShortSword())).toBeNull();
    expect(well.give(new DewVial())).toBeNull();
    expect(remove).not.toHaveBeenCalled();
    expect(well.tileDesc()).toContain('Power of change');
  });

  test('升级卷轴和附魔卷轴互换', () => {
    const remove = vi.spyOn(Journal, 'remove');
    const well = new Change();
    expect(well.give(new ScrollOfUpgrade())).toBeInstanceOf(ScrollOfEnchantment);
    expect(well.give(new ScrollOfEnchantment())).toBeInstanceOf(ScrollOfUpgrade);
    expect(remove).toHaveBeenCalledWith(JournalFeature.WELL_OF_TRANSMUTATION);
  });

  test('力量药水换成威能药水，威能药水换出来的还是它', () => {
    const well = new Change();
    expect(well.give(new PotionOfStrength())).toBeInstanceOf(PotionOfMight);
    expect(well.give(new PotionOfMight())).toBeInstanceOf(PotionOfMight);
  });

  test('别的卷轴、种子换成同一大类里另一种，抽到原来的类就重抽', () => {
    const well = new Change();
    const draw = vi.spyOn(Generator, 'randomOf');
    const same = new ScrollOfIdentify();
    const other = new ScrollOfUpgrade();
    draw.mockReturnValueOnce(same).mockReturnValueOnce(other);
    expect(well.give(new ScrollOfIdentify())).toBe(other);
    expect(draw).toHaveBeenCalledTimes(2);

    const firebloom = new IcecapSeed();
    draw.mockReturnValueOnce(new FirebloomSeed()).mockReturnValueOnce(firebloom);
    expect(well.give(new FirebloomSeed())).toBe(firebloom);
  });

  test('戒指保留正负等级，法杖只升不降', () => {
    const well = new Change();
    const draw = vi.spyOn(Generator, 'randomOf');
    draw
      .mockReturnValueOnce(new RingOfPower())
      .mockReturnValueOnce(new WandOfFirebolt())
      .mockReturnValueOnce(new WandOfFirebolt());
    const ring = new RingOfHaste();
    ring.degradeBy(1);
    ring.levelKnown = true;
    const newRing = made(well.give(ring), Ring);
    expect(newRing).toBeInstanceOf(Ring);
    expect(newRing).not.toBeInstanceOf(RingOfHaste);
    expect(newRing.level()).toBe(-1);
    expect(newRing.levelKnown).toBe(true);

    const wand = new WandOfBlink();
    wand.degradeBy(1);
    const newWand = made(well.give(wand), Wand);
    expect(newWand).toBeInstanceOf(Wand);
    expect(newWand).not.toBeInstanceOf(WandOfBlink);
    expect(newWand.level()).toBe(0);

    const better = new WandOfBlink();
    better.upgradeBy(2);
    expect(made(well.give(better), Wand).level()).toBe(2);
  });
});
