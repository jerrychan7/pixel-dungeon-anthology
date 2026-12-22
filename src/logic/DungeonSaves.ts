// 对应 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#RG_GAME_FILE,RG_DEPTH_FILE,WR_GAME_FILE,WR_DEPTH_FILE,MG_GAME_FILE,MG_DEPTH_FILE,RN_GAME_FILE,RN_DEPTH_FILE,VERSION,CHALLENGES,HERO,GOLD,DEPTH,LEVEL,DROPPED,POS,SOU,SOE,DV,CHAPTERS,QUESTS,BADGES,gameFile,depthFile,saveGame,saveLevel,saveAll,loadGame,loadLevel,deleteGame,gameBundle,preview)。
// 原版按文件名读档的 loadGame 在这里叫 loadGameFile。

import type { Bundle } from '@logic/Bundlable';
import type { GamesInProgressInfo } from '@logic/GamesInProgress';
import { Actor } from '@logic/actors/Actor';
import { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { abandonResurrect } from '@logic/actors/hero/HeroDeath';
import { BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GamesInProgress } from '@logic/GamesInProgress';
import { Item } from '@logic/items/Item';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { Journal } from '@logic/Journal';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Room } from '@logic/levels/Room';
import { files } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { QuickSlot } from '@logic/QuickSlot';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { SparseArray } from '@shared/SparseArray';
import { Utils } from '@shared/Utils';

const GAME_FILES: Readonly<Record<HeroClass, string>> = {
  WARRIOR: 'warrior.dat',
  MAGE: 'mage.dat',
  ROGUE: 'game.dat',
  HUNTRESS: 'ranger.dat',
};

const DEPTH_FILES: Readonly<Record<HeroClass, string>> = {
  WARRIOR: 'warrior%d.dat',
  MAGE: 'mage%d.dat',
  ROGUE: 'depth%d.dat',
  HUNTRESS: 'ranger%d.dat',
};

const VERSION = 'version';
const CHALLENGES = 'challenges';
const HERO = 'hero';
const GOLD = 'gold';
const DEPTH = 'depth';
const LEVEL = 'level';
const DROPPED = 'dropped%d';
const POS = 'potionsOfStrength';
const SOU = 'scrollsOfEnhancement';
const SOE = 'scrollsOfEnchantment';
const DV = 'dewVial';
const CHAPTERS = 'chapters';
const QUESTS = 'quests';
const BADGES = 'badges';

function depthFile(cl: HeroClass, depth: number): string {
  return Utils.format(DEPTH_FILES[cl], depth);
}

function writeGame(fileName: string): void {
  const bundle = files.newBundle();

  bundle.put(VERSION, DungeonSaves.version);
  bundle.put(CHALLENGES, Dungeon.challenges);
  bundle.put(HERO, Dungeon.hero);
  bundle.put(GOLD, Dungeon.gold);
  bundle.put(DEPTH, Dungeon.depth);

  for (const depth of Dungeon.droppedItems.keyArray()) {
    bundle.put(Utils.format(DROPPED, depth), Dungeon.droppedItems.get(depth) ?? []);
  }

  bundle.put(POS, Dungeon.potionOfStrength);
  bundle.put(SOU, Dungeon.scrollsOfUpgrade);
  bundle.put(SOE, Dungeon.scrollsOfEnchantment);
  bundle.put(DV, Dungeon.dewVial);

  bundle.put(CHAPTERS, [...Dungeon.chapters]);

  const quests = files.newBundle();
  GhostQuest.storeInBundle(quests);
  WandmakerQuest.storeInBundle(quests);
  BlacksmithQuest.storeInBundle(quests);
  ImpQuest.storeInBundle(quests);
  bundle.put(QUESTS, quests);

  Room.storeRoomsInBundle(bundle);

  Statistics.storeInBundle(bundle);
  Journal.storeInBundle(bundle);

  QuickSlot.save(bundle);

  Scroll.save(bundle);
  Potion.save(bundle);
  Wand.save(bundle);
  Ring.save(bundle);

  const badges = files.newBundle();
  Badges.saveLocal(badges);
  bundle.put(BADGES, badges);

  files.write(fileName, bundle);
}

function restoreDropped(bundle: Bundle): void {
  Dungeon.droppedItems = new SparseArray();
  for (let depth = 2; depth <= Statistics.deepestFloor + 1; depth += 1) {
    const dropped = bundle.getCollection(Utils.format(DROPPED, depth)).map((item) => {
      if (!(item instanceof Item)) {
        throw new TypeError('存档里掉进坑里的东西不是物品，或者恢复不了。');
      }
      return item;
    });
    if (dropped.length > 0) {
      Dungeon.droppedItems.put(depth, dropped);
    }
  }
}

export class DungeonSaves {
  // 有没有正在进行的一局。是假时 saveAll 不存档，什么时候改见
  // [什么时候调用 saveAll](/docs/research/dungeon-and-badges.md#什么时候调用-saveall)。
  static playing = false;

  // 应用的版本号，由应用入口写。只写进存档，读出来不用。
  static version = '???';

  static gameFile(cl: HeroClass): string {
    return GAME_FILES[cl];
  }

  // 出错时不抛出，和原版一样只把摘要标成未知。漏登记是程序写错，照样抛出。
  static saveGame(fileName: string): void {
    try {
      writeGame(fileName);
    } catch (error) {
      GamesInProgress.setUnknown(Dungeon.hero.heroClass);
      if (error instanceof NotRegisteredError) {
        throw error;
      }
      console.error('存游戏文件失败', error);
    }
  }

  static saveLevel(): void {
    const bundle = files.newBundle();
    bundle.put(LEVEL, Dungeon.level);
    files.write(depthFile(Dungeon.hero.heroClass, Dungeon.depth), bundle);
  }

  // 英雄死了、正在问要不要复活时，当作放弃复活。进入一层时的那次存档不能走到这里，由调用方先判断。
  static saveAll(): void {
    const { hero } = Dungeon;
    if (hero.isAlive()) {
      if (DungeonSaves.playing) {
        Actor.fixTime();
        DungeonSaves.saveGame(DungeonSaves.gameFile(hero.heroClass));
        DungeonSaves.saveLevel();

        GamesInProgress.set(hero.heroClass, Dungeon.depth, hero.lvl, Dungeon.challenges !== 0);
      }
    } else {
      abandonResurrect();
    }
  }

  static loadGame(cl: HeroClass): void {
    DungeonSaves.loadGameFile(DungeonSaves.gameFile(cl), true);
  }

  // 次序不能动，见 [读游戏文件](/docs/research/dungeon-and-badges.md#读游戏文件)。
  // fullLoad 是假时用来看排行榜里的旧记录，不恢复章节、任务和特殊房间，其余照样覆盖当前这一局。
  static loadGameFile(fileName: string, fullLoad = false): void {
    const bundle = DungeonSaves.gameBundle(fileName);

    if (!fullLoad) {
      DungeonSaves.playing = false;
    }

    Dungeon.challenges = bundle.getInt(CHALLENGES);

    Dungeon.levelOrNull = null;
    Dungeon.depth = -1;

    if (fullLoad) {
      PathFinder.setMapSize(LevelGrid.WIDTH, LevelGrid.HEIGHT);
    }

    Scroll.restore(bundle);
    Potion.restore(bundle);
    Wand.restore(bundle);
    Ring.restore(bundle);

    Dungeon.potionOfStrength = bundle.getInt(POS);
    Dungeon.scrollsOfUpgrade = bundle.getInt(SOU);
    Dungeon.scrollsOfEnchantment = bundle.getInt(SOE);
    Dungeon.dewVial = bundle.getBoolean(DV);

    if (fullLoad) {
      Dungeon.chapters = new Set(bundle.getIntArray(CHAPTERS) ?? []);

      const quests = bundle.getBundle(QUESTS);
      if (quests.isNull()) {
        GhostQuest.reset();
        WandmakerQuest.reset();
        BlacksmithQuest.reset();
        ImpQuest.reset();
      } else {
        GhostQuest.restoreFromBundle(quests);
        WandmakerQuest.restoreFromBundle(quests);
        BlacksmithQuest.restoreFromBundle(quests);
        ImpQuest.restoreFromBundle(quests);
      }

      Room.restoreRoomsFromBundle(bundle);
    }

    const badges = bundle.getBundle(BADGES);
    if (badges.isNull()) {
      Badges.reset();
    } else {
      Badges.loadLocal(badges);
    }

    QuickSlot.restore(bundle);

    Dungeon.heroOrNull = null;
    const hero = bundle.get(HERO);
    if (!(hero instanceof Hero)) {
      throw new TypeError('存档里的英雄恢复不了。');
    }
    Dungeon.hero = hero;

    QuickSlot.compress();

    Dungeon.gold = bundle.getInt(GOLD);
    Dungeon.depth = bundle.getInt(DEPTH);

    Statistics.restoreFromBundle(bundle);
    Journal.restoreFromBundle(bundle);

    restoreDropped(bundle);
  }

  // 按当前层数读。只返回，不赋给 Dungeon.level。
  static loadLevel(cl: HeroClass): Level {
    Dungeon.levelOrNull = null;
    Actor.clear();

    const level = DungeonSaves.gameBundle(depthFile(cl, Dungeon.depth)).get(LEVEL);
    if (!(level instanceof Level)) {
      throw new TypeError('存档里的关卡恢复不了。');
    }
    return level;
  }

  static deleteGame(cl: HeroClass, deleteLevels: boolean): void {
    DungeonSaves.playing = false;

    files.delete(DungeonSaves.gameFile(cl));

    if (deleteLevels) {
      let depth = 1;
      while (files.delete(depthFile(cl, depth))) {
        depth += 1;
      }
    }

    GamesInProgress.delete(cl);
  }

  // 文件不存在，或者内容坏了，都抛错。
  static gameBundle(fileName: string): Bundle {
    const bundle = files.read(fileName);
    if (bundle === null) {
      throw new Error(`没有存档文件 ${fileName}。`);
    }
    return bundle;
  }

  static preview(info: GamesInProgressInfo, bundle: Bundle): void {
    info.depth = bundle.getInt(DEPTH);
    info.challenges = bundle.getInt(CHALLENGES) !== 0;
    if (info.depth === -1) {
      info.depth = bundle.getInt('maxDepth');
    }
    Hero.preview(info, bundle.getBundle(HERO));
  }
}

onReset(() => {
  DungeonSaves.playing = false;
  DungeonSaves.version = '???';
});
