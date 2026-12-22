// 拿每个文件的 import、父类和加载时用到的名字，核对规则；另外算出哪些是底层文件。
import type { LogicFile } from './scan.ts';

type Files = ReadonlyMap<string, LogicFile>;

/** 从 from 沿着运行时的 import 走到 to，返回经过的每个文件；走不到时返回 null。 */
function routeBetween(files: Files, from: string, to: string): string[] | null {
  const previous = new Map<string, string | null>([[from, null]]);
  // 遍历途中会往 previous 里加，Map 会接着遍历到新加的，所以它同时当队列用。
  for (const file of previous.keys()) {
    if (file === to) {
      const route: string[] = [];
      for (let at: string | null = file; at !== null; at = previous.get(at) ?? null) {
        route.unshift(at);
      }
      return route;
    }
    for (const next of files.get(file)?.imports ?? []) {
      if (!previous.has(next)) previous.set(next, file);
    }
  }
  return null;
}

const REGISTER_ALL = 'src/logic/register-all.ts';
const REGISTER_DIR = 'src/logic/register/';
const TESTING_DIR = 'src/logic/testing/';

function isRegister(path: string): boolean {
  return path === REGISTER_ALL || path.startsWith(REGISTER_DIR);
}

/** 登记用的文件 import 了全部具体的类，只有它们自己和测试用的代码可以 import 它们。 */
function registerProblems(files: Files): string[] {
  const problems: string[] = [];
  for (const [path, { imports }] of files) {
    if (isRegister(path) || path.startsWith(TESTING_DIR)) continue;
    for (const target of imports) {
      if (isRegister(target)) problems.push(`${path}：不能 import 登记用的 ${target}`);
    }
  }
  return problems;
}

export interface BaseFile {
  readonly path: string;
  /** 继承它的文件。空的表示它没有被继承，是因为被底层文件 import 才算。 */
  readonly children: readonly string[];
  /** 没有被继承时，是哪个底层文件 import 了它。 */
  readonly importedBy: string | null;
}

/**
 * 底层文件：先取被别的文件继承的文件，再加上它们在运行时 import 到的文件，一层一层往下都算。
 * 父类和子类写在同一个文件里的，不因此算作被继承。
 */
export function baseFilesOf(files: Files): BaseFile[] {
  const children = new Map<string, string[]>();
  for (const [path, { parents }] of files) {
    for (const parent of parents) children.set(parent, [...(children.get(parent) ?? []), path]);
  }
  const importedBy = new Map<string, string | null>();
  for (const parent of children.keys()) importedBy.set(parent, null);
  // 遍历途中会往 importedBy 里加，Map 会接着遍历到新加的。
  for (const path of importedBy.keys()) {
    for (const next of files.get(path)?.imports ?? []) {
      if (!importedBy.has(next)) importedBy.set(next, path);
    }
  }
  return [...importedBy]
    .map(([path, by]) => ({ path, children: children.get(path) ?? [], importedBy: by }))
    .sort((a, b) => (a.path < b.path ? -1 : 1));
}

/** 这两个文件里的函数，要等应用入口接上外面的实现以后才能调用。 */
const NEEDS_CONNECT: ReadonlySet<string> = new Set(['src/logic/outside.ts', 'src/logic/waits.ts']);

/** 登记重置函数的文件。它不能 import 别的逻辑文件，所以别的文件 import 它不会绕成循环。 */
const RESET = 'src/logic/reset.ts';

/** 这个文件在运行时除了 RESET 以外还 import 了别的逻辑文件。 */
function importsOthers(files: Files, path: string): boolean {
  return [...(files.get(path)?.imports ?? [])].some((target) => target !== RESET);
}

function resetProblems(files: Files): string[] {
  return [...(files.get(RESET)?.imports ?? [])].map(
    (target) => `${RESET}：不能在运行时 import 别的逻辑文件，这里 import 了 ${target}`,
  );
}

function loadProblems(files: Files, path: string, file: LogicFile): string[] {
  const problems: string[] = [];
  for (const { name, line } of file.createdAtLoad) {
    problems.push(
      `${path}:${line}：加载文件时就 new 了 ${name}：模块顶层和静态字段不能造逻辑里的类的对象，改成第一次用到时再造`,
    );
  }
  for (const use of file.calledAtLoad) {
    if (!NEEDS_CONNECT.has(use.file)) continue;
    problems.push(
      `${path}:${use.line}：加载文件时就调用了 ${use.name}，这时 ${use.file} 还没有接上外面的实现，改成用到时再调用`,
    );
  }
  for (const use of file.usedAtLoad) {
    if (file.parents.has(use.file) || !importsOthers(files, use.file)) continue;
    problems.push(
      `${path}:${use.line}：加载文件时就用到了 ${use.name}，而 ${use.file} 在运行时还 import 别的逻辑文件`,
    );
  }
  return problems;
}

export function problemsOf(files: Files): string[] {
  const problems = [...registerProblems(files), ...resetProblems(files)];
  for (const [path, file] of files) {
    for (const parent of file.parents) {
      const route = routeBetween(files, parent, path);
      if (route === null) continue;
      problems.push(`${path}：父类的文件绕回了子类：${route.join(' → ')}`);
    }
    problems.push(...loadProblems(files, path, file));
  }
  return problems;
}
