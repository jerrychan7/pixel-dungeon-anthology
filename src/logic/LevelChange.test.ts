// 覆盖：[InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,fall,ascend,returnTo,restore,resurrect)、[GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create,pause,handleCell,cancel)、[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init,newLevel,resetLevel,switchLevel,saveGame,saveLevel,saveAll,loadGame,loadLevel,deleteGame,gameBundle,preview) 和 [WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#StatsTab,ItemsTab,getQuickslot)。
// 全部单元接起来测，因为换层和存读档要用到真的关卡、英雄和物品。

import type { GameEvent } from './GameEvent';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Actor } from './actors/Actor';
import { Cripple } from './actors/buffs/Cripple';
import { Light } from './actors/buffs/Light';
import { Badges } from './Badges';
import { Dungeon } from './Dungeon';
import { DungeonSaves } from './DungeonSaves';
import { DungeonSetup } from './DungeonSetup';
import { GameInput } from './GameInput';
import { GamesInProgress } from './GamesInProgress';
import { GLog } from './GLog';
import { itemOf } from './item-refs';
import { Ankh } from './items/Ankh';
import { Gold } from './items/Gold';
import { PotionOfHealing } from './items/potions/PotionOfHealing';
import { leaveByFall, leaveByReturning, leaveLevel, leaveToAmulet } from './leaving';
import { Level } from './levels/Level';
import { LevelGrid } from './levels/LevelGrid';
import { RegularLevel } from './levels/RegularLevel';
import { files } from './outside';
import { ask, questionOf } from './questions';
import { QuickSlot } from './QuickSlot';
import { Rankings } from './Rankings';
import { Statistics } from './Statistics';
import { Play } from './testing/play';

let play: Play;
let log: string[];

beforeEach(() => {
  vi.restoreAllMocks();
  play = new Play();
  log = [];
  GLog.update.add({
    onSignal: (message) => {
      log.push(message.text);
    },
  });
});

function toughen(): void {
  Dungeon.hero.HP = Dungeon.hero.HT = 100_000;
}

// 离开这一层并且走完全部步骤，返回到达时发的事件。
function go(leave: () => void): GameEvent[] {
  log.length = 0;
  leave();
  return play.eventsOf(() => {
    play.change();
  });
}

function descend(): GameEvent[] {
  return go(() => {
    leaveLevel('descend');
  });
}

function snapshot(): unknown {
  const { hero, level } = Dungeon;
  return {
    depth: Dungeon.depth,
    gold: Dungeon.gold,
    hero: [hero.pos, hero.HP, hero.HT, hero.lvl, hero.exp, hero.STRValue, hero.heroClass],
    weapon: hero.belongings.weapon?.toString(),
    armor: hero.belongings.armor?.toString(),
    backpack: hero.belongings.backpack.items.map((item) => item.toString()),
    map: [...level.map],
    visited: [...level.visited],
    mobs: [...level.mobs]
      .map((mob) => `${mob.constructor.name} ${mob.pos} ${mob.HP}`)
      .toSorted((a, b) => a.localeCompare(b)),
    heaps: [...level.heaps.values()]
      .map((heap) => `${heap.pos} ${heap.type}`)
      .toSorted((a, b) => a.localeCompare(b)),
    chapters: [...Dungeon.chapters],
  };
}

function savedDepth(): number | undefined {
  return files.read(DungeonSaves.gameFile('WARRIOR'))?.getInt('depth');
}

describe('开新局', () => {
  test('换层以后先不存档，落地结算以后才算有一局并且存下来', () => {
    GameInput.startGame('WARRIOR', 0, false);
    expect(Dungeon.depth).toBe(1);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.entrance);
    expect(Dungeon.hero.spriteOrNull).not.toBeNull();
    expect(DungeonSaves.playing).toBe(false);
    expect(savedDepth()).toBeUndefined();
    const events = play.eventsOf(() => {
      GameInput.enterLevel();
    });
    expect(DungeonSaves.playing).toBe(true);
    expect(savedDepth()).toBe(1);
    expect(events).toContainEqual({ kind: 'story', chapter: 0 });
    expect(events.some((event) => event.kind === 'sound')).toBe(true);
    expect(log).toContain('Welcome to the level 1 of Pixel Dungeon!');
    expect(Dungeon.chapters.has(0)).toBe(true);
    expect(GamesInProgress.check('WARRIOR')).toMatchObject({ depth: 1, level: 1 });
  });

  test('马上重来时跳过第一章的故事，上一局的东西不带过来', () => {
    play.start();
    Dungeon.gold = 50;
    Statistics.enemiesSlain = 9;
    GameInput.closeLevel();
    const events = play.eventsOf(() => {
      GameInput.startGame('MAGE', 1, true);
      GameInput.enterLevel();
    });
    expect(events.filter((event) => event.kind === 'story')).toEqual([]);
    expect(Dungeon.hero.heroClass).toBe('MAGE');
    expect([Dungeon.depth, Dungeon.gold, Statistics.enemiesSlain, Dungeon.challenges]).toEqual([
      1, 0, 0, 1,
    ]);
  });

  test('没有等着结算的换层时 enterLevel 抛错', () => {
    expect(() => {
      GameInput.enterLevel();
    }).toThrow('没有等着结算');
    play.start();
    expect(() => {
      GameInput.enterLevel();
    }).toThrow('没有等着结算');
  });

  test('进入一层以后，第一次 process 之前操作不起作用', () => {
    GameInput.startGame('WARRIOR', 0, false);
    GameInput.enterLevel();
    Dungeon.hero.ready = true;
    const search = vi.spyOn(Dungeon.hero, 'search');
    const rest = vi.spyOn(Dungeon.hero, 'rest');
    const handle = vi.spyOn(Dungeon.hero, 'handle');
    const use = (): void => {
      GameInput.search();
      GameInput.rest(false);
      GameInput.tapCell(Dungeon.hero.pos + 1);
    };
    use();
    expect([search.mock.calls, rest.mock.calls, handle.mock.calls]).toEqual([[], [], []]);
    play.settle();
    use();
    expect(search).toHaveBeenCalled();
  });

  test('换层以后到第一次 process 之前也一样', () => {
    play.start();
    toughen();
    leaveLevel('descend');
    GameInput.closeLevel();
    GameInput.changeLevel();
    GameInput.enterLevel();
    Dungeon.hero.ready = true;
    const search = vi.spyOn(Dungeon.hero, 'search');
    GameInput.search();
    expect(search).not.toHaveBeenCalled();
    play.settle();
    GameInput.search();
    expect(search).toHaveBeenCalledOnce();
  });
});

describe('换层', () => {
  beforeEach(() => {
    play.start();
    toughen();
  });

  test('下楼造新层落在入口，上楼读回原来那层落在出口', () => {
    const map = [...Dungeon.level.map];
    const events = descend();
    expect(Dungeon.depth).toBe(2);
    expect(Statistics.deepestFloor).toBe(2);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.entrance);
    expect(events.some((event) => event.kind === 'sound')).toBe(true);
    const below = [...Dungeon.level.map];

    const back = go(() => {
      leaveLevel('ascend');
    });
    expect(Dungeon.depth).toBe(1);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.exit);
    // 走过的门、草会变，地形的大部分还是原来那层。
    expect(Dungeon.level.map.filter((terrain, i) => terrain === map[i]).length).toBeGreaterThan(
      LevelGrid.LENGTH - 10,
    );
    expect(log).toContain('Welcome back to the level 1 of Pixel Dungeon!');
    expect(back.filter((event) => event.kind === 'sound')).toEqual([]);

    // 去过的层读回来，不再生成，层数只加一。
    descend();
    expect(Dungeon.depth).toBe(2);
    expect(Statistics.deepestFloor).toBe(2);
    expect(Dungeon.level.map.filter((terrain, i) => terrain === below[i]).length).toBeGreaterThan(
      LevelGrid.LENGTH - 10,
    );
  });

  test('坠落：下一层的随机格子，受伤并且残废', () => {
    const random = vi.spyOn(Dungeon.level, 'randomRespawnCell');
    go(() => {
      leaveByFall(false);
    });
    expect(Dungeon.depth).toBe(2);
    expect(Dungeon.hero.HP).toBeLessThan(100_000);
    expect(Dungeon.hero.buff(Cripple)).not.toBeNull();
    // 落点在新的一层上取，不是上面那层。
    expect(random).not.toHaveBeenCalled();
  });

  test('坠落摔死时不存档，也不算有一局', () => {
    Dungeon.hero.HP = 1;
    leaveByFall(false);
    GameInput.closeLevel();
    GameInput.changeLevel();
    GameInput.enterLevel();
    expect(Dungeon.hero.isAlive()).toBe(false);
    expect(DungeonSaves.playing).toBe(false);
    expect(files.read(DungeonSaves.gameFile('WARRIOR'))).toBeNull();
  });

  test('一次离开被要求两次，只换一层', () => {
    leaveByFall(false);
    leaveByFall(false);
    GameInput.closeLevel();
    GameInput.closeLevel();
    GameInput.changeLevel();
    expect(Dungeon.depth).toBe(2);
    expect(() => {
      GameInput.changeLevel();
    }).toThrow('已经换过');
    expect(Dungeon.depth).toBe(2);
    GameInput.enterLevel();
  });

  test('离开途中操作不起作用，closeLevel 以后不发事件也不存档', () => {
    const search = vi.spyOn(Dungeon.hero, 'search');
    leaveLevel('descend');
    GameInput.search();
    expect(GameInput.cancel()).toBe(false);
    expect(search).not.toHaveBeenCalled();
    Badges.validateGrimWeapon();
    GameInput.closeLevel();
    expect(files.read('badges.dat')?.getStringArray('badges')).toContain('GRIM_WEAPON');
    expect(DungeonSaves.playing).toBe(false);
    Dungeon.gold = 77;
    GameInput.save();
    expect(files.read(DungeonSaves.gameFile('WARRIOR'))?.getInt('gold')).toBe(0);
    expect(
      play.eventsOf(() => {
        Dungeon.observe();
        GameInput.changeLevel();
      }),
    ).toEqual([]);
  });

  test('信标返回：回到记下的那一层那一格', () => {
    const pos = Dungeon.hero.pos;
    descend();
    descend();
    go(() => {
      leaveByReturning(1, pos);
    });
    expect([Dungeon.depth, Dungeon.hero.pos, Statistics.deepestFloor]).toEqual([1, pos, 3]);
  });

  test('在普通层复活：同一层的入口，层数不变', () => {
    const map = [...Dungeon.level.map];
    Dungeon.hero.HP = 0;
    go(() => {
      leaveLevel('resurrect');
    });
    expect(Dungeon.depth).toBe(1);
    expect(Dungeon.hero.HP).toBe(Dungeon.hero.HT);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.entrance);
    expect(Dungeon.level.map).toEqual(map);
    expect(DungeonSaves.playing).toBe(true);
  });

  // 死掉、选「是」、换层做完但还没进层时刷新页面，读档要能接着玩。
  function reloadDuringResurrect(): void {
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    expect(files.read('warrior.dat')).toBeNull();
    GameInput.answer(play.view.questions.at(-1)?.id ?? -1, { option: 0 });
    expect(files.read('warrior.dat')).toBeNull();
    GameInput.closeLevel();
    GameInput.changeLevel();
    const { depth } = Dungeon;
    const { pos, HT } = Dungeon.hero;
    expect(GamesInProgress.check('WARRIOR')).toMatchObject({ depth });
    GameInput.loadGame('WARRIOR');
    play.enter();
    expect([Dungeon.depth, Dungeon.hero.pos, Dungeon.hero.HP]).toEqual([depth, pos, HT]);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.entrance);
    expect(Statistics.ankhsUsed).toBe(1);
  }

  test('普通层复活的过场里刷新，还能接着玩', () => {
    reloadDuringResurrect();
    expect(Dungeon.depth).toBe(1);
  });

  test('首领层复活的过场里刷新，读到重新生成的这一层', () => {
    for (let depth = 2; depth <= 5; depth += 1) {
      descend();
    }
    reloadDuringResurrect();
    expect(Dungeon.depth).toBe(5);
  });

  test('复活途中抛错时什么都不写', () => {
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    GameInput.answer(play.view.questions.at(-1)?.id ?? -1, { option: 0 });
    GameInput.closeLevel();
    vi.spyOn(DungeonSetup, 'resetLevel').mockImplementation(() => {
      throw new Error('boom');
    });
    const write = vi.spyOn(files, 'write');
    expect(() => {
      GameInput.changeLevel();
    }).toThrow('boom');
    expect(write).not.toHaveBeenCalledWith('warrior.dat', expect.anything());
    expect(write).not.toHaveBeenCalledWith('warrior1.dat', expect.anything());
  });

  test('在首领层复活：重新生成这一层', () => {
    for (let depth = 2; depth <= 5; depth += 1) {
      descend();
    }
    const level = Dungeon.level;
    go(() => {
      leaveLevel('resurrect');
    });
    expect(Dungeon.depth).toBe(5);
    expect(Dungeon.level).not.toBe(level);
    expect(Statistics.deepestFloor).toBe(5);
    expect(Dungeon.hero.pos).toBe(Dungeon.level.entrance);
  });

  test('超过最后一层是死胡同，最深层数不算它', () => {
    Dungeon.depth = 26;
    Statistics.deepestFloor = 26;
    descend();
    expect(Dungeon.depth).toBe(27);
    expect(Statistics.deepestFloor).toBe(26);
  });

  test('没杀怪下到新的一层给徽章', () => {
    descend();
    expect(Badges.isUnlocked('NO_MONSTERS_SLAIN')).toBe(true);
  });

  test('拿到护身符以后，进层时怪物都朝英雄来', () => {
    Statistics.amuletObtained = true;
    leaveLevel('descend');
    GameInput.closeLevel();
    GameInput.changeLevel();
    const beckons = [...Dungeon.level.mobs].map((mob) => vi.spyOn(mob, 'beckon'));
    GameInput.enterLevel();
    expect(beckons.length).toBeGreaterThan(0);
    for (const beckon of beckons) {
      expect(beckon).toHaveBeenCalledWith(Dungeon.hero.pos);
    }
  });

  test('掉进坑里的东西在下一层落地，药水摔碎', () => {
    const potion = new PotionOfHealing();
    const gold = new Gold(9);
    Dungeon.dropToChasm(potion);
    Dungeon.dropToChasm(gold);
    const shatter = vi.spyOn(potion, 'shatter');
    descend();
    expect(shatter).toHaveBeenCalledOnce();
    expect([...Dungeon.level.heaps.values()].some((heap) => heap.items.includes(gold))).toBe(true);
    expect(Dungeon.droppedItems.keyArray()).toEqual([]);
  });

  test('夜里和本层的特点写进日志', () => {
    play = new Play(1, 3);
    GLog.update.add({
      onSignal: (message) => {
        log.push(message.text);
      },
    });
    play.start();
    expect(log).toContain('Be cautious, since the dungeon is even more dangerous at night!');
  });
});

describe('存档和读档', () => {
  beforeEach(() => {
    play.start();
    toughen();
    descend();
    descend();
  });

  test('读回来以后英雄、关卡、背包一致', () => {
    Dungeon.gold = 123;
    Dungeon.dropToChasm(new Gold(5));
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    GameInput.save();
    const before = snapshot();
    const counts = [
      Dungeon.potionOfStrength,
      Dungeon.scrollsOfUpgrade,
      Dungeon.scrollsOfEnchantment,
      Dungeon.dewVial,
      Statistics.deepestFloor,
    ];
    GameInput.closeLevel();
    Dungeon.gold = 0;
    Dungeon.chapters = new Set();
    GameInput.loadGame('WARRIOR');
    play.enter();
    expect(snapshot()).toEqual(before);
    expect([
      Dungeon.potionOfStrength,
      Dungeon.scrollsOfUpgrade,
      Dungeon.scrollsOfEnchantment,
      Dungeon.dewVial,
      Statistics.deepestFloor,
    ]).toEqual(counts);
    expect(Dungeon.droppedItems.get(4)).toHaveLength(1);
  });

  test('读档以后还能回到上面的层', () => {
    GameInput.save();
    GameInput.closeLevel();
    GameInput.loadGame('WARRIOR');
    play.enter();
    toughen();
    go(() => {
      leaveLevel('ascend');
    });
    expect(Dungeon.depth).toBe(2);
  });

  test('没有存档时 loadGame 抛错', () => {
    GameInput.closeLevel();
    expect(() => {
      GameInput.loadGame('MAGE');
    }).toThrow('mage.dat');
  });

  test('存游戏文件出错时只把摘要标成未知', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    GamesInProgress.set('WARRIOR', 9, 9, false);
    vi.spyOn(files, 'write').mockImplementationOnce(() => {
      throw new Error('disk');
    });
    DungeonSaves.saveGame('warrior.dat');
    expect(error).toHaveBeenCalled();
    expect(GamesInProgress.check('WARRIOR')).toMatchObject({ depth: 3 });
  });

  test('删掉一局时连各层一起删', () => {
    GameInput.save();
    DungeonSaves.deleteGame('WARRIOR', true);
    expect(DungeonSaves.playing).toBe(false);
    for (const name of ['warrior.dat', 'warrior1.dat', 'warrior2.dat', 'warrior3.dat']) {
      expect(files.read(name)).toBeNull();
    }
    expect(GamesInProgress.check('WARRIOR')).toBeNull();
  });

  test('只删游戏文件时各层留着', () => {
    DungeonSaves.deleteGame('WARRIOR', false);
    expect(files.read('warrior.dat')).toBeNull();
    expect(files.read('warrior1.dat')).not.toBeNull();
  });

  test('死了以后问要不要复活，切到后台问题留着，不写存档', () => {
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    const question = play.view.questions.at(-1);
    expect(question?.kind).toBe('dialog');
    GameInput.save();
    expect(play.view.withdrawn).toHaveLength(0);
    expect(files.read('warrior.dat')).toBeNull();
    GameInput.answer(question?.id ?? -1, { option: 0 });
    expect(Statistics.ankhsUsed).toBe(1);
  });

  test('复活窗口开着时从菜单退出算放弃', () => {
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    GameInput.saveBeforeQuit();
    expect(play.view.withdrawn).toHaveLength(1);
    expect(files.read('warrior.dat')).toBeNull();
    expect(files.read('warrior1.dat')).toBeNull();
  });

  test('回答复活以后换层，用掉的十字章记数', () => {
    new Ankh().collect(Dungeon.hero.belongings.backpack);
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    const question = play.view.questions.at(-1);
    GameInput.answer(question?.id ?? 0, { option: 0 });
    expect(Statistics.ankhsUsed).toBe(1);
    play.change();
    expect(Dungeon.hero.isAlive()).toBe(true);
    expect(Dungeon.depth).toBe(3);
  });
});

describe('换层途中刷新页面', () => {
  beforeEach(() => {
    play.start();
    toughen();
    descend();
    toughen();
  });

  // 现在的局面，加上地上每一堆里的物品。
  function everything(): unknown {
    return {
      state: snapshot(),
      onFloor: [...Dungeon.level.heaps.values()]
        .map((heap) => `${heap.pos} ${heap.items.map((item) => item.toString()).join()}`)
        .toSorted((a, b) => a.localeCompare(b)),
    };
  }

  // 走到 changeLevel 为止，不 enterLevel，然后像刷新页面以后那样从存储读档。
  function reloadWhileLeaving(leave: () => void): void {
    leave();
    GameInput.closeLevel();
    GameInput.changeLevel();
    GameInput.closeLevel();
    GameInput.loadGame('WARRIOR');
    play.enter();
  }

  function dropItem(): void {
    const { belongings, pos } = Dungeon.hero;
    const gold = new Gold(7);
    gold.collect(belongings.backpack);
    GameInput.save();
    gold.detachAll(belongings.backpack);
    Dungeon.level.drop(gold, pos);
  }

  function pickUp(): void {
    const potion = new PotionOfHealing();
    Dungeon.level.drop(potion, Dungeon.hero.pos);
    GameInput.save();
    Dungeon.level.heaps.get(Dungeon.hero.pos)?.pickUp().collect(Dungeon.hero.belongings.backpack);
  }

  test.each([
    [
      '丢东西后下楼',
      dropItem,
      () => {
        leaveLevel('descend');
      },
    ],
    [
      '捡东西后下楼',
      pickUp,
      () => {
        leaveLevel('descend');
      },
    ],
    [
      '坠落',
      pickUp,
      () => {
        leaveByFall(false);
      },
    ],
    [
      '上楼',
      dropItem,
      () => {
        leaveLevel('ascend');
      },
    ],
    [
      '信标返回',
      pickUp,
      () => {
        leaveByReturning(1, Dungeon.level.entrance);
      },
    ],
  ])('%s：读档回到离开之前，物品不多不少', (_name, act, leave) => {
    act();
    const before = everything();
    reloadWhileLeaving(leave);
    expect(everything()).toEqual(before);
  });

  test('死了以后换层，不把删掉的游戏文件写回来', () => {
    Dungeon.hero.HP = 0;
    Dungeon.hero.die(null);
    expect(files.read('warrior.dat')).toBeNull();
    leaveLevel('descend');
    GameInput.closeLevel();
    GameInput.changeLevel();
    expect(files.read('warrior.dat')).toBeNull();
  });
});

describe('护身符、地面、排行榜', () => {
  beforeEach(() => {
    play.start();
    toughen();
  });

  test('护身符页选结束：算通关，删掉存档', () => {
    DungeonSaves.saveAll();
    leaveToAmulet(false);
    GameInput.closeLevel();
    expect(() => {
      GameInput.changeLevel();
    }).toThrow('没有记下');
    GameInput.endWithAmulet();
    expect(Dungeon.resultDescription).toBe(ResultDescriptions.WIN);
    expect(Rankings.wonNumber).toBe(1);
    expect(files.read('warrior.dat')).toBeNull();
    expect(files.read('warrior1.dat')).toBeNull();
  });

  test('带挑战在护身符页结束，徽章写进徽章文件', () => {
    GameInput.closeLevel();
    play.start('WARRIOR', 1);
    leaveToAmulet(false);
    GameInput.closeLevel();
    const events = play.eventsOf(() => {
      GameInput.endWithAmulet();
    });
    expect(events).toContainEqual({ kind: 'badge', badge: 'CHAMPION' });
    expect(files.read('badges.dat')?.getStringArray('badges')).toContain('CHAMPION');
  });

  test('护身符页选留下：读刚存的档', () => {
    DungeonSaves.saveAll();
    leaveToAmulet(true);
    GameInput.closeLevel();
    GameInput.loadGame('WARRIOR');
    play.enter();
    expect(Dungeon.depth).toBe(1);
    expect(DungeonSaves.playing).toBe(true);
  });

  test('走到地面的徽章要在 closeLevel 之前给，事件才发得出去', () => {
    leaveLevel('surface');
    const events = play.eventsOf(() => {
      GameInput.reachSurface();
      GameInput.closeLevel();
    });
    expect(events).toContainEqual({ kind: 'badge', badge: 'HAPPY_END' });
    expect(files.read('badges.dat')?.getStringArray('badges')).toContain('HAPPY_END');
  });

  test('从排行榜打开一局', () => {
    Dungeon.gold = 5;
    Statistics.goldCollected = 42;
    Statistics.enemiesSlain = 3;
    Statistics.duration = 12.75;
    const { belongings } = Dungeon.hero;
    Badges.validateGrimWeapon();
    Dungeon.fail('oops');
    const file = Rankings.records[0]?.gameFile ?? '';
    const weapon = belongings.weapon?.toString();
    GameInput.closeLevel();
    GameInput.startGame('MAGE', 0, true);
    GameInput.closeLevel();

    const view = GameInput.openRanking(file);
    expect(view).toMatchObject({
      heroClass: 'WARRIOR',
      level: 1,
      strength: 11,
      health: 100_000,
      duration: 12,
      depth: 1,
      goldCollected: 42,
      enemiesSlain: 3,
      badges: ['GRIM_WEAPON'],
    });
    expect(view.equipment.map((ref) => itemOf(ref)?.toString()).at(0)).toBe(weapon);
    expect(view.equipment).toHaveLength(2);
    // 战士开局把飞镖放在第一格。
    expect(view.quickslots.map((ref) => itemOf(ref)?.constructor.name)).toEqual(['Dart']);
    expect(DungeonSaves.playing).toBe(false);
  });

  test('排行榜里不在身上的快捷栏物品不列出来', () => {
    QuickSlot.primaryValue = Gold;
    QuickSlot.secondaryValue = new Ankh();
    Dungeon.fail('oops');
    GameInput.closeLevel();
    expect(GameInput.openRanking(Rankings.records[0]?.gameFile ?? '').quickslots).toEqual([]);
  });
});

describe('开局和换层要做的事', () => {
  beforeEach(() => {
    play.start();
    toughen();
  });

  test('开新局的初值', () => {
    Dungeon.dewVial = false;
    QuickSlot.secondaryValue = new Ankh();
    DungeonSetup.init('WARRIOR', 0);
    expect(Dungeon.dewVial).toBe(true);
    expect(QuickSlot.secondaryValue).toBeNull();
  });

  test('首领层没有不杀怪过层的资格', () => {
    for (let depth = 2; depth <= 4; depth += 1) {
      descend();
    }
    expect(Statistics.qualifiedForNoKilling).toBe(true);
    descend();
    expect(Statistics.qualifiedForNoKilling).toBe(false);
  });

  test('切换到一层时加进重生怪物的行动者', () => {
    const respawner = new Light();
    vi.spyOn(Level.prototype, 'respawner').mockReturnValue(respawner);
    descend();
    expect(Actor.all().has(respawner)).toBe(true);
  });

  test.each([
    [true, 'pitCell'],
    [false, 'randomRespawnCell'],
  ] as const)('坠落的落点（掉进坑底房间：%s）', (intoPit, method) => {
    // 取新的一层上一个能走的格子。
    vi.spyOn(RegularLevel.prototype, method).mockImplementation(function (this: Level) {
      return this.exit;
    });
    go(() => {
      leaveByFall(intoPit);
    });
    expect(Dungeon.hero.pos).toBe(Dungeon.level.exit);
  });

  test('closeLevel 清掉没回答的问题和快捷栏的目标，之后不发事件', () => {
    const then = vi.fn();
    const id = ask({ kind: 'cell', prompt: '?' }, then);
    QuickSlot.lastTarget = Dungeon.hero;
    GameInput.closeLevel();
    expect(questionOf(id)).toBeNull();
    expect(QuickSlot.lastTarget).toBeNull();
    expect(
      play.eventsOf(() => {
        Badges.validateChampion();
      }),
    ).toEqual([]);
    expect(then).not.toHaveBeenCalled();
  });

  test('选格子被别的问题顶掉时取消瞄准，换成另一个选格子时不取消', () => {
    const mob = [...Dungeon.level.mobs][0];
    if (mob === undefined) {
      throw new Error('这一层没有怪物。');
    }
    // 挪到英雄旁边，保证弹道打得到。
    mob.pos = Dungeon.hero.pos + 1;
    Dungeon.visible[mob.pos] = true;
    Actor.occupyCell(mob);
    QuickSlot.lastTarget = mob;
    QuickSlot.useTargeting(1);
    expect(QuickSlot.isTargeting(1)).toBe(true);

    ask({ kind: 'cell', prompt: '?' }, () => {});
    ask({ kind: 'cell', prompt: '?' }, () => {});
    expect(QuickSlot.isTargeting(1)).toBe(true);
    ask({ kind: 'item', mode: 'all', title: '?' }, () => {});
    expect(QuickSlot.isTargeting(1)).toBe(false);
  });

  test('离开途中的回答不起作用', () => {
    const then = vi.fn();
    const id = ask({ kind: 'cell', prompt: '?' }, then);
    leaveLevel('descend');
    GameInput.answer(id, { cell: 1 });
    expect(then).not.toHaveBeenCalled();
  });

  test('进层和切到后台时存档之前先把时间归零', () => {
    const fixTime = vi.spyOn(Actor, 'fixTime');
    GameInput.save();
    expect(fixTime).toHaveBeenCalledOnce();
  });

  test('游戏文件里有特殊房间的次序', () => {
    expect(files.read('warrior.dat')?.getStringArray('rooms')).not.toBeNull();
  });
});

describe('英雄没准备好', () => {
  beforeEach(() => {
    play.start();
    Dungeon.hero.ready = false;
  });

  test('工具栏的操作不起作用', () => {
    const rest = vi.spyOn(Dungeon.hero, 'rest');
    const resume = vi.spyOn(Dungeon.hero, 'resume');
    GameInput.rest(true);
    GameInput.resume();
    expect([rest.mock.calls, resume.mock.calls]).toEqual([[], []]);
  });

  test('点格子等于取消，打断正在做的事', () => {
    const handle = vi.spyOn(Dungeon.hero, 'handle');
    Dungeon.hero.restoreHealth = true;
    GameInput.tapCell(Dungeon.hero.pos + 1);
    expect(Dungeon.hero.restoreHealth).toBe(false);
    expect(handle).not.toHaveBeenCalled();
  });

  test('选格子的回答按取消处理', () => {
    const then = vi.fn();
    const id = ask({ kind: 'cell', prompt: '?' }, then);
    Dungeon.hero.restoreHealth = true;
    GameInput.answer(id, { cell: 3 });
    expect(then.mock.calls).toEqual([[null]]);
    expect(Dungeon.hero.restoreHealth).toBe(false);
  });

  test('有事可打断时，cancel 只打断，问题留着', () => {
    const then = vi.fn();
    ask({ kind: 'cell', prompt: '?' }, then);
    Dungeon.hero.restoreHealth = true;
    expect(GameInput.cancel()).toBe(true);
    expect(then).not.toHaveBeenCalled();
    expect(GameInput.cancel()).toBe(true);
    expect(then.mock.calls).toEqual([[null]]);
    expect(GameInput.cancel()).toBe(false);
  });
});

test('打开排行榜的记录不恢复章节；穿在身上的快捷栏物品不另外列出', () => {
  play.start();
  QuickSlot.primaryValue = Dungeon.hero.belongings.weapon;
  Dungeon.fail('oops');
  const file = Rankings.records[0]?.gameFile ?? '';
  GameInput.closeLevel();
  Dungeon.chapters = new Set([99]);
  const view = GameInput.openRanking(file);
  expect([...Dungeon.chapters]).toEqual([99]);
  expect(view.quickslots).toEqual([]);
});

test('切到后台和每帧推进：还没有开局时什么也不做', () => {
  const spy = vi.spyOn(Actor, 'process');
  GameInput.process();
  GameInput.save();
  expect(spy).not.toHaveBeenCalled();
  expect(files.read('warrior.dat')).toBeNull();
});
