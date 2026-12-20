// 上游仓库的路径规则与 git 调用环境的测试：仓库键怎样对应仓库目录和索引；复现 git 钩子把 GIT_INDEX_FILE、GIT_DIR 传进来的场景，读钉住提交与看仓库状态都不能受外层仓库的索引影响。
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { gitShow, indexPathOf, locateRepo, pinnedState, splitUpstreamPath } from './lock.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const upstream = join(repoRoot, 'pd.ignore', 'original', 'pixel-dungeon');
const COMMIT = 'ca458a28f053612973d5d6059dae5f6f2ca4fcb7';
const HERO = 'src/com/watabou/pixeldungeon/actors/hero/Hero.java';

describe('仓库键、仓库目录与索引', () => {
  const root = '/repo';

  it('仓库键就是仓库目录相对 pd.ignore/ 的路径；原版两个仓库共用 pd.ignore/original 的索引，别的仓库用自己目录下的索引', () => {
    expect(locateRepo(root, 'espd')).toEqual({
      repoKey: 'espd',
      repoPath: join(root, 'pd.ignore', 'espd'),
      indexRoot: join(root, 'pd.ignore', 'espd'),
      indexPrefix: '',
    });
    expect(locateRepo(root, 'original/PD-classes')).toEqual({
      repoKey: 'original/PD-classes',
      repoPath: join(root, 'pd.ignore', 'original', 'PD-classes'),
      indexRoot: join(root, 'pd.ignore', 'original'),
      indexPrefix: 'PD-classes/',
    });
  });

  it('仓库里的文件在索引里的路径：原版仓库的文件前面多出仓库目录名，别的仓库不变', () => {
    expect(indexPathOf(locateRepo(root, 'original/pixel-dungeon'), 'X.java')).toBe(
      'pixel-dungeon/X.java',
    );
    expect(indexPathOf(locateRepo(root, 'espd'), 'app/X.java')).toBe('app/X.java');
  });

  it('pd.ignore/ 下的一路路径拆成仓库键和仓库里的路径；不在 pd.ignore/ 下，或者是 pd.ignore、pd.ignore/original 这两个目录自己时是 null', () => {
    expect(splitUpstreamPath('pd.ignore/espd/app/H.java')).toEqual({
      repoKey: 'espd',
      filePath: 'app/H.java',
    });
    expect(splitUpstreamPath('pd.ignore/original/pixel-dungeon/src/X.java')).toEqual({
      repoKey: 'original/pixel-dungeon',
      filePath: 'src/X.java',
    });
    // 就是仓库目录自己时文件路径是空串。
    expect(splitUpstreamPath('pd.ignore/espd')).toEqual({ repoKey: 'espd', filePath: '' });
    // 名字以 original 开头、但不是 original 这个目录的仓库，是普通仓库。
    expect(splitUpstreamPath('pd.ignore/original-x/A.java')).toEqual({
      repoKey: 'original-x',
      filePath: 'A.java',
    });
    expect(splitUpstreamPath('pd.ignore')).toBeNull();
    expect(splitUpstreamPath('pd.ignore/original')).toBeNull();
    expect(splitUpstreamPath('docs/research/a.md')).toBeNull();
  });
});

describe('嵌套仓库的 git 调用用干净环境', () => {
  it('外层的 GIT_INDEX_FILE 与 GIT_DIR 不影响读钉住提交', () => {
    const saved = {
      GIT_INDEX_FILE: process.env.GIT_INDEX_FILE,
      GIT_DIR: process.env.GIT_DIR,
    };
    process.env.GIT_INDEX_FILE = join(repoRoot, '.git', 'index');
    process.env.GIT_DIR = repoRoot;
    try {
      const hero = gitShow(upstream, COMMIT, HERO);
      expect(hero).not.toBeNull();
      expect(hero).toContain('class Hero');
      expect(pinnedState(upstream).kind).toBe('ok');
    } finally {
      if (saved.GIT_INDEX_FILE === undefined) delete process.env.GIT_INDEX_FILE;
      else process.env.GIT_INDEX_FILE = saved.GIT_INDEX_FILE;
      if (saved.GIT_DIR === undefined) delete process.env.GIT_DIR;
      else process.env.GIT_DIR = saved.GIT_DIR;
    }
  });
});
