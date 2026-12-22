// 物品的测试用的最小场景：一层全是空地的关卡，中间站着一个英雄。

import { actorsBuffs } from '@logic/register/actors-buffs';
import { itemsArmorGlyphs } from '@logic/register/items-armor-glyphs';
import { itemsPotions } from '@logic/register/items-potions';
import { itemsRings } from '@logic/register/items-rings';
import { itemsScrolls } from '@logic/register/items-scrolls';
import { itemsWeaponEnchantments } from '@logic/register/items-weapon-enchantments';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { itemsWands } from '@logic/register/items-wands';
import { CharSprite } from '@logic/actors/CharSprite';
import { Hero } from '@logic/actors/hero/Hero';
import { fillClasses } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Gold } from '@logic/items/Gold';
import { Heap } from '@logic/items/Heap';
import { Haggling } from '@logic/items/rings/RingOfHaggler';
import { ScrollOfRecharging } from '@logic/items/scrolls/ScrollOfRecharging';
import { Level } from '@logic/levels/Level';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';

export class EmptyLevel extends Level {
  constructor() {
    super();
    this.map = Array.from({ length: LevelGrid.LENGTH }, () => Terrain.EMPTY);
  }

  protected override build(): boolean {
    return true;
  }

  protected override decorate(): void {}

  protected override createMobs(): void {}

  protected override createItems(): void {}
}

export interface ItemWorld {
  readonly view: FakeView;
  readonly hero: Hero;
  readonly level: Level;
}

// 药水、卷轴、戒指一造出来就要查这一局的外观，武器和护甲随机时要从附魔、刻印里抽。
function assignLooks(): void {
  for (const one of [
    itemsPotions,
    itemsScrolls,
    itemsRings,
    itemsWands,
    itemsArmorGlyphs,
    itemsWeaponEnchantments,
  ]) {
    one.register();
  }
  Potion.initColors();
  Scroll.initLabels();
  Ring.initGems();
  Wand.initWoods();
}

export const HERO_CELL = 16 * LevelGrid.WIDTH + 16;

// 画面已经打开，所有格子都看得见、能走。英雄满血，身上有饥饿和恢复两个状态。
export function newItemWorld(seed = 1): ItemWorld {
  const view = new FakeView();
  resetLogic({ seed, output: view });
  fillClasses({
    ...actorsBuffs.classes(),
    Gold,
    Haggling,
    Heap,
    Hero,
    Potion,
    Ring,
    Scroll,
    ScrollHolder,
    ScrollOfRecharging,
    SeedPouch,
    Wand,
    WandHolster,
  });
  assignLooks();

  Dungeon.depth = 1;
  writableGrid.passable.fill(true);
  Dungeon.visible.fill(true);
  const level = new EmptyLevel();
  Dungeon.level = level;

  const hero = new Hero();
  Dungeon.hero = hero;
  hero.pos = HERO_CELL;
  hero.spriteOrNull = new CharSprite(hero);
  hero.live();
  GameScene.isOpen = true;
  view.events.length = 0;
  return { view, hero, level };
}
