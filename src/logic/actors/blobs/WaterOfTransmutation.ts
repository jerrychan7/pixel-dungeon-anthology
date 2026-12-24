// 对应 [WaterOfTransmutation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#WaterOfTransmutation,affectItem,changeWeapon,changeRing,changeWand,changeSeed,changeScroll,changePotion,tileDesc)。
// 原版的 use 只设定粒子，归画面，不在这里。
// 1.9.2a 的改动见 [WaterOfTransmutation.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/blobs/WaterOfTransmutation.java#TXT_PROCCED,affectHero)。

import { t } from '@logic/actors/blobs/i18n';
import type { ItemCategory } from '@content/ItemCategory';
import type { Hero } from '@logic/actors/hero/Hero';
import type { GeneratedItems } from '@logic/items/Generator';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { notify } from '@logic/outside';
import { Generator } from '@logic/items/Generator';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { Wand } from '@logic/items/wands/Wand';
import { BattleAxe } from '@logic/items/weapon/melee/BattleAxe';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Glaive } from '@logic/items/weapon/melee/Glaive';
import { Knuckles } from '@logic/items/weapon/melee/Knuckles';
import { Longsword } from '@logic/items/weapon/melee/Longsword';
import { Mace } from '@logic/items/weapon/melee/Mace';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Quarterstaff } from '@logic/items/weapon/melee/Quarterstaff';
import { Spear } from '@logic/items/weapon/melee/Spear';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { WarHammer } from '@logic/items/weapon/melee/WarHammer';
import { Journal } from '@logic/Journal';
import { PlantSeed } from '@logic/plants/Plant';

// 原版的一串 if 写成表：每种武器换成哪一种。短剑不在里面。
function weaponPairs(): readonly (readonly [new () => MeleeWeapon, new () => MeleeWeapon])[] {
  return [
    [Knuckles, Dagger],
    [Dagger, Knuckles],
    [Spear, Quarterstaff],
    [Quarterstaff, Spear],
    [Sword, Mace],
    [Mace, Sword],
    [Longsword, BattleAxe],
    [BattleAxe, Longsword],
    [Glaive, WarHammer],
    [WarHammer, Glaive],
  ];
}

function copyKnowledge(from: Item, to: Item): void {
  to.levelKnown = from.levelKnown;
  to.cursedKnown = from.cursedKnown;
  to.cursed = from.cursed;
}

function replayLevel(from: Item, to: Item): void {
  const level = from.level();
  if (level > 0) {
    to.upgradeBy(level);
  } else if (level < 0) {
    to.degradeBy(-level);
  }
}

// 同一大类里随机取一件，直到类和原来的不同。
function another<C extends ItemCategory>(category: C, old: Item): GeneratedItems[C] {
  let n: GeneratedItems[C];
  do {
    n = Generator.randomOf(category);
  } while (n.constructor === old.constructor);
  return n;
}

function changeWeapon(w: MeleeWeapon): MeleeWeapon | null {
  const pair = weaponPairs().find(([from]) => w instanceof from);
  if (pair === undefined) {
    return null;
  }
  const n = new pair[1]();

  // 升级会改掉诅咒的两个字段，所以先升级，最后再抄。
  replayLevel(w, n);

  if (w.isEnchanted()) {
    n.enchant();
  }

  copyKnowledge(w, n);

  Journal.remove('WELL_OF_TRANSMUTATION');

  return n;
}

function changeRing(r: Ring): Ring {
  const n = another('RING', r);

  n.setLevel(0);
  replayLevel(r, n);
  copyKnowledge(r, n);

  return n;
}

// 只升不降：等级是负数时一次也不升，结果是 0 级。
function changeWand(w: Wand): Wand {
  const n = another('WAND', w);

  n.setLevel(0);
  n.upgradeBy(w.level());
  copyKnowledge(w, n);

  return n;
}

function changeSeed(s: PlantSeed): PlantSeed {
  return another('SEED', s);
}

function changeScroll(s: Scroll): Scroll {
  if (s instanceof ScrollOfUpgrade) {
    return new ScrollOfEnchantment();
  }
  if (s instanceof ScrollOfEnchantment) {
    return new ScrollOfUpgrade();
  }
  return another('SCROLL', s);
}

function changePotion(p: Potion): Potion {
  // PotionOfMight 继承 PotionOfStrength，所以放进去的是它时也走这里，换出来的还是它。原版后面还有一支
  // 把它换成 PotionOfStrength，永远走不到，没有搬。
  if (p instanceof PotionOfStrength) {
    return new PotionOfMight();
  }
  return another('POTION', p);
}

function change(item: Item): Item | null {
  if (item instanceof MeleeWeapon) {
    return changeWeapon(item);
  }
  if (item instanceof Scroll) {
    return changeScroll(item);
  }
  if (item instanceof Potion) {
    return changePotion(item);
  }
  if (item instanceof Ring) {
    return changeRing(item);
  }
  if (item instanceof Wand) {
    return changeWand(item);
  }
  if (item instanceof PlantSeed) {
    return changeSeed(item);
  }
  return null;
}

export class WaterOfTransmutation extends WellWater {
  // 喝一口换一身装扮。已经装扮着时时长累加，并换成另一个。
  protected override affectHero(hero: Hero): boolean {
    notify({ kind: 'sound', name: Assets.SND_DRINK });

    const worn = hero.buff(Disguise)?.costume ?? null;
    Buff.affect(hero, Disguise, Disguise.DURATION).choose(hero.heroClass, worn);

    Dungeon.hero.interrupt();
    hero.sprite.updateTexture(Disguise.heroSpritesheet(hero));

    GLog.h(() => t('WaterOfTransmutation.procced'));

    Journal.remove('WELL_OF_TRANSMUTATION');

    return true;
  }

  protected override affectItem(item: Item): Item | null {
    const changed = change(item);

    if (changed !== null) {
      Journal.remove('WELL_OF_TRANSMUTATION');
    }

    return changed;
  }

  override tileDesc(): string {
    return t('WaterOfTransmutation.tileDesc');
  }
}
