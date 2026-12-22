// 怪物、首领和首领关卡的测试共用的准备工作：在 small-level.ts 的空地上，把全部类登记好。

import type { Item } from '@logic/items/Item';
import type { SmallScene } from '@logic/testing/small-level';
import type { GeneratedClasses } from '@logic/items/Generator';
import { itemChances } from '@content/item-chances';
import { ItemCategory } from '@content/ItemCategory';
import { classOfId } from '@logic/class-ids';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Badges } from '@logic/Badges';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Gold } from '@logic/items/Gold';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { Leech as LeechEnchantment } from '@logic/items/weapon/enchantments/Leech';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { Generator } from '@logic/items/Generator';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { registerAll, storedClasses } from '@logic/register-all';
import { registerStored } from '@logic/testing/register-stored';
import { setScene } from '@logic/testing/small-level';
import { Statistics } from '@logic/Statistics';
import { present } from '@shared/at';

export function setMobScene(): SmallScene {
  const scene = setScene();
  registerAll();
  fillClasses({
    GhostQuest,
    ImpQuest,
    Gold,
    MysteryMeat,
    PotionOfHealing,
    RingOfHaggler,
    Knuckles,
  });
  fillClasses({ LeechEnchantment });
  registerStored(storedClasses());
  Potion.initColors();
  Scroll.initLabels();
  Ring.initGems();
  Wand.initWoods();
  registerGenerator();
  Generator.reset();
  Badges.loadGlobal();
  GameScene.isOpen = true;
  Dungeon.hero.heroClass = HeroClass.WARRIOR;
  Statistics.deepestFloor = Dungeon.depth;
  return scene;
}

// 各个大类的物品类还没有在 register/ 里登记给 Generator（见 Generator.test.ts 的 todo），这里按编号从类表里找。
// 那边登记好以后删掉这一段。
function registerGenerator(): void {
  const classes = Object.fromEntries(
    ItemCategory.values.map((category) => [
      category,
      Object.fromEntries(itemChances[category].map(({ id }) => [id, present(classOfId(id), id)])),
    ]),
  );
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 按概率表逐个找的，一个不少。
  Generator.register(classes as unknown as GeneratedClasses);
}

// 掉在某一格上的物品，没有时是空数组。
export function dropped(pos: number): Item[] {
  const heap = Dungeon.level.heaps.get(pos);
  return heap === null ? [] : [...heap.items];
}
