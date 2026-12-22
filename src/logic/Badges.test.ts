// 覆盖：[Badges.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Badges.java#reset,loadGlobal,saveGlobal,loadLocal,saveLocal,displayBadge,isUnlocked,filtered,leaveBest,validateBossSlain,validateRare,validateVictory,validateAllBagsBought,validateYASD,validateGamesPlayed)。

/* oxlint-disable typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions, eslint-js/no-restricted-syntax -- 这个文件用只带所需成员的假对象代替英雄、物品、关卡，类型上只能强转。 */
import type { Hero } from '@logic/actors/hero/Hero';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Item } from '@logic/items/Item';
import { beforeEach, describe, expect, test } from 'vitest';
import { Badge } from '@content/Badge';
import { Badges } from './Badges';
import { fillClasses } from './classes';
import { Dungeon } from './Dungeon';
import { GLog } from './GLog';
import { files } from './outside';
import { Statistics } from './Statistics';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

class SeedPouch {}
class ScrollHolder {}
class WandHolster {}
class Albino {}
class Bandit {}
class Shielded {}
class Senior {}
class Acidic {}

let potionsKnown: boolean;
let scrollsKnown: boolean;
let ringsKnown: boolean;
let wandsKnown: boolean;
let hagglerKnown: boolean;
let thornsKnown: boolean;
let games: number;
let view: FakeView;
let log: string[];

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  potionsKnown = scrollsKnown = ringsKnown = wandsKnown = false;
  hagglerKnown = thornsKnown = false;
  games = 0;
  log = [];
  GLog.update.add({
    onSignal: (message) => {
      log.push(message.text);
    },
  });
  const fakes = {
    SeedPouch,
    ScrollHolder,
    WandHolster,
    Albino,
    Bandit,
    Shielded,
    Senior,
    Acidic,
    Potion: { allKnown: () => potionsKnown },
    Scroll: { allKnown: () => scrollsKnown },
    Ring: { allKnown: () => ringsKnown },
    Wand: { allKnown: () => wandsKnown },
    RingOfHaggler: class {
      isKnown(): boolean {
        return hagglerKnown;
      }
    },
    RingOfThorns: class {
      isKnown(): boolean {
        return thornsKnown;
      }
    },
    Rankings: {
      get totalNumber() {
        return games;
      },
    },
  };
  fillClasses(fakes as unknown as Parameters<typeof fillClasses>[0]);
  Badges.loadGlobal();
});

function setHero(fields: Partial<Record<keyof Hero, unknown>>): void {
  Dungeon.hero = {
    heroClass: 'WARRIOR',
    subClass: 'NONE',
    lvl: 1,
    STRValue: 10,
    isAlive: () => true,
    ...fields,
  } as unknown as Hero;
}

function local(): Badge[] {
  const bundle = files.newBundle();
  Badges.saveLocal(bundle);
  return (bundle.getStringArray('badges') ?? []) as Badge[];
}

function unlocked(): Badge[] {
  return Badge.values.filter((badge) => Badges.isUnlocked(badge));
}

// 清掉这一局的记录，保留全部局的。
function newRun(): void {
  Badges.reset();
}

describe('分级的徽章', () => {
  const tables: readonly [
    name: string,
    thresholds: readonly number[],
    prefix: string,
    run: (value: number) => void,
  ][] = [
    [
      '杀怪',
      [10, 50, 150, 250],
      'MONSTERS_SLAIN',
      (value) => {
        Statistics.enemiesSlain = value;
        Badges.validateMonstersSlain();
      },
    ],
    [
      '金币',
      [100, 500, 2500, 7500],
      'GOLD_COLLECTED',
      (value) => {
        Statistics.goldCollected = value;
        Badges.validateGoldCollected();
      },
    ],
    [
      '等级',
      [6, 12, 18, 24],
      'LEVEL_REACHED',
      (value) => {
        setHero({ lvl: value });
        Badges.validateLevelReached();
      },
    ],
    [
      '力量',
      [13, 15, 17, 19],
      'STRENGTH_ATTAINED',
      (value) => {
        setHero({ STRValue: value });
        Badges.validateStrengthAttained();
      },
    ],
    [
      '食物',
      [10, 20, 30, 40],
      'FOOD_EATEN',
      (value) => {
        Statistics.foodEaten = value;
        Badges.validateFoodEaten();
      },
    ],
    [
      '炼药',
      [3, 6, 9, 12],
      'POTIONS_COOKED',
      (value) => {
        Statistics.potionsCooked = value;
        Badges.validatePotionsCooked();
      },
    ],
    [
      '物品等级',
      [3, 6, 9, 12],
      'ITEM_LEVEL',
      (value) => {
        Badges.validateItemLevelAquired({
          levelKnown: true,
          level: () => value,
        } as unknown as Item);
      },
    ],
  ];

  test.each(tables)('%s：每一级的门槛', (_name, thresholds, prefix, run) => {
    thresholds.forEach((threshold, index) => {
      newRun();
      const reached = thresholds.slice(0, index).map((_, i) => `${prefix}_${i + 1}`);
      run(threshold - 1);
      expect(local()).toEqual(reached);
      newRun();
      run(threshold);
      expect(local()).toEqual([...reached, `${prefix}_${index + 1}`]);
    });
  });

  test('一次跨过几级，都进这一局，只有最高的进全部局', () => {
    Statistics.goldCollected = 600;
    Badges.validateGoldCollected();
    expect(local()).toEqual(['GOLD_COLLECTED_1', 'GOLD_COLLECTED_2']);
    expect(unlocked()).toEqual(['GOLD_COLLECTED_2']);
    expect(view.events).toEqual([{ kind: 'badge', badge: 'GOLD_COLLECTED_2' }]);
    Badges.validateGoldCollected();
    expect(log).toHaveLength(1);
  });

  test('等级不明的物品不算', () => {
    Badges.validateItemLevelAquired({ levelKnown: false, level: () => 12 } as unknown as Item);
    expect(local()).toEqual([]);
  });
});

describe('单项的徽章', () => {
  test('食人鱼、夜间猎人、连击、不杀怪、戒指、死神', () => {
    Statistics.piranhasKilled = 5;
    Statistics.nightHunt = 14;
    Badges.validatePiranhasKilled();
    Badges.validateNightHunter();
    Badges.validateMasteryCombo(6);
    Badges.validateMasteryCombo(8);
    Badges.validateNoKilling();
    Badges.validateRingOfHaggler();
    Badges.validateRingOfThorns();
    expect(local()).toEqual([]);

    Statistics.piranhasKilled = 6;
    Statistics.nightHunt = 15;
    Statistics.completedWithNoKilling = true;
    hagglerKnown = thornsKnown = true;
    Badges.validatePiranhasKilled();
    Badges.validateNightHunter();
    Badges.validateMasteryCombo(7);
    Badges.validateNoKilling();
    Badges.validateRingOfHaggler();
    Badges.validateRingOfThorns();
    Badges.validateGrimWeapon();
    expect(local()).toEqual([
      'PIRANHAS',
      'NIGHT_HUNTER',
      'MASTERY_COMBO',
      'NO_MONSTERS_SLAIN',
      'RING_OF_HAGGLER',
      'RING_OF_THORNS',
      'GRIM_WEAPON',
    ]);
    Badges.validateGrimWeapon();
    expect(log).toHaveLength(7);
  });

  test('这一局里没有、以前得过的，提示再次获得；跨局累计的不提示', () => {
    Badges.validateGrimWeapon();
    Badges.validateChampion();
    newRun();
    log.length = 0;
    Badges.validateGrimWeapon();
    Badges.validateChampion();
    expect(log).toEqual(['Badge endorsed: Monster killed by a Grim weapon']);
    expect(local()).toEqual(['GRIM_WEAPON']);
  });

  test('结局和挑战不进这一局', () => {
    Badges.validateHappyEnd();
    Badges.validateChampion();
    expect(local()).toEqual([]);
    expect(unlocked()).toEqual(['HAPPY_END', 'CHAMPION']);
  });

  test.each([
    [9, []],
    [10, ['GAMES_PLAYED_1']],
    [100, ['GAMES_PLAYED_2']],
    [500, ['GAMES_PLAYED_3']],
    [2000, ['GAMES_PLAYED_4']],
  ])('玩过 %i 局', (total, expected) => {
    games = total;
    Badges.validateGamesPlayed();
    expect(unlocked()).toEqual(expected);
    expect(local()).toEqual([]);
  });
});

describe('认全物品', () => {
  test('四类都认全以后给累计徽章', () => {
    setHero({});
    potionsKnown = scrollsKnown = ringsKnown = true;
    Badges.validateAllPotionsIdentified();
    Badges.validateAllScrollsIdentified();
    Badges.validateAllRingsIdentified();
    Badges.validateAllWandsIdentified();
    expect(Badges.isUnlocked(Badge.ALL_ITEMS_IDENTIFIED)).toBe(false);
    wandsKnown = true;
    Badges.validateAllWandsIdentified();
    expect(Badges.isUnlocked(Badge.ALL_ITEMS_IDENTIFIED)).toBe(true);
    expect(local()).not.toContain('ALL_ITEMS_IDENTIFIED');
  });

  test('没有英雄或者英雄死了不算', () => {
    potionsKnown = true;
    Badges.validateAllPotionsIdentified();
    setHero({ isAlive: () => false });
    Badges.validateAllPotionsIdentified();
    expect(local()).toEqual([]);
  });
});

test('三种袋子都买过才给买全，认不得的东西不记', () => {
  Badges.validateAllBagsBought({} as Item);
  Badges.validateAllBagsBought(new SeedPouch() as unknown as Item);
  Badges.validateAllBagsBought(new ScrollHolder() as unknown as Item);
  expect(local()).toEqual(['BAG_BOUGHT_SEED_POUCH', 'BAG_BOUGHT_SCROLL_HOLDER']);
  expect(unlocked()).toEqual([]);
  Badges.validateAllBagsBought(new WandHolster() as unknown as Item);
  expect(local()).toContain('ALL_BAGS_BOUGHT');
  expect(unlocked()).toEqual(['ALL_BAGS_BOUGHT']);
});

test('六种死法，前四种凑齐给累计徽章', () => {
  Badges.validateDeathFromFire();
  Badges.validateDeathFromPoison();
  Badges.validateDeathFromGas();
  Badges.validateDeathFromGlyph();
  Badges.validateDeathFromFalling();
  expect(local()).toEqual([
    'DEATH_FROM_FIRE',
    'DEATH_FROM_POISON',
    'DEATH_FROM_GAS',
    'DEATH_FROM_GLYPH',
    'DEATH_FROM_FALLING',
  ]);
  Badges.validateDeathFromHunger();
  expect(Badges.isUnlocked(Badge.YASD)).toBe(true);
  expect(local()).toContain('YASD');
});

describe('首领', () => {
  test.each([
    [5, 'BOSS_SLAIN_1'],
    [10, 'BOSS_SLAIN_2'],
    [20, 'BOSS_SLAIN_4'],
  ])('第 %i 层', (depth, badge) => {
    setHero({});
    Dungeon.depth = depth;
    Badges.validateBossSlain();
    expect(local()).toContain(badge);
    expect(Badges.isUnlocked(badge as Badge)).toBe(true);
  });

  test('别的层什么也不做', () => {
    setHero({});
    Dungeon.depth = 25;
    Badges.validateBossSlain();
    expect(local()).toEqual([]);
  });

  test('四个职业都打过第一个首领', () => {
    Dungeon.depth = 5;
    for (const heroClass of ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS']) {
      expect(Badges.isUnlocked(Badge.BOSS_SLAIN_1_ALL_CLASSES)).toBe(false);
      newRun();
      setHero({ heroClass });
      Badges.validateBossSlain();
      expect(local()).toEqual(['BOSS_SLAIN_1', `BOSS_SLAIN_1_${heroClass}`]);
    }
    expect(Badges.isUnlocked(Badge.BOSS_SLAIN_1_ALL_CLASSES)).toBe(true);
  });

  test('第三个首领按专精记，没有专精只记首领', () => {
    Dungeon.depth = 15;
    setHero({});
    Badges.validateBossSlain();
    expect(local()).toEqual(['BOSS_SLAIN_3']);
    const subClasses = [
      'GLADIATOR',
      'BERSERKER',
      'WARLOCK',
      'BATTLEMAGE',
      'FREERUNNER',
      'ASSASSIN',
      'SNIPER',
      'WARDEN',
    ];
    for (const subClass of subClasses) {
      expect(Badges.isUnlocked(Badge.BOSS_SLAIN_3_ALL_SUBCLASSES)).toBe(false);
      newRun();
      setHero({ subClass });
      Badges.validateBossSlain();
      expect(local()).toEqual(['BOSS_SLAIN_3', `BOSS_SLAIN_3_${subClass}`]);
    }
    expect(Badges.isUnlocked(Badge.BOSS_SLAIN_3_ALL_SUBCLASSES)).toBe(true);
  });
});

test('精通只进全部局，不提示', () => {
  for (const heroClass of ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS']) {
    setHero({ heroClass });
    Badges.validateMastery();
    expect(Badges.isUnlocked(`MASTERY_${heroClass}` as Badge)).toBe(true);
  }
  expect(local()).toEqual([]);
  expect(log).toEqual([]);
});

test('胜利按职业记，四个职业都有给累计徽章', () => {
  for (const heroClass of ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS']) {
    expect(Badges.isUnlocked(Badge.VICTORY_ALL_CLASSES)).toBe(false);
    newRun();
    setHero({ heroClass });
    Badges.validateVictory();
    expect(local()).toEqual([`VICTORY_${heroClass}`]);
  }
  expect(Badges.isUnlocked(Badge.VICTORY)).toBe(true);
  expect(Badges.isUnlocked(Badge.VICTORY_ALL_CLASSES)).toBe(true);
});

test('五种稀有怪物凑齐给累计徽章，别的怪物抛错', () => {
  for (const Rare of [Albino, Bandit, Shielded, Senior, Acidic]) {
    expect(Badges.isUnlocked(Badge.RARE)).toBe(false);
    Badges.validateRare(new Rare() as unknown as Mob);
  }
  expect(Badges.isUnlocked(Badge.RARE)).toBe(true);
  expect(local()).toEqual([]);
  expect(() => {
    Badges.validateRare({} as Mob);
  }).toThrow('稀有怪物');
});

describe('两个集合的存取', () => {
  test('改过才写文件，读回来一样', () => {
    Badges.saveGlobal();
    expect(files.read('badges.dat')).toBeNull();
    Badges.validateGrimWeapon();
    Badges.saveGlobal();
    expect(files.read('badges.dat')?.getStringArray('badges')).toEqual(['GRIM_WEAPON']);
    files.delete('badges.dat');
    Badges.saveGlobal();
    expect(files.read('badges.dat')).toBeNull();
  });

  test('读过以后不再读文件', () => {
    const bundle = files.newBundle();
    bundle.put('badges', ['PIRANHAS']);
    files.write('badges.dat', bundle);
    Badges.loadGlobal();
    expect(unlocked()).toEqual([]);
  });

  test('读文件时不认识的名字跳过', () => {
    resetLogic({ seed: 1, output: view });
    const bundle = files.newBundle();
    bundle.put('badges', ['PIRANHAS', 'NOPE']);
    files.write('badges.dat', bundle);
    Badges.loadGlobal();
    expect(unlocked()).toEqual(['PIRANHAS']);
  });

  test('这一局的读回来，开新局清空', () => {
    const bundle = files.newBundle();
    bundle.put('badges', ['PIRANHAS']);
    Badges.loadLocal(bundle);
    expect(local()).toEqual(['PIRANHAS']);
    Badges.reset();
    expect(local()).toEqual([]);
  });

  test('没读过全部局的就查询会抛错', () => {
    resetLogic({ seed: 1, output: view });
    expect(() => Badges.isUnlocked(Badge.PIRANHAS)).toThrow('loadGlobal');
  });
});

describe('要显示的列表', () => {
  function filtered(badges: readonly Badge[], global: boolean): Badge[] {
    const bundle = files.newBundle();
    bundle.put('badges', [...badges]);
    if (global) {
      resetLogic({ seed: 1, output: view });
      files.write('badges.dat', bundle);
      Badges.loadGlobal();
    } else {
      Badges.loadLocal(bundle);
    }
    return Badges.filtered(global);
  }

  test('不显示没有图标的，这一局的列表不含累计的', () => {
    const all: Badge[] = ['CHAMPION', 'MASTERY_MAGE', 'PIRANHAS'];
    expect(filtered(all, true)).toEqual(['PIRANHAS', 'CHAMPION']);
    expect(filtered(all, false)).toEqual(['PIRANHAS']);
  });

  const series: readonly (readonly Badge[])[] = [
    ['MONSTERS_SLAIN_1', 'MONSTERS_SLAIN_2', 'MONSTERS_SLAIN_3', 'MONSTERS_SLAIN_4'],
    ['GOLD_COLLECTED_1', 'GOLD_COLLECTED_2', 'GOLD_COLLECTED_3', 'GOLD_COLLECTED_4'],
    ['BOSS_SLAIN_1', 'BOSS_SLAIN_2', 'BOSS_SLAIN_3', 'BOSS_SLAIN_4'],
    ['LEVEL_REACHED_1', 'LEVEL_REACHED_2', 'LEVEL_REACHED_3', 'LEVEL_REACHED_4'],
    ['STRENGTH_ATTAINED_1', 'STRENGTH_ATTAINED_2', 'STRENGTH_ATTAINED_3', 'STRENGTH_ATTAINED_4'],
    ['FOOD_EATEN_1', 'FOOD_EATEN_2', 'FOOD_EATEN_3', 'FOOD_EATEN_4'],
    ['ITEM_LEVEL_1', 'ITEM_LEVEL_2', 'ITEM_LEVEL_3', 'ITEM_LEVEL_4'],
    ['POTIONS_COOKED_1', 'POTIONS_COOKED_2', 'POTIONS_COOKED_3', 'POTIONS_COOKED_4'],
    ['GAMES_PLAYED_1', 'GAMES_PLAYED_2', 'GAMES_PLAYED_3', 'GAMES_PLAYED_4'],
    ['BOSS_SLAIN_1_ALL_CLASSES', 'BOSS_SLAIN_3_ALL_SUBCLASSES'],
    ['DEATH_FROM_FIRE', 'YASD'],
    ['DEATH_FROM_GAS', 'YASD'],
    ['DEATH_FROM_HUNGER', 'YASD'],
    ['DEATH_FROM_POISON', 'YASD'],
    ['ALL_POTIONS_IDENTIFIED', 'ALL_ITEMS_IDENTIFIED'],
    ['ALL_SCROLLS_IDENTIFIED', 'ALL_ITEMS_IDENTIFIED'],
    ['ALL_RINGS_IDENTIFIED', 'ALL_ITEMS_IDENTIFIED'],
    ['ALL_WANDS_IDENTIFIED', 'ALL_ITEMS_IDENTIFIED'],
    ['VICTORY', 'VICTORY_ALL_CLASSES'],
    ['VICTORY', 'HAPPY_END'],
    ['VICTORY', 'CHAMPION'],
  ];

  test.each(series)('%s 这一组只留最好的', (...group) => {
    const best = group.at(-1) as Badge;
    expect(filtered(group, true)).toEqual([best]);
    expect(filtered(group.slice(0, 1), true)).toEqual(group.slice(0, 1));
    expect(filtered([group[0] as Badge, best], true)).toEqual([best]);
  });
});
