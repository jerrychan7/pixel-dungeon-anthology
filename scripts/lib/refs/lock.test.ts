// 上游仓库的路径规则与 git 调用环境的测试：仓库键怎样对应仓库目录和索引；复现 git 钩子把 GIT_INDEX_FILE、GIT_DIR 传进来的场景，读钉住提交与看仓库状态都不能受外层仓库的索引影响。
// 钉住提交的文件树和文件内容在临时目录里现建的一个 git 仓库上核对。
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  contentHash,
  gitBlobs,
  gitEnv,
  gitObject,
  gitObjects,
  gitShow,
  gitType,
  gitTree,
  headOf,
  indexPathOf,
  locateRepo,
  pinnedState,
  repoRootOf,
  splitUpstreamPath,
} from './lock.ts';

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
      indexDir: 'pd.ignore/espd',
      indexPrefix: '',
    });
    expect(locateRepo(root, 'original/PD-classes')).toEqual({
      repoKey: 'original/PD-classes',
      repoPath: join(root, 'pd.ignore', 'original', 'PD-classes'),
      indexRoot: join(root, 'pd.ignore', 'original'),
      indexDir: 'pd.ignore/original',
      indexPrefix: 'PD-classes/',
    });
  });

  it('仓库里的文件在索引里的路径：原版仓库的文件前面多出仓库目录名，别的仓库不变', () => {
    expect(indexPathOf(locateRepo(root, 'original/pixel-dungeon'), 'X.java')).toBe(
      'pixel-dungeon/X.java',
    );
    expect(indexPathOf(locateRepo(root, 'espd'), 'app/X.java')).toBe('app/X.java');
  });

  it('名字以 original 开头、但不是 original 这个目录的仓库按普通仓库算：索引在自己的目录下，路径前面不加目录名', () => {
    expect(locateRepo(root, 'original-x')).toEqual({
      repoKey: 'original-x',
      repoPath: join(root, 'pd.ignore', 'original-x'),
      indexRoot: join(root, 'pd.ignore', 'original-x'),
      indexDir: 'pd.ignore/original-x',
      indexPrefix: '',
    });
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

/** 在临时目录里建一个 git 仓库并提交 files 里的文件；内容给字节时原样写进去。 */
function gitRepo(files: readonly (readonly [string, string | Uint8Array])[]): {
  dir: string;
  commit: string;
} {
  const dir = mkdtempSync(join(tmpdir(), 'refs-lock-'));
  const git = (...args: string[]): string =>
    execFileSync(
      'git',
      [
        '-C',
        dir,
        '-c',
        'user.name=test',
        '-c',
        'user.email=test@example.com',
        '-c',
        'commit.gpgsign=false',
        ...args,
      ],
      { encoding: 'utf8', env: gitEnv(), stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim();
  git('init', '-q');
  for (const [file, content] of files) {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), content);
  }
  git('add', '.');
  git('commit', '-q', '-m', 'init');
  return { dir, commit: git('rev-parse', 'HEAD') };
}

describe('钉住提交的文件树和文件内容（临时目录里现建的 git 仓库）', () => {
  // Bad.java 的第 3、4 个字节不是合法的 UTF-8。
  const BAD = new Uint8Array([0x63, 0x6c, 0xff, 0xfe, 0x0a]);
  const NO_COMMIT = '0'.repeat(40);
  let repo: { dir: string; commit: string };

  beforeEach(() => {
    repo = gitRepo([
      ['src/A.java', 'class A {}\n'],
      ['src/Bad.java', BAD],
    ]);
  });

  afterEach(() => {
    rmSync(repo.dir, { recursive: true, force: true });
  });

  it('文件清单来自提交里的树，不来自工作区：提交以后在工作区里删掉的照样列，没提交的不列', () => {
    rmSync(join(repo.dir, 'src/A.java'));
    mkdirSync(join(repo.dir, 'src/b'));
    writeFileSync(join(repo.dir, 'src/b/B.java'), 'class B {}\n');
    expect(gitTree(repo.dir, repo.commit)).toEqual(['src/A.java', 'src/Bad.java']);
  });

  it('一次读出几个文件：提交里没有的、内容不是 UTF-8 的都是 null，不按替换字符解析成别的内容', () => {
    const blobs = gitBlobs(repo.dir, repo.commit, ['src/A.java', 'src/Bad.java', 'src/nope.java']);
    expect(blobs).toEqual(
      new Map([
        ['src/A.java', 'class A {}\n'],
        ['src/Bad.java', null],
        ['src/nope.java', null],
      ]),
    );
  });

  it('内容里的中文按字节算长度，读出来不被截断', () => {
    const chinese = gitRepo([['src/C.java', '// 说明\nclass C {}\n']]);
    try {
      expect(gitBlobs(chinese.dir, chinese.commit, ['src/C.java']).get('src/C.java')).toBe(
        '// 说明\nclass C {}\n',
      );
    } finally {
      rmSync(chinese.dir, { recursive: true, force: true });
    }
  });

  it('仓库里没有这个提交：文件树是 null，文件内容都读不到', () => {
    expect(gitTree(repo.dir, NO_COMMIT)).toBeNull();
    expect(gitBlobs(repo.dir, NO_COMMIT, ['src/A.java']).get('src/A.java')).toBeNull();
  });

  it('一次查多个路径，和逐个查的结果相同：文件、目录、不存在的路径、坏字节、BOM、空文件', () => {
    const mixed = gitRepo([
      ['src/A.java', '// 说明\r\nclass A {}\r\n'],
      ['src/Bad.java', BAD],
      ['src/Bom.java', '\u{FEFF}class Bom {}\n'],
      ['src/Empty.java', ''],
      ['src/带 空格.java', 'class S {}'],
    ]);
    try {
      const paths = [
        'src/A.java',
        'src',
        'src/nope.java',
        'src/Bad.java',
        'src/Bom.java',
        'src/Empty.java',
        'src/带 空格.java',
      ];
      const objects = gitObjects(mixed.dir, mixed.commit, paths);
      expect([...objects.keys()]).toEqual(paths);
      for (const path of paths)
        expect(objects.get(path)).toEqual(gitObject(mixed.dir, mixed.commit, path));
      expect(objects.get('src')).toEqual({ type: 'tree', content: null });
      expect(objects.get('src/nope.java')).toEqual({ type: null, content: null });
      expect(objects.get('src/Bad.java')?.content).toBe('cl\u{FFFD}\u{FFFD}\n');
      expect(objects.get('src/Bom.java')?.content).toBe('\u{FEFF}class Bom {}\n');
      expect(objects.get('src/Empty.java')).toEqual({ type: 'blob', content: '' });
    } finally {
      rmSync(mixed.dir, { recursive: true, force: true });
    }
  });

  it('路径里有换行、回车、空字符的不一起查，也不影响别的路径；git 跑不成时一项都不给', () => {
    const objects = gitObjects(repo.dir, repo.commit, ['a\nb', 'a\r', 'a\0b', 'src/A.java']);
    expect([...objects.keys()]).toEqual(['src/A.java']);
    expect(gitObjects(join(repo.dir, 'nope'), repo.commit, ['src/A.java']).size).toBe(0);
  });

  it('工作区现在在哪个提交上：就是 HEAD 指向的那个提交', () => {
    expect(headOf(repo.dir)).toBe(repo.commit);
  });
});

describe('取不到 HEAD 时不抛错', () => {
  it('目录不是 git 仓库、目录不存在时 headOf 返回 null', () => {
    const plain = mkdtempSync(join(tmpdir(), 'refs-lock-plain-'));
    try {
      expect(headOf(plain)).toBeNull();
      expect(headOf(join(plain, 'nope'))).toBeNull();
    } finally {
      rmSync(plain, { recursive: true, force: true });
    }
  });
});

describe('git 调用的参数', () => {
  it('读钉住提交、看仓库状态的调用都带 --no-optional-locks，位置在 -C 前面：只读的调用不去写仓库的 index.lock', () => {
    const repo = gitRepo([['src/A.java', 'class A {}\n']]);
    // 让 git 自己记录每次启动时收到的参数，不依赖 shell 或 PATH 里的假 git。
    const log = join(repo.dir, '.git', 'trace.jsonl');
    vi.stubEnv('GIT_TRACE2_EVENT', log);
    try {
      repoRootOf(repo.dir);
      headOf(repo.dir);
      pinnedState(repo.dir);
      gitType(repo.dir, repo.commit, 'src/A.java');
      gitTree(repo.dir, repo.commit);
      gitShow(repo.dir, repo.commit, 'src/A.java');
      gitBlobs(repo.dir, repo.commit, ['src/A.java']);
      gitObjects(repo.dir, repo.commit, ['src/A.java']);

      const calls = readFileSync(log, 'utf8')
        .trimEnd()
        .split('\n')
        .flatMap((line) => {
          const entry: unknown = JSON.parse(line);
          if (typeof entry !== 'object' || entry === null || !('event' in entry))
            throw new Error(`git 事件格式不对：${line}`);
          if (entry.event !== 'start') return [];
          if (!('argv' in entry) || !Array.isArray(entry.argv))
            throw new Error(`git 启动时没有记录参数：${line}`);
          return [entry.argv.slice(1)];
        });
      // 八个函数，pinnedState 调两次（rev-parse 和 status），一共九次。
      const prefix = ['--no-optional-locks', '-C', repo.dir];
      expect(calls).toEqual([
        [...prefix, 'rev-parse', '--show-toplevel'],
        [...prefix, 'rev-parse', 'HEAD'],
        [...prefix, 'rev-parse', 'HEAD'],
        [...prefix, 'status', '--porcelain', '--untracked-files=no'],
        [...prefix, 'cat-file', '-t', `${repo.commit}:src/A.java`],
        [...prefix, 'ls-tree', '-r', '--name-only', repo.commit],
        [...prefix, 'show', `${repo.commit}:src/A.java`],
        [...prefix, 'cat-file', '--batch'],
        [...prefix, 'cat-file', '--batch'],
      ]);
    } finally {
      vi.unstubAllEnvs();
      rmSync(repo.dir, { recursive: true, force: true });
    }
  });
});

// 这一条要读工作区里原版仓库在钉住提交上的内容；没有 clone 上游仓库的机器上跳过。
describe.skipIf(!existsSync(upstream))('嵌套仓库的 git 调用用干净环境', () => {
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

describe('contentHash', () => {
  it('换行统一成 LF 后算 sha256：CRLF 版本和 LF 版本的哈希相同，内容改了一个字符就不同', () => {
    // 索引里按 LF 内容记的哈希，和钉住提交里 CRLF 版本的内容算出来的一样。
    expect(contentHash('class X {\r\n  int f;\r\n}\r\n')).toBe(
      contentHash('class X {\n  int f;\n}\n'),
    );
    // 算法钉死：是 LF 内容的 sha256，十六进制小写。
    expect(contentHash('class X {\n  int f;\n}\n')).toBe(
      '2e8a71ae4d52a6e7fd0b106b93fc1e84591991a2465d4431b3f2755d81667acf',
    );
    // 内容真的改了一个字符才算对不上。
    expect(contentHash('class X {\r\n  int g;\r\n}\r\n')).not.toBe(
      contentHash('class X {\n  int f;\n}\n'),
    );
  });
});
