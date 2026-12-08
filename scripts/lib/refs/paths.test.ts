import { describe, expect, it } from 'vitest';
import { repoRelOf, resolveRepoPath } from './paths.ts';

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
