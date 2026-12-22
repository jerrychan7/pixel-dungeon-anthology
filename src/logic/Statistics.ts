// 对应 [Statistics.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Statistics.java#Statistics,goldCollected,deepestFloor,enemiesSlain,foodEaten,potionsCooked,piranhasKilled,nightHunt,ankhsUsed,duration,qualifiedForNoKilling,completedWithNoKilling,amuletObtained,reset,GOLD,DEEPEST,SLAIN,FOOD,ALCHEMY,PIRANHAS,NIGHT,ANKHS,DURATION,AMULET,storeInBundle,restoreFromBundle)。

import type { Bundle } from '@logic/Bundlable';
import { onReset } from '@logic/reset';

// 当前这一局的统计，全局只有一份。
export class Statistics {
  static goldCollected = 0;
  static deepestFloor = 0;
  static enemiesSlain = 0;
  static foodEaten = 0;
  static potionsCooked = 0;
  static piranhasKilled = 0;
  static nightHunt = 0;
  static ankhsUsed = 0;

  static duration = 0;

  // 这两个不进存档，读档以后保持内存里原来的值。
  static qualifiedForNoKilling = false;
  static completedWithNoKilling = false;

  static amuletObtained = false;

  // 和原版一样不重置 completedWithNoKilling，它由生成新的一层的代码重新赋值。
  static reset(): void {
    Statistics.goldCollected = 0;
    Statistics.deepestFloor = 0;
    Statistics.enemiesSlain = 0;
    Statistics.foodEaten = 0;
    Statistics.potionsCooked = 0;
    Statistics.piranhasKilled = 0;
    Statistics.nightHunt = 0;
    Statistics.ankhsUsed = 0;

    Statistics.duration = 0;

    Statistics.qualifiedForNoKilling = false;

    Statistics.amuletObtained = false;
  }

  private static readonly GOLD = 'score';
  private static readonly DEEPEST = 'maxDepth';
  private static readonly SLAIN = 'enemiesSlain';
  private static readonly FOOD = 'foodEaten';
  private static readonly ALCHEMY = 'potionsCooked';
  // 原版就是这样拼的。
  private static readonly PIRANHAS = 'priranhas';
  private static readonly NIGHT = 'nightHunt';
  private static readonly ANKHS = 'ankhsUsed';
  private static readonly DURATION = 'duration';
  private static readonly AMULET = 'amuletObtained';

  static storeInBundle(bundle: Bundle): void {
    bundle.put(Statistics.GOLD, Statistics.goldCollected);
    bundle.put(Statistics.DEEPEST, Statistics.deepestFloor);
    bundle.put(Statistics.SLAIN, Statistics.enemiesSlain);
    bundle.put(Statistics.FOOD, Statistics.foodEaten);
    bundle.put(Statistics.ALCHEMY, Statistics.potionsCooked);
    bundle.put(Statistics.PIRANHAS, Statistics.piranhasKilled);
    bundle.put(Statistics.NIGHT, Statistics.nightHunt);
    bundle.put(Statistics.ANKHS, Statistics.ankhsUsed);
    bundle.put(Statistics.DURATION, Statistics.duration);
    bundle.put(Statistics.AMULET, Statistics.amuletObtained);
  }

  static restoreFromBundle(bundle: Bundle): void {
    Statistics.goldCollected = bundle.getInt(Statistics.GOLD);
    Statistics.deepestFloor = bundle.getInt(Statistics.DEEPEST);
    Statistics.enemiesSlain = bundle.getInt(Statistics.SLAIN);
    Statistics.foodEaten = bundle.getInt(Statistics.FOOD);
    Statistics.potionsCooked = bundle.getInt(Statistics.ALCHEMY);
    Statistics.piranhasKilled = bundle.getInt(Statistics.PIRANHAS);
    Statistics.nightHunt = bundle.getInt(Statistics.NIGHT);
    Statistics.ankhsUsed = bundle.getInt(Statistics.ANKHS);
    Statistics.duration = bundle.getFloat(Statistics.DURATION);
    Statistics.amuletObtained = bundle.getBoolean(Statistics.AMULET);
  }
}

onReset(() => {
  Statistics.reset();
  Statistics.completedWithNoKilling = false;
});
