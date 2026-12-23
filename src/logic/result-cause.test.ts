// 死因和通关语：存进排行榜的是英文整句加标识，显示时按当前语言拼。新写的。

import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import type { Bundlable } from '@logic/Bundlable';
import { Mob } from '@logic/actors/mobs/Mob';
import { setLanguage } from '@shared/i18n';
import { LANGUAGE_CODES, languageInfo } from '@shared/languages';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { Rankings, RankingsRecord } from '@logic/Rankings';
import { registerAll, storedClasses } from '@logic/register-all';
import { actorsMobs } from '@logic/register/actors-mobs';
import {
  describeResult,
  killedByBoss,
  killedByMob,
  killedByWand,
  causeOf,
  OTHER_NAMES,
  SUBJECTS,
  type ResultCause,
} from '@logic/result-cause';
import { registerStored } from '@logic/testing/register-stored';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { useTestLanguage, messagesOf } from '@logic/testing/use-language';
import { Statistics } from '@logic/Statistics';
import { present } from '@shared/at';

const DEPTH = 3;

function make(id: string): Bundlable {
  const entry = storedClasses().find((one) => one.id === id);
  if (entry?.restorable !== true) {
    throw new Error(`没有 ${id}`);
  }
  return new entry.cl();
}

function mob(id: string): Mob {
  const made = make(id);
  if (!(made instanceof Mob)) {
    throw new TypeError(`${id} 不是怪物`);
  }
  return made;
}

beforeEach(() => {
  resetLogic({ seed: 1, output: new FakeView() });
  registerAll();
  registerStored(storedClasses());
  Potion.initColors();
  Scroll.initLabels();
  Wand.initWoods();
  Ring.initGems();
  Generator.reset();
});

afterEach(() => {
  setLanguage('en');
});

test('主语的英文名和对象自己的名字一致，能打到英雄的怪物都在表里', () => {
  for (const [id, name] of SUBJECTS) {
    const subject = make(id);
    const actual = subject instanceof Wand ? subject.trueName() : mob(id).name;
    expect([id, name()]).toEqual([id, actual]);
  }
  // Yog 本体不攻击。
  const missing = actorsMobs
    .stored()
    .map((entry) => entry.id)
    .filter((id) => !SUBJECTS.has(id) && id !== 'actors.mobs.Yog');
  expect(missing).toEqual([]);
});

/** 走一遍记死因、写排行榜文件、读回来。 */
function record(reason: string): RankingsRecord {
  const rec = new RankingsRecord();
  rec.info = reason;
  rec.cause = causeOf(reason, DEPTH);
  Rankings.recordsOrNull = [rec];
  Rankings.save();
  Rankings.recordsOrNull = null;
  Rankings.load();
  return present(Rankings.records[0], '记录');
}

/** 同一句英文的 cause。 */
function causeFor(reason: string): ResultCause | null {
  const found = causeOf(reason, DEPTH);
  if (found !== null) {
    return found;
  }
  const subjects = [
    ['mob', 'actors.mobs.Gnoll', 'gnoll'],
    ['boss', 'actors.mobs.Goo', 'Goo'],
    ['wand', 'items.wands.WandOfLightning', 'Wand of Lightning'],
  ] as const;
  const [kind, subject] = present(
    subjects.find(([, , name]) => reason.includes(name)),
    reason,
  );
  return { kind, depth: DEPTH, subject, otherName: false };
}

function shown(rec: RankingsRecord): string {
  return describeResult(present(rec.info, 'info'), rec.cause);
}

describe('中英切换', () => {
  test.each([
    [
      '怪物',
      () => killedByMob(mob('actors.mobs.Gnoll'), DEPTH),
      'Killed by a gnoll scout on level 3',
    ],
    ['首领', () => killedByBoss(mob('actors.mobs.Goo'), DEPTH), 'Killed by the Goo on level 3'],
    [
      '法杖',
      () => killedByWand(new WandOfLightning(), DEPTH),
      'Killed by your own Wand of Lightning on level 3',
    ],
    ['陷阱', () => 'Killed by discharge of lightning trap on level 3', null],
    ['附魔', () => 'Killed by the enchantment of viscosity on level 3', null],
    ['摔死', () => 'Fell to death on level 3', null],
    ['通关', () => 'Obtained the Amulet of Yendor', null],
  ])('%s', (_name, make_, english) => {
    useTestLanguage('zh-Hans');
    const reason = make_();
    if (english !== null) {
      expect(reason).toBe(english);
    }
    const rec = record(reason);
    expect(rec.info).toBe(reason);
    expect(rec.cause).not.toBeNull();
    const chinese = shown(rec);
    expect(chinese.replaceAll('Yendor', '')).not.toMatch(/[A-Za-z]{3,}/);
    expect(chinese).toMatch(/[\u4e00-\u9fff]/);
    setLanguage('en');
    expect(shown(rec)).toBe(reason);
  });

  test('整句的内容', () => {
    const rec = record(killedByMob(mob('actors.mobs.Gnoll'), DEPTH));
    useTestLanguage('zh-Hans');
    expect(shown(rec)).toBe('在第 3 层被豺狼巡查杀死了');
  });

  test.each([
    ['actors.mobs.Goo', 'spawn of Goo', '粘咕的子嗣'],
    ['actors.mobs.Tengu', 'memory of Tengu', '天狗的残影'],
    ['actors.mobs.DM300', 'DM-350', 'DM-350'],
    ['actors.mobs.King', 'undead King of Dwarves', '亡灵矮人国王'],
  ])('不在最深层生成的首领 %s 显示另一个名字', (id, english, chinese) => {
    Potion.initColors();
    Dungeon.depth = DEPTH;
    Statistics.deepestFloor = DEPTH + 1;
    const rec = record(killedByBoss(mob(id), DEPTH));
    expect(rec.info).toBe(`Killed by the ${english} on level 3`);
    expect(rec.cause?.otherName).toBe(true);
    expect(OTHER_NAMES.get(id)?.english).toBe(english);
    useTestLanguage('zh-Hans');
    expect(shown(rec)).toBe(`在第 3 层被${chinese}杀死`);

    setLanguage('en');
    Statistics.deepestFloor = DEPTH;
    Dungeon.depth = DEPTH;
    expect(record(killedByBoss(mob(id), DEPTH)).cause?.otherName).toBe(false);
  });

  test.each(
    // 有译文的语言从语言表读；简体中文的样子上面几条已经按原句核对过。
    LANGUAGE_CODES.filter(
      (code) => languageInfo(code).complete && code !== 'en' && code !== 'zh-Hans',
    ),
  )('%s 缺译文时整句用英文，不夹着别的语言', (code) => {
    const reasons = [
      killedByMob(mob('actors.mobs.Gnoll'), DEPTH),
      killedByBoss(mob('actors.mobs.Goo'), DEPTH),
      killedByWand(new WandOfLightning(), DEPTH),
      'Killed by discharge of lightning trap on level 3',
      'Fell to death on level 3',
      'Obtained the Amulet of Yendor',
    ];
    for (const reason of reasons) {
      // 带主语的几句要重新生成一次才认得出来，这里直接按种类写 cause。
      const cause = causeFor(reason);
      useTestLanguage(code);
      const text = describeResult(reason, cause);
      setLanguage('en');
      if (text !== reason) {
        expect(text).not.toMatch(/Killed|on level|Fell|Obtained|scout|discharge/);
      }
    }
  });

  test('语言缺怪物死因的模板时原样显示', () => {
    const rec = record(killedByMob(mob('actors.mobs.Gnoll'), DEPTH));
    const table = messagesOf('zh-Hant');
    const content = Object.fromEntries(
      Object.entries(table['content'] ?? {}).filter(([name]) => name !== 'ResultDescriptions'),
    );
    setLanguage('zh-Hant', { ...table, content });
    expect(shown(rec)).toBe(rec.info);
  });

  test('除了通关，没有层数的 cause 当成没有', () => {
    const rec = new RankingsRecord();
    rec.info = 'Fell to death on level 3';
    rec.cause = { kind: 'fall', depth: 0, subject: '', otherName: false };
    const win = new RankingsRecord();
    win.info = 'Obtained the Amulet of Yendor';
    win.cause = { kind: 'win', depth: 0, subject: '', otherName: false };
    Rankings.recordsOrNull = [rec, win];
    Rankings.save();
    Rankings.recordsOrNull = null;
    Rankings.load();
    expect(Rankings.records.map((r) => r.cause?.kind)).toEqual([undefined, 'win']);
  });

  test('旧记录、不认识的死因和主语原样显示', () => {
    useTestLanguage('zh-Hans');
    const reason = 'Killed by a gnoll scout on level 3';
    expect(describeResult(reason, null)).toBe(reason);
    expect(
      describeResult(reason, {
        kind: 'mob',
        depth: 3,
        subject: 'actors.mobs.Later',
        otherName: false,
      }),
    ).toBe(reason);

    const bundle = new RankingsRecord();
    bundle.info = reason;
    Rankings.recordsOrNull = [bundle];
    Rankings.save();
    Rankings.recordsOrNull = null;
    Rankings.load();
    const old = present(Rankings.records[0], '记录');
    expect(old.cause).toBeNull();
    expect(shown(old)).toBe(reason);
  });

  test('Dungeon.fail 记下标识，resultDescription 按当前语言读', () => {
    vi.spyOn(Rankings, 'submit').mockImplementation(() => {});
    Reflect.set(Dungeon, 'heroOrNull', { belongings: { getItem: () => null } });
    Dungeon.depth = DEPTH;
    Dungeon.fail(killedByMob(mob('actors.mobs.Gnoll'), DEPTH));
    expect(Dungeon.resultCause).toEqual({
      kind: 'mob',
      depth: DEPTH,
      subject: idOfClass(make('actors.mobs.Gnoll').constructor),
      otherName: false,
    });
    useTestLanguage('zh-Hans');
    expect(Dungeon.resultDescription).toBe('在第 3 层被豺狼巡查杀死了');
    expect(Dungeon.resultReason).toBe('Killed by a gnoll scout on level 3');
    vi.restoreAllMocks();
  });
});
