// 对应 [Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#Badges,global,local,saveNeeded,reset,BADGES_FILE,BADGES,restore,store,loadLocal,saveLocal,loadGlobal,saveGlobal,validateMonstersSlain,validateGoldCollected,validateLevelReached,validateStrengthAttained,validateFoodEaten,validatePotionsCooked,validatePiranhasKilled,validateItemLevelAquired,validateAllPotionsIdentified,validateAllScrollsIdentified,validateAllRingsIdentified,validateAllWandsIdentified,validateAllBagsBought,validateAllItemsIdentified,validateDeathFromFire,validateDeathFromPoison,validateDeathFromGas,validateDeathFromHunger,validateDeathFromGlyph,validateDeathFromFalling,validateYASD,validateBossSlain,validateMastery,validateMasteryCombo,validateRingOfHaggler,validateRingOfThorns,validateRare,validateVictory,validateNoKilling,validateGrimWeapon,validateNightHunter,validateGamesPlayed,validateHappyEnd,validateChampion,displayBadge,isUnlocked,filtered,leaveBest)。
// 徽章表在 src/content/Badge.ts。物品和怪物的父类都 import 这个文件，用到具体的类时用 classOf。

import { t } from '@logic/i18n';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { AnyClass } from '@logic/classes';
import type { Item } from '@logic/items/Item';
import { Badge } from '@content/Badge';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { files, notify } from '@logic/outside';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { present } from '@shared/at';

const BADGES_FILE = 'badges.dat';
const BADGES = 'badges';

// 所有局一共获得过的，存在单独的文件里。null 表示还没有读过。
let globalOrNull: Set<Badge> | null = null;
// 这一局获得的，跟着游戏文件走。
let local = new Set<Badge>();
// global 改过、还没有写进文件。
let saveNeeded = false;

onReset(() => {
  globalOrNull = null;
  local = new Set();
  saveNeeded = false;
});

// 没有读过时抛错，不能当成空的：那样再保存就会丢掉以前的徽章。
function globalBadges(): Set<Badge> {
  return present(globalOrNull, 'Badges 的 global，要先调用 loadGlobal');
}

function restore(bundle: Bundle): Set<Badge> {
  const badges = new Set<Badge>();
  for (const name of present(bundle.getStringArray(BADGES), '存档里的徽章')) {
    // 不认识的名字跳过。
    const badge = Badge.values.find((value) => value === name);
    if (badge !== undefined) {
      badges.add(badge);
    }
  }
  return badges;
}

function store(bundle: Bundle, badges: ReadonlySet<Badge>): void {
  bundle.put(BADGES, [...badges]);
}

function addGlobal(badge: Badge): void {
  if (!globalBadges().has(badge)) {
    globalBadges().add(badge);
    saveNeeded = true;
  }
}

function hasAll(badges: readonly Badge[]): boolean {
  return badges.every((badge) => globalBadges().has(badge));
}

function displayBadge(badge: Badge | null): void {
  if (badge === null) {
    return;
  }

  if (globalBadges().has(badge)) {
    if (!Badge.meta(badge)) {
      GLog.h(() => t('Badges.endorsed', { badge: Badge.description(badge) }));
    }
  } else {
    globalBadges().add(badge);
    saveNeeded = true;

    if (Badge.meta(badge)) {
      GLog.h(() => t('Badges.newSuper', { badge: Badge.description(badge) }));
    } else {
      GLog.h(() => t('Badges.new', { badge: Badge.description(badge) }));
    }
    notify({ kind: 'badge', badge });
  }
}

type Levels = readonly (readonly [threshold: number, badge: Badge])[];

// 分级的徽章：达到的每一级都进 local，但只显示最高的一级，低的几级不进 global。
function validateLevels(value: number, levels: Levels): void {
  let badge: Badge | null = null;
  for (const [threshold, one] of levels) {
    if (!local.has(one) && value >= threshold) {
      badge = one;
      local.add(one);
    }
  }
  displayBadge(badge);
}

// 只有一项的徽章：这一局里还没有，并且条件成立。返回这次有没有得到。
function validateOnce(badge: Badge, reached: () => boolean): boolean {
  if (local.has(badge) || !reached()) {
    return false;
  }
  local.add(badge);
  displayBadge(badge);
  return true;
}

// 每次都记录，不看这一局里有没有。
function validateAlways(badge: Badge): void {
  local.add(badge);
  displayBadge(badge);
}

function validateAllItemsIdentified(): void {
  if (
    !globalBadges().has(Badge.ALL_ITEMS_IDENTIFIED) &&
    hasAll([
      Badge.ALL_POTIONS_IDENTIFIED,
      Badge.ALL_SCROLLS_IDENTIFIED,
      Badge.ALL_RINGS_IDENTIFIED,
      Badge.ALL_WANDS_IDENTIFIED,
    ])
  ) {
    displayBadge(Badge.ALL_ITEMS_IDENTIFIED);
  }
}

// 只有这一类刚刚认全时，才接着看四类是不是都认全了。
function validateIdentified(badge: Badge, allKnown: () => boolean): void {
  if (Dungeon.heroOrNull?.isAlive() === true && validateOnce(badge, allKnown)) {
    validateAllItemsIdentified();
  }
}

function validateYASD(): void {
  if (
    hasAll([
      Badge.DEATH_FROM_FIRE,
      Badge.DEATH_FROM_POISON,
      Badge.DEATH_FROM_GAS,
      Badge.DEATH_FROM_HUNGER,
    ])
  ) {
    validateAlways(Badge.YASD);
  }
}

const BOSS_1_BY_CLASS: Readonly<Record<HeroClass, Badge>> = {
  WARRIOR: Badge.BOSS_SLAIN_1_WARRIOR,
  MAGE: Badge.BOSS_SLAIN_1_MAGE,
  ROGUE: Badge.BOSS_SLAIN_1_ROGUE,
  HUNTRESS: Badge.BOSS_SLAIN_1_HUNTRESS,
};

const BOSS_3_BY_SUBCLASS: Readonly<Record<Exclude<HeroSubClass, 'NONE'>, Badge>> = {
  GLADIATOR: Badge.BOSS_SLAIN_3_GLADIATOR,
  BERSERKER: Badge.BOSS_SLAIN_3_BERSERKER,
  WARLOCK: Badge.BOSS_SLAIN_3_WARLOCK,
  BATTLEMAGE: Badge.BOSS_SLAIN_3_BATTLEMAGE,
  FREERUNNER: Badge.BOSS_SLAIN_3_FREERUNNER,
  ASSASSIN: Badge.BOSS_SLAIN_3_ASSASSIN,
  SNIPER: Badge.BOSS_SLAIN_3_SNIPER,
  WARDEN: Badge.BOSS_SLAIN_3_WARDEN,
};

const MASTERY_BY_CLASS: Readonly<Record<HeroClass, Badge>> = {
  WARRIOR: Badge.MASTERY_WARRIOR,
  MAGE: Badge.MASTERY_MAGE,
  ROGUE: Badge.MASTERY_ROGUE,
  HUNTRESS: Badge.MASTERY_HUNTRESS,
};

const VICTORY_BY_CLASS: Readonly<Record<HeroClass, Badge>> = {
  WARRIOR: Badge.VICTORY_WARRIOR,
  MAGE: Badge.VICTORY_MAGE,
  ROGUE: Badge.VICTORY_ROGUE,
  HUNTRESS: Badge.VICTORY_HUNTRESS,
};

// 直接连着写几个 instanceof 时，成员相同的类会被类型检查当成同一个，后面的判断会报错。
function isA(object: object, cl: AnyClass): boolean {
  return object instanceof cl;
}

function rareBadge(mob: Mob): Badge {
  if (isA(mob, classOf('Albino'))) {
    return Badge.RARE_ALBINO;
  }
  if (isA(mob, classOf('Bandit'))) {
    return Badge.RARE_BANDIT;
  }
  if (isA(mob, classOf('Shielded'))) {
    return Badge.RARE_SHIELDED;
  }
  if (isA(mob, classOf('Senior'))) {
    return Badge.RARE_SENIOR;
  }
  if (isA(mob, classOf('Acidic'))) {
    return Badge.RARE_ACIDIC;
  }
  // 原版会把 null 放进集合，到存档时才抛空指针。
  throw new TypeError('Badges.validateRare：不是稀有怪物。');
}

// badges 从低到高排，只留有的里面最高的一个。
function leaveBest(list: Set<Badge>, ...badges: Badge[]): void {
  const best = badges.findLastIndex((badge) => list.has(badge));
  for (const badge of badges.slice(0, Math.max(best, 0))) {
    list.delete(badge);
  }
}

export class Badges {
  static reset(): void {
    local.clear();
    Badges.loadGlobal();
  }

  static loadLocal(bundle: Bundle): void {
    local = restore(bundle);
  }

  static saveLocal(bundle: Bundle): void {
    store(bundle, local);
  }

  static loadGlobal(): void {
    if (globalOrNull === null) {
      const bundle = files.read(BADGES_FILE);
      globalOrNull = bundle === null ? new Set() : restore(bundle);
    }
  }

  static saveGlobal(): void {
    if (saveNeeded) {
      const bundle = files.newBundle();
      store(bundle, globalBadges());
      files.write(BADGES_FILE, bundle);
      saveNeeded = false;
    }
  }

  static validateMonstersSlain(): void {
    validateLevels(Statistics.enemiesSlain, [
      [10, Badge.MONSTERS_SLAIN_1],
      [50, Badge.MONSTERS_SLAIN_2],
      [150, Badge.MONSTERS_SLAIN_3],
      [250, Badge.MONSTERS_SLAIN_4],
    ]);
  }

  static validateGoldCollected(): void {
    validateLevels(Statistics.goldCollected, [
      [100, Badge.GOLD_COLLECTED_1],
      [500, Badge.GOLD_COLLECTED_2],
      [2500, Badge.GOLD_COLLECTED_3],
      [7500, Badge.GOLD_COLLECTED_4],
    ]);
  }

  static validateLevelReached(): void {
    validateLevels(Dungeon.hero.lvl, [
      [6, Badge.LEVEL_REACHED_1],
      [12, Badge.LEVEL_REACHED_2],
      [18, Badge.LEVEL_REACHED_3],
      [24, Badge.LEVEL_REACHED_4],
    ]);
  }

  static validateStrengthAttained(): void {
    // 字段，不是会算上虚弱的 STR()。
    validateLevels(Dungeon.hero.STRValue, [
      [13, Badge.STRENGTH_ATTAINED_1],
      [15, Badge.STRENGTH_ATTAINED_2],
      [17, Badge.STRENGTH_ATTAINED_3],
      [19, Badge.STRENGTH_ATTAINED_4],
    ]);
  }

  static validateFoodEaten(): void {
    validateLevels(Statistics.foodEaten, [
      [10, Badge.FOOD_EATEN_1],
      [20, Badge.FOOD_EATEN_2],
      [30, Badge.FOOD_EATEN_3],
      [40, Badge.FOOD_EATEN_4],
    ]);
  }

  static validatePotionsCooked(): void {
    validateLevels(Statistics.potionsCooked, [
      [3, Badge.POTIONS_COOKED_1],
      [6, Badge.POTIONS_COOKED_2],
      [9, Badge.POTIONS_COOKED_3],
      [12, Badge.POTIONS_COOKED_4],
    ]);
  }

  static validatePiranhasKilled(): void {
    validateOnce(Badge.PIRANHAS, () => Statistics.piranhasKilled >= 6);
  }

  // 在得到、升级、鉴定物品以后调用。名字照原版的拼法。
  static validateItemLevelAquired(item: Item): void {
    if (!item.levelKnown) {
      return;
    }
    validateLevels(item.level(), [
      [3, Badge.ITEM_LEVEL_1],
      [6, Badge.ITEM_LEVEL_2],
      [9, Badge.ITEM_LEVEL_3],
      [12, Badge.ITEM_LEVEL_4],
    ]);
  }

  static validateAllPotionsIdentified(): void {
    validateIdentified(Badge.ALL_POTIONS_IDENTIFIED, () => classOf('Potion').allKnown());
  }

  static validateAllScrollsIdentified(): void {
    validateIdentified(Badge.ALL_SCROLLS_IDENTIFIED, () => classOf('Scroll').allKnown());
  }

  static validateAllRingsIdentified(): void {
    validateIdentified(Badge.ALL_RINGS_IDENTIFIED, () => classOf('Ring').allKnown());
  }

  static validateAllWandsIdentified(): void {
    validateIdentified(Badge.ALL_WANDS_IDENTIFIED, () => classOf('Wand').allKnown());
  }

  static validateAllBagsBought(bag: Item): void {
    if (isA(bag, classOf('SeedPouch'))) {
      local.add(Badge.BAG_BOUGHT_SEED_POUCH);
    } else if (isA(bag, classOf('ScrollHolder'))) {
      local.add(Badge.BAG_BOUGHT_SCROLL_HOLDER);
    } else if (isA(bag, classOf('WandHolster'))) {
      local.add(Badge.BAG_BOUGHT_WAND_HOLSTER);
    } else {
      return;
    }

    // 看的是这一局，不是 global。
    validateOnce(
      Badge.ALL_BAGS_BOUGHT,
      () =>
        local.has(Badge.BAG_BOUGHT_SCROLL_HOLDER) &&
        local.has(Badge.BAG_BOUGHT_SEED_POUCH) &&
        local.has(Badge.BAG_BOUGHT_WAND_HOLSTER),
    );
  }

  static validateDeathFromFire(): void {
    validateAlways(Badge.DEATH_FROM_FIRE);
    validateYASD();
  }

  static validateDeathFromPoison(): void {
    validateAlways(Badge.DEATH_FROM_POISON);
    validateYASD();
  }

  static validateDeathFromGas(): void {
    validateAlways(Badge.DEATH_FROM_GAS);
    validateYASD();
  }

  static validateDeathFromHunger(): void {
    validateAlways(Badge.DEATH_FROM_HUNGER);
    validateYASD();
  }

  static validateDeathFromGlyph(): void {
    validateAlways(Badge.DEATH_FROM_GLYPH);
  }

  static validateDeathFromFalling(): void {
    validateAlways(Badge.DEATH_FROM_FALLING);
  }

  // 第 25 层的首领没有徽章，所以不能用 bossLevel() 判断。
  static validateBossSlain(): void {
    switch (Dungeon.depth) {
      case 5: {
        validateAlways(Badge.BOSS_SLAIN_1);

        const badge = BOSS_1_BY_CLASS[Dungeon.hero.heroClass];
        local.add(badge);
        addGlobal(badge);

        if (hasAll(Object.values(BOSS_1_BY_CLASS))) {
          displayBadge(Badge.BOSS_SLAIN_1_ALL_CLASSES);
        }
        break;
      }
      case 10:
        validateAlways(Badge.BOSS_SLAIN_2);
        break;
      case 15: {
        validateAlways(Badge.BOSS_SLAIN_3);

        const { subClass } = Dungeon.hero;
        if (subClass === 'NONE') {
          return;
        }
        const badge = BOSS_3_BY_SUBCLASS[subClass];
        local.add(badge);
        addGlobal(badge);

        if (hasAll(Object.values(BOSS_3_BY_SUBCLASS))) {
          displayBadge(Badge.BOSS_SLAIN_3_ALL_SUBCLASSES);
        }
        break;
      }
      case 20:
        validateAlways(Badge.BOSS_SLAIN_4);
        break;
      default:
    }
  }

  // 只进 global，不显示，也不进 local。
  static validateMastery(): void {
    addGlobal(MASTERY_BY_CLASS[Dungeon.hero.heroClass]);
  }

  static validateMasteryCombo(n: number): void {
    validateOnce(Badge.MASTERY_COMBO, () => n === 7);
  }

  static validateRingOfHaggler(): void {
    validateOnce(Badge.RING_OF_HAGGLER, () => new (classOf('RingOfHaggler'))().isKnown());
  }

  static validateRingOfThorns(): void {
    validateOnce(Badge.RING_OF_THORNS, () => new (classOf('RingOfThorns'))().isKnown());
  }

  static validateRare(mob: Mob): void {
    addGlobal(rareBadge(mob));

    if (
      hasAll([
        Badge.RARE_ALBINO,
        Badge.RARE_BANDIT,
        Badge.RARE_SHIELDED,
        Badge.RARE_SENIOR,
        Badge.RARE_ACIDIC,
      ])
    ) {
      displayBadge(Badge.RARE);
    }
  }

  // 胜利的徽章自己不进 local，只有按职业记的那个进，和原版一样。
  static validateVictory(): void {
    displayBadge(Badge.VICTORY);

    const badge = VICTORY_BY_CLASS[Dungeon.hero.heroClass];
    local.add(badge);
    addGlobal(badge);

    if (hasAll(Object.values(VICTORY_BY_CLASS))) {
      displayBadge(Badge.VICTORY_ALL_CLASSES);
    }
  }

  static validateNoKilling(): void {
    validateOnce(Badge.NO_MONSTERS_SLAIN, () => Statistics.completedWithNoKilling);
  }

  static validateGrimWeapon(): void {
    validateOnce(Badge.GRIM_WEAPON, () => true);
  }

  static validateNightHunter(): void {
    validateOnce(Badge.NIGHT_HUNTER, () => Statistics.nightHunt >= 15);
  }

  // 只看 global，不进 local，也只显示最高的一级。
  static validateGamesPlayed(): void {
    const { totalNumber } = classOf('Rankings');
    if (totalNumber >= 2000) {
      displayBadge(Badge.GAMES_PLAYED_4);
    } else if (totalNumber >= 500) {
      displayBadge(Badge.GAMES_PLAYED_3);
    } else if (totalNumber >= 100) {
      displayBadge(Badge.GAMES_PLAYED_2);
    } else if (totalNumber >= 10) {
      displayBadge(Badge.GAMES_PLAYED_1);
    }
  }

  static validateHappyEnd(): void {
    displayBadge(Badge.HAPPY_END);
  }

  static validateChampion(): void {
    displayBadge(Badge.CHAMPION);
  }

  static isUnlocked(badge: Badge): boolean {
    return globalBadges().has(badge);
  }

  // 要显示的徽章。global 是真时列全部局的，是假时列这一局的。
  static filtered(global: boolean): Badge[] {
    const all = global ? globalBadges() : local;
    const filtered = new Set(
      [...all].filter((badge) => (global || !Badge.meta(badge)) && Badge.image(badge) !== -1),
    );
    const { values, ...B } = Badge;

    leaveBest(
      filtered,
      B.MONSTERS_SLAIN_1,
      B.MONSTERS_SLAIN_2,
      B.MONSTERS_SLAIN_3,
      B.MONSTERS_SLAIN_4,
    );
    leaveBest(
      filtered,
      B.GOLD_COLLECTED_1,
      B.GOLD_COLLECTED_2,
      B.GOLD_COLLECTED_3,
      B.GOLD_COLLECTED_4,
    );
    leaveBest(filtered, B.BOSS_SLAIN_1, B.BOSS_SLAIN_2, B.BOSS_SLAIN_3, B.BOSS_SLAIN_4);
    leaveBest(filtered, B.LEVEL_REACHED_1, B.LEVEL_REACHED_2, B.LEVEL_REACHED_3, B.LEVEL_REACHED_4);
    leaveBest(
      filtered,
      B.STRENGTH_ATTAINED_1,
      B.STRENGTH_ATTAINED_2,
      B.STRENGTH_ATTAINED_3,
      B.STRENGTH_ATTAINED_4,
    );
    leaveBest(filtered, B.FOOD_EATEN_1, B.FOOD_EATEN_2, B.FOOD_EATEN_3, B.FOOD_EATEN_4);
    leaveBest(filtered, B.ITEM_LEVEL_1, B.ITEM_LEVEL_2, B.ITEM_LEVEL_3, B.ITEM_LEVEL_4);
    leaveBest(
      filtered,
      B.POTIONS_COOKED_1,
      B.POTIONS_COOKED_2,
      B.POTIONS_COOKED_3,
      B.POTIONS_COOKED_4,
    );
    leaveBest(filtered, B.BOSS_SLAIN_1_ALL_CLASSES, B.BOSS_SLAIN_3_ALL_SUBCLASSES);
    leaveBest(filtered, B.DEATH_FROM_FIRE, B.YASD);
    leaveBest(filtered, B.DEATH_FROM_GAS, B.YASD);
    leaveBest(filtered, B.DEATH_FROM_HUNGER, B.YASD);
    leaveBest(filtered, B.DEATH_FROM_POISON, B.YASD);
    leaveBest(filtered, B.ALL_POTIONS_IDENTIFIED, B.ALL_ITEMS_IDENTIFIED);
    leaveBest(filtered, B.ALL_SCROLLS_IDENTIFIED, B.ALL_ITEMS_IDENTIFIED);
    leaveBest(filtered, B.ALL_RINGS_IDENTIFIED, B.ALL_ITEMS_IDENTIFIED);
    leaveBest(filtered, B.ALL_WANDS_IDENTIFIED, B.ALL_ITEMS_IDENTIFIED);
    leaveBest(filtered, B.VICTORY, B.VICTORY_ALL_CLASSES);
    leaveBest(filtered, B.VICTORY, B.HAPPY_END);
    leaveBest(filtered, B.VICTORY, B.CHAMPION);
    leaveBest(filtered, B.GAMES_PLAYED_1, B.GAMES_PLAYED_2, B.GAMES_PLAYED_3, B.GAMES_PLAYED_4);

    return [...filtered].toSorted((a, b) => values.indexOf(a) - values.indexOf(b));
  }
}
