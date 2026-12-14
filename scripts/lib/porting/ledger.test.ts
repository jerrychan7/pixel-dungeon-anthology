// 清单条目：条目 id 怎么定，一个 Java 文件的索引节点怎么折成条目，盘点汇总怎么数，排除清单怎么对上条目。
import { describe, expect, it } from 'vitest';
import { excludeIds } from './exclude.ts';
import type { IndexNode } from './index-reader.ts';
import { chainOf, fileItemsOf, itemId, javaFileOf } from './ledger.ts';
import { ledgerSummaryLines, renderLedgerMd, repoTotals, sumTotals } from './report.ts';
import type { ExcludeEntry, Ledger, LedgerRepo } from './types.ts';
import { groupByExtension } from './upstream.ts';

const GAME = 'original/game';
const ENGINE = 'original/engine';
const HERO = 'src/com/example/Hero.java';
const HERO_PREFIX = `${GAME}:${HERO}`;

/** 用简写造索引节点：种类、名字、全名、起止行、签名。 */
function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  signature = '',
): IndexNode {
  return { kind, name, qualifiedName, startLine: lines[0], endLine: lines[1], signature };
}

/** 一个 Java 文件的索引节点：顶层类、重载的方法、带匿名类的方法、嵌套类与枚举、字段与常量。 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36], 'public class Hero extends Char'),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('constant', 'TXT', 'com.example::Hero::TXT', [5, 5]),
  // 索引里构造器的签名只有括号部分，没有返回类型，也没有名字。
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11], 'public void ready()'),
  node(
    'method',
    'ready',
    'com.example::Hero::ready',
    [14, 15],
    'public void ready( boolean flag )',
  ),
  node(
    'method',
    'actInteract',
    'com.example::Hero::actInteract',
    [18, 24],
    'public boolean actInteract()',
  ),
  node(
    'class',
    '<ClickListener$anon@20>',
    'com.example::Hero::actInteract::<ClickListener$anon@20>',
    [20, 22],
  ),
  node(
    'method',
    'onClick',
    'com.example::Hero::actInteract::<ClickListener$anon@20>::onClick',
    [21, 21],
    'public void onClick()',
  ),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30], 'public static class Doom'),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29], 'public void onDeath()'),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35], 'public enum Kind'),
  node('enum_member', 'FLAME', 'com.example::Hero::Kind::FLAME', [33, 33]),
  node('enum_member', 'ICE', 'com.example::Hero::Kind::ICE', [34, 34]),
];

const MOB_NODES: readonly IndexNode[] = [
  node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 10]),
  node('class', 'Mob', 'com.example::Mob', [1, 10]),
  node('method', 'act', 'com.example::Mob::act', [3, 4], 'protected boolean act()'),
];

const ENGINE_NODES: readonly IndexNode[] = [
  node('file', 'Game.java', 'com/Game.java', [1, 10]),
  node('class', 'Game', 'com::Game', [1, 10]),
  node('method', 'step', 'com::Game::step', [3, 4], 'public void step()'),
  node('method', 'resize', 'com::Game::resize', [6, 6], 'public void resize( int w )'),
  node('method', 'resize', 'com::Game::resize', [8, 8], 'public void resize( int w, int h )'),
];

/** 游戏仓库的清单记录；Hero.java 一个文件就有重载、匿名类、嵌套类型，另有资源文件。 */
function gameRepo(): LedgerRepo {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, 36).record;
  const mob = javaFileOf(
    `${GAME}:src/com/example/Mob.java`,
    'src/com/example/Mob.java',
    MOB_NODES,
    10,
  ).record;
  return {
    repo: GAME,
    commit: 'aaaa1111',
    files: 5,
    byExtension: { java: 2, png: 2, txt: 1 },
    resources: groupByExtension(['art/sprites.png', 'art/ui.png', 'README.txt']),
    java: [hero, mob],
  };
}

/** 引擎仓库的清单记录；里面也有一份 src/com/example/Mob.java，和游戏仓库的同名。 */
function engineRepo(): LedgerRepo {
  return {
    repo: ENGINE,
    commit: 'bbbb2222',
    files: 2,
    byExtension: { java: 2 },
    resources: [],
    java: [
      javaFileOf(`${ENGINE}:com/Game.java`, 'com/Game.java', ENGINE_NODES, 10).record,
      javaFileOf(`${ENGINE}:src/com/example/Mob.java`, 'src/com/example/Mob.java', MOB_NODES, 10)
        .record,
    ],
  };
}

function ledgerOf(): Ledger {
  return { repos: [gameRepo(), engineRepo()] };
}

describe('itemId', () => {
  it('类型不带行号，方法带起始行', () => {
    expect(itemId('a/b.java', 'Hero', 3, false)).toBe('a/b.java#Hero');
    expect(itemId('a/b.java', 'ready', 10, true)).toBe('a/b.java#ready@10');
  });

  it('名字链去掉包名后按 :: 拆开', () => {
    expect(chainOf('com.watabou.pixeldungeon::Room::Door::Type')).toEqual(['Room', 'Door', 'Type']);
    expect(chainOf('NoPackage')).toEqual(['NoPackage']);
  });
});

describe('fileItemsOf', () => {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).record;
  const itemNamed = (name: string) => hero.items.find((item) => item.name === name);

  it('类型一项、方法（含构造器与重载）一项一条，按起始行排序', () => {
    expect(hero.items.map((item) => item.id.slice(HERO_PREFIX.length + 1))).toEqual([
      'Hero',
      'Hero@7',
      'ready@10',
      'ready@14',
      'actInteract@18',
      'Doom',
      'onDeath@28',
      'Kind',
    ]);
    expect(hero.types).toBe(3);
    expect(hero.methods).toBe(5);
    expect(hero.parsed).toBe(true);
    expect(hero.lines).toBe(36);
  });

  it('构造器：名字等于类名，签名以括号开头', () => {
    expect(hero.items.find((item) => item.id === `${HERO_PREFIX}#Hero@7`)).toMatchObject({
      kind: 'method',
      name: 'Hero',
      owner: 'Hero',
      constructor: true,
      signature: '()',
      startLine: 7,
      endLine: 8,
    });
    // 同名但不是构造器的那个是类型。
    expect(hero.items[0]).toMatchObject({
      id: `${HERO_PREFIX}#Hero`,
      kind: 'class',
      owner: null,
    });
    expect(hero.items[0]).not.toHaveProperty('constructor');
  });

  it('顶层类型的 owner 是 null，嵌套类型的 owner 是外层类型，方法的 owner 是所属类型', () => {
    expect(hero.items[0]).toMatchObject({
      startLine: 3,
      endLine: 36,
      fields: 1,
      constants: 1,
      enumMembers: 0,
    });
    expect(itemNamed('Doom')).toMatchObject({ kind: 'class', owner: 'Hero', startLine: 26 });
    expect(itemNamed('onDeath')).toMatchObject({ owner: 'Hero.Doom' });
    expect(itemNamed('Kind')).toMatchObject({ kind: 'enum', owner: 'Hero', enumMembers: 2 });
    expect(itemNamed('actInteract')).toMatchObject({ owner: 'Hero' });
  });

  it('签名里的空白归一', () => {
    const overload = hero.items.find((item) => item.id === `${HERO_PREFIX}#ready@14`);
    expect(overload?.kind === 'method' && overload.signature).toBe(
      'public void ready(boolean flag)',
    );
  });

  it('匿名类和匿名方法不单列，个数记在包住它的方法上', () => {
    expect(itemNamed('actInteract')?.anonymous).toBe(2);
    expect(hero.anonymousClasses).toBe(1);
    expect(hero.anonymousMethods).toBe(1);
    expect(hero.items.filter((item) => item.anonymous > 0)).toHaveLength(1);
  });

  it('字段、常量与枚举常量记在所属类型上', () => {
    expect(hero.fields).toBe(1);
    expect(hero.constants).toBe(1);
    expect(hero.enumMembers).toBe(2);
  });

  it('一个条目都解析不出来时 parsed 是 false，并报一条问题', () => {
    const empty = javaFileOf('a:b.java', 'b.java', [node('file', 'b.java', 'b.java', [1, 5])], 5);
    expect(empty.record.parsed).toBe(false);
    expect(empty.record.items).toEqual([]);
    expect(empty.record.lines).toBe(5);
    expect(empty.problems).toEqual(['解析不出任何条目：b.java']);
  });

  it('索引里没有这个文件时同样算解析不出', () => {
    const missing = javaFileOf('a:b.java', 'b.java', null, null);
    expect(missing.record.parsed).toBe(false);
    expect(missing.record.lines).toBe(0);
    expect(missing.problems).toEqual(['解析不出任何条目：b.java']);
  });

  it('行数优先用传进来的，没传时用索引 file 节点的结束行', () => {
    expect(javaFileOf(HERO_PREFIX, HERO, HERO_NODES, 35).record.lines).toBe(35);
    expect(fileItemsOf(HERO_PREFIX, HERO_NODES).lines).toBe(36);
    expect(javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).problems).toEqual([]);
  });
});

describe('盘点汇总', () => {
  it('一个仓库的合计', () => {
    expect(repoTotals(gameRepo())).toEqual({
      repo: GAME,
      commit: 'aaaa1111',
      files: 5,
      java: 2,
      resources: 3,
      types: 4,
      methods: 6,
      items: 10,
      fields: 1,
      constants: 1,
      enumMembers: 2,
      anonymous: 2,
      unparsed: 0,
    });
  });

  it('各仓库相加', () => {
    const total = sumTotals(ledgerOf().repos.map(repoTotals));
    expect(total).toMatchObject({
      repo: '合计',
      commit: '',
      files: 7,
      java: 4,
      resources: 3,
      types: 6,
      methods: 10,
      items: 16,
      unparsed: 0,
    });
  });

  it('解析不出条目的文件计入 unparsed', () => {
    const broken = javaFileOf('a:b.java', 'b.java', [], null).record;
    const repo: LedgerRepo = { ...gameRepo(), java: [broken] };
    expect(repoTotals(repo).unparsed).toBe(1);
  });

  it('终端汇总列出文件、类型、方法与解析不出的文件数，问题也列出来', () => {
    const lines = ledgerSummaryLines(ledgerOf(), ['一个问题']).join('\n');
    expect(lines).toContain('清单：2 个仓库，7 个文件');
    expect(lines).toContain('类型 6、方法 10，条目 16');
    expect(lines).toContain('解析不出条目的 Java 文件：0 个');
    expect(lines).toContain('问题：1 条');
    expect(lines).toContain('一个问题');
    const clean = ledgerSummaryLines(ledgerOf(), []).join('\n');
    expect(clean).toContain('问题：0 条');
  });

  it('ledger.md 有汇总、按扩展名、资源文件与文件明细', () => {
    const md = renderLedgerMd(ledgerOf());
    expect(md).toContain('# 移植清单');
    expect(md).toContain('## 按扩展名');
    expect(md).toContain('art/sprites.png');
    expect(md).toContain(`/pd.ignore/${GAME}/${HERO}`);
    expect(md).toContain('`ready` L10–11');
    expect(md).toContain('构造器 L7–8 `()`');
    expect(md).toContain('类 `Hero` L3–36');
  });
});

describe('excludeIds', () => {
  const ledger = ledgerOf();
  const heroFile = { repo: GAME, file: HERO };

  it('写名字时命中同名的全部条目，重载都算', () => {
    const { ids, errors } = excludeIds(ledger, [{ ...heroFile, name: 'ready', reason: '不用' }]);
    expect(errors).toEqual([]);
    expect([...ids.keys()].sort()).toEqual([`${HERO_PREFIX}#ready@10`, `${HERO_PREFIX}#ready@14`]);
    expect(ids.get(`${HERO_PREFIX}#ready@10`)).toBe('不用');
  });

  it('不写名字时命中整个文件', () => {
    const { ids } = excludeIds(ledger, [{ ...heroFile, reason: '整个文件不移植' }]);
    expect(ids.size).toBe(8);
  });

  it('嵌套类型按名字命中', () => {
    const { ids } = excludeIds(ledger, [{ ...heroFile, name: 'Doom', reason: 'x' }]);
    expect([...ids.keys()]).toEqual([`${HERO_PREFIX}#Doom`]);
  });

  it('没有命中任何条目时报错，并写明第几条；命中的条目照常生效', () => {
    const { ids, errors } = excludeIds(ledger, [
      { ...heroFile, name: 'nope', reason: 'x' },
      { repo: ENGINE, file: 'no/such.java', reason: 'x' },
      { repo: ENGINE, file: 'com/Game.java', name: 'step', reason: 'x' },
    ]);
    expect(errors).toEqual([
      `docs/porting/exclude.json 第 1 条没有命中任何条目：${GAME}/${HERO} 的 nope`,
      'docs/porting/exclude.json 第 2 条没有命中任何条目：original/engine/no/such.java',
    ]);
    expect([...ids.keys()]).toEqual([`${ENGINE}:com/Game.java#step@3`]);
  });

  it('空清单什么都不排除', () => {
    const entries: readonly ExcludeEntry[] = [];
    expect(excludeIds(ledger, entries)).toEqual({ ids: new Map(), errors: [] });
  });
});
