import { existsSync, writeFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, test } from 'vitest';
import { translationProblems } from '../i18n/translations.ts';
import { lacks, mayOverwrite, writeDraft } from './draft.ts';
import { flagsOf } from './flags.ts';
import { rejected, terms } from './load.ts';
import {
  applyTerms,
  type Candidate,
  indexOf,
  keepSpace,
  match,
  sameParams,
  type Options,
  toNamed,
} from './match.ts';
import { coverage, difference, type Row } from './reports.ts';
import type { Source } from './variants.ts';

const zh: Options = { code: 'zh-Hans', rejected: [], terms: [] };

function entry(source: Source, key: string, en: string, text: string): Candidate {
  return { source, key, en, text };
}

function run(key: string, en: string, lists: Candidate[][], options: Options = zh) {
  const indexes = lists.map((list) => indexOf(list[0]?.source ?? 'shattered', list));
  return match({ scope: 'logic/items/scrolls', key, en }, indexes, options);
}

function picked(result: ReturnType<typeof run>) {
  return result.status === 'auto' ? result.picked : undefined;
}

test('按来源次序取，一字照抄的出处是 [仓库, 键]', () => {
  const found = run('Potion.apply', 'Your wounds heal completely.', [
    [entry('shattered', 'items.potions.a.heal', 'Your wounds heal completely.', '伤口愈合了。')],
    [entry('espd', 'items.potions.a.heal', 'Your wounds heal completely.', '痊愈了。')],
  ]);
  expect(picked(found)).toMatchObject({
    text: '伤口愈合了。',
    origin: ['shattered', 'items.potions.a.heal'],
  });
});

test('同名不同物：破碎版的秘卷不配给原版的卷轴', () => {
  const found = run('ScrollOfUpgrade.name', 'Scroll of Upgrade', [
    [
      entry(
        'shattered',
        'items.scrolls.exotic.scrollofenchantment.name',
        'scroll of upgrade',
        '升级秘卷',
      ),
    ],
  ]);
  expect(found.status).not.toBe('auto');
});

test('名字只认名字条目，英文相同的窗口标签不算', () => {
  const found = run('Light.name', 'Illuminated', [
    [
      entry('shattered', 'windows.wnd.label', 'Illuminated', '光耀'),
      entry('shattered', 'actors.buffs.light.name', 'illuminated', '发光'),
    ],
  ]);
  expect(picked(found)?.text).toBe('发光');
});

test('次序更高的仓库里同一句译法不同时，出处写明原因', () => {
  const found = run('Potion.apply', 'You are blinded!', [
    [entry('shattered', 'items.a.blind', 'You are blinded!', 'You are blinded!')],
    [entry('espd', 'items.a.blind', 'You are blinded!', '你失明了！')],
  ]);
  expect(picked(found)?.origin).toEqual({
    from: ['espd', 'items.a.blind'],
    edits: [],
    reason: '次序更高的译文不能用：和英文相同；次序更高的仓库里同一句英文用在别的东西上，不套用',
  });
});

test('同一来源里同一句英文有几种译法，交给人', () => {
  const found = run('Hero.search', 'You found it!', [
    [
      entry('shattered', 'a.b.c', 'You found it!', '找到了！'),
      entry('shattered', 'd.e.f', 'You found it!', '发现了！'),
    ],
  ]);
  expect(found.status === 'review' ? found.why : '').toContain('几种译法');
});

test('确认过不能用的来源条目不自动采用，键可以按前缀写', () => {
  const list = [[entry('remixed', 'Badges_Fire', 'Death from fire', '燒到')]];
  const options: Options = {
    ...zh,
    rejected: [{ repo: 'remixed', key: 'Badges_*', lang: 'zh-Hans', reason: '恶搞' }],
  };
  expect(run('Badge.deathFromFire', 'Death from fire', list).status).toBe('auto');
  const blocked = run('Badge.deathFromFire', 'Death from fire', list, options);
  expect(blocked.status === 'review' ? blocked.why : '').toContain('恶搞');
});

test('英文只是用词接近时只列给人看', () => {
  const found = run('Ankh.info', 'The ancient symbol of immortality grants life.', [
    [
      entry(
        'remixed',
        'Ankh_Info',
        'This ancient symbol of immortality grants life.',
        '不朽的象征',
      ),
    ],
  ]);
  expect(found.status).toBe('review');
  expect(run('X.y', 'Nothing alike here at all.', [[]]).status).toBe('none');
});

test('复用本项目的译文：参数按名字对应，语序可以和英文不同', () => {
  const list = [
    [{ ...entry('project', 'a:K.hit', '{a} hit {b}', '{b}被{a}打中'), origin: { own: '自译' } }],
  ];
  expect(picked(run('Char.hit', '{a} hit {b}', list))).toMatchObject({
    text: '{b}被{a}打中',
    origin: { own: '自译' },
  });
  expect(sameParams('{a} hit', '打中了{b}')).toBeNull();
});

test('类名相同的条目跨来源优先', () => {
  const found = run('Ankh.name', 'Ankh', [
    [entry('shattered', 'items.other.name', 'Ankh', '别的东西')],
    [entry('espd', 'items.ankh.name', 'ankh', '重生十字架')],
  ]);
  expect(picked(found)?.text).toBe('重生十字架');
});

test('同一句里新旧叫法混用时，登记的改法照着重放得出结果', () => {
  const list = [[entry('remixed', 'Ankh_Info', 'An ankh.', '重生十字架，又是十字架，还是十字架')]];
  const options: Options = {
    ...zh,
    terms: [{ en: 'ankh', adopted: '重生十字架', others: ['十字架'] }],
  };
  const found = picked(run('Ankh.info', 'An ankh.', list, options));
  expect(found?.text).toBe('重生十字架，又是重生十字架，还是重生十字架');
  const problems = translationProblems(
    new Map([['a', 'An ankh.']]),
    new Map([['a', found?.text ?? '']]),
    { a: found?.origin },
    {
      shattered: new Map(),
      espd: new Map(),
      remixed: new Map([['Ankh_Info', { en: 'An ankh.', text: list[0]?.[0]?.text ?? '' }]]),
    },
  );
  expect(problems).toEqual([]);
});

test('degraded 和 upgraded 交给人', () => {
  const list = [[entry('shattered', 'actors.buffs.degrade.name', 'degraded', '降级')]];
  expect(run('Item.degraded', 'degraded', list).status).toBe('review');
});

describe('占位和空白', () => {
  test('按来源英文的占位次序换成本项目的参数名', () => {
    expect(toNamed('{a} hit {b}', '%s hit %s', '%2$s被%1$s打中')).toBe('{b}被{a}打中');
    expect(toNamed('{a} hit {b}', '%s hit %s', '%s打中了')).toBeNull();
    expect(toNamed('{a} hit', 'hit', '打中')).toBeNull();
    expect(toNamed('100% sure', '100%% sure', '100%% 确定')).toBe('100% 确定');
  });

  test('首尾换行照本项目的英文；中文和日语不留句末空格', () => {
    expect(keepSpace('de', '\n\nIt is. ', 'Es ist.')).toBe('\n\nEs ist. ');
    expect(keepSpace('zh-Hans', '\n\nIt is. ', '是的。 ')).toBe('\n\n是的。');
  });
});

test('机器能查出的译文问题', () => {
  expect(flagsOf('zh-Hans', 'Gain 5 health', '回复3点生命')).toContain('数字和英文对不上');
  expect(flagsOf('ja', 'A _strong_ one', '強いもの')).toContain('下划线个数和英文不同');
  expect(flagsOf('ko', 'The Amulet', 'The Amulet')).toEqual(['和英文相同']);
  expect(flagsOf('zh-Hant', 'You die', '你死了还')).toContain('混有简体字');
  expect(flagsOf('de', 'You are dead', 'You are with the Tod')).toContain('疑似混有英文');
  expect(flagsOf('zh-Hans', 'You die', '你死了')).toEqual([]);
});

test('数字按整个数比', () => {
  const wrong = '数字和英文对不上';
  expect(flagsOf('de', 'Heals 10 HP', 'Heilt 100 HP')).toContain(wrong);
  expect(flagsOf('de', 'Costs 25 gold', 'Kostet 125 Gold')).toContain(wrong);
  expect(flagsOf('de', 'Level 6 reached', 'Stufe 6 und 12 erreicht')).toContain(wrong);
  // 千分位和小数逗号写法不同的仍是同一个数。
  expect(flagsOf('de', 'Costs 1000 gold', 'Kostet 1.000 Gold')).toEqual([]);
  expect(flagsOf('fr', 'Costs 1,000 gold', "Coûte 1 000 pièces d'or")).toEqual([]);
  expect(flagsOf('de', 'Takes 1.5 turns', 'Dauert 1,5 Runden')).toEqual([]);
});

test('反斜杠、四个句点、别的字母表', () => {
  expect(flagsOf('it', 'All rings identified', 'Tutti identificati\\')).toContain('多出反斜杠');
  expect(flagsOf('it', 'Wait...', 'Aspetta....')).toContain('连着四个句点');
  expect(flagsOf('vi', 'A ring', 'Một chiếc nhẫn خ')).toContain('混有阿拉伯字母');
  expect(flagsOf('uk', 'A ring', 'Кольцо эльфа')).toContain('混有俄语字母');
  expect(flagsOf('be', 'A ring', 'Кольцо защиты')).toContain('混有俄语字母');
  expect(flagsOf('el', 'A small ring', 'Ένα small δαχτυλίδι')).toContain('混有拉丁字母词');
  expect(flagsOf('uk', 'Welcome to Pixel Dungeon', 'Вітаємо в Pixel Dungeon')).toEqual([]);
});

test('记成全部语言的不能用条目对每种语言都生效', () => {
  const lists = [[entry('remixed', 'A_Info', 'An ankh.', '護符')]];
  const rejectedEverywhere = [{ repo: 'remixed', key: 'A_Info', lang: '*', reason: '另一样东西' }];
  const found = run('Ankh.info', 'An ankh.', lists, {
    code: 'ja',
    rejected: rejectedEverywhere,
    terms: [],
  });
  expect(found.status).not.toBe('auto');
});

test('译名表里的专名换进句子，已经是定下来的写法时不换', () => {
  const list = [{ en: 'ankh', adopted: '重生十字架', others: ['十字架'] }];
  expect(applyTerms('An ankh.', '一个十字架。', list)).toEqual({
    text: '一个重生十字架。',
    edits: [['十字架', '重生十字架']],
  });
  expect(applyTerms('An ankh.', '一个重生十字架。', list).edits).toEqual([]);
  expect(applyTerms('A sword.', '一个十字架。', list).edits).toEqual([]);
  // 同一句里新旧混用时只换旧的那处；类自己的说明没点名也换。
  expect(applyTerms('An ankh.', '重生十字架，又是十字架', list).text).toBe(
    '重生十字架，又是重生十字架',
  );
  expect(applyTerms('It saves you.', '这个十字架', list, 'Ankh').text).toBe('这个重生十字架');
});

function row(part: Partial<Row>): Row {
  return {
    scope: 'logic/items',
    dir: 'src/logic/items/i18n',
    key: 'Ankh.info',
    en: 'An ankh.',
    current: undefined,
    origin: undefined,
    result: { status: 'none' },
    ...part,
  };
}

test('覆盖情况分成已填、缺但有现成的、缺且没有', () => {
  const found = coverage(
    [
      row({ current: '是' }),
      row({ result: { status: 'review', why: '', candidates: [] } }),
      row({}),
    ],
    () => 'items',
  );
  expect(found.get('items')).toEqual({ total: 3, filled: 1, ready: 1, nothing: 1 });
});

test('和项目里的译文对照时，改过字的和多填的分开记', () => {
  const auto = run('Ankh.info', 'An ankh.', [[entry('remixed', 'A_Info', 'An ankh.', '十字架')]]);
  expect(difference(row({ result: auto }))).toBe('脚本多填');
  expect(difference(row({ result: auto, current: '十字架' }))).toBe('一致');
  expect(difference(row({ result: auto, current: '护符', origin: { own: '自译' } }))).toBe(
    '人工改过或自译',
  );
  expect(difference(row({ result: auto, current: '护符', origin: ['espd', 'x'] }))).toBe(
    '取了别的或没找到',
  );
});

const scratch = mkdtempSync(join(tmpdir(), 'i18n-match-'));
afterAll(() => {
  rmSync(scratch, { recursive: true, force: true });
});

test('写草稿：嵌套成对象，已经有的文件一个字不动', () => {
  const draft = {
    root: scratch,
    out: scratch,
    code: 'it',
    name: 'Italiano',
    header: '// h',
  } as const;
  const lines = [{ key: 'Ring.gems.ruby', text: 'rubino', origin: ['shattered', 'k'] }];
  writeDraft(draft, 'src/a/i18n', lines);
  const file = join(scratch, 'src/a/i18n/it.ts');
  const first = readFileSync(file, 'utf8');
  expect(first).toContain("satisfies Translation<typeof en, 'it'>");
  expect(first).toContain('"gems": {');
  expect(existsSync(join(scratch, 'src/a/i18n/it.sources.ts'))).toBe(true);
  writeDraft(draft, 'src/a/i18n', [{ key: 'Ring.name', text: 'anello', origin: {} }]);
  expect(readFileSync(file, 'utf8')).toBe(first);
  expect(lacks({ Ring: { name: 'a' } }, 'Ring.name')).toBe(false);
  expect(lacks({}, 'Ring.name')).toBe(true);
});

test('输出目录是一个项目的根目录时不覆盖人工改过的译文，是草稿目录时覆盖', () => {
  const checkout = join(scratch, 'other-checkout');
  const drafts = join(scratch, 'drafts');
  for (const out of [checkout, drafts]) {
    mkdirSync(join(out, 'src/a/i18n'), { recursive: true });
    writeFileSync(join(out, 'src/a/i18n/it.ts'), '人工改过的');
  }
  mkdirSync(join(checkout, 'src/shared'), { recursive: true });
  writeFileSync(join(checkout, 'src/shared/languages.ts'), '');
  const lines = [{ key: 'Ring.name', text: 'anello', origin: {} }];
  const write = (out: string): string => {
    const draft = { root: scratch, out, code: 'it', name: 'Italiano', header: '// h' } as const;
    writeDraft({ ...draft, overwrite: mayOverwrite(out) }, 'src/a/i18n', lines);
    return readFileSync(join(out, 'src/a/i18n/it.ts'), 'utf8');
  };
  expect(write(checkout)).toBe('人工改过的');
  expect(write(drafts)).toContain('anello');
});

test('拒用表和术语表读得进来', () => {
  expect(rejected().length).toBeGreaterThan(0);
  expect(terms('zh-Hans', '').length).toBeGreaterThan(0);
});
