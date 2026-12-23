// 覆盖：[Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#saveGame,saveAll,loadGame,loadLevel,deleteGame,preview,VERSION,CHALLENGES,POS,SOU,SOE,DV,QUESTS,DROPPED)。

import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Challenges } from '@content/Challenges';
import { Actor } from './actors/Actor';
import { Badges } from './Badges';
import { Dungeon } from './Dungeon';
import { DungeonSaves } from './DungeonSaves';
import { GamesInProgress, GamesInProgressInfo } from './GamesInProgress';
import { Food } from './items/food/Food';
import { Gold } from './items/Gold';
import { files } from './outside';
import { QuickSlot } from './QuickSlot';
import { Statistics } from './Statistics';
import { Play } from './testing/play';

// 刚装入模块、还没有任何重置时的值。
const atLoad = [DungeonSaves.playing, DungeonSaves.version];

let play: Play;

beforeEach(() => {
  play = new Play();
});

// 开一局。
function start(): void {
  play.start();
}

afterEach(() => {
  vi.restoreAllMocks();
});

test('游戏文件里有版本号、挑战、附魔卷轴数、露水瓶和任务', () => {
  start();
  DungeonSaves.version = '1.7.5';
  Dungeon.challenges = Challenges.NO_FOOD;
  Dungeon.scrollsOfEnchantment = 2;
  Dungeon.dewVial = true;
  DungeonSaves.saveGame('warrior.dat');
  const bundle = DungeonSaves.gameBundle('warrior.dat');
  expect([
    bundle.getString('version'),
    bundle.getInt('challenges'),
    bundle.getInt('scrollsOfEnchantment'),
    bundle.getBoolean('dewVial'),
    bundle.getBundle('quests').isNull(),
  ]).toEqual(['1.7.5', Challenges.NO_FOOD, 2, true, false]);
});

// 原版读第 2 层到最深层的下一层，空的层不留，读档之前内存里的不带过来。
test('掉进坑里的东西按层存读', () => {
  start();
  Statistics.deepestFloor = 4;
  Dungeon.droppedItems.clear();
  for (const depth of [2, 3, 5, 6]) {
    Dungeon.droppedItems.put(depth, [new Gold(depth)]);
  }
  DungeonSaves.saveGame('warrior.dat');
  Dungeon.droppedItems.put(7, [new Gold(7)]);
  DungeonSaves.loadGame('WARRIOR');
  expect(Dungeon.droppedItems.keyArray()).toEqual([2, 3, 5]);
});

test('还没开过局时不算在玩，版本号是问号', () => {
  expect(atLoad).toEqual([false, '???']);
  expect([DungeonSaves.playing, DungeonSaves.version]).toEqual([false, '???']);
});

test.each<[number, boolean]>([
  [0, false],
  [Challenges.NO_FOOD, true],
])('存档以后摘要记下有没有挑战：%i', (challenges, expected) => {
  start();
  Dungeon.challenges = challenges;
  DungeonSaves.saveAll();
  expect(GamesInProgress.check('WARRIOR')?.challenges).toBe(expected);
});

test('删掉一局：游戏文件和各层都没了，也不算在玩', () => {
  start();
  DungeonSaves.saveAll();
  const written = () => ['warrior.dat', 'warrior1.dat'].map((name) => files.read(name) !== null);
  expect([DungeonSaves.playing, written()]).toEqual([true, [true, true]]);
  DungeonSaves.deleteGame('WARRIOR', true);
  expect([DungeonSaves.playing, written()]).toEqual([false, [false, false]]);
});

// 原版读英雄之前先把旧的置空，不然背包里的物品放回去时会按旧英雄查一次物品等级徽章。
test('读档时旧英雄还活着，也不因为放回背包而查徽章', () => {
  start();
  new Food().collect(Dungeon.hero.belongings.backpack);
  DungeonSaves.saveGame('warrior.dat');
  expect(Dungeon.hero.isAlive()).toBe(true);
  const validate = vi.spyOn(Badges, 'validateItemLevelAquired');
  DungeonSaves.loadGame('WARRIOR');
  expect(validate).not.toHaveBeenCalled();
});

test('读档带回挑战和几个掉落计数，内存里的关卡丢掉', () => {
  start();
  Dungeon.challenges = Challenges.NO_FOOD;
  Dungeon.potionOfStrength = 2;
  Dungeon.scrollsOfUpgrade = 3;
  Dungeon.scrollsOfEnchantment = 1;
  Dungeon.dewVial = false;
  DungeonSaves.saveGame('warrior.dat');
  Dungeon.challenges = 0;
  Dungeon.potionOfStrength = 0;
  Dungeon.scrollsOfUpgrade = 0;
  Dungeon.scrollsOfEnchantment = 0;
  Dungeon.dewVial = true;
  DungeonSaves.loadGame('WARRIOR');
  expect([
    Dungeon.challenges,
    Dungeon.potionOfStrength,
    Dungeon.scrollsOfUpgrade,
    Dungeon.scrollsOfEnchantment,
    Dungeon.dewVial,
    Dungeon.levelOrNull,
  ]).toEqual([Challenges.NO_FOOD, 2, 3, 1, false, null]);
});

// 原版在第一格空着时把第二格挪过来。
test('读档以后快捷栏第二格的东西挪到空着的第一格', () => {
  start();
  new Food().collect(Dungeon.hero.belongings.backpack);
  QuickSlot.primaryValue = null;
  QuickSlot.secondaryValue = Food;
  QuickSlot.secondShown = true;
  DungeonSaves.saveGame('warrior.dat');
  DungeonSaves.loadGame('WARRIOR');
  expect([QuickSlot.primaryValue, QuickSlot.secondaryValue]).toEqual([Food, null]);
});

test('游戏文件里没有徽章时清掉这一局的徽章', () => {
  start();
  DungeonSaves.saveGame('warrior.dat');
  const bundle = DungeonSaves.gameBundle('warrior.dat');
  const read = bundle.getBundle.bind(bundle);
  vi.spyOn(bundle, 'getBundle').mockImplementation((key) =>
    read(key === 'badges' ? 'nothing' : key),
  );
  vi.spyOn(files, 'read').mockReturnValue(bundle);
  const reset = vi.spyOn(Badges, 'reset');
  DungeonSaves.loadGame('WARRIOR');
  expect(reset).toHaveBeenCalled();
});

test('读一层之前清掉现在的关卡和行动者', () => {
  start();
  DungeonSaves.saveAll();
  const clear = vi.spyOn(Actor, 'clear');
  DungeonSaves.loadLevel('WARRIOR');
  expect(clear).toHaveBeenCalled();
  expect(Dungeon.levelOrNull).toBeNull();
});

// 原版的 depth 是 -1 时改读旧存档的 maxDepth。
test.each<[number, number, number, boolean]>([
  [3, 0, 3, false],
  [-1, Challenges.NO_FOOD, 9, true],
])('摘要：层数 %i、挑战 %i', (stored, challenges, depth, challenged) => {
  const bundle = files.newBundle();
  bundle.put('depth', stored);
  bundle.put('maxDepth', 9);
  bundle.put('challenges', challenges);
  const hero = files.newBundle();
  hero.put('lvl', 2);
  bundle.put('hero', hero);
  const info = new GamesInProgressInfo();
  DungeonSaves.preview(info, bundle);
  expect([info.depth, info.challenges]).toEqual([depth, challenged]);
});

// 排行榜里看旧记录用的读法，读完不算在玩。
test('不完整读档以后不算在玩', () => {
  start();
  DungeonSaves.saveGame('warrior.dat');
  DungeonSaves.loadGameFile('warrior.dat');
  expect(DungeonSaves.playing).toBe(false);
});
