// git 调用环境的测试：复现 git 钩子把 GIT_INDEX_FILE、GIT_DIR 传进来的场景，读钉住提交与看仓库状态都不能受外层仓库的索引影响。
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { gitShow, pinnedState } from './lock.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const upstream = join(repoRoot, 'pd.ignore', 'original', 'pixel-dungeon');
const COMMIT = 'ca458a28f053612973d5d6059dae5f6f2ca4fcb7';
const HERO = 'src/com/watabou/pixeldungeon/actors/hero/Hero.java';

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
