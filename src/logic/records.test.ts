// 覆盖：[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Journal)、[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#Bones)、[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Rankings)、[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#GamesInProgress)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Bones } from '@logic/Bones';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GamesInProgress } from '@logic/GamesInProgress';
import { Gold } from '@logic/items/Gold';
import { Ring } from '@logic/items/rings/Ring';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Journal, JournalFeature, JournalRecord } from '@logic/Journal';
import { files } from '@logic/outside';
import { Rankings, RankingsRecord } from '@logic/Rankings';
import { registerAll, storedClasses } from '@logic/register-all';
import { Statistics } from '@logic/Statistics';
import { newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { pick, useRolls } from '@logic/testing/rolls';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  registerStored(storedClasses());
  Journal.reset();
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('日志', () => {
  test('同一层同一种只记一次，只去掉当前层的', () => {
    Dungeon.depth = 2;
    Journal.add(JournalFeature.GARDEN);
    Journal.add(JournalFeature.GARDEN);
    Dungeon.depth = 3;
    Journal.add(JournalFeature.GARDEN);
    Journal.add(JournalFeature.ALCHEMY);
    Journal.remove(JournalFeature.GARDEN);
    Journal.remove(JournalFeature.TROLL);
    expect(Journal.records.map((r) => [r.feature, r.depth])).toEqual([
      ['GARDEN', 2],
      ['ALCHEMY', 3],
    ]);
  });

  test('存了再读，层数大的排前面', () => {
    Dungeon.depth = 1;
    Journal.add(JournalFeature.IMP);
    Dungeon.depth = 9;
    Journal.add(JournalFeature.GHOST);
    const bundle = files.newBundle();
    Journal.storeInBundle(bundle);
    files.write('j', bundle);
    Journal.reset();
    Journal.restoreFromBundle(present(files.read('j'), '文件'));
    expect(Journal.records.toSorted((a, b) => a.compareTo(b)).map((r) => r.feature)).toEqual([
      'GHOST',
      'IMP',
    ]);
  });

  test('读不出来和不是记录的项跳过，其余照常读进来', () => {
    Dungeon.depth = 4;
    const broken = new JournalRecord();
    Reflect.set(broken, 'feature', 'NOTHING');
    const bundle = files.newBundle();
    bundle.put('journal', [broken, new Gold(), new JournalRecord(JournalFeature.IMP, 2)]);
    files.write('j', bundle);
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    Journal.restoreFromBundle(present(files.read('j'), '文件'));
    expect(Journal.records.map((r) => [r.feature, r.depth])).toEqual([['IMP', 2]]);
    expect(error).toHaveBeenCalledTimes(2);
  });

  test('漏登记类编号的错误照常抛出', () => {
    const bundle = files.newBundle();
    bundle.put('journal', [new JournalRecord()]);
    vi.spyOn(JournalRecord.prototype, 'restoreFromBundle').mockImplementation(() => {
      throw new NotRegisteredError('漏登记');
    });
    expect(() => {
      Journal.restoreFromBundle(bundle);
    }).toThrow(NotRegisteredError);
  });
});

describe('遗骨', () => {
  test('同一次打开页面里给出的是从文件恢复的新对象', () => {
    const dagger = new Dagger();
    world.hero.belongings.weapon = dagger;
    Dungeon.depth = 4;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    const found = present(Bones.get(), '遗骨');
    expect(found).toBeInstanceOf(Dagger);
    expect(found).not.toBe(dagger);
  });

  test('读过文件但没捡到，换了英雄以后重新恢复', () => {
    world.hero.belongings.weapon = new Dagger();
    Dungeon.depth = 4;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    Dungeon.depth = 3;
    const read = vi.spyOn(files, 'read');
    expect(Bones.get()).toBeNull();
    expect(Bones.get()).toBeNull();
    expect(read).toHaveBeenCalledTimes(1);
    Dungeon.hero = new Hero();
    expect(Bones.get()).toBeNull();
    expect(read).toHaveBeenCalledTimes(2);
  });

  test('没有文件时得到 null', () => {
    expect(Bones.get()).toBeNull();
  });

  test('装备留下以后只在那一层取一次，加上诅咒并降级', () => {
    const dagger = new Dagger();
    dagger.upgradeBy(5);
    dagger.identify();
    world.hero.belongings.weapon = dagger;
    Dungeon.depth = 4;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    Dungeon.depth = 3;
    expect(Bones.get()).toBeNull();
    Dungeon.depth = 4;
    const found = present(Bones.get(), '遗骨');
    expect([found.cursed, found.cursedKnown, found.levelKnown, found.level()]).toEqual([
      true,
      true,
      false,
      2,
    ]);
    expect(Bones.get()).toBeNull();
    expect(files.read('bones.dat')).toBeNull();
  });

  // 宝石每局重新分配，遗骨里的戒指要换成这一局的样子。
  test('遗骨里的戒指按这一局重新取外观', () => {
    world.hero.belongings.ring1 = new RingOfAccuracy();
    Dungeon.depth = 4;
    useRolls(world.view, [pick(2, 4)]);
    Bones.leave();
    const syncGem = vi.spyOn(Ring.prototype, 'syncGem');
    const found = present(Bones.get(), '遗骨');
    expect(found).toBeInstanceOf(RingOfAccuracy);
    // 恢复时构造函数调用一次，取出时再调用一次。
    expect(syncGem.mock.contexts.filter((ring) => ring === found)).toHaveLength(2);
  });

  test('那一格空着时给的金币在 1 到身上金币数之间', () => {
    Dungeon.gold = 100;
    useRolls(world.view, [pick(2, 4), pick(0, 100)]);
    Bones.leave();
    expect(present(Bones.get(), '遗骨').quantity()).toBe(1);
    useRolls(world.view, [pick(2, 4), pick(99, 100)]);
    Bones.leave();
    Dungeon.hero = new Hero();
    expect(present(Bones.get(), '遗骨').quantity()).toBe(100);
    Dungeon.gold = 1;
    const rolls = useRolls(world.view, [pick(2, 4), 0.5]);
    Bones.leave();
    expect(rolls.rest()).toEqual([]);
  });

  test('读过一次以后又留下遗骨，取到的是新的那份', () => {
    world.hero.belongings.weapon = new Dagger();
    Dungeon.depth = 4;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    Dungeon.depth = 3;
    expect(Bones.get()).toBeNull();
    Dungeon.depth = 5;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    expect(Bones.get()).toBeInstanceOf(Dagger);
  });

  test('第 1 层取走以后，同一层再取也没有了', () => {
    world.hero.belongings.weapon = new Dagger();
    Dungeon.depth = 1;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    expect(Bones.get()).toBeInstanceOf(Dagger);
    expect(Bones.get()).toBeNull();
  });

  // 原版把等级降到 (层数 - 1) * 3 / 5 + 1，并且让人知道它有诅咒。第 6 层是 4。
  test('没鉴定的装备取出来降到这一层的等级，看得出诅咒', () => {
    const dagger = new Dagger();
    dagger.upgradeBy(5);
    world.hero.belongings.weapon = dagger;
    Dungeon.depth = 6;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    const found = present(Bones.get(), '遗骨');
    expect([found.level(), found.cursed, found.cursedKnown]).toEqual([4, true, true]);
  });

  // 没升过级的装备恢复时不经过升级，看得出诅咒全靠取出时设置。
  test('0 级的装备取出来也看得出诅咒', () => {
    world.hero.belongings.weapon = new Dagger();
    Dungeon.depth = 1;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    expect(present(Bones.get(), '遗骨').cursedKnown).toBe(true);
  });

  test('那一格空着时给金币，没有金币给 1 个且不再取随机数', () => {
    Dungeon.gold = 0;
    const rolls = useRolls(world.view, [pick(2, 4)]);
    Bones.leave();
    expect(rolls.rest()).toEqual([]);
    const found = present(Bones.get(), '遗骨');
    expect(found).toBeInstanceOf(Gold);
    expect([found.quantity(), found.cursed]).toEqual([1, false]);
  });

  test('有金币时数量在 1 到全部之间', () => {
    Dungeon.gold = 10;
    useRolls(world.view, [pick(3, 4), pick(9, 10)]);
    Bones.leave();
    expect(present(Bones.get(), '遗骨').quantity()).toBe(10);
  });
});

describe('排行榜', () => {
  function submit(gold: number, win = false): void {
    Statistics.goldCollected = gold;
    Rankings.submit(win);
  }

  beforeEach(() => {
    vi.spyOn(DungeonSaves, 'saveGame').mockImplementation(() => {});
    world.hero.lvl = 1;
    Statistics.deepestFloor = 1;
  });

  test('按分数排，胜利翻倍，局数累加', () => {
    submit(5);
    submit(100);
    submit(5, true);
    expect(Rankings.records.map((r) => r.score)).toEqual([210, 200, 105]);
    expect([Rankings.lastRecord, Rankings.totalNumber, Rankings.wonNumber]).toEqual([0, 3, 1]);
  });

  test('整个文件读不出来时另存一份，再从空的开始', () => {
    const read = files.read.bind(files);
    vi.spyOn(files, 'read').mockImplementation((name) => {
      if (name === Rankings.RANKINGS_FILE) {
        throw new Error('内容坏了');
      }
      return read(name);
    });
    const setAside = vi.spyOn(files, 'setAside').mockImplementation(() => {});
    Rankings.load();
    expect(setAside).toHaveBeenCalledWith(Rankings.RANKINGS_FILE);
    expect(Rankings.records).toEqual([]);
  });

  // 分数依次是 40、30、20、10 的榜，broken 里的位置读不出来，最近一局在第 latest 条。
  function writeBroken(broken: readonly number[], latest: number): void {
    const records = [40, 30, 20, 10].map((score, index) => {
      const record = new RankingsRecord();
      record.score = score;
      if (broken.includes(index)) {
        Reflect.set(record, 'heroClass', 'NOBODY');
      }
      return record;
    });
    const bundle = files.newBundle();
    bundle.put('records', records);
    bundle.put('latest', latest);
    bundle.put('total', 9);
    bundle.put('won', 2);
    files.write(Rankings.RANKINGS_FILE, bundle);
  }

  const storedCount = (name: string) => files.read(name)?.getCollection('records').length;

  test.each([
    ['坏的在最近一局前面', [0], 2, [30, 20, 10], 1],
    ['坏的在最近一局后面', [3], 1, [40, 30, 20], 1],
    ['坏的正是最近一局', [1], 1, [40, 20, 10], -1],
    ['多条坏', [0, 1, 3], 2, [20], 0],
    ['全部坏', [0, 1, 2, 3], 2, [], -1],
  ])('记录读不出来时跳过：%s', (_name, broken, latest, scores, expected) => {
    writeBroken(broken, latest);
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const setAside = vi.spyOn(files, 'setAside');
    Rankings.load();
    expect(Rankings.records.map((r) => r.score)).toEqual(scores);
    expect([Rankings.lastRecord, Rankings.totalNumber, Rankings.wonNumber]).toEqual([
      expected,
      9,
      2,
    ]);
    expect(storedCount(Rankings.RANKINGS_FILE)).toBe(scores.length);
    expect(storedCount(`${Rankings.RANKINGS_FILE}.bad`)).toBe(4);

    Rankings.recordsOrNull = null;
    Rankings.load();
    expect(Rankings.lastRecord).toBe(expected);
    expect(setAside).toHaveBeenCalledTimes(1);
    expect(error).toHaveBeenCalledTimes(1);
  });

  test('有坏记录时照样能提交，好记录、新记录和另存的文件都在', () => {
    writeBroken([1], 1);
    Badges.loadGlobal();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    submit(5);
    expect(Rankings.records.map((r) => r.score)).toEqual([105, 40, 20, 10]);
    expect([Rankings.lastRecord, Rankings.totalNumber]).toEqual([0, 10]);
    expect(storedCount(Rankings.RANKINGS_FILE)).toBe(4);
    expect(storedCount(`${Rankings.RANKINGS_FILE}.bad`)).toBe(4);
  });

  test('不是记录的项也跳过', () => {
    const bundle = files.newBundle();
    bundle.put('records', [new Gold(), new RankingsRecord()]);
    files.write(Rankings.RANKINGS_FILE, bundle);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    Rankings.load();
    expect(Rankings.records).toHaveLength(1);
  });

  test('超过上限时新的一局总留下', () => {
    for (let i = 6; i > 0; i -= 1) {
      submit(i * 10);
    }
    submit(0);
    expect(Rankings.records.map((r) => r.score)).toEqual([160, 150, 140, 130, 120, 100]);
    expect(Rankings.lastRecord).toBe(5);
    submit(1000);
    expect(Rankings.records.map((r) => r.score)).toEqual([1100, 160, 150, 140, 130, 120]);
    expect(Rankings.lastRecord).toBe(0);
  });

  test('读回来一样；死因没登记过时是空字符串', () => {
    Reflect.set(Dungeon, 'resultDescription', null);
    submit(7);
    Rankings.recordsOrNull = null;
    Rankings.totalNumber = 0;
    Rankings.load();
    expect(Rankings.totalNumber).toBe(1);
    expect(Rankings.records.map((r) => [r.info, r.score, r.heroClass])).toEqual([
      ['', 107, world.hero.heroClass],
    ]);
  });
});

describe('进行中的游戏', () => {
  test('读不到是 null 并记住；知道没有和不知道不同', () => {
    const read = vi.spyOn(DungeonSaves, 'gameBundle');
    expect(GamesInProgress.check(HeroClass.MAGE)).toBeNull();
    expect(GamesInProgress.check(HeroClass.MAGE)).toBeNull();
    expect(read).toHaveBeenCalledTimes(1);
    GamesInProgress.setUnknown(HeroClass.MAGE);
    GamesInProgress.check(HeroClass.MAGE);
    expect(read).toHaveBeenCalledTimes(2);
    GamesInProgress.delete(HeroClass.MAGE);
    expect(GamesInProgress.check(HeroClass.MAGE)).toBeNull();
    expect(read).toHaveBeenCalledTimes(2);
  });

  test('存过以后直接给摘要', () => {
    GamesInProgress.set(HeroClass.ROGUE, 7, 8, true);
    expect(GamesInProgress.check(HeroClass.ROGUE)).toEqual({
      depth: 7,
      level: 8,
      challenges: true,
    });
  });
});

describe('遗骨文件', () => {
  test('取过一次没有以后又留下遗骨，同一个英雄当场能取到', () => {
    world.hero.belongings.weapon = new Dagger();
    Dungeon.depth = 4;
    expect(Bones.get()).toBeNull();
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    expect(Bones.get()).toBeInstanceOf(Dagger);
  });

  test('里面不是物品时报错', () => {
    const bundle = files.newBundle();
    bundle.put('level', 1);
    bundle.put('item', new Hunger());
    files.write('bones.dat', bundle);
    expect(() => Bones.get()).toThrow('不是物品');
  });

  test('等级没超过上限的装备耐久保持原样', () => {
    const dagger = new Dagger();
    dagger.upgradeBy(4);
    dagger.use();
    dagger.use();
    world.hero.belongings.weapon = dagger;
    Dungeon.depth = 6;
    useRolls(world.view, [pick(0, 4)]);
    Bones.leave();
    expect(present(Bones.get(), '遗骨').durability()).toBe(dagger.durability());
  });
});
