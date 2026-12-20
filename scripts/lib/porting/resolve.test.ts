// 文件头里的引用怎么接到清单条目：先按路径找到清单里的文件，再按片段、「含」里的名字或行号段挑出条目。
// 字段、常量、枚举常量也是条目：链接片段里写名字时选中同名的（「含 a()」只选方法），
// 行号段落在声明行里时选中最里层的那个。
import { describe, expect, it } from 'vitest';
import type { IndexNode } from '../refs/index-reader.ts';
import { javaFileOf } from './ledger.ts';
import { parseRefs, type ParsedRef } from './headers.ts';
import { createLookup, type Lookup, type Place, type Selection } from './resolve.ts';
import type { Ledger, LedgerJavaFile, LedgerRepo } from './types.ts';

const GAME = 'original/game';
const ENGINE = 'original/engine';
const HERO = 'src/com/example/Hero.java';
const HERO_PREFIX = `${GAME}:${HERO}`;

function node(
  kind: string,
  name: string,
  qualifiedName: string,
  lines: readonly [number, number],
  signature = '',
): IndexNode {
  return { kind, name, qualifiedName, startLine: lines[0], endLine: lines[1], signature };
}

/**
 * Hero.java 一个文件的条目与行号：
 * 类 3–36；字段 STR 4；常量 TXT 5；构造器 7–8；ready 10–11 与 14–15（重载）；
 * actInteract 18–24；Doom 26–30；onDeath 28–29；Kind 32–35；枚举常量 FLAME 33、ICE 34。
 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('field', 'STR', 'com.example::Hero::STR', [4, 4]),
  node('constant', 'TXT', 'com.example::Hero::TXT', [5, 5]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11]),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15]),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24]),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30]),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29]),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35]),
  node('enum_member', 'FLAME', 'com.example::Hero::Kind::FLAME', [33, 33]),
  node('enum_member', 'ICE', 'com.example::Hero::Kind::ICE', [34, 34]),
];

/** Mob.java：一个方法、一个一行的字段和一个初始化表达式跨三行的字段。 */
const MOB_NODES: readonly IndexNode[] = [
  node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 10]),
  node('class', 'Mob', 'com.example::Mob', [1, 10]),
  node('method', 'act', 'com.example::Mob::act', [3, 4]),
  node('field', 'name', 'com.example::Mob::name', [5, 5]),
  node('field', 'pos', 'com.example::Mob::pos', [6, 8]),
];

function repoOf(repo: string, commit: string, files: readonly LedgerJavaFile[]): LedgerRepo {
  return {
    repo,
    commit,
    files: files.length,
    byExtension: { java: files.length },
    resources: [],
    java: files,
  };
}

/** 两个仓库；src/com/example/Mob.java 两边都有，按路径后缀找时分不清。 */
function ledgerOf(): Ledger {
  return {
    repos: [
      repoOf(GAME, 'aaaa1111', [
        javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).record,
        javaFileOf(`${GAME}:src/com/example/Mob.java`, 'src/com/example/Mob.java', MOB_NODES, null)
          .record,
      ]),
      repoOf(ENGINE, 'bbbb2222', [
        javaFileOf(
          `${ENGINE}:com/Game.java`,
          'com/Game.java',
          [
            node('file', 'Game.java', 'com/Game.java', [1, 10]),
            node('class', 'Game', 'com::Game', [1, 10]),
            node('method', 'step', 'com::Game::step', [3, 4]),
          ],
          null,
        ).record,
        javaFileOf(
          `${ENGINE}:src/com/example/Mob.java`,
          'src/com/example/Mob.java',
          MOB_NODES,
          null,
        ).record,
      ]),
    ],
  };
}

const lookup: Lookup = createLookup(ledgerOf());

function ref(path: string, items: readonly string[] = []): ParsedRef {
  return { form: 'link', path, items, names: [], range: null };
}
/** 反引号里的路径。 */
function code(path: string): ParsedRef {
  return { form: 'code', path, items: [], names: [], range: null };
}

const namesOf = (selection: Selection): string[] => selection.items.map((item) => item.name);

function expectPlace(place: Place, repo: string, file: string): void {
  if (place.kind !== 'found') throw new Error(`应该找到 ${file}，结果是 ${place.kind}`);
  expect(place.located.repo).toBe(repo);
  expect(place.located.file.file).toBe(file);
}

describe('locate：按引用里写的路径找清单里的文件', () => {
  it('以 / 开头的链接从仓库根算', () => {
    expectPlace(lookup.locate(ref(`/pd.ignore/${GAME}/${HERO}`), 'src/hero/Hero.ts'), GAME, HERO);
  });

  it('不以 / 开头的链接从所在文件的目录算', () => {
    expectPlace(
      lookup.locate(ref(`../../../pd.ignore/${GAME}/${HERO}`), 'src/actors/hero/Hero.ts'),
      GAME,
      HERO,
    );
  });

  it('反引号或裸路径：开头的 / 与 pd.ignore/ 可以省略', () => {
    const at = 'src/hero/Hero.ts';
    for (const path of [
      `pd.ignore/${GAME}/${HERO}`,
      `/pd.ignore/${GAME}/${HERO}`,
      `${GAME}/${HERO}`,
    ]) {
      expectPlace(lookup.locate(code(path), at), GAME, HERO);
    }
  });

  it('不是 pd.ignore/ 下的路径、清单里没有的路径都找不到', () => {
    expect(lookup.locate(ref('/docs/porting/README.md'), 'src/Hero.ts')).toEqual({
      kind: 'missing',
      path: '/docs/porting/README.md',
    });
    expect(lookup.locate(ref(`/pd.ignore/${GAME}/src/Nope.java`), 'src/Hero.ts')).toEqual({
      kind: 'missing',
      path: `/pd.ignore/${GAME}/src/Nope.java`,
    });
  });

  it('反引号路径只写后一段也能找到，前提是只有一个', () => {
    expectPlace(lookup.locate(code('com/Game.java'), 'src/Game.ts'), ENGINE, 'com/Game.java');
  });

  it('同名的文件不止一个时分不清，不替人选', () => {
    expect(lookup.locate(code('src/com/example/Mob.java'), 'src/Mob.ts')).toEqual({
      kind: 'ambiguous',
      path: 'src/com/example/Mob.java',
    });
  });

  it('链接的路径不按后缀找：链接只能写完整的路径', () => {
    expect(lookup.locate(ref('com/Game.java'), 'src/Game.ts')).toEqual({
      kind: 'missing',
      path: 'com/Game.java',
    });
  });
});

describe('select：从一个清单文件里挑出条目', () => {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).record;
  const select = (items: readonly string[]): Selection => lookup.select(hero, ref(HERO, items));

  it('什么都没写就是整个文件', () => {
    expect(select([]).items).toHaveLength(12);
    expect(select([]).errors).toEqual([]);
  });

  it('只写名字：同名的方法重载都算，字段、常量、枚举常量也按名字找', () => {
    expect(namesOf(select(['ready']))).toEqual(['ready', 'ready']);
    expect(select(['actInteract']).errors).toEqual([]);
    expect(namesOf(select(['STR', 'TXT', 'ICE']))).toEqual(['STR', 'TXT', 'ICE']);
  });

  it('名字带行号段：只要行段落在它里面的那一个重载', () => {
    // 和 check-refs 同一个意思：行段要落在符号的起始行与结束行之间，所以行段比条目短也算。
    expect(select(['ready:14-15']).items.map((item) => item.startLine)).toEqual([14]);
    expect(select(['ready:15-15']).items.map((item) => item.startLine)).toEqual([14]);
    expect(select(['actInteract:19-23']).items.map((item) => item.startLine)).toEqual([18]);
  });

  it('名字带行号段也认属性：行段落在声明行里就是它，落在外面就报找不到', () => {
    expect(namesOf(select(['STR:4-4', 'ICE:34-34']))).toEqual(['STR', 'ICE']);
    expect(select(['TXT:3-5'])).toEqual({
      items: [],
      errors: [`${HERO} 里找不到条目：TXT（第 3–5 行）`],
    });
  });

  it('名字带了行号段，但行段不在任何一个同名条目里面时报错', () => {
    // 行号段比条目长也不行，和 check-refs 一样：行段必须整个落在符号里面。
    for (const item of ['ready:12-13', 'ready:14-16', 'ready:3-5']) {
      expect(select([item])).toEqual({
        items: [],
        errors: [`${HERO} 里找不到条目：ready（第 ${item.slice(6).replace('-', '–')} 行）`],
      });
    }
  });

  it('嵌套类型与它的方法按名字各找各的', () => {
    expect(namesOf(select(['Doom', 'onDeath']))).toEqual(['Doom', 'onDeath']);
  });

  it('名字后面跟一对空括号也认', () => {
    expect(namesOf(select(['ready()']))).toEqual(['ready', 'ready']);
  });

  it('找不到的名字、空项、写法不对的项各报一条，其余的项照常算', () => {
    const selection = select(['nope', 'ready:3-5', 'actInteract', '']);
    expect(namesOf(selection)).toEqual(['actInteract']);
    expect(selection.errors).toEqual([
      `${HERO} 里找不到条目：nope`,
      `${HERO} 里找不到条目：ready（第 3–5 行）`,
      '片段里有空项',
    ]);
  });

  it('行号段正好是一个方法：这个方法', () => {
    expect(select(['L10-L11']).items.map((item) => item.startLine)).toEqual([10]);
  });

  it('行号段落在一个方法里面：算包住它的最里层那个，也就是这个方法', () => {
    expect(select(['L19-L23']).items.map((item) => item.name)).toEqual(['actInteract']);
    expect(select(['L19']).items.map((item) => item.name)).toEqual(['actInteract']);
  });

  it('行号段正好是一个类型所在的几行：这个类型和它里面的条目都算（「对应」声明的规则）', () => {
    expect(namesOf(select(['L26-L30']))).toEqual(['Doom', 'onDeath']);
    expect(select(['L3-L36']).items).toHaveLength(12);
  });

  it('行号段正好是两个字段：这两个字段', () => {
    expect(namesOf(select(['L4-L5']))).toEqual(['STR', 'TXT']);
  });

  it('行号段落在字段的声明行里面（初始化表达式跨了几行）：算包住它的最里层那个，也就是这个字段；只被类型包住时算类型', () => {
    const mob = mobFile();
    const selection = lookup.select(mob, ref('src/com/example/Mob.java', ['L7']));
    expect(namesOf(selection)).toEqual(['pos']);
    expect(selection.errors).toEqual([]);
    expect(namesOf(lookup.select(mob, ref('src/com/example/Mob.java', ['L9'])))).toEqual(['Mob']);
  });

  it('行号段只盖住一个方法或属性的一部分：不算进去，报出来；类型被盖住一部分不报', () => {
    const selection = select(['L22-L29']);
    expect(namesOf(selection)).toEqual(['onDeath']);
    expect(selection.errors).toEqual([
      `${HERO} 第 22–29 行只盖住了 \`actInteract\` L18–24 的一部分，没有算进去`,
    ]);
    const mob = mobFile();
    const cut = lookup.select(mob, ref('src/com/example/Mob.java', ['L5-L7']));
    expect(namesOf(cut)).toEqual(['name']);
    expect(cut.errors).toEqual([
      'src/com/example/Mob.java 第 5–7 行只盖住了 字段 `pos` L6–8 的一部分，没有算进去',
    ]);
  });

  it('同一个文件里同名的字段和方法，写名字时两个都选中', () => {
    const nodes = [
      node('class', 'Mob', 'com.example::Mob', [1, 9]),
      node('field', 'sprite', 'com.example::Mob::sprite', [2, 2]),
      node('method', 'sprite', 'com.example::Mob::sprite', [4, 6]),
      node('method', 'sprite', 'com.example::Mob::sprite', [8, 8]),
    ];
    const file = javaFileOf('a:b.java', 'b.java', nodes, null).record;
    const selection = lookup.select(file, ref('b.java', ['sprite']));
    expect(selection.items.map((item) => [item.kind, item.startLine])).toEqual([
      ['field', 2],
      ['method', 4],
      ['method', 8],
    ]);
    expect(selection.errors).toEqual([]);
  });

  it('行号段里没有任何条目：说没有，或者说出盖住了一部分的那一个', () => {
    expect(select(['L1-L2'])).toEqual({ items: [], errors: [`${HERO} 第 1–2 行里没有清单条目`] });
    expect(select(['L17-L19']).errors).toEqual([
      `${HERO} 第 17–19 行只盖住了 \`actInteract\` L18–24 的一部分`,
    ]);
  });

  it('行号段不合法时报错', () => {
    expect(select(['L0-L5']).errors).toEqual([`${HERO} 的行号段不合法：第 0–5 行`]);
    expect(select(['L5-L2']).errors).toEqual([`${HERO} 的行号段不合法：第 5–2 行`]);
  });

  it('片段里既有行号段又有名字时各算各的，合在一起', () => {
    expect(select(['L10-L11', 'onDeath']).items.map((item) => item.startLine)).toEqual([10, 28]);
  });
});

/** 游戏仓库的 Mob.java 在清单里的记录。 */
function mobFile(): LedgerJavaFile {
  return javaFileOf(`${GAME}:src/com/example/Mob.java`, 'src/com/example/Mob.java', MOB_NODES, null)
    .record;
}

/** b.java：字段 ready 在第 3 行，方法 ready() 有两个重载。同一个名字，对比「含 ready()」和链接片段 #ready 各选中什么。 */
const READY_NODES: readonly IndexNode[] = [
  node('class', 'Mob', 'com.example::Mob', [1, 12]),
  node('field', 'ready', 'com.example::Mob::ready', [3, 3]),
  node('method', 'ready', 'com.example::Mob::ready', [6, 7]),
  node('method', 'ready', 'com.example::Mob::ready', [9, 10]),
];

describe('select：反引号路径后面的名字与行号段', () => {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).record;
  /** 反引号路径后面「含 a()、b()」里的名字；headers.ts 把名字后面的空括号去掉了。 */
  const codeWith = (path: string, names: readonly string[]): ParsedRef => ({
    form: 'code',
    path,
    items: [],
    names,
    range: null,
  });

  it('「含 a()、b()」里的名字：同名的方法，重载都算；写了类型的名字就报错说找不到方法', () => {
    const selection = lookup.select(hero, codeWith(HERO, ['ready', 'Doom']));
    expect(selection.items.map((item) => [item.kind, item.startLine])).toEqual([
      ['method', 10],
      ['method', 14],
    ]);
    expect(selection.errors).toEqual([`${HERO} 里找不到方法：Doom()`]);
  });

  it('「含 Hero()」选中的是构造器，不是同名的类', () => {
    const selection = lookup.select(hero, codeWith(HERO, ['Hero']));
    expect(selection.items.map((item) => [item.kind, item.startLine])).toEqual([['method', 7]]);
    expect(selection.errors).toEqual([]);
  });

  it('同名的字段和方法都在时，「含 x()」只选中方法，不选字段', () => {
    const file = javaFileOf('a:b.java', 'b.java', READY_NODES, null).record;
    const selection = lookup.select(file, codeWith('b.java', ['ready']));
    expect(selection.items.map((item) => [item.kind, item.startLine])).toEqual([
      ['method', 6],
      ['method', 9],
    ]);
    expect(selection.errors).toEqual([]);
  });

  it('同一份清单里，链接片段写 #x 时同名的字段和方法都选中', () => {
    const file = javaFileOf('a:b.java', 'b.java', READY_NODES, null).record;
    const selection = lookup.select(file, ref('b.java', ['ready']));
    expect(selection.items.map((item) => [item.kind, item.startLine])).toEqual([
      ['field', 3],
      ['method', 6],
      ['method', 9],
    ]);
    expect(selection.errors).toEqual([]);
  });

  it('只有同名的属性（字段、常量、枚举常量）、没有方法时，「含 x()」报错说找不到方法', () => {
    const selection = lookup.select(hero, codeWith(HERO, ['STR', 'TXT', 'FLAME']));
    expect(selection.items).toEqual([]);
    expect(selection.errors).toEqual([
      `${HERO} 里找不到方法：STR()`,
      `${HERO} 里找不到方法：TXT()`,
      `${HERO} 里找不到方法：FLAME()`,
    ]);
  });

  it('「第 N–M 行」按行号段算', () => {
    const selection = lookup.select(hero, {
      form: 'code',
      path: HERO,
      items: [],
      names: [],
      range: [7, 8],
    });
    expect(namesOf(selection)).toEqual(['Hero']);
    expect(selection.items[0]?.startLine).toBe(7);
  });
});

describe('select：同一段尾巴里既有名字又有行号段', () => {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, null).record;
  /** 反引号路径后面「含 a()」和「第 N–M 行」同时写了：headers.ts 把两个都记在这一个引用上。 */
  const codeWithBoth = (names: readonly string[], range: readonly [number, number]): ParsedRef => ({
    form: 'code',
    path: HERO,
    items: [],
    names,
    range,
  });

  /** 选中的条目按（种类，起始行）排好序的样子：并集不依赖两边谁先算。 */
  function sortedSpans(selection: Selection): [string, number][] {
    return selection.items
      .map((item): [string, number] => [item.kind, item.startLine])
      .toSorted((left, right) => left[0].localeCompare(right[0]) || left[1] - right[1]);
  }

  it('两边各选各的，合在一起：名字选出 ready 的两个重载，行号段选出它盖住的字段和常量', () => {
    const selection = lookup.select(hero, codeWithBoth(['ready'], [4, 5]));
    expect(sortedSpans(selection)).toEqual([
      ['constant', 5],
      ['field', 4],
      ['method', 10],
      ['method', 14],
    ]);
    expect(selection.errors).toEqual([]);
  });

  it('两边有重叠时同一个条目只算一次', () => {
    const selection = lookup.select(hero, codeWithBoth(['ready'], [10, 11]));
    expect(sortedSpans(selection)).toEqual([
      ['method', 10],
      ['method', 14],
    ]);
    expect(selection.errors).toEqual([]);
  });

  it('两边的错误都报出来：名字找不到方法是一条，行号段里没有条目、只盖住一部分各是另一条', () => {
    const none = lookup.select(hero, codeWithBoth(['nope', 'ready'], [1, 2]));
    expect(none.errors).toEqual([
      `${HERO} 里找不到方法：nope()`,
      `${HERO} 第 1–2 行里没有清单条目`,
    ]);
    expect(none.items.map((item) => item.startLine)).toEqual([10, 14]);
    const cut = lookup.select(hero, codeWithBoth(['nope'], [22, 29]));
    expect(cut.errors).toEqual([
      `${HERO} 里找不到方法：nope()`,
      `${HERO} 第 22–29 行只盖住了 \`actInteract\` L18–24 的一部分，没有算进去`,
    ]);
    expect(namesOf(cut)).toEqual(['onDeath']);
  });

  it('声明里真的这样写时两边都算：「含 ready() 第 4–5 行」', () => {
    const [ref] = parseRefs(`对应 \`${HERO}\` 含 ready() 第 4–5 行。`, 1).refs;
    if (ref === undefined) throw new Error('这一行没有解析出引用');
    expect(ref.names).toEqual(['ready']);
    expect(ref.range).toEqual([4, 5]);
    const selection = lookup.select(hero, ref);
    expect(sortedSpans(selection)).toEqual([
      ['constant', 5],
      ['field', 4],
      ['method', 10],
      ['method', 14],
    ]);
    expect(selection.errors).toEqual([]);
  });
});
