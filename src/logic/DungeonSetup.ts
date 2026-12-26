// 对应 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#init,newLevel,resetLevel,switchLevel)。
// 只由 LevelChange.ts 调用。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Level } from '@logic/levels/Level';
import { Actor } from '@logic/actors/Actor';
import { Light } from '@logic/actors/buffs/Light';
import { Hero } from '@logic/actors/hero/Hero';
import { initHero } from '@logic/actors/hero/init-hero';
import { BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { Journal } from '@logic/Journal';
import { CavesBossLevel } from '@logic/levels/CavesBossLevel';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { CityLevel } from '@logic/levels/CityLevel';
import { DeadEndLevel } from '@logic/levels/DeadEndLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { LastLevel } from '@logic/levels/LastLevel';
import { LastShopLevel } from '@logic/levels/LastShopLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { PrisonBossLevel } from '@logic/levels/PrisonBossLevel';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { Room } from '@logic/levels/Room';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { clock } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { QuickSlot } from '@logic/QuickSlot';
import { Statistics } from '@logic/Statistics';
import { SparseArray } from '@shared/SparseArray';

// 每一层用哪个关卡类。
const LEVELS: readonly (readonly [lastDepth: number, make: () => Level])[] = [
  [4, () => new SewerLevel()],
  [5, () => new SewerBossLevel()],
  [9, () => new PrisonLevel()],
  [10, () => new PrisonBossLevel()],
  [14, () => new CavesLevel()],
  [15, () => new CavesBossLevel()],
  [19, () => new CityLevel()],
  [20, () => new CityBossLevel()],
  [21, () => new LastShopLevel()],
  [24, () => new HallsLevel()],
  [25, () => new HallsBossLevel()],
  [26, () => new LastLevel()],
];

// depth 从 1 开始。超过最后一层是死胡同，最深层数减回去。
function levelAt(depth: number): Level {
  const found = LEVELS.find(([lastDepth]) => depth <= lastDepth);
  if (found !== undefined) {
    return found[1]();
  }
  Statistics.deepestFloor -= 1;
  return new DeadEndLevel();
}

export class DungeonSetup {
  // 次序不能动，后面的步骤依赖前面的，见 [开新局](/docs/research/original/dungeon-and-badges.md#开新局)。
  static init(heroClass: HeroClass, challenges: number): void {
    Dungeon.challenges = challenges;

    Actor.clear();

    PathFinder.setMapSize(LevelGrid.WIDTH, LevelGrid.HEIGHT);

    Scroll.initLabels();
    Potion.initColors();
    Wand.initWoods();
    Ring.initGems();

    Statistics.reset();
    Journal.reset();

    Dungeon.depth = 0;
    Dungeon.gold = 0;

    Dungeon.droppedItems = new SparseArray();

    Dungeon.potionOfStrength = 0;
    Dungeon.scrollsOfUpgrade = 0;
    Dungeon.scrollsOfEnchantment = 0;
    Dungeon.dewVial = true;

    Dungeon.chapters = new Set();

    GhostQuest.reset();
    WandmakerQuest.reset();
    BlacksmithQuest.reset();
    ImpQuest.reset();

    Room.shuffleTypes();

    QuickSlot.primaryValue = null;
    QuickSlot.secondaryValue = null;

    Dungeon.hero = new Hero();
    Dungeon.hero.live();

    Badges.reset();

    initHero(heroClass, Dungeon.hero);
  }

  // 层数由这里加一。生成期间 Dungeon.level 一直是 null，关卡代码靠它判断是不是正在生成。
  static newLevel(): Level {
    Dungeon.levelOrNull = null;
    Actor.clear();

    Dungeon.depth += 1;
    if (Dungeon.depth > Statistics.deepestFloor) {
      Statistics.deepestFloor = Dungeon.depth;

      // 上一层有没有杀过怪。新一层的资格在生成以后才重设。
      Statistics.completedWithNoKilling = Statistics.qualifiedForNoKilling;
    }

    Dungeon.visible.fill(false);

    const level = levelAt(Dungeon.depth);

    level.create();

    Statistics.qualifiedForNoKilling = !Dungeon.bossLevel();

    return level;
  }

  static resetLevel(): void {
    Actor.clear();

    Dungeon.visible.fill(false);

    Dungeon.level.reset();
    DungeonSetup.switchLevel(Dungeon.level, Dungeon.level.entrance);
  }

  // pos 是 -1 时落在出口。
  static switchLevel(level: Level, pos: number): void {
    const { hero } = Dungeon;

    Dungeon.nightMode = clock.hour() < 7;

    Dungeon.level = level;
    // 英雄这时按上一层的位置登记，后面改位置也不重新登记，和原版一样。
    Actor.init();

    // 原版调用两次，加进去的是第二次造的。造它没有别的作用，所以这里只调用一次。
    const respawner = level.respawner();
    if (respawner !== null) {
      Actor.add(respawner);
    }

    hero.pos = pos === -1 ? level.exit : pos;

    hero.viewDistance =
      hero.buff(Light) === null ? level.viewDistance : Math.max(Light.DISTANCE, level.viewDistance);

    Dungeon.observe();
  }
}
