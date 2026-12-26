import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { repoRelOf, resolveExistingPath, resolveRepoPath } from './paths.ts';

describe('resolveRepoPath', () => {
  it('以 / 开头按仓库根算', () => {
    expect(resolveRepoPath('docs/a/b.md', '/docs/x.md')).toBe('docs/x.md');
    expect(resolveRepoPath('README.md', '/pd.ignore/espd/app/X.java')).toBe(
      'pd.ignore/espd/app/X.java',
    );
  });

  it('否则按引用所在文件的目录算，根目录下的文件没有目录部分', () => {
    expect(resolveRepoPath('docs/a/b.md', 'x.md')).toBe('docs/a/x.md');
    expect(resolveRepoPath('docs/a/b.md', '../c.md')).toBe('docs/c.md');
    expect(resolveRepoPath('README.md', 'docs/x.md')).toBe('docs/x.md');
    expect(resolveRepoPath('README.md', 'x.md')).toBe('x.md');
  });

  it('. 和 .. 归一化，多余的斜线去掉', () => {
    expect(resolveRepoPath('docs/a/b.md', './x.md')).toBe('docs/a/x.md');
    expect(resolveRepoPath('docs/a/b.md', 'c/../../x.md')).toBe('docs/x.md');
    expect(resolveRepoPath('docs/a/b.md', '/./a//b/')).toBe('a/b');
  });

  it('越出仓库返回 undefined', () => {
    expect(resolveRepoPath('README.md', '../x.md')).toBeUndefined();
    expect(resolveRepoPath('docs/a/b.md', '../../../x.md')).toBeUndefined();
    expect(resolveRepoPath('docs/a/b.md', '/../x.md')).toBeUndefined();
  });

  it('反斜杠也当路径分隔符，所在文件带反斜杠时同样按目录算', () => {
    expect(resolveRepoPath('docs/a/b.md', 'c\\d.md')).toBe('docs/a/c/d.md');
    expect(resolveRepoPath('docs\\a\\b.md', '..\\c.md')).toBe('docs/c.md');
    expect(resolveRepoPath('docs\\a\\b.md', '..\\..\\..\\c.md')).toBeUndefined();
  });
});

describe('repoRelOf', () => {
  it('换成相对仓库根的路径，分隔符统一成 /', () => {
    expect(repoRelOf('/repo', '/repo/docs/a.md')).toBe('docs/a.md');
    expect(repoRelOf('/repo', '/repo/docs/../README.md')).toBe('README.md');
    expect(repoRelOf('/repo', '/repo')).toBe('');
  });
});

describe('resolveExistingPath', () => {
  let root: string;

  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), 'refs-paths-'));
  });

  afterEach(() => {
    rmSync(root, { recursive: true, force: true });
  });

  function write(rel: string): void {
    const abs = join(root, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, '');
  }

  it('按原样存在时不算变体', () => {
    write('docs/plain.md');
    expect(resolveExistingPath(root, 'docs/plain.md')).toEqual({
      repoRel: 'docs/plain.md',
      variant: false,
      note: '',
    });
  });

  it('弯引号文件名与直引号引用互相能找到', () => {
    write('docs/“弯引号”文件.md');
    expect(resolveExistingPath(root, 'docs/"弯引号"文件.md')).toEqual({
      repoRel: 'docs/“弯引号”文件.md',
      variant: true,
      note: '文件名里的引号或空格写法与引用不一致',
    });

    // Windows 的文件名不能带直双引号，反过来找时用单引号。
    const { file, ref } =
      process.platform === 'win32'
        ? { file: "docs/'直引号'文件.md", ref: 'docs/‘直引号’文件.md' }
        : { file: 'docs/"直引号"文件.md', ref: 'docs/“直引号”文件.md' };
    write(file);
    expect(resolveExistingPath(root, ref)).toEqual({
      repoRel: file,
      variant: true,
      note: '文件名里的引号或空格写法与引用不一致',
    });
  });

  it('引用里的不换行空格按普通空格找到文件', () => {
    write('docs/有空格 名字.md');
    expect(resolveExistingPath(root, 'docs/有空格\u00A0名字.md')?.repoRel).toBe(
      'docs/有空格 名字.md',
    );
  });

  it('引用里夹着零宽字符时删掉再找', () => {
    write('docs/零宽.md');
    expect(resolveExistingPath(root, 'docs/零\u200B宽\uFEFF.md')?.repoRel).toBe('docs/零宽.md');
  });

  it('完全不同的名字返回 null', () => {
    write('docs/plain.md');
    expect(resolveExistingPath(root, 'docs/别的.md')).toBeNull();
    expect(resolveExistingPath(root, 'docs/没有这个目录/plain.md')).toBeNull();
  });

  it('%28 与 %29 解码成括号后能命中', () => {
    write('docs/括号(1).md');
    const repoRel = decodeURIComponent('docs/括号%281%29.md');
    expect(repoRel).toBe('docs/括号(1).md');
    expect(resolveExistingPath(root, repoRel)).toMatchObject({
      repoRel: 'docs/括号(1).md',
      variant: false,
    });
  });
});
