import { describe, expect, it } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { DewVial } from '@logic/items/DewVial';
import { Keyring } from '@logic/items/bags/Keyring';
import { IronKey } from '@logic/items/keys/IronKey';
import zhHans from '@logic/actors/hero/i18n/zh-Hans';
import { GameScene } from '@logic/GameScene';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { openScene } from '../core/scene';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { draft } from './draft';
import { miscItems } from '.';

testCategory(miscItems);

const { entries, grass } = collect();

describe('食物', () => {
  // 原版 Hunger：HUNGRY 260、STARVING 360。肉和高价口粮补两者之差，馅饼补满。
  it('补的饥饿', () => {
    expect(entries['items.food.Food']?.restores).toBe(260);
    expect(entries['items.food.Pasty']?.restores).toBe(360);
    expect(entries['items.food.MysteryMeat']?.restores).toBe(100);
  });

  it('生肉五种结果各占五分之一', () => {
    const effects = entries['items.food.MysteryMeat']?.effects ?? [];
    expect(effects.map(({ chance }) => chance)).toEqual([0.2, 0.2, 0.2, 0.2, 0.2]);
  });
});

describe('植物和其他物品', () => {
  // 原版 Heap.transmute：Random.Int(3) 是 0 时给随机药剂，力量药剂不在随机之列；
  // 否则按数量比例挑一种种子。
  it('一颗腐莓种子配两颗别的种子炼出力量药剂的概率是九分之二', () => {
    expect(entries['plants.Rotberry.Seed']?.alchemy?.chance).toBeCloseTo(2 / 9);
  });

  // 原版 HighGrass：Random.Int(18) <= Random.Int(1)、Random.Int(6) <= Random.Int(1)。
  it('高草掉种子和露珠', () => {
    expect(grass.seed).toBeCloseTo(1 / 18);
    expect(grass.dew).toBeCloseTo(1 / 6);
  });

  // 原版 Bomb：Random.Int(1 + depth, 10 + depth * 2)，不含上限。
  it('炸弹在第 11 层的伤害', () => {
    const damage = entries['items.Bomb']?.damage;
    expect(Array.isArray(damage) ? damage[2]?.damage : null).toEqual({ min: 12, max: 31 });
  });

  // 原版 DewVial：ceil(volume ^ log10(20) / 20 * HT)。
  it('露珠瓶装一颗和装满时回的生命', () => {
    const drink = entries['items.DewVial']?.drink ?? [];
    expect([drink[0]?.percent, drink.at(-1)?.percent]).toEqual([5, 100]);
  });
});

describe('复活和露珠瓶', () => {
  // 原版 Belongings.resurrect：钥匙环不是 unique，普通层里也和里面的钥匙一起丢。
  it('带着钥匙环和钥匙复活后两者都没了', () => {
    const { hero } = openScene();
    const { backpack } = hero.belongings;
    new Keyring().collect(backpack);
    new IronKey().collect(backpack);
    const held = () => [...hero.belongings].map((item) => idOfClass(item.constructor));
    expect(held()).toEqual(expect.arrayContaining(['items.bags.Keyring', 'items.keys.IronKey']));
    hero.resurrect(-1);
    expect(held()).not.toContain('items.bags.Keyring');
    expect(held()).not.toContain('items.keys.IronKey');
  });

  it('下水道头三层合起来正好出一个露珠瓶', () => {
    for (let run = 0; run < 5; run += 1) {
      // 画面开着时，生成关卡途中放物品会去读还没设好的当前关卡。
      GameScene.isOpen = false;
      DungeonSetup.init(HeroClass.WARRIOR, 0);
      let vials = 0;
      for (let depth = 1; depth <= 3; depth += 1) {
        const level = DungeonSetup.newLevel();
        DungeonSetup.switchLevel(level, level.entrance);
        vials += [...level.heaps.values()]
          .flatMap((heap) => heap.items)
          .filter((item) => item instanceof DewVial).length;
      }
      expect(vials).toBe(1);
    }
  });

  // 词条里这两句给别的页面用，名字传不进去，只能写在句子里。
  it('写在句子里的进阶职业名和游戏词条一致', () => {
    expect(draft.wardenAnyPlant['zh-Hans']).toContain(zhHans.HeroSubClass.warden);
    expect(draft.tomeFury['zh-Hans']).toContain(zhHans.HeroSubClass.berserker);
  });
});

describe('传送', () => {
  // 消逝草那句列出的层挑不出传送的落点。
  it('首领层、最后的商店层和护符层挑不出随机位置', () => {
    for (const depth of [5, 10, 15, 20, 21, 25, 26]) {
      GameScene.isOpen = false;
      DungeonSetup.init(HeroClass.WARRIOR, 0);
      Dungeon.depth = depth - 1;
      const level = DungeonSetup.newLevel();
      DungeonSetup.switchLevel(level, level.entrance);
      const cells = Array.from({ length: 20 }, () => level.randomRespawnCell());
      expect([depth, ...new Set(cells)]).toEqual([depth, -1]);
    }
  });
});

describe('护甲工具包用在损坏的护甲上', () => {
  it('职业护甲固定下降低后的防御，修不回来', () => {
    const { hero } = openScene();
    const armor = new PlateArmor();
    armor.upgrade().upgrade();
    const whole = armor.DR();
    Reflect.set(armor, 'durabilityValue', 0);
    expect(armor.isBroken()).toBe(true);
    const made = ClassArmor.upgrade(hero, armor);
    expect(made.DR()).toBeLessThan(whole);
    armor.fix();
    expect(made.DR()).toBe(new PlateArmor().DR());
  });
});
