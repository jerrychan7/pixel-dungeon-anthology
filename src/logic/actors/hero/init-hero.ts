// 对应 [HeroClass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/HeroClass.java#initHero,initCommon,initWarrior,initMage,initRogue,initHuntress)。
// 不放进 HeroClass.ts，因为它要 import 具体的物品，而物品的父类又 import HeroClass。

import type { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Keyring } from '@logic/items/bags/Keyring';
import { Food } from '@logic/items/food/Food';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { RingOfShadows } from '@logic/items/rings/RingOfShadows';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { QuickSlot } from '@logic/QuickSlot';

// collectToBackpack 放进的是 Dungeon.hero 的背包，所以调用之前要先把 hero 设成 Dungeon.hero。
export function initHero(cl: HeroClass, hero: Hero): void {
  hero.heroClass = cl;

  initCommon(hero);

  switch (cl) {
    case HeroClass.WARRIOR:
      initWarrior(hero);
      break;

    case HeroClass.MAGE:
      initMage(hero);
      break;

    case HeroClass.ROGUE:
      initRogue(hero);
      break;

    case HeroClass.HUNTRESS:
      initHuntress(hero);
      break;
  }

  if (Badges.isUnlocked(HeroClass.masteryBadge(cl))) {
    new TomeOfMastery().collectToBackpack();
  }

  hero.updateAwareness();
}

function initCommon(hero: Hero): void {
  hero.belongings.armor = new ClothArmor();
  hero.belongings.armor.identify();
  new Food().identify().collectToBackpack();
  new Keyring().collectToBackpack();
}

function initWarrior(hero: Hero): void {
  hero.STRValue += 1;

  hero.belongings.weapon = new ShortSword();
  hero.belongings.weapon.identify();
  new Dart(8).identify().collectToBackpack();

  QuickSlot.primaryValue = Dart;

  new PotionOfStrength().setKnown();
}

function initMage(hero: Hero): void {
  hero.belongings.weapon = new Knuckles();
  hero.belongings.weapon.identify();

  const wand = new WandOfMagicMissile();
  wand.identify().collectToBackpack();

  QuickSlot.primaryValue = wand;

  new ScrollOfIdentify().setKnown();
}

function initRogue(hero: Hero): void {
  hero.belongings.weapon = new Dagger();
  hero.belongings.weapon.identify();
  const ring = new RingOfShadows();
  hero.belongings.ring1 = ring;
  ring.upgrade().identify();
  new Dart(8).identify().collectToBackpack();

  ring.activate(hero);

  QuickSlot.primaryValue = Dart;

  new ScrollOfMagicMapping().setKnown();
}

function initHuntress(hero: Hero): void {
  hero.HT -= 5;
  hero.HP = hero.HT;

  hero.belongings.weapon = new Dagger();
  hero.belongings.weapon.identify();
  const boomerang = new Boomerang();
  boomerang.identify().collectToBackpack();

  QuickSlot.primaryValue = boomerang;
}
