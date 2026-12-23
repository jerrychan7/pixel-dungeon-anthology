// 互查的纯逻辑：已移植或已验证的条目有没有被调研链接指到；清单和索引对不上、算不了互查时怎么报。
// 不读文件、不开索引：清单用 javaFileOf 从手写的索引节点造，从索引算出的成员用 fileItemsOf 从同一份节点造，再按用例改。
import { describe, expect, it } from 'vitest';
import { pointedIdsOf } from '../refs/coverage.ts';
import type { IndexNode } from '../refs/index-reader.ts';
import { isTypeItem } from '../refs/kinds.ts';
import { fileItemsOf } from '../refs/java-members.ts';
import type { FileMembers } from '../refs/repo-members.ts';
import {
  crossCheck,
  crossCheckLines,
  crossCheckMdLines,
  type CrossCheckRepoInput,
  type CrossCheckResult,
  type UnpointedItem,
} from './crosscheck.ts';
import { javaFileOf } from './ledger.ts';
import { computeCoverage, type Hit } from './status.ts';
import type { ItemCoverage, Ledger, LedgerItem, TypeItem } from './types.ts';

const GAME = 'original/game';
const OTHER = 'original/engine';
const FILE = 'src/com/example/Hero.java';
const OTHER_FILE = 'src/Other.java';
const PREFIX = `${GAME}:${FILE}`;
const OTHER_PREFIX = `${OTHER}:${OTHER_FILE}`;
const P = `${PREFIX}#`;
const HERO = `${P}Hero`;
const STR = `${P}STR@4`;
const TXT = `${P}TXT@5`;
const CTOR = `${P}Hero@7`;
const READY = `${P}ready@10`;
const READY_OVERLOAD = `${P}ready@14`;
const ACT_INTERACT = `${P}actInteract@18`;
const DOOM = `${P}Doom`;
const ON_DEATH = `${P}onDeath@28`;
const KIND = `${P}Kind`;

/** 「清单和索引对不上」后面接的做法，crosscheck.ts 里每句都带。 */
const REGENERATE = '清单比索引旧，或者不是用这个索引生成的，先跑 pnpm run porting generate。';

function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  signature = '',
): IndexNode {
  return { kind, name, qualifiedName, startLine: lines[0], endLine: lines[1], signature };
}

/** Hero.java：类里有字段 STR、常量 TXT、构造器、两个 ready 重载、actInteract，嵌套类 Doom 和枚举 Kind。 */
const NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('constant', 'TXT', 'com.example::Hero::TXT', [5, 5]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15], '( int n )'),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24], '()'),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30]),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29]),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35]),
];

/** NODES 对应的文件内容，36 行：Hero 的类体左花括号在第 3 行，Doom 在第 26 行，Kind 在第 32 行。 */
const TEXT = [
  'package com.example;',
  '',
  'public class Hero {',
  '\tpublic String STR;',
  '\tpublic static final String TXT = "x";',
  '',
  '\tpublic Hero() {',
  '\t}',
  '',
  '\tpublic boolean ready() {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic boolean ready( int n ) {',
  '\t\treturn true;',
  '\t}',
  '',
  '\tpublic void actInteract() {',
  '\t}',
  '',
  '',
  '',
  '',
  '',
  '',
  '\tpublic class Doom {',
  '',
  '\t\tpublic void onDeath() {',
  '\t\t}',
  '\t}',
  '',
  '\tpublic enum Kind {',
  '\t\tA, B',
  '',
  '\t}',
  '}',
].join('\n');

/** 清单里 Hero.java 的记录，和它从同一份节点算出来的成员：两边本来是一致的。 */
const RECORD = javaFileOf(PREFIX, FILE, NODES, TEXT).record;
const TABLE: FileMembers = fileItemsOf(PREFIX, NODES, TEXT);

function repoOf(file: string, record: typeof RECORD, repo = GAME) {
  return {
    repo,
    commit: 'aaaa1111',
    files: 1,
    byExtension: { java: 1 },
    resources: [],
    java: [record],
  };
}

function ledgerOf(): Ledger {
  return { repos: [repoOf(FILE, RECORD)] };
}

function itemOf(id: string, record: readonly LedgerItem[] = RECORD.items): LedgerItem {
  const item = record.find((candidate) => candidate.id === id);
  if (item === undefined) throw new Error(`没有这一项：${id}`);
  return item;
}

function typeOf(id: string, record: readonly LedgerItem[] = RECORD.items): TypeItem {
  const item = itemOf(id, record);
  if (!isTypeItem(item)) throw new Error(`${id} 应该是类型`);
  return item;
}

/** 声明接到这些条目上：marker 是「对应」时状态是已移植，是「覆盖」时是已验证。 */
function itemsOf(
  hits: readonly Hit[],
  excluded: readonly string[] = [],
  ledger = ledgerOf(),
): readonly ItemCoverage[] {
  return computeCoverage(ledger, hits, new Map(excluded.map((id) => [id, '测试里排除']))).items;
}

function hitsOf(marker: '对应' | '覆盖', ...ids: string[]): Hit[] {
  return ids.map((id) => ({ id, source: { file: 'src/x.ts', line: 1, col: 1, marker } }));
}

type FileSpec = readonly string[] | { pointed: readonly string[]; members: FileMembers | null };

/** Array.isArray 分不清只读数组，自己写一个判断。 */
function isIds(value: FileSpec): value is readonly string[] {
  return Array.isArray(value);
}

/** 一个仓库的输入：files 是「文件 → 被指到的成员 id」，没列出的文件没有从索引算出成员。 */
function inputOf(
  files: Record<string, FileSpec> = {},
  options: { repo?: string; table?: FileMembers; unavailable?: string | null } = {},
): CrossCheckRepoInput {
  const table = options.table ?? TABLE;
  const map = new Map<string, { members: FileMembers | null; pointed: ReadonlySet<string> }>();
  for (const [file, value] of Object.entries(files)) {
    if (isIds(value)) map.set(file, { members: table, pointed: new Set(value) });
    else map.set(file, { members: value.members, pointed: new Set(value.pointed) });
  }
  return { repo: options.repo ?? GAME, unavailable: options.unavailable ?? null, files: map };
}

function entryOf(
  item: LedgerItem,
  status: UnpointedItem['status'],
  repo = GAME,
  file = FILE,
): UnpointedItem {
  return { repo, file, item, status };
}

function check(
  hits: readonly Hit[],
  input: CrossCheckRepoInput,
  excluded?: string[],
): CrossCheckResult {
  return crossCheck(ledgerOf(), itemsOf(hits, excluded), [input]);
}

describe('crossCheck：哪些条目要被指到', () => {
  it('已移植或已验证的条目被调研链接指到时不列出来', () => {
    expect(check(hitsOf('对应', HERO, READY), inputOf({ [FILE]: [HERO, READY] }))).toEqual({
      unpointed: [],
      errors: [],
    });
  });

  it('已移植的条目没被指到时列出来，带着仓库、文件、条目和状态', () => {
    // Hero 自己也已移植、类声明被指到：只列 ready。
    const result = check(hitsOf('对应', HERO, READY), inputOf({ [FILE]: [HERO] }));
    expect(result.unpointed).toEqual([entryOf(itemOf(READY), '已移植')]);
    expect(result.errors).toEqual([]);
  });

  it('已验证的条目没被指到时也列出来，状态写已验证', () => {
    const result = check(hitsOf('覆盖', HERO, ACT_INTERACT), inputOf({ [FILE]: [HERO] }));
    expect(result.unpointed).toEqual([entryOf(itemOf(ACT_INTERACT), '已验证')]);
  });

  it('同名成员里被指到的是哪一个按 id 分：指到 ready@10 不算指到 ready@14', () => {
    const result = check(
      hitsOf('对应', HERO, READY, READY_OVERLOAD),
      inputOf({ [FILE]: [HERO, READY] }),
    );
    expect(result.unpointed).toEqual([entryOf(itemOf(READY_OVERLOAD), '已移植')]);
  });

  it('同一个条目既有「对应」又有「覆盖」时按已验证列出', () => {
    const result = check(
      [...hitsOf('对应', HERO, READY_OVERLOAD), ...hitsOf('覆盖', READY_OVERLOAD)],
      inputOf({ [FILE]: [HERO] }),
    );
    expect(result.unpointed).toEqual([entryOf(itemOf(READY_OVERLOAD), '已验证')]);
  });

  it('排除的条目不查：没被指到也不列', () => {
    expect(check(hitsOf('对应', READY), inputOf({ [FILE]: [] }), [READY]).unpointed).toEqual([]);
  });

  it('未开始的条目不查', () => {
    expect(check([], inputOf({ [FILE]: [] }))).toEqual({ unpointed: [], errors: [] });
  });

  it('同一个文件有两条链接、各指到一个成员时：两个已移植条目都被救回，第三个仍被列出', () => {
    // 三条链接：#L3（类声明）、#L4（STR）、#L10-L11（ready）。指到的成员按 id 取并集；TXT 没有被指到。
    const pointed = pointedIdsOf(TABLE, ['L3', 'L4', 'L10-L11']);
    expect([...pointed]).toEqual([HERO, STR, READY]);
    const result = check(
      hitsOf('对应', HERO, READY, STR, TXT),
      inputOf({ [FILE]: { pointed: [...pointed], members: TABLE } }),
    );
    expect(result.unpointed).toEqual([entryOf(itemOf(TXT), '已移植')]);
    expect(result.errors).toEqual([]);
  });

  it('类型自己的状态是未开始、成员里已经有已移植的条目时，这个类型也要查：类声明没被指到就列出来，状态写未开始', () => {
    const result = check(hitsOf('对应', READY), inputOf({ [FILE]: [] }));
    // 按清单里的先后：Hero 在 ready 前面。
    expect(result.unpointed).toEqual([
      entryOf(itemOf(HERO), '未开始'),
      entryOf(itemOf(READY), '已移植'),
    ]);
    expect(result.errors).toEqual([]);
  });

  it('成员被指到、只有类声明没被指到时，只列类声明', () => {
    const result = check(hitsOf('对应', READY), inputOf({ [FILE]: [READY] }));
    expect(result.unpointed).toEqual([entryOf(itemOf(HERO), '未开始')]);
  });

  it('类声明被指到时只列没被指到的成员', () => {
    const result = check(hitsOf('对应', READY), inputOf({ [FILE]: [HERO] }));
    expect(result.unpointed).toEqual([entryOf(itemOf(READY), '已移植')]);
  });

  it('成员里已有已验证的条目时同样查类型；类型自己被排除时不查', () => {
    expect(check(hitsOf('覆盖', READY), inputOf({ [FILE]: [] })).unpointed).toEqual([
      entryOf(itemOf(HERO), '未开始'),
      entryOf(itemOf(READY), '已验证'),
    ]);
    expect(check(hitsOf('覆盖', READY), inputOf({ [FILE]: [] }), [HERO]).unpointed).toEqual([
      entryOf(itemOf(READY), '已验证'),
    ]);
  });

  it('嵌套类的成员已移植时查的是嵌套类自己的声明；嵌套类自己已移植时外层类也要查', () => {
    // onDeath 是 Doom 的成员：Doom 要查；Hero 自己没有已移植的直接成员，不查。
    expect(check(hitsOf('对应', ON_DEATH), inputOf({ [FILE]: [] })).unpointed).toEqual([
      entryOf(itemOf(DOOM), '未开始'),
      entryOf(itemOf(ON_DEATH), '已移植'),
    ]);
    // Doom 自己已移植：它是 Hero 的成员，Hero 也要查。
    expect(check(hitsOf('对应', DOOM), inputOf({ [FILE]: [] })).unpointed).toEqual([
      entryOf(itemOf(HERO), '未开始'),
      entryOf(itemOf(DOOM), '已移植'),
    ]);
  });

  it('按清单里的先后列出', () => {
    const result = check(hitsOf('对应', ON_DEATH, STR, CTOR, TXT), inputOf({ [FILE]: [] }));
    // STR、TXT、构造器是 Hero 的直接成员，onDeath 是 Doom 的：两个类型的声明也要查，各按清单里的先后排在前面。
    expect(result.unpointed.map((entry) => entry.item.id)).toEqual([
      HERO,
      STR,
      TXT,
      CTOR,
      DOOM,
      ON_DEATH,
    ]);
  });
});

describe('crossCheck：清单和索引对不上', () => {
  const withMember = (id: string, patch: Record<string, unknown>): FileMembers => ({
    ...TABLE,
    items: TABLE.items.map((member) => (member.id === id ? { ...member, ...patch } : member)),
  });
  const at = (id: string): number => TABLE.items.findIndex((member) => member.id === id) + 1;
  const cases: readonly (readonly [string, FileMembers, readonly string[]])[] = [
    [
      '条目 id 不同',
      withMember(READY, { id: `${READY}x` }),
      [
        `第 ${at(READY)} 个条目（\`ready\` L10–11）条目 id 不同：清单里是 \`${READY}\`，索引里是 \`${READY}x\``,
      ],
    ],
    [
      '种类不同',
      withMember(STR, { kind: 'constant' }),
      [
        `第 ${at(STR)} 个条目（字段 \`STR\` L4）种类不同：清单里是 \`field\`，索引里是 \`constant\``,
      ],
    ],
    [
      '名字不同',
      withMember(READY, { name: 'ready2' }),
      ['名字不同：清单里是 `ready`，索引里是 `ready2`'],
    ],
    [
      '所属类型不同',
      withMember(READY, { owner: 'com.example::Hero::Doom' }),
      [`所属类型不同：清单里是 \`${itemOf(READY).owner}\`，索引里是 \`com.example::Hero::Doom\``],
    ],
    [
      '起始行不同',
      withMember(READY, { startLine: 11 }),
      ['行号段不同：清单里是 L10–11，索引里是 L11'],
    ],
    [
      '结束行不同',
      withMember(READY, { endLine: 12 }),
      ['行号段不同：清单里是 L10–11，索引里是 L10–12'],
    ],
    [
      '类声明结束行不同',
      withMember(HERO, { declEndLine: 4 }),
      ['类声明结束行不同：清单里是第 3 行，索引里是第 4 行'],
    ],
    [
      '字段数不同',
      withMember(HERO, { fields: typeOf(HERO).fields + 1 }),
      [`字段数不同：清单里是 ${typeOf(HERO).fields}，索引里是 ${typeOf(HERO).fields + 1}`],
    ],
    [
      '常量数不同',
      withMember(HERO, { constants: typeOf(HERO).constants + 1 }),
      [`常量数不同：清单里是 ${typeOf(HERO).constants}，索引里是 ${typeOf(HERO).constants + 1}`],
    ],
    [
      '枚举常量数不同',
      withMember(KIND, { enumMembers: typeOf(KIND).enumMembers + 1 }),
      [
        `枚举常量数不同：清单里是 ${typeOf(KIND).enumMembers}，索引里是 ${typeOf(KIND).enumMembers + 1}`,
      ],
    ],
    [
      '匿名类及方法的个数不同',
      withMember(HERO, { anonymous: typeOf(HERO).anonymous + 1 }),
      [
        `匿名类及方法的个数不同：清单里是 ${typeOf(HERO).anonymous}，索引里是 ${typeOf(HERO).anonymous + 1}`,
      ],
    ],
    [
      '签名不同',
      withMember(READY_OVERLOAD, { signature: '(int q)' }),
      ['签名不同：清单里是 `(int n)`，索引里是 `(int q)`'],
    ],
    [
      '是不是构造器不同',
      withMember(CTOR, { constructor: false }),
      ['是不是构造器不同：清单里是 true，索引里是 false'],
    ],
    [
      '有没有方法体不同',
      withMember(CTOR, { hasBody: false }),
      ['有没有方法体不同：清单里是 true，索引里是 false'],
    ],
    [
      '个数不同',
      { ...TABLE, items: TABLE.items.slice(0, -1) },
      ['在清单里有 10 个条目，索引里有 9 个'],
    ],
    [
      '索引里多出条目（也是个数不同）',
      { ...TABLE, items: [...TABLE.items, { ...itemOf(READY), id: `${READY}多出来的` }] },
      ['在清单里有 10 个条目，索引里有 11 个'],
    ],
    ['索引里没有这个文件', { ...TABLE, items: [] }, ['在清单里有 10 个条目，索引里有 0 个']],
  ];

  it.each(cases)('%s时报「清单和索引对不上」，这个文件的条目不列', (_name, members, expected) => {
    const result = check(hitsOf('对应', READY), inputOf({ [FILE]: { pointed: [], members } }));
    expect(result.unpointed).toEqual([]);
    expect(result.errors).toHaveLength(1);
    for (const text of ['清单和索引对不上：', `${GAME} 的 ${FILE}`, ...expected, REGENERATE])
      expect(result.errors[0]).toContain(text);
  });

  it('整句：只改了签名时报的是签名不同，写明仓库、文件、第几个条目、两边各是什么', () => {
    const result = check(
      hitsOf('对应', READY_OVERLOAD),
      inputOf({
        [FILE]: { pointed: [], members: withMember(READY_OVERLOAD, { signature: '(int q)' }) },
      }),
    );
    expect(result).toEqual({
      unpointed: [],
      errors: [
        `清单和索引对不上：${GAME} 的 ${FILE} 第 ${at(READY_OVERLOAD)} 个条目（\`ready\` L14–15）签名不同：清单里是 \`(int n)\`，索引里是 \`(int q)\`。${REGENERATE}`,
      ],
    });
  });

  it('从索引算出的成员是 null（索引里没有这个文件）时报清单和索引对不上', () => {
    const result = check(
      hitsOf('对应', READY),
      inputOf({ [FILE]: { pointed: [], members: null } }),
    );
    expect(result).toEqual({
      unpointed: [],
      errors: [
        `清单和索引对不上：${GAME} 的 ${FILE} 在清单里有 10 个条目，索引里没有这个文件。${REGENERATE}`,
      ],
    });
  });

  it('对不上的只是被调研链接指到、没有已移植条目的文件时，同样报出来', () => {
    const result = check(
      [],
      inputOf({ [FILE]: { pointed: [READY], members: withMember(READY, { endLine: 12 }) } }),
    );
    expect(result.errors).toHaveLength(1);
    expect(result.errors[0]).toContain('清单和索引对不上');
  });

  it('对不上的文件一个条目也不列，哪怕它有没被指到的已移植条目', () => {
    const result = check(
      hitsOf('对应', READY, STR),
      inputOf({ [FILE]: { pointed: [], members: withMember(READY, { endLine: 12 }) } }),
    );
    expect(result.unpointed).toEqual([]);
    expect(result.errors).toHaveLength(1);
  });
});

describe('crossCheck：类型读不到类声明结束行时报算不了互查', () => {
  /** 文件到 Doom 的类声明就断了：Doom 的类体左花括号找不到，从这份内容算不出它的类声明结束行。 */
  const short = [...TEXT.split('\n').slice(0, 25), '\tpublic class Doom'].join('\n');
  const SHORT_RECORD = javaFileOf(PREFIX, FILE, NODES, short).record;
  const SHORT_TABLE: FileMembers = fileItemsOf(PREFIX, NODES, short);
  const REBUILD = `pd.ignore/${GAME} 要在 upstream.lock.json 记的提交上，再按 README「目录」一节重建索引。`;

  function checkWith(
    hits: readonly Hit[],
    record: typeof RECORD,
    table: FileMembers,
  ): CrossCheckResult {
    const ledger: Ledger = { repos: [repoOf(FILE, record)] };
    return crossCheck(ledger, itemsOf(hits, [], ledger), [
      inputOf({ [FILE]: { pointed: [DOOM], members: table } }),
    ]);
  }

  it('两边都是 null：清单和索引一致，但判断不了调研链接有没有盖住类声明', () => {
    expect(typeOf(DOOM, SHORT_RECORD.items).declEndLine).toBeNull();
    const result = checkWith(hitsOf('对应', DOOM), SHORT_RECORD, SHORT_TABLE);
    expect(result.unpointed).toEqual([]);
    expect(result).toEqual({
      unpointed: [],
      errors: [
        `算不了互查：${GAME} 的 ${FILE} 里类型 Doom 读不到类声明结束的那一行，索引里没有，清单里也没有，判断不了调研链接有没有指到它的类声明。${REBUILD}`,
      ],
    });
  });

  it('只有索引这边是 null：写明索引里没有、清单里有', () => {
    const result = checkWith(hitsOf('对应', DOOM), RECORD, SHORT_TABLE);
    expect(result).toEqual({
      unpointed: [],
      errors: [
        `算不了互查：${GAME} 的 ${FILE} 里类型 Doom 读不到类声明结束的那一行，索引里没有，清单里是第 26 行，判断不了调研链接有没有指到它的类声明。${REBUILD}`,
      ],
    });
  });

  it('只有清单这边是 null：写明清单里没有记、索引里有', () => {
    const result = checkWith(hitsOf('对应', DOOM), SHORT_RECORD, TABLE);
    expect(result).toEqual({
      unpointed: [],
      errors: [
        `算不了互查：${GAME} 的 ${FILE} 里类型 Doom 的类声明结束的那一行清单里没有记（索引里是第 26 行），没法核对清单和索引是不是同一次算出来的。先跑 pnpm run porting generate。`,
      ],
    });
  });
});

describe('crossCheck：算不出来的时候', () => {
  it('算不出来的仓库只记下原因，不列条目，哪怕它有没被指到的条目', () => {
    const result = check(
      hitsOf('对应', READY),
      inputOf(
        { [FILE]: [] },
        { unavailable: '算不了互查：original/game：读索引或钉住提交时出错：坏了。' },
      ),
    );
    expect(result).toEqual({
      unpointed: [],
      errors: ['算不了互查：original/game：读索引或钉住提交时出错：坏了。'],
    });
  });

  it('有已移植或已验证条目的文件没有从索引算出成员时报算不了互查，不悄悄放过', () => {
    const result = check(hitsOf('对应', READY, STR), inputOf({}));
    expect(result.unpointed).toEqual([]);
    expect(result.errors).toEqual([
      `算不了互查：${GAME} 的 ${FILE} 有 2 个已移植或已验证的条目，但没有从索引算出这个文件里的类、字段、方法。`,
    ]);
  });

  it('文件里只有 1 个已移植条目、又没有从索引算出成员时同样报', () => {
    expect(check(hitsOf('对应', READY), inputOf({}))).toEqual({
      unpointed: [],
      errors: [
        `算不了互查：${GAME} 的 ${FILE} 有 1 个已移植或已验证的条目，但没有从索引算出这个文件里的类、字段、方法。`,
      ],
    });
  });

  it('文件里没有已移植或已验证的条目时，没有从索引算出成员也不报', () => {
    expect(check([], inputOf({}))).toEqual({ unpointed: [], errors: [] });
  });

  it('清单里的仓库没有备成员表时报算不了互查，写明是哪个仓库', () => {
    expect(crossCheck(ledgerOf(), itemsOf(hitsOf('对应', READY)), [])).toEqual({
      unpointed: [],
      errors: [`算不了互查：${GAME} 没有从索引算出要查的文件里的类、字段、方法。`],
    });
  });

  it('一个仓库算不出来不影响别的仓库', () => {
    const otherRecord = {
      ...RECORD,
      file: OTHER_FILE,
      items: RECORD.items.map((item): LedgerItem => ({
        ...item,
        id: item.id.replace(PREFIX, OTHER_PREFIX),
      })),
    };
    const otherReady = itemOf(`${OTHER_PREFIX}#ready@10`, otherRecord.items);
    const otherHero = itemOf(`${OTHER_PREFIX}#Hero`, otherRecord.items);
    const ledger: Ledger = { repos: [...ledgerOf().repos, repoOf(OTHER_FILE, otherRecord, OTHER)] };
    const result = crossCheck(
      ledger,
      itemsOf([...hitsOf('对应', READY), ...hitsOf('对应', otherReady.id)], [], ledger),
      [
        inputOf(
          { [FILE]: [] },
          { unavailable: '算不了互查：original/game：读索引或钉住提交时出错：坏了。' },
        ),
        inputOf(
          { [OTHER_FILE]: [] },
          { repo: OTHER, table: fileItemsOf(OTHER_PREFIX, NODES, TEXT) },
        ),
      ],
    );
    expect(result.errors).toEqual(['算不了互查：original/game：读索引或钉住提交时出错：坏了。']);
    // 另一个仓库里 ready 已移植、类声明没被指到：类声明也列出来（状态未开始），不影响。
    expect(result.unpointed).toEqual([
      entryOf(otherHero, '未开始', OTHER, OTHER_FILE),
      entryOf(otherReady, '已移植', OTHER, OTHER_FILE),
    ]);
  });
});

describe('互查那一段的文字', () => {
  const unpointed: readonly UnpointedItem[] = [
    entryOf(itemOf(READY), '已移植'),
    entryOf(itemOf(HERO), '已验证'),
  ];
  const head = `  ${GAME}  ${FILE}  `;

  it('终端：标题行写着几个，每个条目一行写仓库、文件、种类和名字、行段、状态，最后一句写总数和互查不通过', () => {
    const lines = crossCheckLines({ unpointed, errors: [] });
    expect(lines).toHaveLength(4);
    expect(lines[0]).toBe('已移植或已验证、但没有调研文档指到的条目：2 个');
    expect(lines[1]).toBe(`${head}方法 \`ready\` L10–11  已移植`);
    expect(lines[2]).toBe(`${head}类 \`Hero\` L3–36  已验证`);
    expect(lines[3]).toBe('共 2 个条目没有被调研文档指到，互查不通过。');
  });

  it('构造器那一行以「构造器」开头，不带「方法」；字段、常量、枚举写自己的种类', () => {
    const lines = crossCheckLines({
      unpointed: [
        entryOf(itemOf(CTOR), '已移植'),
        entryOf(itemOf(STR), '已移植'),
        entryOf(itemOf(TXT), '已移植'),
        entryOf(itemOf(KIND), '已移植'),
      ],
      errors: [],
    });
    expect(lines[1]).toBe(`${head}构造器 L7–8 \`()\`  已移植`);
    expect(lines[1]).not.toContain('方法');
    expect(lines[2]).toContain('字段 `STR` L4');
    expect(lines[3]).toContain('常量 `TXT` L5');
    expect(lines[4]).toContain('枚举 `Kind` L32–35');
    for (const line of lines.slice(1, 5)) expect(line).toMatch(/  已移植$/);
  });

  it('全部被指到时最后一句写互查通过', () => {
    expect(crossCheckLines({ unpointed: [], errors: [] })).toEqual([
      '已移植或已验证、但没有调研文档指到的条目：0 个',
      '共 0 个条目没有被调研文档指到，互查通过。',
    ]);
  });

  const failing =
    '共 2 个条目没有被调研文档指到；清单和索引对不上，或者算不了互查，见上面的错误，互查不通过。';

  it('有问题时这一段只有标题和最后一句：不列查过的文件里的条目，个数照写，最后一句指向上面的错误', () => {
    // 列出来的会缺没查的文件里的那些，看起来像是都查过了。
    expect(crossCheckLines({ unpointed, errors: ['清单和索引对不上：x。'] })).toEqual([
      '已移植或已验证、但没有调研文档指到的条目：2 个',
      failing,
    ]);
    expect(crossCheckLines({ unpointed, errors: ['算不了互查：x。'] })).toEqual([
      '已移植或已验证、但没有调研文档指到的条目：2 个',
      failing,
    ]);
  });

  it('coverage.md：标题、最后一句、条目列表；没有条目或者有问题时只有标题和最后一句', () => {
    expect(crossCheckMdLines({ unpointed, errors: [] })).toEqual([
      '## 已移植或已验证、但没有调研文档指到的条目',
      '',
      '共 2 个条目没有被调研文档指到，互查不通过。',
      '',
      `${head}方法 \`ready\` L10–11  已移植`.replace(/^  /, '- '),
      `${head}类 \`Hero\` L3–36  已验证`.replace(/^  /, '- '),
    ]);
    expect(crossCheckMdLines({ unpointed: [], errors: [] })).toEqual([
      '## 已移植或已验证、但没有调研文档指到的条目',
      '',
      '共 0 个条目没有被调研文档指到，互查通过。',
    ]);
    expect(crossCheckMdLines({ unpointed, errors: ['算不了互查：x。'] })).toEqual([
      '## 已移植或已验证、但没有调研文档指到的条目',
      '',
      failing,
    ]);
  });
});
