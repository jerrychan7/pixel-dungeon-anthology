// 一个 Java 文件的索引节点怎么折成成员：条目 id 怎么定；类型、方法（含构造器与重载）、字段与常量（含枚举常量）一个成员一条；
// 匿名类里的方法和字段不单列；读不到文件内容时类声明的结束行记 null。清单里一个文件的记录怎么拼，见 porting/ledger.test.ts。
import { describe, expect, it } from 'vitest';
import type { IndexNode } from './index-reader.ts';
import { isAttributeItem } from './kinds.ts';
import type { MethodItem } from './members.ts';
import { chainOf, fileItemsOf, itemId, memberCountOf } from './java-members.ts';

const GAME = 'original/game';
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

/** 造一个带 Lombok 合成标记的索引节点：种类、名字、全名、起止行、标记文字。 */
function lombokNode(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  docstring = 'Lombok-generated',
): IndexNode {
  return { ...node(kind, name, qualifiedName, lines), docstring };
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
  const itemNamed = (name: string) => hero.find((item) => item.name === name);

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

  it('与类型同名、但签名里有返回类型的方法不算构造器：只有签名以括号开头的才算', () => {
    const nodes: readonly IndexNode[] = [
      node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 4]),
      node('class', 'Hero', 'com.example::Hero', [1, 4], 'public class Hero'),
      // 工厂方法：名字和类型相同，索引里记的签名带返回类型。
      node('method', 'Hero', 'com.example::Hero::Hero', [2, 2], 'public static Hero()'),
      // 真正的构造器：索引里记的签名只有括号部分。
      node('method', 'Hero', 'com.example::Hero::Hero', [3, 3], '()'),
    ];
    const items = fileItemsOf(
      HERO_PREFIX,
      nodes,
      [
        'class Hero {',
        '  public static Hero() { return new Hero(); }',
        '  Hero() {}',
        '}',
        '',
      ].join('\n'),
    ).items;
    expect(
      items
        .filter((item): item is MethodItem => item.kind === 'method')
        .map((item) => [item.signature, item.constructor]),
    ).toEqual([
      ['public static Hero()', false],
      ['()', true],
    ]);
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

  it('签名里逗号前的空白去掉，逗号后的留一个空格；换行、制表符、连续空白都当一个空格', () => {
    const [item] = fileItemsOf(
      HERO_PREFIX,
      [
        node(
          'method',
          'act',
          'com.example::Hero::act',
          [40, 41],
          'public void act( float x ,\tint y ,  boolean flag )',
        ),
      ],
      null,
    ).items;
    expect(item?.kind === 'method' && item.signature).toBe(
      'public void act(float x, int y, boolean flag)',
    );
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

  it('匿名类里的方法不单列，行段另记在 anonymousMethodSpans 里，按起始行排序', () => {
    const built = fileItemsOf(HERO_PREFIX, HERO_NODES, HERO_TEXT);
    // Hero.java 的 actInteract（18–24）里有一个匿名类，其中的 onClick 在第 21 行。
    expect(built.anonymousMethodSpans).toEqual([[21, 21]]);
    expect(itemNamed('onClick')).toBeUndefined();
    const plain = fileItemsOf('a:b.java', [node('file', 'b.java', 'b.java', [1, 1])], null);
    expect(plain.anonymousMethodSpans).toEqual([]);
  });
});

describe('属性前面的注解', () => {
  const ITEM_PREFIX = 'original/game:src/com/example/Item.java';
  const ITEM_NODES: readonly IndexNode[] = [
    node('file', 'Item.java', 'src/com/example/Item.java', [1, 20]),
    node('class', 'Item', 'com.example::Item', [1, 20], 'public class Item'),
    node('field', 'single', 'com.example::Item::single', [3, 3]),
    node('field', 'stacked', 'com.example::Item::stacked', [8, 8]),
    node('constant', 'MULTI', 'com.example::Item::MULTI', [13, 13]),
    node('field', 'plain', 'com.example::Item::plain', [14, 14]),
    node('enum', 'Kind', 'com.example::Item::Kind', [15, 19], 'public enum Kind'),
    node('enum_member', 'OLD', 'com.example::Item::Kind::OLD', [17, 17]),
    node('enum_member', 'NEW', 'com.example::Item::Kind::NEW', [18, 18]),
  ];
  const ITEM_TEXT = [
    'public class Item {',
    '    @Deprecated',
    '    int single;',
    '',
    '    @Getter',
    '    @Setter',
    '    @Packable(defaultValue = "x")',
    '    int stacked;',
    '',
    '    @Anno(',
    '        value = 1',
    '    )',
    '    static final int MULTI = 1;',
    '    int plain;',
    '    enum Kind {',
    '        @Deprecated',
    '        OLD,',
    '        NEW',
    '    }',
    '}',
  ].join('\n');

  it('有文件内容时属性的起始行从紧挨着的注解行算起，条目 id 和排序跟着它', () => {
    const built = fileItemsOf(ITEM_PREFIX, ITEM_NODES, ITEM_TEXT);
    expect(built.problems).toEqual([]);
    expect(
      built.items.map((item) => [
        item.name,
        item.startLine,
        item.endLine,
        item.id.slice(ITEM_PREFIX.length + 1),
      ]),
    ).toEqual([
      ['Item', 1, 20, 'Item'],
      ['single', 2, 3, 'single@2'],
      ['stacked', 5, 8, 'stacked@5'],
      ['MULTI', 10, 13, 'MULTI@10'],
      ['plain', 14, 14, 'plain@14'],
      ['Kind', 15, 19, 'Kind'],
      ['OLD', 16, 17, 'OLD@16'],
      ['NEW', 18, 18, 'NEW@18'],
    ]);
  });

  it('读不到文件内容时属性的起始行仍是索引给的声明行', () => {
    const built = fileItemsOf(ITEM_PREFIX, ITEM_NODES, null);
    expect(
      built.items.map((item) => [item.name, item.startLine, item.id.slice(ITEM_PREFIX.length + 1)]),
    ).toEqual([
      ['Item', 1, 'Item'],
      ['single', 3, 'single@3'],
      ['stacked', 8, 'stacked@8'],
      ['MULTI', 13, 'MULTI@13'],
      ['plain', 14, 'plain@14'],
      ['Kind', 15, 'Kind'],
      ['OLD', 17, 'OLD@17'],
      ['NEW', 18, 'NEW@18'],
    ]);
  });

  it('没有注解的属性保持声明行', () => {
    const nodes: readonly IndexNode[] = [
      node('file', 'A.java', 'p/A.java', [1, 3]),
      node('class', 'A', 'p::A', [1, 3]),
      node('field', 'x', 'p::A::x', [2, 2]),
      node('field', 'y', 'p::A::y', [3, 3]),
    ];
    const items = fileItemsOf('a:A.java', nodes, 'class A {\n    int x;\n    int y;\n}').items;
    expect(items.map((item) => [item.name, item.startLine])).toEqual([
      ['A', 1],
      ['x', 2],
      ['y', 3],
    ]);
  });
});

describe('Lombok 合成的方法', () => {
  it('不进条目，也不计进成员个数', () => {
    const nodes: readonly IndexNode[] = [
      node('file', 'Recipe.java', 'src/com/example/Recipe.java', [1, 6]),
      node('class', 'Recipe', 'com.example::Recipe', [1, 6], 'public class Recipe'),
      node('field', 'input', 'com.example::Recipe::input', [3, 3]),
      lombokNode(
        'method',
        'getInput',
        'com.example::Recipe::getInput',
        [3, 3],
        'Lombok-generated (@Getter)',
      ),
      node('method', 'run', 'com.example::Recipe::run', [5, 5], 'public void run()'),
    ];
    const built = fileItemsOf('a:src/com/example/Recipe.java', nodes, null);
    expect(built.items.map((item) => item.name)).toEqual(['Recipe', 'input', 'run']);
    expect(memberCountOf(nodes)).toBe(3);
    expect(memberCountOf(nodes)).toBe(built.items.length);
  });

  it('类型、属性、匿名类和匿名类里的方法、匿名类里的字段都不进清单，也不计数', () => {
    const nodes: readonly IndexNode[] = [
      node('file', 'A.java', 'p/A.java', [1, 20]),
      node('class', 'A', 'p::A', [1, 20], 'public class A'),
      lombokNode('field', 'lombokField', 'p::A::lombokField', [2, 2]),
      lombokNode(
        'method',
        'lombokMethod',
        'p::A::lombokMethod',
        [3, 3],
        'Lombok-generated (@Getter)',
      ),
      lombokNode(
        'method',
        'lombokLoose',
        'p::A::<R$anon@4>::lombokLoose',
        [4, 4],
        'Lombok-generated (@Getter)',
      ),
      lombokNode('field', 'lombokLooseField', 'p::A::<R$anon@4>::lombokLooseField', [4, 4]),
      lombokNode('class', '<Lombok$anon@5>', 'p::A::<Lombok$anon@5>', [5, 6]),
      lombokNode('class', 'LombokType', 'p::A::LombokType', [7, 8]),
      node('enum', 'E', 'p::A::E', [10, 12], 'public enum E'),
      lombokNode('enum_member', 'L', 'p::A::E::L', [11, 11], 'Lombok-generated (@Getter)'),
      node('method', 'real', 'p::A::real', [14, 14], 'public void real()'),
    ];
    const built = fileItemsOf('a:p/A.java', nodes, null);
    expect(built.items.map((item) => item.name)).toEqual(['A', 'E', 'real']);
    expect(built.fields).toBe(0);
    expect(built.constants).toBe(0);
    expect(built.enumMembers).toBe(0);
    expect(built.anonymousClasses).toBe(0);
    expect(built.anonymousMethods).toBe(0);
    expect(built.anonymousMethodSpans).toEqual([]);
    expect(built.problems).toEqual([]);
    expect(memberCountOf(nodes)).toBe(3);
  });
});
