// 一个链接片段对一个 Java 文件的成员表选出哪些成员：调研文档的规则（references.md「调研文档怎样才算指到一个成员」）每一条都要有用例，
// 声明规则的差别也钉几条。清单条目怎么从索引节点折出来见 java-members.test.ts；报错的话怎么拼见 porting/resolve.test.ts。
import { describe, expect, it } from 'vitest';
import { selectFragment, selectItems, selectLineRange, selectName } from './select.ts';
import type { MemberLike, MemberTable } from './select.ts';

interface TestMember extends MemberLike {
  readonly declEndLine?: number | null;
}

/** 造一个成员：种类、名字、行段；类型另给类声明的结束行（左花括号那一行）。 */
function member(
  id: string,
  kind: string,
  name: string,
  lines: readonly [number, number],
  declEndLine?: number | null,
): TestMember {
  const base: MemberLike = { id, kind, name, startLine: lines[0], endLine: lines[1] };
  return declEndLine === undefined ? base : { ...base, declEndLine };
}

const ids = (selected: readonly MemberLike[]): string[] => selected.map((one) => one.id);

/**
 * 一个 Java 文件的成员表。行号是编的，只求彼此之间的关系齐全：
 * 带注解的类声明、多行的字段、构造器、重载的方法、里面带匿名类的方法、嵌套类、枚举，末尾还有一个读不到内容的类。
 */
const TABLE: MemberTable<TestMember> = {
  members: [
    member('class:Hero', 'class', 'Hero', [3, 38], 4),
    member('field:STR', 'field', 'STR', [5, 5]),
    member('constant:TXT', 'constant', 'TXT', [6, 6]),
    member('field:pos', 'field', 'pos', [7, 7]),
    member('method:Hero', 'method', 'Hero', [8, 9]),
    member('method:ready#1', 'method', 'ready', [11, 12]),
    member('method:ready#2', 'method', 'ready', [15, 16]),
    member('method:act', 'method', 'act', [18, 26]),
    member('method:Doom', 'method', 'Doom', [28, 32]),
    member('enum:Kind', 'enum', 'Kind', [34, 37], 34),
    member('enumMember:FLAME', 'enumMember', 'FLAME', [35, 35]),
    member('enumMember:ICE', 'enumMember', 'ICE', [36, 36]),
    member('class:Mob', 'class', 'Mob', [40, 44], null),
    member('method:actMob', 'method', 'act', [42, 43]),
  ],
  // act 里第 21 行是匿名类的方法。
  anonymousMethods: [[21, 21]],
};

const research = (fragment: string) => selectFragment(TABLE, fragment, 'research');
const declaration = (fragment: string) => selectFragment(TABLE, fragment, 'declaration');

describe('行号段：调研规则', () => {
  it('整个落在方法里时选这个方法，只写一行也算', () => {
    expect(ids(research('L11-L12').selected)).toEqual(['method:ready#1']);
    expect(research('L11-L12').problems).toEqual([]);
    expect(ids(research('L12').selected)).toEqual(['method:ready#1']);
    expect(ids(research('L29-L31').selected)).toEqual(['method:Doom']);
  });

  it('落在方法里好几层深时选最里层的方法', () => {
    const nested: MemberTable<TestMember> = {
      members: [
        member('outer', 'method', 'foo', [10, 20]),
        member('inner', 'method', 'foo', [12, 15]),
      ],
    };
    expect(ids(selectFragment(nested, 'L13-L14', 'research').selected)).toEqual(['inner']);
  });

  it('两个方法的起始行相同、都包住行号段时取行段小的那个，不管它在表里的先后', () => {
    const wide = member('wide', 'method', 'foo', [10, 20]);
    const narrow = member('narrow', 'method', 'bar', [10, 12]);
    // 行段小的排在后面、和排在前面，都选行段小的。
    for (const members of [
      [wide, narrow],
      [narrow, wide],
    ])
      expect(ids(selectLineRange({ members }, [11, 11], 'research').selected)).toEqual(['narrow']);
  });

  it('比方法大（哪怕只多出一行）什么都不选，也不记问题', () => {
    // 第 10 行是 ready 前面的空行。
    expect(research('L10-L12')).toEqual({ selected: [], problems: [] });
    expect(research('L11-L13')).toEqual({ selected: [], problems: [] });
  });

  it('横跨两个方法时什么都不选', () => {
    expect(research('L12-L15')).toEqual({ selected: [], problems: [] });
    expect(research('L1-L38')).toEqual({ selected: [], problems: [] });
  });

  it('盖住字段、常量的行，而且没伸进任何方法时，选这些字段和常量', () => {
    expect(ids(research('L5-L6').selected)).toEqual(['field:STR', 'constant:TXT']);
    expect(ids(research('L7').selected)).toEqual(['field:pos']);
    expect(research('L5-L6').problems).toEqual([]);
  });

  it('伸进方法时，里面的字段也不算', () => {
    // 第 7 行的字段 pos 整个盖住了，但第 8 行伸进了构造器。
    expect(research('L7-L8')).toEqual({ selected: [], problems: [] });
    expect(research('L6-L9')).toEqual({ selected: [], problems: [] });
  });

  it('类声明从注解行到左花括号那一行都盖住才算，漏掉注解行不算', () => {
    expect(ids(research('L3-L4').selected)).toEqual(['class:Hero']);
    // 只盖住 public class 那一行。
    expect(research('L4')).toEqual({ selected: [], problems: [] });
    // 多盖到下一行的字段也可以，字段一起算。
    expect(ids(research('L3-L5').selected)).toEqual(['class:Hero', 'field:STR']);
  });

  it('读不到类声明结束行的类型选不中，同一段里的别的成员照样选', () => {
    const unreadable: MemberTable<TestMember> = {
      members: [
        member('class:Mob', 'class', 'Mob', [40, 44], null),
        member('field:x', 'field', 'x', [41, 41]),
      ],
    };
    expect(ids(selectFragment(unreadable, 'L40-L41', 'research').selected)).toEqual(['field:x']);
    expect(ids(selectFragment(unreadable, 'L40', 'research').selected)).toEqual([]);
    // 盖住整个类型的行号段也不行，写成「名字:行号段」也不行：读不到类声明结束行，这个类型就没有可用的行段。
    expect(ids(selectFragment(unreadable, 'L40-L44', 'research').selected)).toEqual(['field:x']);
    expect(selectFragment(unreadable, 'Mob:40-44', 'research')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'Mob', range: [40, 44], methodsOnly: false }],
    });
  });

  it('枚举声明和枚举常量各算各的', () => {
    expect(ids(research('L34').selected)).toEqual(['enum:Kind']);
    expect(ids(research('L35-L36').selected)).toEqual(['enumMember:FLAME', 'enumMember:ICE']);
    expect(ids(research('L34-L36').selected)).toEqual([
      'enum:Kind',
      'enumMember:FLAME',
      'enumMember:ICE',
    ]);
  });

  it('匿名类里的方法也算方法条目：链接伸进它时不算指到外面的字段，整个落在成员方法里面的照常算这个方法', () => {
    // 第 21 行是 act 里面匿名类的方法，整个落在 act 的行段里，算 act。
    expect(ids(research('L21').selected)).toEqual(['method:act']);
    // 字段 cb 的初始化表达式里有个匿名类，第 21–23 行是它的方法。链接落在方法里面、或者盖住整个字段时都伸进了方法条目，不算指到 cb。
    const fieldInit: MemberTable<TestMember> = {
      members: [member('field:cb', 'field', 'cb', [20, 24])],
      anonymousMethods: [[21, 23]],
    };
    expect(selectFragment(fieldInit, 'L21-L23', 'research')).toEqual({
      selected: [],
      problems: [],
    });
    expect(selectFragment(fieldInit, 'L20-L24', 'research')).toEqual({
      selected: [],
      problems: [],
    });
    // 成员表里没记匿名类的方法时，L20-L24 盖住了整个字段、没伸进任何方法，算指到 cb。
    const plain: MemberTable<TestMember> = { members: fieldInit.members };
    expect(ids(selectFragment(plain, 'L20-L24', 'research').selected)).toEqual(['field:cb']);
  });

  it('字段初始化式里带匿名类时这个条目不止一行：行号段盖住它的行什么都不选，只写名字能选中', () => {
    const fieldInit: MemberTable<TestMember> = {
      members: [member('field:cb', 'field', 'cb', [20, 24])],
      anonymousMethods: [[21, 23]],
    };
    expect(selectFragment(fieldInit, 'L20-L24', 'research')).toEqual({
      selected: [],
      problems: [],
    });
    expect(ids(selectFragment(fieldInit, 'cb', 'research').selected)).toEqual(['field:cb']);
  });

  it('落在所有成员之外时不选，也不记问题', () => {
    expect(research('L1-L2')).toEqual({ selected: [], problems: [] });
    expect(research('L45-L50')).toEqual({ selected: [], problems: [] });
  });

  it('起大于止，或起小于 1 时什么都不选，并记一条问题', () => {
    expect(selectLineRange(TABLE, [0, 5], 'research')).toEqual({
      selected: [],
      problems: [{ kind: 'invalidRange', range: [0, 5] }],
    });
    expect(selectLineRange(TABLE, [6, 3], 'research')).toEqual({
      selected: [],
      problems: [{ kind: 'invalidRange', range: [6, 3] }],
    });
  });
});

describe('名字：调研规则', () => {
  it('只写名字时选中这个名字的全部成员，重载都算', () => {
    expect(ids(research('ready').selected)).toEqual(['method:ready#1', 'method:ready#2']);
    expect(ids(research('Hero').selected)).toEqual(['class:Hero', 'method:Hero']);
    expect(ids(research('act').selected)).toEqual(['method:act', 'method:actMob']);
    expect(research('ready').problems).toEqual([]);
  });

  it('名字后面带一对空括号不算这个名字：名字要和成员的名字一字不差', () => {
    expect(research('ready()')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'ready()', range: null, methodsOnly: false }],
    });
    // 带行号段也一样。
    expect(research('ready():15-16').problems).toEqual([
      { kind: 'nameNotFound', raw: 'ready()', range: [15, 16], methodsOnly: false },
    ]);
  });

  it('名字要整个相同：是别的成员名的前缀、或者大小写不同，都不算', () => {
    const prefixed: MemberTable<TestMember> = {
      members: [
        member('method:scale', 'method', 'scale', [50, 52]),
        member('method:scaleX', 'method', 'scaleX', [54, 56]),
      ],
    };
    expect(ids(selectFragment(prefixed, 'scale', 'research').selected)).toEqual(['method:scale']);
    expect(research('hero')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'hero', range: null, methodsOnly: false }],
    });
  });

  it('字段、常量、枚举常量、类声明都一样按名字选', () => {
    expect(ids(research('STR, TXT, FLAME, Kind').selected)).toEqual([
      'field:STR',
      'constant:TXT',
      'enumMember:FLAME',
      'enum:Kind',
    ]);
  });

  it('名字带行号段时，在同名的成员里选行段包含它的', () => {
    expect(ids(research('ready:15-16').selected)).toEqual(['method:ready#2']);
    // 行号段要写全起止两行；名字后面只跟一个行号的写法不算。
    expect(ids(research('ready:15-15').selected)).toEqual(['method:ready#2']);
    expect(research('ready:15').problems).toEqual([{ kind: 'malformedItem', item: 'ready:15' }]);
    // 类声明只算到左花括号那一行，所以 Hero:3-4 是类声明，Hero:8-9 是构造器。
    expect(ids(research('Hero:3-4').selected)).toEqual(['class:Hero']);
    expect(ids(research('Hero:8-9').selected)).toEqual(['method:Hero']);
  });

  it('名字带行号段时有多个同名的成员包含它，只选最里层的', () => {
    const nested: MemberTable<TestMember> = {
      members: [
        member('outer', 'method', 'foo', [10, 20]),
        member('inner', 'method', 'foo', [12, 15]),
      ],
    };
    expect(ids(selectFragment(nested, 'foo:13-14', 'research').selected)).toEqual(['inner']);
  });

  it('同名的成员起始行相同、都包含行号段时，调研规则取行段小的那个，不管它在表里的先后；声明规则同名的都要', () => {
    const wide = member('wide', 'method', 'foo', [10, 20]);
    const narrow = member('narrow', 'method', 'foo', [10, 12]);
    for (const members of [
      [wide, narrow],
      [narrow, wide],
    ])
      expect(ids(selectName({ members }, 'foo', [11, 11], 'research').selected)).toEqual([
        'narrow',
      ]);
    expect(
      ids(selectName({ members: [wide, narrow] }, 'foo', [11, 11], 'declaration').selected),
    ).toEqual(['wide', 'narrow']);
  });

  it('名字带行号段，没有同名成员的行段包含它时不选，记 nameNotFound', () => {
    expect(research('ready:1-2')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'ready', range: [1, 2], methodsOnly: false }],
    });
    // 行段比方法大也不行。
    expect(research('ready:10-12').problems).toEqual([
      { kind: 'nameNotFound', raw: 'ready', range: [10, 12], methodsOnly: false },
    ]);
  });

  it('找不到名字时记 nameNotFound，带不带括号原文照记', () => {
    expect(research('nope')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'nope', range: null, methodsOnly: false }],
    });
    expect(research('nope()')).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'nope()', range: null, methodsOnly: false }],
    });
  });
});

describe('片段', () => {
  it('空片段什么都不选，也不记问题', () => {
    expect(research('')).toEqual({ selected: [], problems: [] });
    expect(research('  ')).toEqual({ selected: [], problems: [] });
  });

  it('各项分别选，最后取并集，同一个成员只算一次', () => {
    expect(ids(research('ready, L11-L12, STR').selected)).toEqual([
      'method:ready#1',
      'method:ready#2',
      'field:STR',
    ]);
    expect(research('ready, L11-L12, STR').problems).toEqual([]);
    // 第一项什么都不选，不影响后面的项。
    expect(ids(research('L12-L15, TXT').selected)).toEqual(['constant:TXT']);
  });

  it('空项和写法不对的项记问题，别的项照选', () => {
    const empty = selectItems(TABLE, ['ready', '', 'STR'], 'research');
    expect(ids(empty.selected)).toEqual(['method:ready#1', 'method:ready#2', 'field:STR']);
    expect(empty.problems).toEqual([{ kind: 'emptyItem' }]);
    const malformed = research('STR::5-5, TXT');
    expect(ids(malformed.selected)).toEqual(['constant:TXT']);
    expect(malformed.problems).toEqual([{ kind: 'malformedItem', item: 'STR::5-5' }]);
  });

  it('一项里的问题不影响同一项里选中的成员：行号段里已经有整个成员时，别的成员被盖住一部分只在声明规则里记', () => {
    const picked = declaration('L7-L8');
    expect(ids(picked.selected)).toEqual(['field:pos']);
    expect(picked.problems).toEqual([
      { kind: 'partlyCovered', member: TABLE.members[4], range: [7, 8], selectedOthers: true },
    ]);
  });
});

describe('声明规则（源文件头的「对应」「覆盖：」声明）', () => {
  it('声明规则下名字后面带一对空括号算这个名字：「含 a()、b()」的写法', () => {
    expect(ids(declaration('ready()').selected)).toEqual(['method:ready#1', 'method:ready#2']);
    // 与类同名的构造器：去掉括号以后同名的类声明和构造器都算。
    expect(ids(declaration('Hero()').selected)).toEqual(['class:Hero', 'method:Hero']);
    // 「含」里的名字只选方法和构造器，括号照样去掉。
    expect(
      ids(selectName(TABLE, 'Hero()', null, 'declaration', { methodsOnly: true }).selected),
    ).toEqual(['method:Hero']);
    // 调研规则下同样的写法什么都选不到。
    expect(research('ready()').selected).toEqual([]);
  });

  it('整个落在行号段里的成员都算，类型的行段是整个类，不是只有类声明', () => {
    expect(ids(declaration('L5-L7').selected)).toEqual(['field:STR', 'constant:TXT', 'field:pos']);
    expect(ids(declaration('Hero:3-36').selected)).toEqual(['class:Hero']);
    // 调研规则下同一条链接不算指到类声明：类声明只算第 3–4 行。
    expect(research('Hero:3-36').selected).toEqual([]);
  });

  it('行号段落在字段的声明行中间也算这个字段，盖住整个字段时后面的方法被盖住一部分也照样选字段', () => {
    const multiLine: MemberTable<TestMember> = {
      members: [
        member('field:pos', 'field', 'pos', [6, 8]),
        member('method:name', 'method', 'name', [10, 12]),
      ],
    };
    expect(ids(selectFragment(multiLine, 'L7', 'declaration').selected)).toEqual(['field:pos']);
    // 调研规则下第 7 行没有盖住整个字段，什么都不选。
    expect(selectFragment(multiLine, 'L7', 'research').selected).toEqual([]);
  });

  it('一个成员都没整个落在里面时：整个在某个成员里面就算最里层的那个', () => {
    expect(declaration('L29')).toEqual({ selected: [TABLE.members[8]], problems: [] });
    // 第 38 行是类体末尾的空行，整个在类 Hero 里面，算 Hero。
    expect(declaration('L38')).toEqual({ selected: [TABLE.members[0]], problems: [] });
  });

  it('两个成员的起始行相同、都包住行号段时，取排在表前面的那个，不看行段大小', () => {
    const wide = member('wide', 'method', 'foo', [10, 20]);
    const narrow = member('narrow', 'method', 'bar', [10, 12]);
    const table = { members: [wide, narrow] };
    expect(ids(selectLineRange(table, [11, 11], 'declaration').selected)).toEqual(['wide']);
    // 调换先后：行段小的 narrow 排在前面也不因此选它，还是选排在表前面的那个。
    expect(
      ids(selectLineRange({ members: [narrow, wide] }, [11, 11], 'declaration').selected),
    ).toEqual(['narrow']);
  });

  it('一个成员都没整个落在里面、但有成员被盖住一部分时只记 partlyCovered，不选；类型被盖住一部分也算', () => {
    const cut = declaration('L9-L11');
    expect(cut.selected).toEqual([]);
    expect(cut.problems).toEqual([
      { kind: 'partlyCovered', member: TABLE.members[4], range: [9, 11], selectedOthers: false },
      { kind: 'partlyCovered', member: TABLE.members[5], range: [9, 11], selectedOthers: false },
    ]);
    // 第 26–27 行盖住了 act 的最后一行，第 2–4 行盖住了类声明的前三行。
    expect(declaration('L26-L27')).toEqual({
      selected: [],
      problems: [
        { kind: 'partlyCovered', member: TABLE.members[7], range: [26, 27], selectedOthers: false },
      ],
    });
    expect(declaration('L2-L4')).toEqual({
      selected: [],
      problems: [
        { kind: 'partlyCovered', member: TABLE.members[0], range: [2, 4], selectedOthers: false },
      ],
    });
  });

  it('哪里都不沾时记 noMember；行号段不合法时记 invalidRange', () => {
    expect(declaration('L1-L2')).toEqual({
      selected: [],
      problems: [{ kind: 'noMember', range: [1, 2] }],
    });
    expect(declaration('L45')).toEqual({
      selected: [],
      problems: [{ kind: 'noMember', range: [45, 45] }],
    });
    expect(declaration('L0-L5')).toEqual({
      selected: [],
      problems: [{ kind: 'invalidRange', range: [0, 5] }],
    });
    expect(declaration('L6-L3')).toEqual({
      selected: [],
      problems: [{ kind: 'invalidRange', range: [6, 3] }],
    });
  });

  it('名字带行号段时同名的都要，不只取最里层', () => {
    const nested: MemberTable<TestMember> = {
      members: [
        member('outer', 'method', 'foo', [10, 20]),
        member('inner', 'method', 'foo', [12, 15]),
      ],
    };
    expect(ids(selectFragment(nested, 'foo:13-14', 'declaration').selected)).toEqual([
      'outer',
      'inner',
    ]);
  });

  it('「含 a()、b()」的写法只选方法和构造器', () => {
    expect(
      ids(selectName(TABLE, 'Hero', null, 'declaration', { methodsOnly: true }).selected),
    ).toEqual(['method:Hero']);
    expect(selectName(TABLE, 'STR', null, 'declaration', { methodsOnly: true })).toEqual({
      selected: [],
      problems: [{ kind: 'nameNotFound', raw: 'STR', range: null, methodsOnly: true }],
    });
    // 不限方法时同名的类型、字段都算。
    expect(ids(selectName(TABLE, 'Hero', null, 'declaration').selected)).toEqual([
      'class:Hero',
      'method:Hero',
    ]);
  });

  it('声明规则不看匿名类里的方法', () => {
    // 第 21 行是匿名类里的方法，清单里没有它的条目；这一行整个落在 act 里面，算 act。
    expect(declaration('L21')).toEqual({ selected: [TABLE.members[7]], problems: [] });
    // 整个落在 act 里面的几行也是一样，和成员表里记没记匿名类的方法无关。
    const whole = declaration('L20-L22');
    expect(whole.selected).toEqual([TABLE.members[7]]);
    expect(whole.problems).toEqual([]);
  });
});
