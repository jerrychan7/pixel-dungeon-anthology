// 迁移期间父类用键、子类还用旧写法时，显示子类写的名字。

import { beforeEach, expect, test } from 'vitest';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { openItemScene } from '@logic/testing/item-scene';

beforeEach(() => {
  openItemScene();
});

class MigratedItem extends Item {
  constructor() {
    super();
    this.nameText = () => 'backpack';
  }
}

class OldItem extends MigratedItem {
  constructor() {
    super();
    this.nameValue = 'old child';
  }
}

class MigratedMob extends Mob {
  constructor() {
    super();
    this.nameText = () => 'backpack';
  }
}

class OldMob extends MigratedMob {
  constructor() {
    super();
    this.name = 'old child';
  }
}

test('物品：子类写旧字段会盖过父类的键', () => {
  expect([new MigratedItem().name(), new OldItem().name(), new OldItem().trueName()]).toEqual([
    'backpack',
    'old child',
    'old child',
  ]);
});

test('角色：子类写旧字段会盖过父类的键', () => {
  expect([new MigratedMob().name, new OldMob().name]).toEqual(['backpack', 'old child']);
});

// 名字存的是函数。函数写在模块里，所以同一类的两个对象逐字段比较仍然相等；函数不进存档。
test('名字字段是函数时，同一类的两个对象、拆分出来的那一个仍然相等', () => {
  expect(new PotionOfHealing()).toEqual(new PotionOfHealing());
  const stack = new PotionOfHealing();
  stack.setQuantity(2);
  const one = stack.detach(Dungeon.hero.belongings.backpack);
  expect(one).toEqual(new PotionOfHealing());
  expect(one?.trueName()).toBe('Potion of Healing');
});
