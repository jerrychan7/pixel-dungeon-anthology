// 对应 [Rankings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Rankings.java#Rankings,INSTANCE,TABLE_SIZE,RANKINGS_FILE,DETAILS_FILE,records,lastRecord,totalNumber,wonNumber,submit,score,RECORDS,LATEST,TOTAL,WON,save,load,Record,REASON,WIN,SCORE,TIER,GAME,info,win,heroClass,armorTier,gameFile,restoreFromBundle,storeInBundle,scoreComparator)。
// 原版是只有一个常量的枚举，这里写成静态成员，Rankings.INSTANCE.submit 写成 Rankings.submit。内部类 Record 叫 RankingsRecord。

import { isResultKind, type ResultCause } from '@logic/result-cause';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { clock, files } from '@logic/outside';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

const RECORDS = 'records';
const LATEST = 'latest';
const TOTAL = 'total';
const WON = 'won';

const REASON = 'reason';
const WIN = 'win';
const SCORE = 'score';
const TIER = 'tier';
const GAME = 'gameFile';
// 原版没有这四个键：reason 的标识和参数，换语言时按它们重新拼。
const CAUSE = 'cause';
const CAUSE_DEPTH = 'causeDepth';
const CAUSE_SUBJECT = 'causeSubject';
const CAUSE_OTHER = 'causeOtherName';

export class RankingsRecord implements Bundlable {
  // 死因或者胜利的文字。没有登记过死因时是 null，存过再读回来是空字符串。
  info: string | null = null;
  // info 的标识。以前的记录和认不出来的是 null，原样显示 info。
  cause: ResultCause | null = null;
  win = false;

  heroClass: HeroClass = HeroClass.ROGUE;
  armorTier = 0;

  score = 0;

  // 那一局的完整存档。
  gameFile = '';

  restoreFromBundle(bundle: Bundle): void {
    this.info = bundle.getString(REASON);
    const kind = bundle.getString(CAUSE);
    // 更新版本写的、这一版不认识的死因当成没有。
    const depth = bundle.getInt(CAUSE_DEPTH);
    // 除了通关都要有层数（读不到时是 0），缺了也当成没有。
    this.cause =
      isResultKind(kind) && (kind === 'win' || depth > 0)
        ? {
            kind,
            depth,
            subject: bundle.getString(CAUSE_SUBJECT),
            otherName: bundle.getBoolean(CAUSE_OTHER),
          }
        : null;
    this.win = bundle.getBoolean(WIN);
    this.score = bundle.getInt(SCORE);

    this.heroClass = HeroClass.restoreInBundle(bundle);
    this.armorTier = bundle.getInt(TIER);

    this.gameFile = bundle.getString(GAME);
  }

  storeInBundle(bundle: Bundle): void {
    // 原版写 null 等于不写这个键。
    if (this.info !== null) {
      bundle.put(REASON, this.info);
    }
    if (this.cause !== null) {
      bundle.put(CAUSE, this.cause.kind);
      bundle.put(CAUSE_DEPTH, this.cause.depth);
      bundle.put(CAUSE_SUBJECT, this.cause.subject);
      bundle.put(CAUSE_OTHER, this.cause.otherName);
    }
    bundle.put(WIN, this.win);
    bundle.put(SCORE, this.score);

    HeroClass.storeInBundle(this.heroClass, bundle);
    bundle.put(TIER, this.armorTier);

    bundle.put(GAME, this.gameFile);
  }
}

function score(win: boolean): number {
  return (
    (Statistics.goldCollected + Dungeon.hero.lvl * Statistics.deepestFloor * 100) * (win ? 2 : 1)
  );
}

// 文件不存在时当成没有。整个文件读不出来时先另存一份，再当成没有，见
// [文件坏了](/docs/research/original/dungeon-and-badges.md#文件坏了)。
function readFile(): Bundle | null {
  try {
    return files.read(Rankings.RANKINGS_FILE);
  } catch (error) {
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    console.error('排行榜文件读不出来，另存一份以后重新开始', error);
    files.setAside(Rankings.RANKINGS_FILE);
    return null;
  }
}

export class Rankings {
  static readonly TABLE_SIZE = 6;

  static readonly RANKINGS_FILE = 'rankings.dat';

  // 还没有读过文件时是 null。
  static recordsOrNull: RankingsRecord[] | null = null;
  // 最近一局在 records 里的位置。那一条读不出来被跳过时是 -1。
  static lastRecord = 0;
  static totalNumber = 0;
  static wonNumber = 0;

  // 按分数从高到低。要先调用 load。
  static get records(): RankingsRecord[] {
    return present(Rankings.recordsOrNull, 'Rankings.records，要先调用 load');
  }

  static submit(win: boolean): void {
    Rankings.load();
    const { records } = Rankings;

    const rec = new RankingsRecord();
    rec.info = Dungeon.resultReason;
    rec.cause = Dungeon.resultCause;
    rec.win = win;
    rec.heroClass = Dungeon.hero.heroClass;
    rec.armorTier = Dungeon.hero.tier();
    rec.score = score(win);
    // saveGame 自己吞掉错误，所以存失败时也记着文件名，和原版一样。
    rec.gameFile = `game_${clock.now()}.dat`;
    DungeonSaves.saveGame(rec.gameFile);

    records.push(rec);

    // 分数相同时保持原来的先后，新的一局排在后面。
    records.sort((lhs, rhs) => rhs.score - lhs.score);

    Rankings.lastRecord = records.indexOf(rec);
    if (records.length > Rankings.TABLE_SIZE) {
      // 新的一局总是留下：它在最后时，去掉它前面的那条。
      let removed = records.length - 1;
      if (Rankings.lastRecord === removed) {
        removed -= 1;
        Rankings.lastRecord -= 1;
      }
      for (const { gameFile } of records.splice(removed, 1)) {
        if (gameFile.length > 0) {
          files.delete(gameFile);
        }
      }
    }

    Rankings.totalNumber += 1;
    if (win) {
      Rankings.wonNumber += 1;
    }

    Badges.validateGamesPlayed();

    Rankings.save();
  }

  static save(): void {
    const bundle = files.newBundle();
    bundle.put(RECORDS, Rankings.records);
    bundle.put(LATEST, Rankings.lastRecord);
    bundle.put(TOTAL, Rankings.totalNumber);
    bundle.put(WON, Rankings.wonNumber);
    files.write(Rankings.RANKINGS_FILE, bundle);
  }

  // 只读一次，以后都用内存里的。
  static load(): void {
    if (Rankings.recordsOrNull !== null) {
      return;
    }

    const bundle = readFile();
    if (bundle === null) {
      Rankings.recordsOrNull = [];
      return;
    }

    // 有意和原版不同：某一项读不出来时跳过它，其余照常用。原版把它当成空项留在列表里，读到时出错，整个榜打不开。
    const stored = bundle.getCollection(RECORDS);
    const storedLatest = bundle.getInt(LATEST);
    const records: RankingsRecord[] = [];
    // 最近一局在跳过以后的列表里的位置。它自己读不出来时是 -1，不标任何一条。
    let latest = storedLatest;
    stored.forEach((record, index) => {
      if (record instanceof RankingsRecord) {
        records.push(record);
      } else if (index < storedLatest) {
        latest -= 1;
      } else if (index === storedLatest) {
        latest = -1;
      }
    });

    Rankings.recordsOrNull = records;
    Rankings.lastRecord = latest;
    // 旧文件没有后面两个数，用列表里的代替。跳过了记录时，文件里存的数不减。
    Rankings.totalNumber = bundle.getInt(TOTAL) || records.length;
    Rankings.wonNumber = bundle.getInt(WON) || records.filter((rec) => rec.win).length;

    const skipped = stored.length - records.length;
    if (skipped > 0) {
      console.error(`排行榜文件有 ${skipped} 条记录读不出来，跳过它们，原文件另存一份`);
      // setAside 会删掉原文件，所以马上把读出来的记录写回去。写回以后文件里没有坏记录，不会再另存第二次。
      files.setAside(Rankings.RANKINGS_FILE);
      Rankings.save();
    }
  }
}

onReset(() => {
  Rankings.recordsOrNull = null;
  Rankings.lastRecord = 0;
  Rankings.totalNumber = 0;
  Rankings.wonNumber = 0;
});
