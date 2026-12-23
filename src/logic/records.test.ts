// 覆盖：[Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Journal)、[Bones.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Bones.java#Bones)、[Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Rankings)、[GamesInProgress.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/GamesInProgress.java#GamesInProgress)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GamesInProgress } from '@logic/GamesInProgress';
import { Gold } from '@logic/items/Gold';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Journal, JournalFeature } from '@logic/Journal';
import { files } from '@logic/outside';
import { Rankings } from '@logic/Rankings';
import { registerAll, storedClasses } from '@logic/register-all';
import { Statistics } from '@logic/Statistics';
import { newItemWorld } from '@logic/testing/item-world';
import { registerStored } from '@logic/testing/register-stored';
import { pick, useRolls } from '@logic/testing/rolls';
import { present } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

let world: ItemWorld;
beforeEach(() => {
  world = newItemWorld();
  registerAll();
  registerStored(storedClasses());
  Journal.reset();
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
