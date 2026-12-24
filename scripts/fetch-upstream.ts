// 按 upstream.lock.json 取回上游仓库钉住的那一个提交到 pd.ignore/，并建或同步 codegraph 索引。CI 用。新写的。
// 用法：node scripts/fetch-upstream.ts [项目根目录]
// 每个仓库只取钉住的提交，不取历史。要看历史的话按 README「目录」一节完整克隆。
// 目录里已经检出了钉住提交的仓库不再下载。停在别处的目录，只有本脚本取的（没有历史）或者还没有任何提交的
// 才删掉重取；别的目录可能是手工克隆的，报错，不动它。

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { gitEnv, headOf, loadLock, locateRepo } from './lib/refs/lock.ts';

const root = resolve(process.argv[2] ?? join(import.meta.dirname, '..'));
const codegraph = join(import.meta.dirname, '../node_modules/.bin/codegraph');

const git = (directory: string, ...args: string[]): void => {
  execFileSync('git', ['-C', directory, ...args], { env: gitEnv(), stdio: 'inherit' });
};

const locked: unknown = JSON.parse(readFileSync(join(root, 'upstream.lock.json'), 'utf8'));

function urlOf(key: string): string {
  const entry = isObject(locked) ? locked[key] : undefined;
  if (!isObject(entry) || typeof entry['url'] !== 'string') {
    throw new Error(`upstream.lock.json 的 ${key} 没有写 url。`);
  }
  return entry['url'];
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

/** 能不能整个删掉重取。没有 .git 时不能查 git：会查到外层的本项目。 */
function replaceable(directory: string): boolean {
  if (!existsSync(join(directory, '.git'))) return false;
  return existsSync(join(directory, '.git/shallow')) || headOf(directory) === null;
}

const indexRoots = new Set<string>();
for (const [key, { commit }] of loadLock(root)) {
  const { repoPath, indexRoot } = locateRepo(root, key);
  indexRoots.add(indexRoot);
  // 要先看 .git 在不在：目录在而不是仓库时，git 会查到外层的本项目。
  if (existsSync(join(repoPath, '.git')) && headOf(repoPath) === commit) {
    console.log(`${key} 已经在 ${commit}。`);
    continue;
  }
  console.log(`取回 ${key} 的 ${commit}。`);
  if (existsSync(repoPath) && !replaceable(repoPath)) {
    throw new Error(`${repoPath} 不在钉住的提交上，又不是本脚本取的，自己处理掉再运行。`);
  }
  rmSync(repoPath, { recursive: true, force: true });
  execFileSync('git', ['init', '--quiet', repoPath], { env: gitEnv(), stdio: 'inherit' });
  git(repoPath, 'fetch', '--quiet', '--depth', '1', '--no-tags', urlOf(key), commit);
  git(repoPath, 'checkout', '--quiet', '--detach', 'FETCH_HEAD');
}

for (const indexRoot of indexRoots) {
  const built = existsSync(join(indexRoot, '.codegraph', 'codegraph.db'));
  console.log(`${built ? '同步' : '建立'}索引：${indexRoot}`);
  const args = built ? ['sync'] : ['init', '--yes', '--local-only'];
  execFileSync(codegraph, args, { cwd: indexRoot, env: gitEnv(), stdio: 'inherit' });
}
