// check-refs.ts 核对「CodeGraph 索引是不是按钉住提交的内容建的」这一段（javaHashState、reportHashProblem）：
// 用真实的索引，不给脚本开替身的口子。索引在临时目录里只建一次，布局照 pd.ignore/original/<仓库>/ 加共用的
// .codegraph；之后要改文件或改索引的用例各拷一份去改，不动那一份。仓库是真实的 git 仓库，钉在
// upstream.lock.json 里；脚本用子进程跑，不依赖工作区里的 pd.ignore/。
import { type SpawnSyncReturns, execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { performance } from 'node:perf_hooks';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';

const repoRoot = join(import.meta.dirname, '..', '..', '..');
const script = join(repoRoot, 'scripts', 'check-refs.ts');
// Windows 不能直接执行 .bin 里的脚本，用 Node 启动 CodeGraph 的命令行入口。
const codegraph = join(repoRoot, 'node_modules/@colbymchenry/codegraph/npm-shim.js');
/** 仓库键。原版仓库放在 pd.ignore/original/ 下，两个仓库共用这个目录的索引，文件在索引里的路径前面多出仓库目录名。 */
const REPO = 'original/game';
const ORIGINAL = 'pd.ignore/original';
const A = `${ORIGINAL}/game/src/A.java`;
const B = `${ORIGINAL}/game/src/B.java`;
/** 索引不存在时建索引的做法一句（index-problems.ts 的 rebuildIndexRemedy）。 */
const REBUILD = `按 README.md「目录」一节重建索引后再跑：cd ${ORIGINAL} && pnpm exec codegraph init --yes --local-only`;
/** 索引过期时同步索引的做法一句：已经建好的索引 codegraph init 不动，所以是 sync。 */
const SYNC = `先同步索引：${ORIGINAL} && pnpm exec codegraph sync`;
/** 索引打不开、或者没记内容哈希时删掉重建的做法一句（index-problems.ts 的 recreateIndexRemedy）。 */
const RECREATE = `按 README.md「目录」一节重建索引后再跑：先删掉 ${ORIGINAL}/.codegraph，再 cd ${ORIGINAL} && pnpm exec codegraph init --yes --local-only`;
/** 工作区在钉住的提交上时，「索引不是按钉住的提交建的」的做法句。 */
const STALE_REMEDY = `索引不是按钉住的提交建的，${SYNC}`;

const A_JAVA = [
  'package a;',
  '',
  'public class A {',
  '  public int x;',
  '',
  '  public int m() {',
  '    return x;',
  '  }',
  '}',
  '',
].join('\n');
/** 比建索引时多了一个方法。 */
const A_CHANGED = [
  'package a;',
  '',
  'public class A {',
  '  public int x;',
  '',
  '  public int m() {',
  '    return x;',
  '  }',
  '',
  '  public int added() {',
  '    return 1;',
  '  }',
  '}',
  '',
].join('\n');
const B_JAVA = [
  'package a;',
  '',
  'public class B {',
  '  public int m2() {',
  '    return 2;',
  '  }',
  '}',
  '',
].join('\n');

/** 索引建好以后的那一份：文件内容和索引一致，upstream.lock.json 钉在当前的提交上。各用例都从它拷出去改。 */
let base: string;
/** 各用例拷出来的副本，用例结束时删掉。 */
const copies: string[] = [];
/** beforeAll 建仓库和索引一共花了多少毫秒；只在设了 REFS_INDEX_TIMING 时打印。 */
let buildMs = 0;

beforeAll(() => {
  const started = performance.now();
  base = mkdtempSync(join(tmpdir(), 'refs-check-refs-index-'));
  // 脚本用 `git rev-parse --show-toplevel` 找仓库根，所以临时目录本身是一个 git 仓库。
  git(base, ['init', '-q']);
  const game = join(base, ORIGINAL, 'game');
  mkdirSync(join(game, 'src'), { recursive: true });
  writeFileSync(join(game, 'src', 'A.java'), A_JAVA);
  writeFileSync(join(game, 'src', 'B.java'), B_JAVA);
  git(game, ['init', '-q']);
  git(game, ['add', '-A']);
  git(game, ['commit', '-q', '-m', 'init']);
  buildIndex(join(base, ORIGINAL));
  writeLock(base, git(game, ['rev-parse', 'HEAD']));
  buildMs = Math.round(performance.now() - started);
}, 60_000);

afterEach(() => {
  for (const root of copies.splice(0)) rmSync(root, { recursive: true, force: true });
});

afterAll(() => {
  rmSync(base, { recursive: true, force: true });
  // 建索引花了多久平时不打印，设了 REFS_INDEX_TIMING 才打印。
  if (process.env.REFS_INDEX_TIMING !== undefined) console.info(`建索引 ${buildMs} 毫秒`);
});

/** 在 dir 下跑真实的 git，返回输出。提交人的名字和邮箱现给，不签名，不读全局配置。 */
function git(dir: string, args: readonly string[]): string {
  return execFileSync(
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
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
  ).trim();
}

/**
 * 在 indexRoot 下按 README「目录」一节的做法建 CodeGraph 索引。它跑不起来时让测试失败并说明原因：
 * 索引是仓库的 devDependency，装不上是环境没有准备好，不是可以跳过的检查。
 */
function buildIndex(indexRoot: string): void {
  if (!existsSync(codegraph))
    throw new Error(
      `找不到 ${codegraph}。它是仓库的 devDependency（@colbymchenry/codegraph）的命令，要先 pnpm install。`,
    );
  runCodegraph(indexRoot, ['init', '--yes', '--local-only']);
}

/** 跑 codegraph 的命令；失败时带着它的输出让测试失败。 */
function runCodegraph(indexRoot: string, args: readonly string[]): void {
  const result = spawnSync(process.execPath, [codegraph, ...args], {
    cwd: indexRoot,
    encoding: 'utf8',
  });
  const why =
    result.error === undefined
      ? `退出码 ${result.status}\n${result.stdout}\n${result.stderr}`.trim()
      : errorText(result.error);
  if (result.error !== undefined || result.status !== 0)
    throw new Error(`在 ${indexRoot} 下跑 codegraph ${args.join(' ')} 没有跑成：${why}`);
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function writeLock(root: string, commit: string): void {
  writeFileSync(
    join(root, 'upstream.lock.json'),
    `${JSON.stringify({ [REPO]: { commit } }, null, 2)}\n`,
  );
}

/** docs/n.md 里每条链接各占一行：第 index 条在第 index + 3 行、第 1 列，链接的文字就是序号，目标是指定的文件和片段。 */
function writeDoc(
  root: string,
  links: readonly (readonly [file: string, fragment: string])[],
): void {
  mkdirSync(join(root, 'docs'), { recursive: true });
  const lines = links.map(([file, fragment], index) => `[${index + 1}](/${file}#${fragment})`);
  writeFileSync(join(root, 'docs', 'n.md'), `# n\n\n${lines.join('\n')}\n`);
}

/** 从建好索引的那一份拷出一份给这个用例改。 */
function copyOf(): string {
  const root = mkdtempSync(join(tmpdir(), 'refs-check-refs-index-copy-'));
  cpSync(base, root, { recursive: true });
  copies.push(root);
  return root;
}

/** 在拷出来的仓库根目录跑脚本。要启动一个 Node 进程并加载 TypeScript 的解析器，大约一秒。 */
function run(root: string): SpawnSyncReturns<string> {
  return spawnSync(process.execPath, [script], { cwd: root, encoding: 'utf8' });
}

/** 输出里的问题各一行（位置、两个空格、说明、两个空格、箭头、引用的原文）：只留位置和说明。最后一行是汇总。 */
function issues(stdout: string): string[] {
  return stdout
    .split('\n')
    .filter((line) => line.includes('  ← '))
    .map((line) => line.slice(0, line.indexOf('  ← ')));
}

function summary(stdout: string): string {
  const lines = stdout.trimEnd().split('\n');
  return lines[lines.length - 1] ?? '';
}

/** A.java 改成建索引以后的样子并提交，upstream.lock.json 换成新的提交：索引于是不是按钉住的提交建的了。 */
function changeA(root: string): void {
  const game = join(root, ORIGINAL, 'game');
  writeFileSync(join(game, 'src', 'A.java'), A_CHANGED);
  git(game, ['commit', '-q', '-am', 'change']);
  writeLock(root, git(game, ['rev-parse', 'HEAD']));
}

/**
 * 让索引里查不到 A.java 的内容哈希。codegraph 1.6.7 把 files.content_hash 这一列建成 NOT NULL，写不进 NULL，
 * 所以删掉这个文件的记录：脚本走的也是「查不到内容哈希」那一条路，这个文件的符号节点还在。
 */
function forgetA(root: string): void {
  const db = new DatabaseSync(join(root, ORIGINAL, '.codegraph', 'codegraph.db'));
  try {
    db.prepare('DELETE FROM files WHERE path = ?').run('game/src/A.java');
  } finally {
    db.close();
  }
}

describe('索引与钉住提交的内容对不对得上（真实的 CodeGraph 索引）', () => {
  it('索引是按钉住提交的内容建的：带符号项的引用照常核对，不报哈希问题', () => {
    const root = copyOf();
    writeDoc(root, [
      [A, 'm'],
      [A, 'nope'],
      [B, 'm2'],
    ]);
    const checked = run(root);
    expect(checked.status).toBe(1);
    expect(issues(checked.stdout)).toEqual(['docs/n.md:4:1  找不到符号：nope']);
    expect(checked.stdout).not.toContain('重建索引');
    expect(summary(checked.stdout)).toBe(
      '检查了 1 份文档、0 份源码，共 3 条引用（跳过 0 条外链）：1 个错误，0 个警告。',
    );

    writeDoc(root, [
      [A, 'm'],
      [B, 'm2'],
    ]);
    const clean = run(root);
    expect(clean.status).toBe(0);
    expect(issues(clean.stdout)).toEqual([]);
    expect(summary(clean.stdout)).toBe(
      '检查了 1 份文档、0 份源码，共 2 条引用（跳过 0 条外链）：0 个错误，0 个警告。',
    );
  }, 60_000);

  it('建好索引以后文件改了并提交，钉住的提交换成新的（工作区在钉住的提交上）：原因只写哪些文件对不上，做法是同步索引，符号项不再核对；照提示里的命令同步以后恢复', () => {
    const root = copyOf();
    changeA(root);
    const pinned = git(join(root, ORIGINAL, 'game'), ['rev-parse', 'HEAD']);
    writeDoc(root, [
      [A, 'm'],
      [A, 'nope'],
      [B, 'm2'],
    ]);
    const stale = run(root);
    expect(stale.status).toBe(1);
    // 只报这一条：A.java 的符号项跳过了，所以 nope 没有报「找不到符号」；B.java 没有改动，照常核对。
    expect(issues(stale.stdout)).toEqual([
      `docs/n.md:3:1  索引与钉住提交不一致：${REPO} 的 src/A.java 索引里记的内容与钉住提交 ${pinned} 里的不一致。${STALE_REMEDY}`,
    ]);
    // 工作区在钉住的提交上：不提 HEAD，也不让人检出。
    expect(stale.stdout).not.toContain('工作区现在在');
    expect(stale.stdout).not.toContain('git checkout');
    expect(summary(stale.stdout)).toBe(
      '检查了 1 份文档、0 份源码，共 3 条引用（跳过 0 条外链）：1 个错误，0 个警告。',
    );

    // 照提示里的命令做：cd pd.ignore/original && pnpm exec codegraph sync。不删旧索引，跑完索引就按钉住的提交建了。
    runCodegraph(join(root, ORIGINAL), ['sync']);
    const synced = run(root);
    expect(synced.status).toBe(1);
    expect(issues(synced.stdout)).toEqual(['docs/n.md:4:1  找不到符号：nope']);
  }, 60_000);

  it('codegraph init 对已经建好的索引是空操作：索引过期时光跑它恢复不了，所以过期时的做法是 sync', () => {
    const root = copyOf();
    changeA(root);
    writeDoc(root, [
      [A, 'm'],
      [B, 'm2'],
    ]);
    const stale = run(root);
    expect(issues(stale.stdout)).toHaveLength(1);
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const afterInit = run(root);
    expect(issues(afterInit.stdout)).toHaveLength(1);
    rmSync(join(root, ORIGINAL, '.codegraph'), { recursive: true, force: true });
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const rebuilt = run(root);
    expect(rebuilt.status).toBe(0);
    expect(issues(rebuilt.stdout)).toEqual([]);
  }, 60_000);

  it('索引不是按钉住的提交建的、工作区又不在钉住的提交上：原因句末尾写工作区现在在哪个提交，做法先检出再同步索引；照做以后恢复', () => {
    const root = copyOf();
    changeA(root);
    const game = join(root, ORIGINAL, 'game');
    const pinned = git(game, ['rev-parse', 'HEAD']);
    // 索引是按旧的提交建的（内容是旧的），钉住的是新的提交：对不上。再把工作区挪回旧的提交，HEAD 就和钉住的提交不同了。
    const old = git(game, ['rev-parse', 'HEAD~1']);
    git(game, ['checkout', '-q', '--detach', old]);
    writeDoc(root, [
      [A, 'm'],
      [A, 'nope'],
    ]);
    const stale = run(root);
    expect(stale.status).toBe(1);
    expect(issues(stale.stdout)).toEqual([
      `docs/n.md:3:1  索引与钉住提交不一致：${REPO} 的 src/A.java 索引里记的内容与钉住提交 ${pinned} 里的不一致；工作区现在在 ${old.slice(0, 7)}。先到 pd.ignore/${REPO} 下执行 git checkout ${pinned}，再同步索引：${ORIGINAL} && pnpm exec codegraph sync`,
    ]);
    expect(stale.stdout).not.toContain('索引不是按钉住的提交建的，');

    // 照提示做：先检出到钉住的提交，再在索引目录下同步索引。
    git(game, ['checkout', '-q', pinned]);
    runCodegraph(join(root, ORIGINAL), ['sync']);
    const synced = run(root);
    expect(synced.status).toBe(1);
    expect(issues(synced.stdout)).toEqual(['docs/n.md:4:1  找不到符号：nope']);
  }, 60_000);

  it('索引里查不到这个文件的内容哈希：报无法核对，做法是删掉旧索引重建（sync 补不上哈希），符号项不再核对；照做法重建以后恢复', () => {
    const root = copyOf();
    forgetA(root);
    writeDoc(root, [
      [A, 'm'],
      [A, 'nope'],
      [B, 'm2'],
    ]);
    const result = run(root);
    expect(result.status).toBe(1);
    expect(issues(result.stdout)).toEqual([
      `docs/n.md:3:1  无法核对 ${REPO} 的 src/A.java：索引没有记录内容哈希，没法核对它是不是按钉住的提交建的。${RECREATE}`,
    ]);
    // 照做法做：先删掉 pd.ignore/original/.codegraph，再 cd pd.ignore/original && pnpm exec codegraph init --yes --local-only。
    rmSync(join(root, ORIGINAL, '.codegraph'), { recursive: true, force: true });
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const rebuilt = run(root);
    // 哈希能核对了：nope 作为找不到符号报出来。
    expect(rebuilt.status).toBe(1);
    expect(issues(rebuilt.stdout)).toEqual(['docs/n.md:4:1  找不到符号：nope']);
    expect(rebuilt.stdout).not.toContain('无法核对');
  }, 60_000);

  it('没有 .codegraph 目录：索引不存在，做法是建索引（init）；照做法做以后恢复', () => {
    const root = copyOf();
    writeDoc(root, [
      [A, 'm'],
      [B, 'm2'],
    ]);
    rmSync(join(root, ORIGINAL, '.codegraph'), { recursive: true, force: true });
    const missing = run(root);
    expect(missing.status).toBe(1);
    expect(missing.stdout).toContain(`错误：${ORIGINAL}：没有 .codegraph 索引。${REBUILD}`);

    // 照做法做：cd pd.ignore/original && pnpm exec codegraph init --yes --local-only。
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const built = run(root);
    expect(built.status).toBe(0);
    expect(issues(built.stdout)).toEqual([]);
  }, 60_000);

  it('.codegraph 目录在、里面没有 codegraph.db：原因是我们自己的一句话，不转述 codegraph 的原话；做法是建索引，照做法做以后恢复', () => {
    const root = copyOf();
    writeDoc(root, [
      [A, 'm'],
      [B, 'm2'],
    ]);
    rmSync(join(root, ORIGINAL, '.codegraph', 'codegraph.db'));
    const unbuilt = run(root);
    expect(unbuilt.status).toBe(1);
    // 索引目录写成相对仓库根的路径，和别的错误行一样。
    expect(unbuilt.stdout).toContain(
      `错误：${ORIGINAL} 的 .codegraph 目录里没有建好的索引（缺 codegraph.db）。${REBUILD}`,
    );
    expect(unbuilt.stdout).not.toContain('没有 .codegraph 索引');

    // 照做法做：cd pd.ignore/original && pnpm exec codegraph init --yes --local-only（目录在、库文件不在时它会建）。
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const built = run(root);
    expect(built.status).toBe(0);
    expect(issues(built.stdout)).toEqual([]);
  }, 60_000);

  it('codegraph.db 在、内容却是乱码：索引打不开，做法是删掉旧索引再重建；照做法做以后恢复', () => {
    const root = copyOf();
    writeDoc(root, [
      [A, 'm'],
      [B, 'm2'],
    ]);
    writeFileSync(join(root, ORIGINAL, '.codegraph', 'codegraph.db'), '这不是一个 SQLite 数据库');
    const broken = run(root);
    expect(broken.status).toBe(1);
    // 原因转述 codegraph 的原话，做法接在后面。
    const lines = broken.stdout
      .split('\n')
      .filter((line) => line.startsWith(`错误：${ORIGINAL}：`));
    expect(lines).toHaveLength(1);
    // codegraph 对这种情况也只说「没有 .codegraph 索引」：原因里写明目录和库文件都在，免得让人以为索引没建。
    expect(lines[0]).toBe(
      `错误：${ORIGINAL}：没有 .codegraph 索引（.codegraph 目录和 codegraph.db 都在）。${RECREATE}`,
    );

    // 照做法做：先删掉 pd.ignore/original/.codegraph，再 cd pd.ignore/original && pnpm exec codegraph init --yes --local-only。
    rmSync(join(root, ORIGINAL, '.codegraph'), { recursive: true, force: true });
    runCodegraph(join(root, ORIGINAL), ['init', '--yes', '--local-only']);
    const rebuilt = run(root);
    expect(rebuilt.status).toBe(0);
    expect(issues(rebuilt.stdout)).toEqual([]);
  }, 60_000);

  it('同一个文件被多条引用指到时，哈希问题只报一次', () => {
    const root = copyOf();
    changeA(root);
    writeDoc(root, [
      [A, 'm'],
      [A, 'm'],
      [A, 'm'],
    ]);
    const result = run(root);
    expect(result.status).toBe(1);
    expect(issues(result.stdout)).toEqual([
      `docs/n.md:3:1  索引与钉住提交不一致：${REPO} 的 src/A.java 索引里记的内容与钉住提交 ${git(join(root, ORIGINAL, 'game'), ['rev-parse', 'HEAD'])} 里的不一致。${STALE_REMEDY}`,
    ]);
    expect(summary(result.stdout)).toBe(
      '检查了 1 份文档、0 份源码，共 3 条引用（跳过 0 条外链）：1 个错误，0 个警告。',
    );
  }, 60_000);

  it('同一个索引里一个文件对不上、另一个文件对得上：只报对不上的那个，对得上的照常核对符号', () => {
    const root = copyOf();
    changeA(root);
    const pinned = git(join(root, ORIGINAL, 'game'), ['rev-parse', 'HEAD']);
    writeDoc(root, [
      [A, 'm'],
      [A, 'nope'],
      [B, 'm2'],
      [B, 'nope2'],
    ]);
    const result = run(root);
    expect(result.status).toBe(1);
    expect(issues(result.stdout)).toEqual([
      `docs/n.md:3:1  索引与钉住提交不一致：${REPO} 的 src/A.java 索引里记的内容与钉住提交 ${pinned} 里的不一致。${STALE_REMEDY}`,
      'docs/n.md:6:1  找不到符号：nope2',
    ]);
    expect(summary(result.stdout)).toBe(
      '检查了 1 份文档、0 份源码，共 4 条引用（跳过 0 条外链）：2 个错误，0 个警告。',
    );
  }, 60_000);
});
