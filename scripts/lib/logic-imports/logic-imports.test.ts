// 每个用例给几个文件的内容，看报出哪些问题。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { baseFilesOf, problemsOf } from './check.ts';
import { runLogicImports } from './cli.ts';
import { scanSources } from './scan.ts';

function check(files: Readonly<Record<string, string>>): string[] {
  const sources = new Map(
    Object.entries(files).map(([name, text]) => [`src/logic/${name}.ts`, text]),
  );
  return problemsOf(scanSources(sources));
}

/** Busy 在运行时 import 别的逻辑文件，Leaf 不 import。 */
const BUSY = {
  Leaf: 'export const Leaf = 1;',
  Busy: "import { Leaf } from './Leaf';\nexport class Busy { static x = Leaf; }",
};
const BUSY_AT = (line: number): string =>
  `src/logic/A.ts:${line}：加载文件时就用到了 Busy，而 src/logic/Busy.ts 在运行时还 import 别的逻辑文件`;

describe('父类的文件不能绕回子类', () => {
  it('隔着别的文件绕回来时，打印经过的每个文件', () => {
    expect(
      check({
        'actors/Mob': "import { Dungeon } from '@logic/Dungeon';\nexport class Mob {}",
        Dungeon: "import { Rat } from './actors/Rat';\nexport const make = () => new Rat();",
        'actors/Rat': "import { Mob } from './Mob';\nexport class Rat extends Mob {}",
      }),
    ).toEqual([
      'src/logic/actors/Rat.ts：父类的文件绕回了子类：src/logic/actors/Mob.ts → src/logic/Dungeon.ts → src/logic/actors/Rat.ts',
    ]);
  });

  it.each([
    ["import { type Rat } from './Rat';", 1],
    ["import './Rat';", 1],
    ["export { Rat } from './Rat';", 1],
    ["import type { Rat } from './Rat';", 0],
    ["export type { Rat } from './Rat';", 0],
  ])('父类的文件里写 %s，报 %i 处', (line, count) => {
    const problems = check({
      Mob: `${line}\nexport class Mob {}`,
      Rat: "import { Mob } from './Mob';\nexport class Rat extends Mob {}",
    });
    expect(problems).toHaveLength(count);
  });

  it.each([
    ["import { Mob as Base } from './Mob';", 'export class Rat extends Base {}'],
    ["import Mob from './Mob';", 'export class Rat extends Mob {}'],
    ["import * as mobs from './Mob';", 'export class Rat extends mobs.Mob {}'],
    ["import { Mob } from './Mob';", 'export const Rat = class extends Mob {};'],
  ])('认得出这种继承：%s %s', (line, body) => {
    expect(
      check({ Mob: "import './Rat';\nexport class Mob {}", Rat: `${line}\n${body}` }),
    ).toHaveLength(1);
  });

  it('没有继承关系的互相 import 不报，implements 和类型参数不算继承', () => {
    expect(
      check({
        A: "import { B } from './B';\nexport class A implements B<A> { b = new B(); }",
        B: "import { A } from './A';\nexport class B<T> { a = () => new A(); }",
        C: "import { D } from './D';\nimport { A } from './A';\nexport class C extends D<A> {}",
        D: 'export class D<T> {}',
      }),
    ).toEqual([]);
  });
});

describe('加载文件时执行的代码', () => {
  it.each([
    'const x = Busy.y;',
    'const x = [Busy];',
    'const x = { Busy };',
    'const x = { [Busy.y]: 1 };',
    'const x = { y: Busy };',
    'class C { static x = Busy; }',
    'class C { static { Busy.y(); } }',
    'class C { [Busy.y] = 1; }',
    'const x = (() => Busy)();',
    'const x = [1].map(() => Busy);',
    'const x = build(); function build() { return Busy; }',
    'const build = () => Busy; const x = [1].map(build);',
    'export default Busy;',
  ])('报：%s', (body) => {
    expect(check({ ...BUSY, A: `import { Busy } from './Busy';\n${body}` })).toEqual([BUSY_AT(2)]);
  });

  it.each([
    'const x = classSet(() => [Busy]);',
    'function build() { return Busy; }',
    'class C { x = Busy; }',
    'class C { x() { return Busy; } }',
    'const x: Busy | null = null;',
    'type X = typeof Busy;',
    'const x = { Busy: 1 };',
    'const x = other.Busy;',
    'export { Busy };',
  ])('不报：%s', (body) => {
    expect(check({ ...BUSY, A: `import { Busy } from './Busy';\n${body}` })).toEqual([]);
  });

  it('可以用父类，和自己不在运行时 import 逻辑文件的文件', () => {
    expect(
      check({
        ...BUSY,
        OnlyTypes: "import type { Busy } from './Busy';\nexport const y: Busy | null = null;",
        A: "import { Busy } from './Busy';\nimport { y } from './OnlyTypes';\nexport class A extends Busy { static z = [Busy.x, y]; }",
      }),
    ).toEqual([]);
  });

  it('可以用只 import 了 reset.ts 的文件；还 import 了别的就不行', () => {
    const grid =
      "import { onReset } from './reset';\nexport class LevelGrid { static LENGTH = 1; }";
    const files = {
      Leaf: BUSY.Leaf,
      reset: 'export function onReset() {}',
      A: "import { LevelGrid } from './LevelGrid';\nconst x = LevelGrid.LENGTH;",
    };
    expect(check({ ...files, LevelGrid: grid })).toEqual([]);
    expect(check({ ...files, LevelGrid: `import './Leaf';\n${grid}` })).toHaveLength(1);
  });

  it('reset.ts 自己不能 import 别的逻辑文件', () => {
    expect(check({ Leaf: BUSY.Leaf, reset: "import './Leaf';" })).toEqual([
      'src/logic/reset.ts：不能在运行时 import 别的逻辑文件，这里 import 了 src/logic/Leaf.ts',
    ]);
    expect(check({ Leaf: BUSY.Leaf, reset: "import type { Leaf } from './Leaf';" })).toEqual([]);
  });

  it('函数互相调用时不会一直走下去', () => {
    expect(
      check({ A: 'function a() { b(); }\nfunction b() { a(); }\nexport const x = a();' }),
    ).toEqual([]);
  });
});

describe('加载文件时造对象', () => {
  const CREATED = (name: string): string =>
    `src/logic/A.ts:2：加载文件时就 new 了 ${name}：模块顶层和静态字段不能造逻辑里的类的对象，改成第一次用到时再造`;

  it.each([
    ['const x = new Leaf();', 'Leaf'],
    ['const x = new Leaf.Inner();', 'Leaf'],
    ['const x = [1].map(() => new Leaf());', 'Leaf'],
    ['class Own {} const x = new Own();', 'Own'],
    ['class Own { static x = new Own(); }', 'Own'],
    ['const Own = class {}; const x = new Own();', 'Own'],
    ['class Own extends Leaf {} const x = new Own();', 'Own'],
  ])('报：%s', (body, name) => {
    expect(check({ Leaf: BUSY.Leaf, A: `import { Leaf } from './Leaf';\n${body}` })).toEqual([
      CREATED(name),
    ]);
  });

  it.each([
    'const x = new Map([[1, 2]]);',
    'const x = new Signal<Leaf>();',
    'class Own { x = new Leaf(); }',
    'const x = () => new Leaf();',
    'const x = classSet(() => [new Leaf()]);',
  ])('不报：%s', (body) => {
    const head = "import { Leaf } from './Leaf'; import { Signal } from '@shared/Signal';";
    expect(check({ Leaf: BUSY.Leaf, A: `${head}\n${body}` })).toEqual([]);
  });

  it('造对象时的参数照样查', () => {
    const body = 'class Own {}\nconst x = new Own(Busy.y);';
    expect(check({ ...BUSY, A: `import { Busy } from './Busy';\n${body}` })).toHaveLength(2);
  });
});

describe('加载文件时调用还没有接上的外部能力', () => {
  const FILES = {
    outside: 'export const Random = {}; export function notify() {}',
    waits: 'export function waitFor() {}',
    reset: 'export function onReset() {}',
    classes: 'export function classSet() {}',
  };
  const HEAD =
    "import { Random, notify } from '@logic/outside'; import { waitFor } from './waits'; import { onReset } from './reset'; import { classSet } from './classes';";

  it.each([
    ['const roll = Random.Int(3);', 'Random', 'outside'],
    ['class C { static roll = Random.Int(3); }', 'Random', 'outside'],
    ['notify();', 'notify', 'outside'],
    ['const x = [3].map(Random.Int);', 'Random', 'outside'],
    ['const wait = waitFor(() => {});', 'waitFor', 'waits'],
    ['const roll = build(); function build() { return Random.Int(3); }', 'Random', 'outside'],
  ])('报：%s', (body, name, file) => {
    expect(check({ ...FILES, A: `${HEAD}\n${body}` })).toEqual([
      `src/logic/A.ts:2：加载文件时就调用了 ${name}，这时 src/logic/${file}.ts 还没有接上外面的实现，改成用到时再调用`,
    ]);
  });

  it.each([
    'onReset(() => { Random.Int(3); });',
    'class C { static { onReset(() => { C.x = Random.Int(3); }); } }',
    'const x = classSet(() => [Random.Int(3)]);',
    'const roll = () => Random.Int(3);',
    'class C { roll = Random.Int(3); }',
  ])('不报：%s', (body) => {
    expect(check({ ...FILES, A: `${HEAD}\n${body}` })).toEqual([]);
  });
});

describe('登记用的文件', () => {
  it.each([
    ['actors/Mob', '@logic/register-all', 1],
    ['actors/Mob', '@logic/register/mobs', 1],
    ['register-all', './register/mobs', 0],
    ['testing/whole-game', '@logic/register-all', 0],
  ])('%s import %s，报 %i 处', (from, target, count) => {
    const problems = check({
      'register/mobs': 'export const registerMobs = () => {};',
      'register-all': 'export const registerAll = () => {};',
      [from]: `import '${target}';`,
    });
    expect(problems).toHaveLength(count);
  });
});

describe('底层文件', () => {
  it('是被继承的文件，加上它们在运行时直接或间接 import 到的文件', () => {
    const sources = new Map([
      [
        'src/logic/Mob.ts',
        "import { Dungeon } from './Dungeon';\nimport type { Gold } from './Gold';\nexport class Mob {}",
      ],
      ['src/logic/Dungeon.ts', "import { Journal } from './Journal';\nexport class Dungeon {}"],
      ['src/logic/Journal.ts', 'export class Journal {}'],
      ['src/logic/Gold.ts', 'export class Gold {}'],
      [
        'src/logic/Rat.ts',
        "import { Mob } from './Mob';\nimport { Gold } from './Gold';\nexport class Rat extends Mob {}",
      ],
    ]);
    expect(baseFilesOf(scanSources(sources))).toEqual([
      {
        path: 'src/logic/Dungeon.ts',
        children: [],
        importedBy: 'src/logic/Mob.ts',
      },
      {
        path: 'src/logic/Journal.ts',
        children: [],
        importedBy: 'src/logic/Dungeon.ts',
      },
      { path: 'src/logic/Mob.ts', children: ['src/logic/Rat.ts'], importedBy: null },
    ]);
  });
});

describe('命令', () => {
  it('不查测试文件；有问题时退出 1，没有时退出 0', () => {
    const root = mkdtempSync(join(tmpdir(), 'logic-imports-'));
    const write = (path: string, text: string): void => {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), text);
    };
    const run = (...args: string[]): { code: number; out: string[]; err: string[] } => {
      const out: string[] = [];
      const err: string[] = [];
      const code = runLogicImports(root, args, {
        out: (line) => out.push(line),
        err: (line) => err.push(line),
      });
      return { code, out, err };
    };
    try {
      write('src/logic/Leaf.ts', BUSY.Leaf);
      write('src/logic/Busy.ts', BUSY.Busy);
      const use = "import { Busy } from './Busy';\nexport const x = [Busy];";
      write('src/logic/A.test.ts', use);
      expect(run()).toEqual({
        code: 0,
        out: ['检查了 src/logic/ 下 2 个文件的 import，0 处问题。'],
        err: [],
      });
      write('src/logic/A.ts', use);
      const failed = run();
      expect(failed.code).toBe(1);
      expect(failed.err[0]).toBe(BUSY_AT(2));

      write('src/logic/B.ts', "import { Busy } from './Busy';\nexport class B extends Busy {}");
      expect(run('--', '--base-files')).toEqual({
        code: 0,
        out: [
          'src/logic/Busy.ts  1 个文件继承它',
          'src/logic/Leaf.ts  被 src/logic/Busy.ts import',
          'src/logic/ 下 4 个文件，其中底层文件 2 个。',
        ],
        err: [],
      });
      expect(run('--other').code).toBe(2);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
