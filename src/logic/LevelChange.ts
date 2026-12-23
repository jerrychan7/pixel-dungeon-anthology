// 离开一层、换层、进入一层，每一步做什么见 [离开和进入一层](/docs/research/logic-to-view-calls.md#离开和进入一层)。只由 GameInput 调用。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#descend,fall,ascend,returnTo,restore,resurrect) 和 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#TXT_WELCOME,TXT_WELCOME_BACK,TXT_NIGHT_MODE,TXT_CHASM,TXT_WATER,TXT_GRASS,TXT_SECRETS)：create 里换层以后结算的那部分（168-174、238-316 行），以及 [WndStory.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndStory.java#showChapter,ID_SEWERS,ID_PRISON,ID_CAVES,ID_METROPOLIS,ID_HALLS)。
// 换层的方式和参数在 leaving.ts。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { LeaveWay } from '@logic/leaving';
import type { Level } from '@logic/levels/Level';
import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { forgetResurrect } from '@logic/actors/hero/HeroDeath';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GamesInProgress } from '@logic/GamesInProgress';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Generator } from '@logic/items/Generator';
import { Potion } from '@logic/items/potions/Potion';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import {
  clearChange,
  markChanged,
  markEntered,
  markLeft,
  takeArrival,
  takeChange,
} from '@logic/leaving';
import { Chasm } from '@logic/levels/features/Chasm';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { notify, Random, setEventsOn } from '@logic/outside';
import { PlantSeed } from '@logic/plants/Plant';
import { clearQuestions } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { Statistics } from '@logic/Statistics';
import { clearWaits } from '@logic/waits';

const TXT_WELCOME = 'Welcome to the level %d of Pixel Dungeon!';
const TXT_WELCOME_BACK = 'Welcome back to the level %d of Pixel Dungeon!';
const TXT_NIGHT_MODE = 'Be cautious, since the dungeon is even more dangerous at night!';

const TXT_CHASM = 'Your steps echo across the dungeon.';
const TXT_WATER = 'You hear the water splashing around you.';
const TXT_GRASS = 'The smell of vegetation is thick in the air.';
const TXT_SECRETS = 'The atmosphere hints that this floor hides many secrets.';

// 章节的编号会存进存档，不能改。
const ID_SEWERS = 0;
const ID_PRISON = 1;
const ID_CAVES = 2;
const ID_METROPOLIS = 3;
const ID_HALLS = 4;

// 每一章从第几层开始。
const CHAPTER_AT: ReadonlyMap<number, number> = new Map([
  [1, ID_SEWERS],
  [6, ID_PRISON],
  [11, ID_CAVES],
  [16, ID_METROPOLIS],
  [22, ID_HALLS],
]);

// 没有放完的动画和没有回答的问题都作废，后续规则不执行；从这时起不发事件，也不再存档。重复调用没有影响。
export function closeLevel(): void {
  markLeft();

  clearWaits();
  clearQuestions();
  forgetResurrect();
  QuickSlot.clearTarget();

  Badges.saveGlobal();

  GameScene.isOpen = false;
  setEventsOn(false);
  DungeonSaves.playing = false;
}

// 三种换层共用的开头和结尾。
function change(way: LeaveWay, doIt: () => void): void {
  setEventsOn(false);

  Generator.reset();
  Actor.fixTime();

  // 先标上：途中出错时已经改过的状态不恢复，不能再换一次。
  markChanged(way);
  try {
    doIt();
  } catch (error) {
    clearChange();
    throw error;
  }

  const { hero, level } = Dungeon;
  for (const ch of [hero, ...level.mobs]) {
    ch.spriteOrNull ??= new CharSprite(ch);
  }
}

// 到过的最深处就生成新的一层，否则读下一层。层数在 newLevel 里或者这里加一，不能两处都加。
function nextLevel(): Level {
  if (Dungeon.depth >= Statistics.deepestFloor) {
    return DungeonSetup.newLevel();
  }
  Dungeon.depth += 1;
  return DungeonSaves.loadLevel(Dungeon.hero.heroClass);
}

function descend(): void {
  const level = nextLevel();
  DungeonSetup.switchLevel(level, level.entrance);
}

function resurrect(): void {
  if (Dungeon.bossLevel()) {
    Dungeon.hero.resurrect(Dungeon.depth);
    Dungeon.depth -= 1;
    const level = DungeonSetup.newLevel();
    DungeonSetup.switchLevel(level, level.entrance);
  } else {
    Dungeon.hero.resurrect(-1);
    DungeonSetup.resetLevel();
  }
  saveAfterResurrect();
}

// 有意和原版不同：原版复活以后到下次切到后台或换层才写游戏文件。死的时候游戏文件已经删掉，
// 网页在过场里被刷新的话整局就没了，所以英雄和关卡都恢复好以后马上写。
// 两次写之间不能有 await，这样它们进浏览器存储的同一个事务。
function saveAfterResurrect(): void {
  DungeonSaves.saveLevel();
  const { heroClass } = Dungeon.hero;
  DungeonSaves.saveGame(DungeonSaves.gameFile(heroClass));
  // 删游戏文件时摘要记成了没有存档，改成不知道，选职业页会重新读文件。
  GamesInProgress.setUnknown(heroClass);
}

// 有意和原版不同：原版换层时只写关卡文件，这里把同一时刻的游戏文件也写进去。网页换层途中可能被刷新，
// 只写关卡文件的话，读档得到新的关卡和旧的英雄，丢在地上的物品多出一份，刚捡的物品没有了。
// 两次写之间不能有 await，这样它们进浏览器存储的同一个事务。
// 见 [写进浏览器存储](/docs/research/dungeon-and-badges.md#写进浏览器存储)。
function saveBeforeLeaving(): void {
  DungeonSaves.saveLevel();
  const { hero } = Dungeon;
  // 英雄死的时候游戏文件已经删掉了，不能写回来。
  if (hero.isAlive()) {
    DungeonSaves.saveGame(DungeonSaves.gameFile(hero.heroClass));
  }
}

function changeBy(way: LeaveWay): void {
  switch (way.kind) {
    case 'descend':
      // 存当前层要在改层数之前：关卡文件名里有层数，游戏文件里也记着层数。
      saveBeforeLeaving();
      descend();
      break;
    case 'fall': {
      saveBeforeLeaving();
      const level = nextLevel();
      DungeonSetup.switchLevel(level, way.intoPit ? level.pitCell() : level.randomRespawnCell());
      break;
    }
    case 'ascend': {
      saveBeforeLeaving();
      Dungeon.depth -= 1;
      const level = DungeonSaves.loadLevel(Dungeon.hero.heroClass);
      DungeonSetup.switchLevel(level, level.exit);
      break;
    }
    case 'return':
      saveBeforeLeaving();
      Dungeon.depth = way.depth;
      DungeonSetup.switchLevel(DungeonSaves.loadLevel(Dungeon.hero.heroClass), way.pos);
      break;
    case 'resurrect':
      resurrect();
      break;
    case 'continue':
      throw new Error('读档用 loadGame，不用 changeLevel。');
  }
}

export function changeLevel(): void {
  const way = takeChange();
  change(way, () => {
    changeBy(way);
  });
}

export function startGame(heroClass: HeroClass, challenges: number, skipFirstStory: boolean): void {
  // 原版从选职业页、死后的菜单开局时都先清掉英雄，所以上一局的时间不会算进来。
  Dungeon.heroOrNull = null;

  change({ kind: 'descend' }, () => {
    DungeonSetup.init(heroClass, challenges);
    if (skipFirstStory) {
      Dungeon.chapters.add(ID_SEWERS);
    }
    descend();
  });
}

export function loadGame(heroClass: HeroClass): void {
  change({ kind: 'continue' }, () => {
    DungeonSaves.loadGame(heroClass);
    // 层数是 -1 的情况只有旧存档才有，不移植。
    DungeonSetup.switchLevel(DungeonSaves.loadLevel(heroClass), Dungeon.hero.pos);
  });
}

export function endWithAmulet(): void {
  // 这时这一层已经关掉，事件是停发的。通关得到的徽章要发出去，下一页显示它。
  setEventsOn(true);
  try {
    Dungeon.win(ResultDescriptions.WIN);
  } finally {
    setEventsOn(false);
  }
  DungeonSaves.deleteGame(Dungeon.hero.heroClass, true);
  // 有意和原版不同：护身符页后面没有离开地牢的那次保存，不在这里写，带挑战通关的徽章刷新页面后就没了。
  Badges.saveGlobal();
}

function showChapter(): void {
  const chapter = CHAPTER_AT.get(Dungeon.depth);
  if (chapter !== undefined && !Dungeon.chapters.has(chapter)) {
    notify({ kind: 'story', chapter });
    Dungeon.chapters.add(chapter);
  }
}

function arriveBy(way: LeaveWay): void {
  const { hero, level } = Dungeon;
  switch (way.kind) {
    case 'resurrect':
      WandOfBlink.appear(hero, level.entrance);
      hero.sprite.rays(8, 0xffff66, true);
      break;
    case 'return':
      WandOfBlink.appear(hero, hero.pos);
      break;
    case 'fall':
      Chasm.heroLand();
      break;
    case 'descend':
      showChapter();
      if (hero.isAlive() && Dungeon.depth !== 22) {
        Badges.validateNoKilling();
      }
      break;
    case 'ascend':
    case 'continue':
      break;
  }
}

// 从上一层掉下来的物品，每件落在一个随机的格子。
function landDropped(): void {
  const dropped = Dungeon.droppedItems.get(Dungeon.depth);
  if (dropped === null) {
    return;
  }
  for (const item of dropped) {
    const pos = Dungeon.level.randomRespawnCell();
    if (item instanceof Potion) {
      item.shatter(pos);
    } else if (item instanceof PlantSeed) {
      Dungeon.level.plant(item, pos);
    } else {
      Dungeon.level.drop(item, pos);
    }
  }
  Dungeon.droppedItems.remove(Dungeon.depth);
}

function welcome(): void {
  const { depth, level } = Dungeon;

  if (depth < Statistics.deepestFloor) {
    GLog.h(TXT_WELCOME_BACK, depth);
  } else {
    GLog.h(TXT_WELCOME, depth);
    notify({ kind: 'sound', name: Assets.SND_DESCEND });
  }

  switch (level.feeling) {
    case 'CHASM':
      GLog.w(TXT_CHASM);
      break;
    case 'WATER':
      GLog.w(TXT_WATER);
      break;
    case 'GRASS':
      GLog.w(TXT_GRASS);
      break;
    case 'NONE':
      break;
  }

  // 只要是这种关卡就取一次随机数，读档出来的暗门数是 0 也取。
  if (level instanceof RegularLevel && level.secretDoors > Random.IntRange(3, 4)) {
    GLog.w(TXT_SECRETS);
  }

  if (Dungeon.nightMode && !Dungeon.bossLevel()) {
    GLog.w(TXT_NIGHT_MODE);
  }
}

export function enterLevel(): void {
  const way = takeArrival();
  const { hero, level } = Dungeon;

  // 换层途中发出的编号没有画面交还，要先清掉，否则那些角色会一直算在移动。
  clearWaits();
  QuickSlot.secondShown = QuickSlot.secondaryValue !== null;
  GameScene.isOpen = true;
  setEventsOn(true);
  // 结算途中就可能要求离开下一层，所以要在结算之前标上。
  clearChange();
  markEntered();

  if (Statistics.amuletObtained) {
    for (const mob of level.mobs) {
      mob.beckon(hero.pos);
    }
  }

  hero.belongings.countIronKeys();

  arriveBy(way);
  landDropped();
  welcome();

  // 摔死时 deleteGame 刚把标志设成假，不能改回真。英雄死了时游戏文件已经删掉，不能写回来。
  if (hero.isAlive()) {
    DungeonSaves.playing = true;
    DungeonSaves.saveAll();
  }
}
