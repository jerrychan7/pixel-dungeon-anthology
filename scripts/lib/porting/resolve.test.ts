// 文件头里的引用怎么接到清单条目：先按路径找到清单里的文件，再按片段、「含」里的名字或行号段挑出条目。
import { describe, expect, it } from 'vitest';
import type { IndexNode } from './index-reader.ts';
import { javaFileOf } from './ledger.ts';
import type { ParsedRef } from './headers.ts';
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
 * 类 3–36；构造器 7–8；ready 10–11 与 14–15（重载）；actInteract 18–24；Doom 26–30；onDeath 28–29；Kind 32–35。
 */
const HERO_NODES: readonly IndexNode[] = [
  node('file', 'Hero.java', 'src/com/example/Hero.java', [1, 36]),
  node('class', 'Hero', 'com.example::Hero', [3, 36]),
  node('method', 'Hero', 'com.example::Hero::Hero', [7, 8], '()'),
  node('method', 'ready', 'com.example::Hero::ready', [10, 11]),
  node('method', 'ready', 'com.example::Hero::ready', [14, 15]),
  node('method', 'actInteract', 'com.example::Hero::actInteract', [18, 24]),
  node('class', 'Doom', 'com.example::Hero::Doom', [26, 30]),
  node('method', 'onDeath', 'com.example::Hero::Doom::onDeath', [28, 29]),
  node('enum', 'Kind', 'com.example::Hero::Kind', [32, 35]),
];

const MOB_NODES: readonly IndexNode[] = [
  node('file', 'Mob.java', 'src/com/example/Mob.java', [1, 10]),
  node('class', 'Mob', 'com.example::Mob', [1, 10]),
  node('method', 'act', 'com.example::Mob::act', [3, 4]),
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
        javaFileOf(HERO_PREFIX, HERO, HERO_NODES, 36).record,
        javaFileOf(`${GAME}:src/com/example/Mob.java`, 'src/com/example/Mob.java', MOB_NODES, 10)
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
          10,
        ).record,
        javaFileOf(`${ENGINE}:src/com/example/Mob.java`, 'src/com/example/Mob.java', MOB_NODES, 10)
          .record,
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
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, 36).record;
  const select = (items: readonly string[]): Selection => lookup.select(hero, ref(HERO, items));

  it('什么都没写就是整个文件', () => {
    expect(select([]).items).toHaveLength(8);
    expect(select([]).errors).toEqual([]);
  });

  it('只写名字：同名的方法，重载都算', () => {
    expect(namesOf(select(['ready']))).toEqual(['ready', 'ready']);
    expect(select(['actInteract']).errors).toEqual([]);
  });

  it('名字带行号段：只要行段落在它里面的那一个重载', () => {
    // 和 check-refs 同一个意思：行段要落在符号的起始行与结束行之间，所以行段比条目短也算。
    expect(select(['ready:14-15']).items.map((item) => item.startLine)).toEqual([14]);
    expect(select(['ready:15-15']).items.map((item) => item.startLine)).toEqual([14]);
    expect(select(['actInteract:19-23']).items.map((item) => item.startLine)).toEqual([18]);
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

  it('行号段正好是一个类型：这个类型和它里面的条目都算', () => {
    expect(namesOf(select(['L26-L30']))).toEqual(['Doom', 'onDeath']);
    expect(select(['L3-L36']).items).toHaveLength(8);
  });

  it('行号段落在两个字段上，没有任何条目整个在里面：算包住它的类型', () => {
    expect(namesOf(select(['L4-L5']))).toEqual(['Hero']);
  });

  it('行号段只盖住一个方法的一部分：不算进去，报出来；类型被盖住一部分不报', () => {
    const selection = select(['L22-L29']);
    expect(namesOf(selection)).toEqual(['onDeath']);
    expect(selection.errors).toEqual([
      `${HERO} 第 22–29 行只盖住了 \`actInteract\` L18–24 的一部分，没有算进去`,
    ]);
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

describe('select：反引号路径后面的名字与行号段', () => {
  const hero = javaFileOf(HERO_PREFIX, HERO, HERO_NODES, 36).record;

  it('「含 a()、b()」里的名字：同名的方法，重载都算', () => {
    const selection = lookup.select(hero, {
      form: 'code',
      path: HERO,
      items: [],
      names: ['ready', 'Doom'],
      range: null,
    });
    expect(namesOf(selection)).toEqual(['ready', 'ready', 'Doom']);
    expect(selection.errors).toEqual([]);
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
