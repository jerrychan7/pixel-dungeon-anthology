// query.ts 的三条子命令：在临时目录里放一份小的清单、覆盖率和 upstream.lock.json，读文件时真的核对形状。
// 前面几组直接调 runQuery；最后一组用子进程跑 scripts/porting.ts，确认入口把子命令分派过来、用法里列着它们。
import { execFileSync, type SpawnSyncReturns, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { excludeIds } from './exclude.ts';
import { isTypeKind } from '../refs/kinds.ts';
import { QUERY_COMMANDS, runQuery } from './query.ts';
import { isLedger } from './shape.ts';
import { computeCoverage, type Hit } from './status.ts';
import type { ClaimSource, CoverageFile, ExcludeEntry, Ledger } from './types.ts';

const script = join(import.meta.dirname, '..', '..', 'porting.ts');

const GAME = 'original/pixel-dungeon';
const MOD = 'original/PD-classes';
const GAME_COMMIT = 'aaaa1111bbbb2222cccc3333dddd4444eeee5555';
const MOD_COMMIT = 'bbbb2222cccc3333dddd4444eeee5555ffff6666';
const OTHER_COMMIT = 'cccc3333dddd4444eeee5555ffff666677778888';
const HERO = 'src/com/example/Hero.java';
const SHARED = 'src/com/example/Shared.java';
const EMPTY = 'src/com/example/Empty.java';
const HERO_PREFIX = `${GAME}:${HERO}`;
const GAME_SHARED = `${GAME}:${SHARED}`;
const MOD_SHARED = `${MOD}:${SHARED}`;

/** 样本里的一个对象。字段写成了什么样不靠类型约束，读的时候由形状守卫来判。 */
type Entry = Readonly<Record<string, unknown>>;

interface MethodSpec {
  readonly name: string;
  readonly owner: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly signature: string;
  readonly isConstructor?: boolean;
}

interface TypeSpec {
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
  readonly declEndLine?: number;
  readonly kind?: string;
  readonly owner?: string;
  readonly fields?: number;
  readonly constants?: number;
  readonly enumMembers?: number;
}

interface AttributeSpec {
  readonly name: string;
  readonly kind: string;
  readonly owner: string;
  readonly startLine: number;
  readonly endLine: number;
}

const method = (prefix: string, spec: MethodSpec): Entry => ({
  id: `${prefix}#${spec.name}@${spec.startLine}`,
  kind: 'method',
  name: spec.name,
  owner: spec.owner,
  startLine: spec.startLine,
  endLine: spec.endLine,
  constructor: spec.isConstructor ?? false,
  hasBody: true,
  signature: spec.signature,
  anonymous: 0,
});

const type = (prefix: string, spec: TypeSpec): Entry => ({
  id: `${prefix}#${spec.name}`,
  kind: spec.kind ?? 'class',
  name: spec.name,
  owner: spec.owner ?? null,
  startLine: spec.startLine,
  endLine: spec.endLine,
  declEndLine: spec.declEndLine ?? spec.startLine,
  fields: spec.fields ?? 0,
  constants: spec.constants ?? 0,
  enumMembers: spec.enumMembers ?? 0,
  anonymous: 0,
});

const attribute = (prefix: string, spec: AttributeSpec): Entry => ({
  id: `${prefix}#${spec.name}@${spec.startLine}`,
  kind: spec.kind,
  name: spec.name,
  owner: spec.owner,
  startLine: spec.startLine,
  endLine: spec.endLine,
});

const numberOf = (item: Entry, field: string): number => {
  const value = item[field];
  return typeof value === 'number' ? value : 0;
};

/** 样本里条目的种类；写错了就不是 string。 */
const kindOf = (item: Entry): string => (typeof item.kind === 'string' ? item.kind : '');

/** 一个 Java 文件在清单里的样子；各种计数从条目里数出来。 */
const javaFile = (file: string, lines: number, items: readonly Entry[]): Entry => {
  const types = items.filter((item) => isTypeKind(kindOf(item)));
  const total = (field: string): number =>
    types.reduce((sum, item) => sum + numberOf(item, field), 0);
  return {
    file,
    lines,
    parsed: items.length > 0,
    types: types.length,
    methods: items.filter((item) => kindOf(item) === 'method').length,
    fields: total('fields'),
    constants: total('constants'),
    enumMembers: total('enumMembers'),
    anonymousClasses: 0,
    anonymousMethods: 0,
    items,
  };
};

/**
 * Hero.java：一个类（带两个字段、一个常量、一个构造器和一个方法），
 * 类里的一个枚举，枚举里的两个枚举常量和一个方法。
 */
const HERO_ITEMS: readonly Entry[] = [
  type(HERO_PREFIX, { name: 'Hero', startLine: 3, endLine: 40, fields: 2, constants: 1 }),
  attribute(HERO_PREFIX, { name: 'x', kind: 'field', owner: 'Hero', startLine: 4, endLine: 4 }),
  attribute(HERO_PREFIX, { name: 'y', kind: 'field', owner: 'Hero', startLine: 5, endLine: 5 }),
  attribute(HERO_PREFIX, {
    name: 'TXT',
    kind: 'constant',
    owner: 'Hero',
    startLine: 6,
    endLine: 6,
  }),
  method(HERO_PREFIX, {
    name: 'Hero',
    owner: 'Hero',
    startLine: 8,
    endLine: 10,
    signature: 'public Hero()',
    isConstructor: true,
  }),
  method(HERO_PREFIX, {
    name: 'ready',
    owner: 'Hero',
    startLine: 12,
    endLine: 13,
    signature: 'public boolean ready()',
  }),
  type(HERO_PREFIX, {
    name: 'Kind',
    owner: 'Hero',
    startLine: 30,
    endLine: 34,
    kind: 'enum',
    enumMembers: 2,
  }),
  attribute(HERO_PREFIX, {
    name: 'FLAME',
    kind: 'enumMember',
    owner: 'Hero.Kind',
    startLine: 31,
    endLine: 31,
  }),
  attribute(HERO_PREFIX, {
    name: 'ICE',
    kind: 'enumMember',
    owner: 'Hero.Kind',
    startLine: 32,
    endLine: 32,
  }),
  method(HERO_PREFIX, {
    name: 'label',
    owner: 'Hero.Kind',
    startLine: 33,
    endLine: 34,
    signature: 'public String label()',
  }),
];

/** 两个仓库：original/pixel-dungeon 有 Hero.java 与 Shared.java，original/PD-classes 有同路径的 Shared.java 和一个解析不出条目的文件。 */
const LEDGER: Entry = {
  repos: [
    {
      repo: GAME,
      commit: GAME_COMMIT,
      files: 3,
      byExtension: { java: 2, png: 1 },
      resources: [{ ext: 'png', files: ['assets/icon.png'] }],
      java: [
        javaFile(HERO, 40, HERO_ITEMS),
        javaFile(SHARED, 5, [type(GAME_SHARED, { name: 'Shared', startLine: 1, endLine: 5 })]),
      ],
    },
    {
      repo: MOD,
      commit: MOD_COMMIT,
      files: 2,
      byExtension: { java: 2 },
      resources: [],
      java: [
        javaFile(SHARED, 9, [type(MOD_SHARED, { name: 'Shared', startLine: 1, endLine: 9 })]),
        javaFile(EMPTY, 12, []),
      ],
    },
  ],
};

/** ready 有一条「对应」声明；枚举 Kind 和它的 label 有「覆盖」声明；original/pixel-dungeon 的 Shared 被排除。 */
const PORTED: ClaimSource = { file: 'src/hero/Hero.ts', line: 3, col: 7, marker: '对应' };
const TESTED: ClaimSource = { file: 'src/hero/Kind.test.ts', line: 1, col: 5, marker: '覆盖' };
const HITS: readonly Hit[] = [
  { id: `${HERO_PREFIX}#ready@12`, source: PORTED },
  { id: `${HERO_PREFIX}#Kind`, source: TESTED },
  { id: `${HERO_PREFIX}#label@33`, source: TESTED },
];
const EXCLUDES: readonly ExcludeEntry[] = [
  { repo: GAME, file: SHARED, name: 'Shared', reason: '不做' },
];

/** 清单样本的类型由形状守卫认定；认不出来说明样本自己写错了。 */
function ledgerOf(value: unknown): Ledger {
  if (!isLedger(value)) throw new Error('清单样本应该通过形状核对');
  return value;
}

/** 按清单样本算出来的覆盖率：用 status 里的真实代码算，各种数字不用手写。 */
function coverageJson(value: unknown = LEDGER, hits: readonly Hit[] = HITS): string {
  const ledger = ledgerOf(value);
  const coverage: CoverageFile = {
    ...computeCoverage(ledger, hits, excludeIds(ledger, EXCLUDES).ids),
    unresolved: [],
    ignored: [],
    testOnly: [],
    conflicts: [],
    errors: [],
    repos: ledger.repos.map((repo) => ({ repo: repo.repo, commit: repo.commit })),
  };
  return JSON.stringify(coverage);
}

const COVERAGE: unknown = JSON.parse(coverageJson());

const HERO_HEAD = [
  'original/pixel-dungeon（提交 aaaa111）',
  'src/com/example/Hero.java：行数 40；类型 2、方法 3、属性 5；字段 2、常量 1、枚举常量 2；匿名类 0、匿名方法 0。',
];
const HERO_BODY = [
  '类 `Hero` L3–40；字段 2、常量 1',
  '  字段 `x` L4',
  '  字段 `y` L5',
  '  常量 `TXT` L6',
  '  构造器 L8–10 `public Hero()`',
  '  `ready` L12–13 `public boolean ready()`',
  '  枚举 `Kind` L30–34；枚举常量 2',
  '    枚举常量 `FLAME` L31',
  '    枚举常量 `ICE` L32',
  '    `label` L33–34 `public String label()`',
];
const MOD_SHARED_LINES = [
  'original/PD-classes（提交 bbbb222）',
  'src/com/example/Shared.java：行数 9；类型 1、方法 0、属性 0；字段 0、常量 0、枚举常量 0；匿名类 0、匿名方法 0。',
  '类 `Shared` L1–9',
];

/** pending 默认列出的条目：状态还是「未开始」的，顺序和 coverage.json 里一样；类自己的状态是未开始，字段、常量、枚举常量也在里面。 */
const PENDING_DEFAULT = [
  `${GAME}  ${HERO}  类 \`Hero\` L3–40  未开始`,
  `${GAME}  ${HERO}  字段 \`x\` L4  未开始`,
  `${GAME}  ${HERO}  字段 \`y\` L5  未开始`,
  `${GAME}  ${HERO}  常量 \`TXT\` L6  未开始`,
  `${GAME}  ${HERO}  构造器 L8–10 \`public Hero()\`  未开始`,
  `${GAME}  ${HERO}  枚举常量 \`FLAME\` L31  未开始`,
  `${GAME}  ${HERO}  枚举常量 \`ICE\` L32  未开始`,
  `${MOD}  ${SHARED}  类 \`Shared\` L1–9  未开始`,
];
/** 其中 original/pixel-dungeon 的 Hero.java 占前七条，original/PD-classes 的 Shared.java 是最后一条。 */
const HERO_PENDING = 7;

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'porting-query-'));
  write(
    'upstream.lock.json',
    JSON.stringify({
      [GAME]: { commit: GAME_COMMIT },
      [MOD]: { commit: MOD_COMMIT },
    }),
  );
  write('porting.ignore/ledger.json', JSON.stringify(LEDGER));
  write('porting.ignore/coverage.json', coverageJson());
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function write(rel: string, text: string): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

function remove(rel: string): void {
  rmSync(join(root, rel));
}

/** 在临时仓库的根目录用子进程跑真实的脚本。要启动一个 Node 进程并加载 TypeScript 的解析器，大约一秒。 */
function run(...args: string[]): SpawnSyncReturns<string> {
  execFileSync('git', ['init', '--quiet', root]);
  return spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: 'utf8' });
}

/** 在进程里直接调 runQuery：stdout 与 stderr 各收进一个数组。at 是当仓库根用的目录。 */
interface Result {
  readonly code: number;
  readonly out: readonly string[];
  readonly err: readonly string[];
}

function query(command: string, args: readonly string[] = [], at: string = root): Result {
  const out: string[] = [];
  const err: string[] = [];
  const code = runQuery(command, args, {
    repoRoot: () => at,
    out: (line) => {
      out.push(line);
    },
    err: (line) => {
      err.push(line);
    },
  });
  return { code, out, err };
}

/** --json 的输出：退出码是 0，stderr 上没有东西，stdout 整体是一个 JSON。 */
function jsonOf(result: Result): unknown {
  expect(result.code).toBe(0);
  expect(result.err).toEqual([]);
  return JSON.parse(result.out.join('\n'));
}

/** JSON 里的一个对象（不是数组，也不是 null）。 */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function step(node: unknown, key: string): unknown {
  return Array.isArray(node) ? node[Number(key)] : isRecord(node) ? node[key] : undefined;
}

/** 在 JSON 数据里按一路的键或下标取一个值。 */
function at(node: unknown, path: readonly string[]): unknown {
  return path.reduce<unknown>((current, key) => step(current, key), node);
}

const REMOVED = Symbol('删掉这个键');

/**
 * 在一份 JSON 数据的副本里改一个位置，原来的数据不动：path 是一路的键或下标；
 * value 是 undefined 时删掉这个键，否则换成它。
 */
function patched(original: unknown, path: readonly string[], value: unknown): unknown {
  return rewrite(original, path, value);
}

function isList(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function rewrite(node: unknown, path: readonly string[], value: unknown): unknown {
  const [head, ...rest] = path;
  if (head === undefined) return value;
  const next =
    rest.length === 0 && value === undefined ? REMOVED : rewrite(step(node, head), rest, value);
  if (isList(node)) {
    const copy = [...node];
    if (next === REMOVED) copy.splice(Number(head), 1);
    else copy[Number(head)] = next;
    return copy;
  }
  if (!isRecord(node)) return node;
  const copy: Record<string, unknown> = {};
  let replaced = false;
  for (const [key, child] of Object.entries(node)) {
    if (key !== head) copy[key] = child;
    else {
      replaced = true;
      if (next !== REMOVED) copy[key] = next;
    }
  }
  // 原来没有这个键、又不是要删它：加在最后。
  if (!replaced && next !== REMOVED) copy[head] = next;
  return copy;
}

describe('参数', () => {
  it('三条子命令都在集合里', () => {
    expect([...QUERY_COMMANDS]).toEqual(['show', 'find', 'pending']);
  });

  it('schema 子命令已经去掉：当成不认识的子命令，退出 2', () => {
    const result = query('schema', []);
    expect(result.code).toBe(2);
    expect(result.out).toEqual([]);
    expect(result.err[0]).toBe('不认识的子命令：schema。');
    expect(query('schema', ['ledger']).err[0]).toBe('不认识的子命令：schema。');
  });

  it('--paths 也去掉了：三条命令都不认它', () => {
    expect(query('show', [HERO, '--paths']).err[0]).toBe('show 不支持 --paths。');
    expect(query('find', ['ready', '--paths']).err[0]).toBe('find 不支持 --paths。');
    expect(query('pending', ['--paths']).err[0]).toBe('pending 不支持 --paths。');
    expect(query('pending', ['--paths=1']).err[0]).toBe('pending 不支持 --paths。');
  });

  it('不认识的子命令、用在不支持它的命令上的选项都是退出 2，并打印用法', () => {
    expect(query('nope', []).code).toBe(2);
    const show = query('show', ['--limit', '3', HERO]);
    expect(show.code).toBe(2);
    expect(show.err[0]).toBe('show 不支持 --limit。');
    expect(show.err[1]).toContain('pnpm run porting show <路径> [--json]');
    expect(query('find', ['ready', '--bogus', '1']).err[0]).toBe('find 不支持 --bogus。');
    expect(query('find', ['ready', '-x']).err[0]).toBe('不认识的选项：-x。');
    expect(query('find', ['ready', '--json=1']).err[0]).toBe('--json 不带值。');
    expect(query('find', ['ready', '--limit']).err[0]).toBe('--limit 后面要跟一个值。');
    expect(query('show', []).err[0]).toBe(
      'show 要跟一个 Java 文件的路径，如 porting show src/com/watabou/pixeldungeon/actors/hero/Hero.java。',
    );
    expect(query('find', []).err[0]).toBe('find 要跟一个名字，如 porting find ready。');
    expect(query('pending', ['extra']).err[0]).toBe(
      'pending 不带位置参数：仓库用 --repo，目录用 --pkg。',
    );
  });
});

describe('show', () => {
  it('只写路径：列出仓库、提交、行数、各种计数，以及缩进好的条目', () => {
    const result = query('show', [HERO]);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([...HERO_HEAD, ...HERO_BODY]);
    expect(result.err).toEqual([]);
  });

  it('路径前面带仓库键时只看那个仓库', () => {
    const result = query('show', [`${MOD}:${SHARED}`]);
    expect(result.code).toBe(0);
    expect(result.out).toEqual(MOD_SHARED_LINES);
  });

  it('文档里链接的写法也认：/pd.ignore/<仓库键>/<路径>，开头的斜杠和 pd.ignore/ 可以省', () => {
    for (const target of [
      `/pd.ignore/${MOD}/${SHARED}`,
      `pd.ignore/${MOD}/${SHARED}`,
      `./${MOD}/${SHARED}`,
    ]) {
      expect(query('show', [target]).out).toEqual(MOD_SHARED_LINES);
    }
    expect(query('show', [`/pd.ignore/${MOD}/${EMPTY}`]).out.at(-1)).toBe(
      '索引里有这个文件，但一个条目都解析不出来。',
    );
  });

  it('找不到文件时退出 1，stdout 上没有东西，stderr 上提示可以用 find 找', () => {
    const result = query('show', ['src/com/example/Nope.java']);
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err[0]).toContain('清单里没有这个文件：src/com/example/Nope.java。');
    expect(result.err[0]).toContain('不记得写法先用 find 按名字找。');
  });

  it('两个仓库里有同一个路径时列出候选，退出 1', () => {
    const result = query('show', [SHARED]);
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      '不止一个仓库里有这个路径，在前面写上仓库键（<仓库键>:<路径>）再试：',
      `  ${GAME_SHARED}`,
      `  ${MOD_SHARED}`,
    ]);
  });

  it('--json 原样输出清单里那个文件的对象', () => {
    expect(jsonOf(query('show', [`${MOD}:${SHARED}`, '--json']))).toEqual(
      ledgerOf(LEDGER).repos[1]?.java[0],
    );
  });

  it('--json 不丢字段：清单里多出来的字段也原样输出', () => {
    // 读进来的对象原样交出去，没有重建成只留已知字段的另一个对象。
    const withExtra = patched(LEDGER, ['repos', '1', 'java', '0', 'extra'], '多出来的字段');
    write('porting.ignore/ledger.json', JSON.stringify(withExtra));
    expect(at(withExtra, ['repos', '1', 'java', '0', 'extra'])).toBe('多出来的字段');
    expect(jsonOf(query('show', [`${MOD}:${SHARED}`, '--json']))).toEqual(
      at(withExtra, ['repos', '1', 'java', '0']),
    );
  });

  it('没有清单时退出 1，说先跑 generate', () => {
    const result = query('show', [HERO], join(root, '空目录'));
    expect(result.code).toBe(1);
    expect(result.err).toEqual([
      '错误：没有 porting.ignore/ledger.json，先跑 pnpm run porting generate。',
    ]);
  });

  it('清单的形状不对时退出 1，逐条列出位置，最后说该怎么做', () => {
    write(
      'porting.ignore/ledger.json',
      JSON.stringify(patched(LEDGER, ['repos', '0', 'commit'], undefined)),
    );
    const result = query('show', [HERO]);
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      '错误：ledger.json 的形状不对：repos[0]: 缺少必填的属性 commit',
      '错误：porting.ignore/ledger.json 的形状不对，先重新跑 pnpm run porting generate。',
    ]);
  });

  it('清单过期时退出 1，说重新生成', () => {
    write(
      'upstream.lock.json',
      JSON.stringify({ [GAME]: { commit: OTHER_COMMIT }, [MOD]: { commit: MOD_COMMIT } }),
    );
    const result = query('show', [HERO]);
    expect(result.code).toBe(1);
    expect(result.err).toEqual([
      '错误：清单里 original/pixel-dungeon 的提交（aaaa111）和 upstream.lock.json 钉住的（cccc333）不一样，清单过期了，重新跑 pnpm run porting generate。',
    ]);
  });
});

describe('find', () => {
  it('有精确匹配时只列名字一样的条目：仓库、文件、种类、名字、所属类型、行号段', () => {
    const result = query('find', ['ready']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([`${GAME}  ${HERO}  method  ready  Hero  L12–13`]);
    expect(result.err).toEqual([]);
  });

  it('构造器按类的名字找得到', () => {
    expect(query('find', ['Hero']).out).toEqual([
      `${GAME}  ${HERO}  class  Hero  -  L3–40`,
      `${GAME}  ${HERO}  method  Hero  Hero  L8–10`,
    ]);
  });

  it('字段、常量、枚举常量按名字找得到：种类写成中文（与 show 一致），所属类型、行号段都列出来', () => {
    expect(query('find', ['x']).out).toEqual([`${GAME}  ${HERO}  字段  x  Hero  L4`]);
    expect(query('find', ['TXT']).out).toEqual([`${GAME}  ${HERO}  常量  TXT  Hero  L6`]);
    expect(query('find', ['ICE']).out).toEqual([`${GAME}  ${HERO}  枚举常量  ICE  Hero.Kind  L32`]);
  });

  it('没有精确匹配时先说明一句，再列出名字包含它的条目', () => {
    const result = query('find', ['hare']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([
      '没有精确匹配，下面是包含 hare 的条目',
      `${GAME}  ${SHARED}  class  Shared  -  L1–5`,
      `${MOD}  ${SHARED}  class  Shared  -  L1–9`,
    ]);
  });

  it('没有结果时退出 1，stderr 上说明名字区分大小写，方法和属性都只写自己的名字', () => {
    const result = query('find', ['zzz']);
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      '清单里没有名字是或包含「zzz」的条目。名字区分大小写；方法、字段、常量、枚举常量只写自己的名字，不带所属的类型。',
    ]);
    // Ready 和 ready 不一样：没有精确匹配，也没有包含它的名字。
    expect(query('find', ['Ready']).code).toBe(1);
  });

  it('--limit 截断，并在 stderr 上说还有多少条', () => {
    const result = query('find', ['hare', '--limit=1']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([
      '没有精确匹配，下面是包含 hare 的条目',
      `${GAME}  ${SHARED}  class  Shared  -  L1–5`,
    ]);
    expect(result.err).toEqual(['还有 1 条没有列出，要列更多用 --limit。']);
  });

  it('--limit 不是正整数时退出 2', () => {
    const result = query('find', ['ready', '--limit', '0']);
    expect(result.code).toBe(2);
    expect(result.err[0]).toBe('--limit 要一个正整数，现在是「0」。');
  });

  it('--json 输出有没有精确匹配、总数和条目数组', () => {
    expect(jsonOf(query('find', ['hare', '--json']))).toEqual({
      exact: false,
      total: 2,
      items: [
        {
          id: `${GAME_SHARED}#Shared`,
          repo: GAME,
          file: SHARED,
          kind: 'class',
          name: 'Shared',
          owner: null,
          startLine: 1,
          endLine: 5,
        },
        {
          id: `${MOD_SHARED}#Shared`,
          repo: MOD,
          file: SHARED,
          kind: 'class',
          name: 'Shared',
          owner: null,
          startLine: 1,
          endLine: 9,
        },
      ],
    });
    const exact = jsonOf(query('find', ['ready', '--json']));
    if (!isRecord(exact)) throw new Error('--json 的输出应该是一个对象');
    expect(exact.exact).toBe(true);
    expect(exact.total).toBe(1);
  });

  it('读不了清单时和 show 一样退出 1', () => {
    expect(query('find', ['ready'], join(root, '空目录')).code).toBe(1);
  });
});

describe('pending', () => {
  it('默认列出还没有开始的条目，顺序和 coverage.json 里一样', () => {
    const result = query('pending');
    expect(result.code).toBe(0);
    expect(result.out).toEqual(PENDING_DEFAULT);
    expect(result.err).toEqual([]);
  });

  it('--status 已移植 只列已移植、还没有测试的可测试方法', () => {
    const result = query('pending', ['--status', '已移植']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([`${GAME}  ${HERO}  \`ready\` L12–13  已移植`]);
    // 已验证的枚举 Kind 与它的 label 不在其中。
  });

  it('--status 已移植 不列字段，也不列没有方法体的方法', () => {
    const labelId = `${HERO_PREFIX}#label@33`;
    // label 是第 10 个条目：改成没有方法体，只留「对应」声明；字段 x 也只有「对应」声明。
    const ledger = patched(LEDGER, ['repos', '0', 'java', '0', 'items', '9', 'hasBody'], false);
    const hits: readonly Hit[] = [
      ...HITS.filter((hit) => hit.id !== labelId),
      { id: labelId, source: PORTED },
      { id: `${HERO_PREFIX}#x@4`, source: PORTED },
    ];
    write('porting.ignore/ledger.json', JSON.stringify(ledger));
    write('porting.ignore/coverage.json', coverageJson(ledger, hits));
    const result = query('pending', ['--status', '已移植']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual([`${GAME}  ${HERO}  \`ready\` L12–13  已移植`]);
  });

  it('--pkg 按文件路径前缀过滤；--repo 按仓库过滤', () => {
    expect(query('pending', ['--pkg', 'src/com/example/H']).out).toEqual(
      PENDING_DEFAULT.slice(0, HERO_PENDING),
    );
    expect(query('pending', ['--pkg', `${SHARED}`]).out).toEqual(
      PENDING_DEFAULT.slice(HERO_PENDING),
    );
    expect(query('pending', ['--repo', MOD]).out).toEqual(PENDING_DEFAULT.slice(HERO_PENDING));
    expect(query('pending', ['--repo', GAME]).out).toEqual(PENDING_DEFAULT.slice(0, HERO_PENDING));
    // 路径在范围内、但没有未开始的条目：original/pixel-dungeon 的 Shared 已经排除。
    expect(query('pending', ['--repo', GAME, '--pkg', SHARED]).out).toEqual(['没有符合条件的条目']);
  });

  it('没有符合条件的条目时退出 0', () => {
    const result = query('pending', ['--status', '已移植', '--pkg', SHARED]);
    expect(result.code).toBe(0);
    expect(result.out).toEqual(['没有符合条件的条目']);
    expect(result.err).toEqual([]);
  });

  it('--limit 截断，并在 stderr 上说还有多少条', () => {
    const result = query('pending', ['--limit', '2']);
    expect(result.code).toBe(0);
    expect(result.out).toEqual(PENDING_DEFAULT.slice(0, 2));
    expect(result.err).toEqual(['还有 6 条没有列出，要列更多用 --limit。']);
  });

  it('--json 输出总数和条目数组', () => {
    expect(jsonOf(query('pending', ['--json']))).toEqual({
      total: 8,
      items: [
        { id: `${HERO_PREFIX}#Hero`, repo: GAME, file: HERO, name: 'Hero', status: '未开始' },
        { id: `${HERO_PREFIX}#x@4`, repo: GAME, file: HERO, name: 'x', status: '未开始' },
        { id: `${HERO_PREFIX}#y@5`, repo: GAME, file: HERO, name: 'y', status: '未开始' },
        { id: `${HERO_PREFIX}#TXT@6`, repo: GAME, file: HERO, name: 'TXT', status: '未开始' },
        { id: `${HERO_PREFIX}#Hero@8`, repo: GAME, file: HERO, name: 'Hero', status: '未开始' },
        { id: `${HERO_PREFIX}#FLAME@31`, repo: GAME, file: HERO, name: 'FLAME', status: '未开始' },
        { id: `${HERO_PREFIX}#ICE@32`, repo: GAME, file: HERO, name: 'ICE', status: '未开始' },
        { id: `${MOD_SHARED}#Shared`, repo: MOD, file: SHARED, name: 'Shared', status: '未开始' },
      ],
    });
  });

  it('--status 只接受未开始与已移植；仓库和路径前缀要真的有', () => {
    const status = query('pending', ['--status', '已验证']);
    expect(status.code).toBe(2);
    expect(status.err[0]).toBe(
      '--status 只接受「未开始」或「已移植」，现在是「已验证」。已验证和排除的条目不算待办。',
    );
    const repo = query('pending', ['--repo', 'original/nope']);
    expect(repo.code).toBe(1);
    expect(repo.out).toEqual([]);
    expect(repo.err).toEqual([
      '没有这个仓库：original/nope。清单里有：original/pixel-dungeon、original/PD-classes。',
    ]);
    const pkg = query('pending', ['--pkg', 'src/nope']);
    expect(pkg.code).toBe(1);
    expect(pkg.err[0]).toContain('清单里没有以「src/nope」开头的 Java 文件路径。');
  });

  it('没有 coverage.json 时退出 1，说先跑 status', () => {
    remove('porting.ignore/coverage.json');
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      '错误：没有 porting.ignore/coverage.json，先跑 pnpm run porting status。',
    ]);
  });

  it('coverage.json 的形状不对时退出 1，逐条列出位置', () => {
    write(
      'porting.ignore/coverage.json',
      JSON.stringify(patched(COVERAGE, ['items', '0', 'status'], '完成')),
    );
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      '错误：coverage.json 的形状不对：items[0].status: 必须是「未开始」、「已移植」、「已验证」、「排除」之一，现在是「完成」',
      '错误：porting.ignore/coverage.json 的形状不对，先重新跑 pnpm run porting status。',
    ]);
  });

  it('coverage.json 不是合法的 JSON 时退出 1', () => {
    write('porting.ignore/coverage.json', '{"summary": ');
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.err[0]).toContain('coverage.json 不是合法的 JSON');
  });

  it('两个文件都没有时把两条错误都列出来', () => {
    const result = query('pending', [], join(root, '空目录'));
    expect(result.code).toBe(1);
    expect(result.err).toEqual([
      '错误：没有 porting.ignore/coverage.json，先跑 pnpm run porting status。',
      '错误：没有 porting.ignore/ledger.json，先跑 pnpm run porting generate。',
    ]);
  });

  it('coverage.json 里的提交和清单不一样时退出 1，说重新跑 status', () => {
    write(
      'porting.ignore/coverage.json',
      JSON.stringify(patched(COVERAGE, ['repos', '0', 'commit'], OTHER_COMMIT)),
    );
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      'coverage.json 里 original/pixel-dungeon 的提交和清单不一样。coverage.json 不是按现在这份清单算的，重新跑 pnpm run porting status。',
    ]);
  });

  it('coverage.json 里有清单里没有的条目时退出 1', () => {
    const orphan = `${GAME}:src/com/example/Gone.java#Gone`;
    write(
      'porting.ignore/coverage.json',
      JSON.stringify(patched(COVERAGE, ['items', '0', 'id'], orphan)),
    );
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.err).toEqual([
      `coverage.json 里有清单里没有的条目：${orphan}。coverage.json 不是按现在这份清单算的，重新跑 pnpm run porting status。`,
    ]);
  });

  it('coverage.json 里缺了清单里的条目（例如重新生成清单后多出来的字段）时退出 1', () => {
    const field = `${HERO_PREFIX}#x@4`;
    // x 在 coverage.json 的条目里排第二（第一是类 Hero 自己），把它删掉。
    write(
      'porting.ignore/coverage.json',
      JSON.stringify(patched(COVERAGE, ['items', '1'], undefined)),
    );
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.out).toEqual([]);
    expect(result.err).toEqual([
      `coverage.json 里没有清单里的条目：${field}。coverage.json 不是按现在这份清单算的，重新跑 pnpm run porting status。`,
    ]);
  });

  it('清单过期时退出 1，说重新生成', () => {
    write(
      'upstream.lock.json',
      JSON.stringify({ [GAME]: { commit: OTHER_COMMIT }, [MOD]: { commit: MOD_COMMIT } }),
    );
    const result = query('pending');
    expect(result.code).toBe(1);
    expect(result.err).toEqual([
      '错误：清单里 original/pixel-dungeon 的提交（aaaa111）和 upstream.lock.json 钉住的（cccc333）不一样，清单过期了，重新跑 pnpm run porting generate。',
    ]);
  });
});

describe('查询变体与范围', () => {
  it('抽出变体选项之前检查缺值，不让后面的参数补位', () => {
    expect(query('find', ['--limit', '--variant', 'espd', '1', 'Hero']).code).toBe(2);
    expect(query('pending', ['--variant', 'espd', '--pkg', '--json']).code).toBe(2);
    expect(query('pending', ['--all', '--variant', 'espd']).code).toBe(2);
    expect(query('pending', ['--variant', 'gdx']).code).toBe(2);
  });

  it('show、find、pending 都只查范围内的条目，pending 仍按全量清单验证进度', () => {
    expect(query('show', [HERO, '--scope', 'Shared.java']).code).toBe(1);
    expect(query('show', [HERO, '--scope', 'com.example']).out).toEqual(query('show', [HERO]).out);
    expect(query('find', ['Shared', '--scope', 'Hero.java']).code).toBe(1);
    expect(query('pending', ['--scope=Hero.java']).out).toEqual(
      PENDING_DEFAULT.slice(0, HERO_PENDING),
    );
    expect(query('pending', ['--scope', 'NoSuch.java']).code).toBe(1);
    expect(query('pending', ['--variant', 'espd']).err.join(' ')).toContain(
      'generate --variant espd',
    );
  });

  it('同名文件按变体查，不能拿原版的清单或状态代替', () => {
    const repo = ledgerOf(LEDGER).repos[0];
    const espd = JSON.parse(JSON.stringify({ repos: [repo] }).replaceAll(GAME, 'espd')) as unknown;
    write('upstream.lock.json', JSON.stringify({ espd: { commit: GAME_COMMIT } }));
    write('porting.ignore/espd/ledger.json', JSON.stringify(espd));
    write('porting.ignore/espd/coverage.json', coverageJson(espd, []));
    const flags = ['--variant', 'espd', '--scope', 'Hero.java'];
    expect(query('show', [...flags, HERO]).out[0]).toContain('espd');
    expect(query('find', ['ready', ...flags]).out[0]).toContain('espd');
    expect(query('pending', flags).out).toHaveLength(HERO_ITEMS.length);
    write('porting.ignore/espd/coverage.json', coverageJson());
    expect(query('pending', flags).err[0]).toContain('status --variant espd');
    write('porting.ignore/espd/ledger.json', JSON.stringify(LEDGER));
    expect(query('find', ['ready', ...flags]).err[0]).toContain('generate --variant espd');
  });
});

describe('入口 scripts/porting.ts', () => {
  it('用法里列着三条查询子命令，没有 schema', () => {
    const result = run('bogus');
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('用法：pnpm run porting generate');
    expect(result.stderr).toContain('pnpm run porting show <路径> [--json]');
    expect(result.stderr).toContain('pnpm run porting find <名字> [--limit <n>] [--json]');
    expect(result.stderr).toContain(
      'pnpm run porting pending [--repo <仓库键>] [--pkg <路径前缀>]',
    );
    expect(result.stderr).not.toContain('porting schema');
  });

  it('show --json：stdout 只有那个文件对象的 JSON', () => {
    const result = run('show', HERO, '--json');
    expect(result.status).toBe(0);
    const parsed: unknown = JSON.parse(result.stdout);
    expect(parsed).toEqual(ledgerOf(LEDGER).repos[0]?.java[0]);
  });

  it('pnpm 传下来的 -- 被忽略；用在不支持它的命令上的选项退出 2', () => {
    expect(run('--', 'find', 'ready').status).toBe(0);
    const result = run('find', 'ready', '--bogus');
    expect(result.status).toBe(2);
    expect(result.stderr).toContain('find 不支持 --bogus。');
    expect(result.stdout).toBe('');
  });

  it('schema 子命令已经去掉：在不是 git 仓库的目录里也是打印用法、退出 2', () => {
    const bare = mkdtempSync(join(tmpdir(), 'porting-query-bare-'));
    try {
      const result = spawnSync(process.execPath, [script, 'schema'], {
        cwd: bare,
        encoding: 'utf8',
      });
      expect(result.status).toBe(2);
      expect(result.stdout).toBe('');
      expect(result.stderr).toContain('用法：pnpm run porting generate');
      expect(result.stderr).not.toContain('porting 出错');
    } finally {
      rmSync(bare, { recursive: true, force: true });
    }
  });
});
