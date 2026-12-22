// 对应 [Journal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Journal.java#Journal,Feature,WELL_OF_HEALTH,WELL_OF_AWARENESS,WELL_OF_TRANSMUTATION,SACRIFICIAL_FIRE,ALCHEMY,GARDEN,STATUE,GHOST,WANDMAKER,TROLL,IMP,desc,Record,FEATURE,DEPTH,feature,depth,compareTo,restoreFromBundle,storeInBundle,records,reset,JOURNAL,add,remove)。
// 原版的内部类 Feature、Record 在这里叫 JournalFeature、JournalRecord。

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

const descriptions: Readonly<Record<JournalFeature, string>> = {
  WELL_OF_HEALTH: 'Well of Health',
  WELL_OF_AWARENESS: 'Well of Awareness',
  WELL_OF_TRANSMUTATION: 'Well of Transmutation',
  SACRIFICIAL_FIRE: 'Sacrificial chamber',
  ALCHEMY: 'Alchemy pot',
  GARDEN: 'Garden',
  STATUE: 'Animated statue',

  GHOST: 'Sad ghost',
  WANDMAKER: 'Old wandmaker',
  TROLL: 'Troll blacksmith',
  IMP: 'Ambitious imp',
};

function desc(feature: JournalFeature): string {
  return descriptions[feature];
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
  // 日志窗口会直接对它排序，次序会带进存档。
  static records: JournalRecord[] = [];

  static reset(): void {
    Journal.records = [];
  }

  static storeInBundle(bundle: Bundle): void {
    bundle.put(JOURNAL, Journal.records);
  }

  static restoreFromBundle(bundle: Bundle): void {
    Journal.records = [];
    for (const record of bundle.getCollection(JOURNAL)) {
      if (!(record instanceof JournalRecord)) {
        throw new TypeError('存档里的日志有一项不是记录，或者没有恢复成功。');
      }
      Journal.records.push(record);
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
