// 扫描范围的测试：仓库在临时目录里现写，看哪些文件被收进来、哪些被跳过，不依赖工作区里的文件。
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { listMarkdown, listMarkdownUnder, listSource } from './scan.ts';

let root: string;
/** 仓库根之外的目录，给指向仓库外的链接用。 */
let outside: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-scan-'));
  outside = mkdtempSync(join(tmpdir(), 'refs-scan-outside-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
  rmSync(outside, { recursive: true, force: true });
});

/** rel 是相对仓库根的路径；给绝对路径时写在那里，用来写仓库外的文件。 */
function write(rel: string, text: string): void {
  const abs = resolve(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

/**
 * 结果换成相对仓库根的路径并排序后再比较：walk 按目录项的顺序收文件，不保证顺序。
 * 只有给出的是 root 下的绝对路径，换算回来才是原来的相对路径。
 */
function relsOf(files: readonly string[]): string[] {
  return files.map((abs) => relative(root, abs).replaceAll('\\', '/')).sort();
}

/** README.md、docs/a.md、docs/sub/b.md 三份文档，另有两份名字不是 .md 的文件。 */
function writeMarkdown(): void {
  write('README.md', '# 首页\n');
  write('docs/a.md', '# a\n');
  write('docs/sub/b.md', '# b\n');
  write('docs/notes.txt', '不是文档\n');
  write('notes.txt', '不是文档\n');
}

describe('listMarkdown', () => {
  it('只读指定子目录时，链接到其他目录的文档、子目录本身是软链的都不收', () => {
    writeMarkdown();
    symlinkSync(join(root, 'docs/a.md'), join(root, 'docs/sub/link.md'));
    symlinkSync(join(root, 'docs/sub'), join(root, 'docs/linked'), 'dir');
    expect(relsOf(listMarkdownUnder(root, 'docs/sub'))).toEqual(['docs/sub/b.md']);
    expect(listMarkdownUnder(root, 'docs/linked')).toEqual([]);
    expect(listMarkdownUnder(root, 'docs/absent')).toEqual([]);
  });

  it('根级只收直接子文件里的 md，docs/ 递归着收，名字不是 .md 的不收', () => {
    writeMarkdown();
    // 根级不往下走：别的目录里的 md，以及名字以 .md 结尾的目录，都不收。
    write('other/x.md', '# x\n');
    write('dir.md/inner.md', '# inner\n');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('跳过 node_modules、dist、coverage、.git、.codegraph、pd.ignore，嵌在子目录里的也跳过', () => {
    for (const file of [
      'docs/node_modules/x.md',
      'docs/pd.ignore/y.md',
      'docs/dist/z.md',
      'docs/coverage/w.md',
      'docs/.git/v.md',
      'docs/.codegraph/u.md',
      'docs/sub/node_modules/t.md',
      'docs/keep.md',
    ])
      write(file, '# x\n');
    expect(relsOf(listMarkdown(root))).toEqual(['docs/keep.md']);
  });

  it('指向文件的符号链接：目标也是文档时，同一个真实文件只收一次；目标不存在的跳过', () => {
    writeMarkdown();
    // alias.md 和 a.md 是同一个真实文件，按真实路径只收一次。
    symlinkSync(join(root, 'docs', 'a.md'), join(root, 'docs', 'alias.md'), 'file');
    symlinkSync(join(root, 'docs', 'missing.md'), join(root, 'docs', 'dead.md'), 'file');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('是不是文档看真实文件的后缀：X.md 指向 notes.txt 的链接不收，根级和 docs/ 下都一样', () => {
    writeMarkdown();
    symlinkSync(join(root, 'notes.txt'), join(root, 'X.md'), 'file');
    // 相对路径的链接，目标相对链接所在的目录。
    symlinkSync('notes.txt', join(root, 'docs', 'link.md'), 'file');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('指向仓库根之外的目录链接不进去：docs/ 下一个指向别处的链接，不会把那边整个扫一遍', () => {
    writeMarkdown();
    write(join(outside, 'o.md'), '# 仓库外的文档\n');
    write(join(outside, 'deep', 'd.md'), '# 更深一层\n');
    symlinkSync(outside, join(root, 'docs', 'away'), 'dir');
    // 指向仓库外单个文件的链接也不收。
    symlinkSync(join(outside, 'o.md'), join(root, 'docs', 'outside.md'), 'file');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('指向 node_modules 这类目录的链接也跳过：除了链接名，还看真实路径里的每一段', () => {
    write('docs/keep.md', '# 留下\n');
    write('docs/real/node_modules/x.md', '# 在 node_modules 里\n');
    // 链接名 lib 不在跳过的名单里，但它的真实路径里有 node_modules。
    symlinkSync(join(root, 'docs', 'real', 'node_modules'), join(root, 'docs', 'lib'), 'dir');
    // 指向这类目录里单个文件的链接也不收。
    symlinkSync(
      join(root, 'docs', 'real', 'node_modules', 'x.md'),
      join(root, 'docs', 'one.md'),
      'file',
    );
    expect(relsOf(listMarkdown(root))).toEqual(['docs/keep.md']);
  });

  it('指向仓库内目录的链接不重复收：文档按真实路径只收一次', () => {
    writeMarkdown();
    symlinkSync(join(root, 'docs', 'sub'), join(root, 'docs', 'aliasdir'), 'dir');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('docs/ 下指回 docs 的目录符号链接成环时，不会无限走下去', () => {
    writeMarkdown();
    // 直接指回 docs；从子目录用相对路径指回上一级；指向自己的链接。
    symlinkSync(join(root, 'docs'), join(root, 'docs', 'loop'), 'dir');
    symlinkSync('..', join(root, 'docs', 'sub', 'back'), 'dir');
    symlinkSync('self', join(root, 'docs', 'self'), 'dir');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md', 'docs/a.md', 'docs/sub/b.md']);
  });

  it('docs/ 自己是指向仓库根之外的目录链接时，只有根级的 md', () => {
    write('README.md', '# 首页\n');
    write(join(outside, 'x.md'), '# 仓库外的文档\n');
    symlinkSync(outside, join(root, 'docs'), 'dir');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md']);
  });

  it('没有 docs/ 时只有根级的 md', () => {
    write('README.md', '# 首页\n');
    write('docs-not-a-directory/README.md', '# 不在 docs/ 下\n');
    expect(relsOf(listMarkdown(root))).toEqual(['README.md']);
  });

  it('跳过的目录名只看仓库根以下的部分：仓库放在名叫 dist 的目录下面时照常收', () => {
    const nested = join(root, 'dist', 'repo');
    write('dist/repo/docs/a.md', '# a\n');
    expect(listMarkdown(nested)).toEqual([join(nested, 'docs', 'a.md')]);
  });
});

describe('listSource', () => {
  it('递归收 src/ 下的 ts 与 tsx；js、txt、根级的 ts、node_modules 里的不收', () => {
    for (const file of [
      'src/x.ts',
      'src/sub/y.tsx',
      'src/z.js',
      'src/notes.txt',
      'top.ts',
      'src/node_modules/n.ts',
    ])
      write(file, 'export const x = 1;\n');
    expect(relsOf(listSource(root))).toEqual(['src/sub/y.tsx', 'src/x.ts']);
  });

  it('没有 src/ 时返回空数组，不抛错', () => {
    expect(listSource(root)).toEqual([]);
  });

  it('src/ 不是目录时也返回空数组：它是普通文件，或者指向不存在的位置的符号链接', () => {
    write('src', '不是目录\n');
    expect(listSource(root)).toEqual([]);
    rmSync(join(root, 'src'));
    symlinkSync(join(root, 'missing'), join(root, 'src'), 'dir');
    expect(listSource(root)).toEqual([]);
  });

  it('src/ 下的符号链接也按真实路径判断：指向仓库外的不收，是不是源码看真实文件的后缀，同一个真实文件只收一次', () => {
    write('src/y.ts', 'export const y = 1;\n');
    write('src/notes.txt', '不是源码\n');
    // alias.ts 和 y.ts 是同一个真实文件；link.ts 的真实文件不是源码。
    symlinkSync('y.ts', join(root, 'src', 'alias.ts'), 'file');
    symlinkSync('notes.txt', join(root, 'src', 'link.ts'), 'file');
    write(join(outside, 'out.ts'), 'export const out = 1;\n');
    symlinkSync(join(outside, 'out.ts'), join(root, 'src', 'out.ts'), 'file');
    expect(relsOf(listSource(root))).toEqual(['src/y.ts']);
  });

  it('src/ 自己是指向仓库根之外的目录链接时，什么都不收', () => {
    write(join(outside, 'x.ts'), 'export const x = 1;\n');
    symlinkSync(outside, join(root, 'src'), 'dir');
    expect(listSource(root)).toEqual([]);
  });
});
