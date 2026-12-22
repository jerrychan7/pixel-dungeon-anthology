// 覆盖：[ScrollOfRemoveCurse.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfRemoveCurse.java#TXT_PROCCED,TXT_NOT_PROCCED,doRead,uncurse)、[ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#TXT_LOOKS_BETTER,onItemSelected,upgrade)、[ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#TXT_GLOWS,onItemSelected)、[ScrollOfIdentify.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfIdentify.java#onItemSelected)。

import { beforeEach, describe, expect, test, vi } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import type { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Badges } from '@logic/Badges';
import { itemRef } from '@logic/item-refs';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Bag } from '@logic/items/bags/Bag';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { answerQuestion } from '@logic/questions';
import { openItemScene, sounds, use } from '@logic/testing/item-scene';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

function cursed<T extends Item>(item: T): T {
  item.cursed = true;
  return item;
}

// 读一张卷轴，选背包里的 item。
function readOn(scroll: InventoryScroll, item: Item): void {
  item.collect(scene.hero.belongings.backpack);
  use(scene.hero, scroll, 'READ');
  const question = scene.view.questions.at(-1);
  if (question === undefined) {
    throw new Error('没有请玩家选物品。');
  }
  scene.view.events.length = 0;
  scene.logs.length = 0;
  answerQuestion(question.id, { item: itemRef(item) });
}

function wearOut(item: Item): void {
  item.setLevel(1);
  while (!item.isBroken()) {
    item.use();
  }
}

describe('解除诅咒卷轴', () => {
  const shadows = expect.objectContaining({
    kind: 'particles',
    name: 'shadowUp',
    count: 10,
    interval: 0.05,
  }) as unknown;

  test('背包外层和穿戴的都解除，小包里的不解除', () => {
    const { belongings } = scene.hero;
    const inPack = cursed(new Dagger());
    inPack.collect(belongings.backpack);
    const bag = new Bag();
    const inBag = cursed(new Dagger());
    bag.items.push(inBag);
    bag.collect(belongings.backpack);
    const weapon = cursed(new Dagger());
    const armor = cursed(new ClothArmor());
    belongings.weapon = weapon;
    belongings.armor = armor;

    const scroll = new ScrollOfRemoveCurse();
    use(scene.hero, scroll, 'READ');

    expect([inPack, weapon, armor, inBag].map((item) => item.cursed)).toEqual([
      false,
      false,
      false,
      true,
    ]);
    expect(inPack.cursedKnown).toBe(false);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['positive', 'Your pack glows with a cleansing light, and a malevolent energy disperses.'],
    ]);
    expect(scene.view.events.filter((event) => event.kind === 'particles')).toEqual([
      shadows,
      shadows,
    ]);
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({ kind: 'rays', count: 6, color: 0xffffff, additive: true }),
    );
    expect(scroll.isKnown()).toBe(true);
    expect(sounds(scene.view.events)).toEqual([Assets.SND_READ]);
    expect(scene.view.events.at(-1)).toMatchObject({ kind: 'act', pose: 'read' });
  });

  test.each(['背包', '武器'])('只有%s里有诅咒也算解除过', (where) => {
    const item = cursed(new Dagger());
    if (where === '背包') {
      item.collect(scene.hero.belongings.backpack);
    } else {
      scene.hero.belongings.weapon = item;
    }
    use(scene.hero, new ScrollOfRemoveCurse(), 'READ');
    expect(scene.logs.map((log) => log.kind)).toEqual(['positive']);
  });

  test('只去掉虚弱时，日志说没有效果', () => {
    Buff.affect(scene.hero, Weakness, 10);
    scene.view.events.length = 0;
    scene.logs.length = 0;
    use(scene.hero, new ScrollOfRemoveCurse(), 'READ');
    expect(scene.hero.buff(Weakness)).toBeNull();
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['info', 'Your pack glows with a cleansing light, but nothing happens.'],
    ]);
    expect(scene.view.events.some((event) => event.kind === 'particles')).toBe(false);
  });

  test('uncurse 跳过空着的格子，返回有没有解除过', () => {
    expect(ScrollOfRemoveCurse.uncurse(scene.hero, null, new Dagger())).toBe(false);
    expect(ScrollOfRemoveCurse.uncurse(scene.hero, cursed(new Dagger()), new Dagger())).toBe(true);
  });
});

describe('升级卷轴', () => {
  test('请玩家选能升级的', () => {
    use(scene.hero, new ScrollOfUpgrade(), 'READ');
    expect(scene.view.questions).toMatchObject([
      { kind: 'item', mode: 'upgradeable', title: 'Select an item to upgrade' },
    ]);
  });

  test('没坏的升一级、解除诅咒，再查徽章', () => {
    const dagger = cursed(new Dagger());
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    readOn(new ScrollOfUpgrade(), dagger);

    expect(dagger.level()).toBe(1);
    expect(dagger.cursed).toBe(false);
    expect(badge).toHaveBeenLastCalledWith(dagger);
    badge.mockRestore();
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['positive', 'your dagger certainly looks better now'],
    ]);
    // 诅咒解除时先放一次粒子。
    expect(scene.view.events.filter((event) => event.kind === 'particles')).toMatchObject([
      { name: 'shadowUp' },
      { name: 'up', count: 3, interval: 0.2 },
    ]);
  });

  test('坏了的只修好，不升级', () => {
    const dagger = new Dagger();
    wearOut(dagger);
    readOn(new ScrollOfUpgrade(), dagger);
    expect(dagger.isBroken()).toBe(false);
    expect(dagger.level()).toBe(1);
    expect(scene.logs.map((log) => log.text)).toEqual(['your dagger certainly looks better now']);
  });
});

describe('附魔卷轴', () => {
  test('请玩家选能附魔的', () => {
    use(scene.hero, new ScrollOfEnchantment(), 'READ');
    expect(scene.view.questions).toMatchObject([
      { kind: 'item', mode: 'enchantable', title: 'Select an enchantable item' },
    ]);
  });

  test('武器附魔、修好、解除诅咒，不升级', () => {
    const dagger = cursed(new Dagger());
    wearOut(dagger);
    const enchant = vi.spyOn(dagger, 'enchant').mockImplementation(() => {
      dagger.levelKnown = true;
      return dagger;
    });
    readOn(new ScrollOfEnchantment(), dagger);

    expect(enchant).toHaveBeenCalledOnce();
    expect(dagger.cursed).toBe(false);
    expect(dagger.isBroken()).toBe(false);
    expect(dagger.level()).toBe(1);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['warning', 'your dagger glows in the dark'],
    ]);
    expect(scene.view.events).toContainEqual({
      kind: 'enchanting',
      char: scene.hero.sprite.ref,
      look: dagger.look(),
    });
    expect(scene.view.events).toContainEqual(
      expect.objectContaining({ kind: 'particles', name: 'light', count: 5, interval: 0.1 }),
    );
  });

  test('护甲刻印，日志用刻印以后的名字', () => {
    const armor = new ClothArmor();
    const inscribe = vi.spyOn(armor, 'inscribe').mockImplementation(() => {
      vi.spyOn(armor, 'name').mockReturnValue('glyphed armor');
      return armor;
    });
    readOn(new ScrollOfEnchantment(), armor);
    expect(inscribe).toHaveBeenCalledOnce();
    expect(scene.logs.map((log) => log.text)).toEqual(['your glyphed armor glows in the dark']);
  });

  test('选了别的东西时抛错', () => {
    expect(() => {
      readOn(new ScrollOfEnchantment(), new PotionOfHealing());
    }).toThrow(TypeError);
  });
});

describe('鉴定卷轴', () => {
  test('请玩家选没有鉴定的', () => {
    use(scene.hero, new ScrollOfIdentify(), 'READ');
    expect(scene.view.questions).toMatchObject([
      { kind: 'item', mode: 'unidentified', title: 'Select an item to identify' },
    ]);
  });

  test('先放特效，日志用鉴定以后的名字，再查徽章', () => {
    const potion = new PotionOfHealing();
    const badge = vi.spyOn(Badges, 'validateItemLevelAquired');
    readOn(new ScrollOfIdentify(), potion);

    expect(potion.isIdentified()).toBe(true);
    expect(scene.logs.map((log) => [log.kind, log.text])).toEqual([
      ['info', 'It is Potion of Healing'],
    ]);
    expect(badge).toHaveBeenLastCalledWith(potion);
    badge.mockRestore();
    expect(scene.view.events[0]).toEqual({
      kind: 'identified',
      at: { char: scene.hero.sprite.ref, part: 'above' },
    });
  });
});
