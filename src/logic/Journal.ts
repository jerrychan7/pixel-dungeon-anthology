// 对应 [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Journal,Feature,WELL_OF_HEALTH,WELL_OF_AWARENESS,WELL_OF_TRANSMUTATION,SACRIFICIAL_FIRE,ALCHEMY,GARDEN,STATUE,GHOST,WANDMAKER,TROLL,IMP,desc,Record,FEATURE,DEPTH,feature,depth,compareTo,restoreFromBundle,storeInBundle,records,reset,JOURNAL,add,remove)。
// 原版的内部类 Feature、Record 在这里叫 JournalFeature、JournalRecord。

import { t } from '@logic/i18n';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import { Dungeon } from '@logic/Dungeon';
import { onReset } from '@logic/reset';

// 按原版的声明次序排列。名字写进存档，desc 是显示的文字。
const names = {
  WELL_OF_HEALTH: 'WELL_OF_HEALTH',
  WELL_OF_AWARENESS: 'WELL_OF_AWARENESS',
  WELL_OF_TRANSMUTATION: 'WELL_OF_TRANSMUTATION',
  SACRIFICIAL_FIRE: 'SACRIFICIAL_FIRE',
  ALCHEMY: 'ALCHEMY',
  GARDEN: 'GARDEN',
  STATUE: 'STATUE',

  GHOST: 'GHOST',
  WANDMAKER: 'WANDMAKER',
  TROLL: 'TROLL',
  IMP: 'IMP',
} as const;

export type JournalFeature = keyof typeof names;

const values: readonly JournalFeature[] = Object.values(names);

const descriptions: Readonly<Record<JournalFeature, () => string>> = {
  WELL_OF_HEALTH: () => t('Journal.wellOfHealth'),
  WELL_OF_AWARENESS: () => t('Journal.wellOfAwareness'),
  WELL_OF_TRANSMUTATION: () => t('Journal.wellOfTransmutation'),
  SACRIFICIAL_FIRE: () => t('Journal.sacrificialFire'),
  ALCHEMY: () => t('Journal.alchemy'),
  GARDEN: () => t('Journal.garden'),
  STATUE: () => t('Journal.statue'),

  GHOST: () => t('Journal.ghost'),
  WANDMAKER: () => t('Journal.wandmaker'),
  TROLL: () => t('Journal.troll'),
  IMP: () => t('Journal.imp'),
};

function desc(feature: JournalFeature): string {
  return descriptions[feature]();
}

export const JournalFeature = { ...names, values, desc };

const FEATURE = 'feature';
const DEPTH = 'depth';

const JOURNAL = 'journal';

export class JournalRecord implements Bundlable {
  // 默认值只给读档用，恢复时马上覆盖。
  feature: JournalFeature;
  depth: number;

  constructor(feature: JournalFeature = 'WELL_OF_HEALTH', depth = 0) {
    this.feature = feature;
    this.depth = depth;
  }

  // 层数大的排在前面。
  compareTo(another: JournalRecord): number {
    return another.depth - this.depth;
  }

  restoreFromBundle(bundle: Bundle): void {
    const name = bundle.getString(FEATURE);
    const feature = values.find((value) => value === name);
    if (feature === undefined) {
      throw new RangeError(`JournalFeature：不认识的种类 ${name}。`);
    }
    this.feature = feature;
    this.depth = bundle.getInt(DEPTH);
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(FEATURE, this.feature);
    bundle.put(DEPTH, this.depth);
  }
}

// 当前这一局的日志。
export class Journal {
  // 按记下的先后排列。原版的日志窗口直接对它排序；这里由 GameQueries.journal() 返回排好的副本，不改它。
  static records: JournalRecord[] = [];

  static reset(): void {
    Journal.records = [];
  }

  static storeInBundle(bundle: Bundle): void {
    bundle.put(JOURNAL, Journal.records);
  }

  static restoreFromBundle(bundle: Bundle): void {
    Journal.records = [];
    // 有意和原版不同，和排行榜里的坏记录同样处理：某一项读不出来时跳过它，不让整局读不进来。
    // 原版把它当成空项留在列表里，记日志或打开日志窗口时出错。漏登记类编号的错误由容器照常抛出。
    // 数组里有不是对象的项时 Bundle.getCollection 在那里停下，后面的项读不到，和原版一致。
    for (const record of bundle.getCollection(JOURNAL)) {
      if (record instanceof JournalRecord) {
        Journal.records.push(record);
      } else {
        console.error('存档里的日志有一条读不出来，跳过它');
      }
    }
  }

  // 记在当前层。同一层已经有同一种时不重复记。
  static add(feature: JournalFeature): void {
    if (Journal.indexOf(feature) === -1) {
      Journal.records.push(new JournalRecord(feature, Dungeon.depth));
    }
  }

  // 只去掉当前层的那一条。
  static remove(feature: JournalFeature): void {
    const index = Journal.indexOf(feature);
    if (index !== -1) {
      Journal.records.splice(index, 1);
    }
  }

  private static indexOf(feature: JournalFeature): number {
    return Journal.records.findIndex(
      (record) => record.feature === feature && record.depth === Dungeon.depth,
    );
  }
}

onReset(() => {
  Journal.reset();
});
