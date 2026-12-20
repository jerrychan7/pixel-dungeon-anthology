// 清单条目：条目 id 怎么定，一个 Java 文件的索引节点怎么折成条目（类型、方法、字段与常量），盘点汇总怎么数，排除清单怎么对上条目。
import { describe, expect, it } from 'vitest';
import { excludeIds } from './exclude.ts';
import type { IndexNode } from './index-reader.ts';
import { isAttributeItem } from './kinds.ts';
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
    [19, 22],
  ),
  // 匿名类里的字段：不单列，只算进文件的计数。
  node(
    'field',
    'count',
    'com.example::Hero::actInteract::<ClickListener$anon@20>::count',
    [20, 20],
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

/**
 * Hero.java 的内容，行号与 HERO_NODES 一致：顶层类的注解参数里有花括号，
 * 嵌套类 Doom 的注解独占一行，类体的左花括号在起始行的下一行。
 */
const HERO_TEXT = [
  'package com.example;',
  '',
  '@SuppressWarnings({"unchecked", "rawtypes"}) public class Hero extends Char {',
  '\tpublic int STR;',
  '\tpublic static final String TXT = "x";',
  '',
  '\tpublic Hero() {',
  '\t}',
  '',
  '\tpublic void ready() {',
  '\t}',
  '',
  '',
  '\tpublic void ready( boolean flag ) {',
  '\t}',
  '',
  '',
  '\tpublic boolean actInteract() {',
  '\t\tButton b = new Button() {',
  '\t\t\tpublic int count;',
  '\t\t\tpublic void onClick() { count++; }',
  '\t\t};',
  '\t\treturn count > 0;',
  '\t}',
  '',
  '\t@SuppressWarnings({"unchecked"})',
  '\tpublic static class Doom {',
  '\t\tpublic void onDeath() {',
  '\t\t}',
  '\t}',
  '',
  '\tpublic enum Kind {',
  '\t\tFLAME,',
  '\t\tICE;',
  '\t}',
  '}',
].join('\n');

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
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, HERO_TEXT).record;
  const mob = javaFileOf(
    `${GAME}:src/com/example/Mob.java`,
    'src/com/example/Mob.java',
    MOB_NODES,
    'class Mob {\n\tboolean act() {\n\t}\n}\n',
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
  const text = 'class Game {\n\tvoid step() {\n\t}\n}\n';
  return {
    repo: ENGINE,
    commit: 'bbbb2222',
    files: 2,
    byExtension: { java: 2 },
    resources: [],
    java: [
      javaFileOf(`${ENGINE}:com/Game.java`, 'com/Game.java', ENGINE_NODES, text).record,
      javaFileOf(
        `${ENGINE}:src/com/example/Mob.java`,
        'src/com/example/Mob.java',
        MOB_NODES,
        'class Mob {\n\tboolean act() {\n\t}\n}\n',
      ).record,
    ],
  };
}

function ledgerOf(): Ledger {
  return { repos: [gameRepo(), engineRepo()] };
}

describe('itemId', () => {
  it('类型不带行号，方法和属性带起始行', () => {
    expect(itemId('a/b.java', 'Hero', 3, false)).toBe('a/b.java#Hero');
    expect(itemId('a/b.java', 'ready', 10, true)).toBe('a/b.java#ready@10');
    expect(itemId('a/b.java', 'x', 30, true)).toBe('a/b.java#x@30');
  });

  it('名字链去掉包名后按 :: 拆开', () => {
    expect(chainOf('com.watabou.pixeldungeon::Room::Door::Type')).toEqual(['Room', 'Door', 'Type']);
    expect(chainOf('NoPackage')).toEqual(['NoPackage']);
  });
});

describe('fileItemsOf', () => {
  const hero = fileItemsOf(HERO_PREFIX, HERO_NODES, HERO_TEXT).items;
  const heroFile = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, HERO_TEXT).record;
  const itemNamed = (name: string) => hero.find((item) => item.name === name);

  it('类型一项、方法（含构造器与重载）一项一条、字段与常量一项一条，按起始行排序', () => {
    expect(hero.map((item) => item.id.slice(HERO_PREFIX.length + 1))).toEqual([
      'Hero',
      'STR@4',
      'TXT@5',
      'Hero@7',
      'ready@10',
      'ready@14',
      'actInteract@18',
      'Doom',
      'onDeath@28',
      'Kind',
      'FLAME@33',
      'ICE@34',
    ]);
    expect(heroFile.types).toBe(3);
    expect(heroFile.methods).toBe(5);
    expect(heroFile.parsed).toBe(true);
    expect(heroFile.lines).toBe(36);
  });

  it('属性条目：id 带起始行，owner 是所属类型，枚举常量的种类记成 enumMember', () => {
    expect(
      hero
        .filter(isAttributeItem)
        .map((item) => [item.kind, item.id.slice(HERO_PREFIX.length + 1), item.owner]),
    ).toEqual([
      ['field', 'STR@4', 'Hero'],
      ['constant', 'TXT@5', 'Hero'],
      ['enumMember', 'FLAME@33', 'Hero.Kind'],
      ['enumMember', 'ICE@34', 'Hero.Kind'],
    ]);
    expect(hero.find((item) => item.id === `${HERO_PREFIX}#STR@4`)).toEqual({
      id: `${HERO_PREFIX}#STR@4`,
      kind: 'field',
      name: 'STR',
      owner: 'Hero',
      startLine: 4,
      endLine: 4,
    });
    expect(itemNamed('STR')).not.toHaveProperty('anonymous');
    expect(itemNamed('STR')).not.toHaveProperty('declEndLine');
  });

  it('构造器：名字等于类名，签名以括号开头', () => {
    expect(hero.find((item) => item.id === `${HERO_PREFIX}#Hero@7`)).toMatchObject({
      kind: 'method',
      name: 'Hero',
      owner: 'Hero',
      constructor: true,
      signature: '()',
      startLine: 7,
      endLine: 8,
    });
    // 同名但不是构造器的那个是类型。
    expect(hero[0]).toMatchObject({
      id: `${HERO_PREFIX}#Hero`,
      kind: 'class',
      owner: null,
    });
    expect(hero[0]).not.toHaveProperty('constructor');
  });

  it('顶层类型的 owner 是 null，嵌套类型的 owner 是外层类型，方法和属性的 owner 是所属类型', () => {
    expect(hero[0]).toMatchObject({
      startLine: 3,
      endLine: 36,
      declEndLine: 3,
      fields: 1,
      constants: 1,
      enumMembers: 0,
    });
    expect(itemNamed('Doom')).toMatchObject({
      kind: 'class',
      owner: 'Hero',
      startLine: 26,
      declEndLine: 27,
    });
    expect(itemNamed('onDeath')).toMatchObject({ owner: 'Hero.Doom' });
    expect(itemNamed('Kind')).toMatchObject({
      kind: 'enum',
      owner: 'Hero',
      enumMembers: 2,
      declEndLine: 32,
    });
    expect(itemNamed('actInteract')).toMatchObject({ owner: 'Hero' });
    expect(itemNamed('TXT')).toMatchObject({ owner: 'Hero' });
  });

  it('类型上的字段、常量、枚举常量数从它的属性条目数出来，嵌套类型的属性不算外层类型的', () => {
    expect(hero[0]).toMatchObject({ fields: 1, constants: 1, enumMembers: 0 });
    expect(itemNamed('Doom')).toMatchObject({ fields: 0, constants: 0, enumMembers: 0 });
    expect(itemNamed('Kind')).toMatchObject({ enumMembers: 2 });
  });

  it('签名里的空白归一', () => {
    const overload = hero.find((item) => item.id === `${HERO_PREFIX}#ready@14`);
    expect(overload?.kind === 'method' && overload.signature).toBe(
      'public void ready(boolean flag)',
    );
  });

  it('匿名类和匿名方法不单列，个数记在包住它的方法上', () => {
    expect(itemNamed('actInteract')).toMatchObject({ anonymous: 2 });
    expect(heroFile.anonymousClasses).toBe(1);
    expect(heroFile.anonymousMethods).toBe(1);
    expect(heroFile.items.filter((item) => 'anonymous' in item && item.anonymous > 0)).toHaveLength(
      1,
    );
  });

  it('文件级的字段、常量与枚举常量数是文件里的全部，匿名类里声明的也算；匿名类里的字段不是条目', () => {
    expect(heroFile.fields).toBe(2);
    expect(heroFile.constants).toBe(1);
    expect(heroFile.enumMembers).toBe(2);
    expect(itemNamed('count')).toBeUndefined();
  });

  it('读不到文件内容时 declEndLine 是 null，别的不受影响', () => {
    const without = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null);
    // 读不到内容时不去找左花括号：那时已经有读不了内容的问题，不再每个类型各报一条。
    expect(without.problems).toEqual([]);
    expect(without.record.lines).toBe(36);
    expect(without.record.items[0]).toMatchObject({ declEndLine: null, fields: 1, constants: 1 });
    expect(without.record.items.map((item) => item.id)).toEqual(hero.map((item) => item.id));
  });

  it('同一行开始的条目按结束行排：枚举常量和枚举在同一行开始时，单行的常量排在跨多行的枚举前面', () => {
    // `enum Color { RED, BLUE }` 的枚举跨三行，两个常量各占第 2 行。
    const nodes: IndexNode[] = [
      node('file', 'Color.java', 'src/com/example/Color.java', [1, 4]),
      node('enum', 'Color', 'com.example::Color', [2, 4]),
      node('enum_member', 'RED', 'com.example::Color::RED', [2, 2]),
      node('enum_member', 'BLUE', 'com.example::Color::BLUE', [2, 2]),
      node('method', 'label', 'com.example::Color::label', [3, 3]),
    ];
    const { items } = fileItemsOf('a:src/com/example/Color.java', nodes, null);
    expect(items.map((item) => [item.name, item.startLine, item.endLine])).toEqual([
      ['RED', 2, 2],
      ['BLUE', 2, 2],
      ['Color', 2, 4],
      ['label', 3, 3],
    ]);
  });

  it('从类型的起始行起找不到左花括号时报一条问题', () => {
    const nodes = [node('file', 'b.java', 'b.java', [1, 1]), node('class', 'A', 'p::A', [1, 1])];
    const built = javaFileOf('a:b.java', 'b.java', nodes, 'class A');
    expect(built.record.parsed).toBe(true);
    expect(built.record.items[0]).toMatchObject({ declEndLine: null });
    expect(built.problems).toEqual(['b.java：找不到类声明的左花括号：A 第 1–1 行']);
  });

  it('id 撞上时改带起止行；再撞就记成问题', () => {
    const doubled: IndexNode[] = [
      node('class', 'A', 'p::A', [1, 9]),
      node('field', 'x', 'p::A::x', [3, 3]),
      node('field', 'x', 'p::A::x', [3, 4]),
      node('field', 'x', 'p::A::x', [3, 4]),
    ];
    const built = fileItemsOf('a:b.java', doubled, 'class A {\n\tint x;\n}\n');
    expect(built.items.map((item) => item.id)).toEqual([
      'a:b.java#A',
      'a:b.java#x@3',
      'a:b.java#x@3-4',
      'a:b.java#x@3-4',
    ]);
    // 第三个 x 的两种写法都被前面的占了：记一条问题，id 照旧发出去，由自检拦下。
    expect(built.problems).toEqual(['条目 id 重复：a:b.java#x@3']);
  });

  it('一个条目都解析不出来时 parsed 是 false，并报一条问题', () => {
    const empty = javaFileOf(
      'a:b.java',
      'b.java',
      [node('file', 'b.java', 'b.java', [1, 5])],
      'x\n',
    );
    expect(empty.record.parsed).toBe(false);
    expect(empty.record.items).toEqual([]);
    expect(empty.record.lines).toBe(1);
    expect(empty.problems).toEqual(['解析不出任何条目：b.java']);
  });

  it('索引里没有这个文件时同样算解析不出', () => {
    const missing = javaFileOf('a:b.java', 'b.java', null, null);
    expect(missing.record.parsed).toBe(false);
    expect(missing.record.lines).toBe(0);
    expect(missing.problems).toEqual(['解析不出任何条目：b.java']);
  });

  it('行数按内容数，末尾换行后的空行不算；没有内容时用索引 file 节点的结束行', () => {
    expect(javaFileOf(HERO_PREFIX, HERO, HERO_NODES, `${HERO_TEXT}\n`).record.lines).toBe(36);
    expect(fileItemsOf(HERO_PREFIX, HERO_NODES, null).lines).toBe(36);
    expect(fileItemsOf(HERO_PREFIX, HERO_NODES, HERO_TEXT).problems).toEqual([]);
  });
});

describe('盘点汇总', () => {
  it('一个仓库的合计：条目总数是类型、方法、属性的和', () => {
    expect(repoTotals(gameRepo())).toEqual({
      repo: GAME,
      commit: 'aaaa1111',
      files: 5,
      java: 2,
      resources: 3,
      types: 4,
      methods: 6,
      attributes: 4,
      items: 14,
      fields: 2,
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
      attributes: 4,
      items: 20,
      unparsed: 0,
    });
  });

  it('解析不出条目的文件计入 unparsed', () => {
    const broken = javaFileOf('a:b.java', 'b.java', [], null).record;
    const repo: LedgerRepo = { ...gameRepo(), java: [broken] };
    expect(repoTotals(repo).unparsed).toBe(1);
  });

  it('终端汇总列出文件、类型、方法、属性与解析不出的文件数，问题也列出来', () => {
    const lines = ledgerSummaryLines(ledgerOf(), ['一个问题']).join('\n');
    expect(lines).toContain('清单：2 个仓库，7 个文件');
    expect(lines).toContain('类型 6、方法 10、属性 4，条目 20');
    expect(lines).toContain('解析不出条目的 Java 文件：0 个');
    expect(lines).toContain('问题：1 条');
    expect(lines).toContain('一个问题');
    const clean = ledgerSummaryLines(ledgerOf(), []).join('\n');
    expect(clean).toContain('问题：0 条');
  });

  it('ledger.md 有汇总、按扩展名、资源文件与文件明细，字段与枚举常量也各占一行', () => {
    const md = renderLedgerMd(ledgerOf());
    expect(md).toContain('# 移植清单');
    expect(md).toContain('| 仓库 | 提交 | 文件 | Java 文件 | 类型 | 方法 | 属性 | 条目 |');
    expect(md).toContain('| original/game | aaaa111 | 5 | 2 | 4 | 6 | 4 | 14 | 2 | 1 | 2 | 2 |');
    expect(md).toContain('| 合计 |  | 7 | 4 | 6 | 10 | 4 | 20 | 2 | 1 | 2 | 2 |');
    expect(md).toContain('## 按扩展名');
    expect(md).toContain('art/sprites.png');
    expect(md).toContain(`/pd.ignore/${GAME}/${HERO}`);
    expect(md).toContain('`ready` L10–11');
    expect(md).toContain('构造器 L7–8 `()`');
    expect(md).toContain('类 `Hero` L3–36；字段 1、常量 1');
    expect(md).toContain('- 字段 `STR` L4');
    expect(md).toContain('  - 常量 `TXT` L5');
    expect(md).toContain('枚举 `Kind` L32–35；枚举常量 2');
    expect(md).toContain('    - 枚举常量 `FLAME` L33');
  });

  it('ledger.md 的按包表：每一格对着自己的表头，属性合计排在最后一列', () => {
    const lines = renderLedgerMd(ledgerOf()).split('\n');
    const columns = ['包', 'Java 文件', '行数', '类型', '方法', '字段', '常量', '枚举常量', '属性'];
    const at = lines.indexOf(`| ${columns.join(' | ')} |`);
    expect(at).toBeGreaterThan(0);
    // 表头下面是分隔行，再下面是按包名排序的第一行数据：游戏仓库只有一个包 src/com/example（Hero.java 与 Mob.java）。
    // 类型 3 + 1、方法 5 + 1、字段 2（含匿名类里的 count）、常量 1、枚举常量 2 是文件里的个数；属性是条目数 1 + 1 + 2。
    expect(lines[at + 1]).toBe('| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |');
    const cells = (lines[at + 2] ?? '').slice(2, -2).split(' | ');
    const row = Object.fromEntries(
      cells.map((cell, index) => [columns[index] ?? String(index), cell]),
    );
    expect(row).toEqual({
      包: 'src/com/example',
      'Java 文件': '2',
      行数: '40',
      类型: '4',
      方法: '6',
      字段: '2',
      常量: '1',
      枚举常量: '2',
      属性: '4',
    });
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

  it('字段、常量、枚举常量按名字命中', () => {
    const { ids, errors } = excludeIds(ledger, [
      { ...heroFile, name: 'STR', reason: '不用' },
      { ...heroFile, name: 'ICE', reason: '不用' },
    ]);
    expect(errors).toEqual([]);
    expect([...ids.keys()]).toEqual([`${HERO_PREFIX}#STR@4`, `${HERO_PREFIX}#ICE@34`]);
  });

  it('不写名字时命中整个文件，属性也在里面', () => {
    const { ids } = excludeIds(ledger, [{ ...heroFile, reason: '整个文件不移植' }]);
    expect(ids.size).toBe(12);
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
