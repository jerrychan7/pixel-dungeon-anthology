// 上游仓库的钉住信息和 git 查询。对应 docs/conventions/references.md 的「钉住的第三方源码」。
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface PinnedEntry {
  readonly commit: string;
}

export interface PinnedState {
  readonly head: string;
  readonly dirtyTracked: boolean;
}

const MAX_BUFFER = 64 * 1024 * 1024;

export function loadLock(repoRoot: string): Map<string, PinnedEntry> {
  const raw = readFileSync(join(repoRoot, 'upstream.lock.json'), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  if (!isObject(parsed)) throw new Error('upstream.lock.json 不是对象');
  const entries = new Map<string, PinnedEntry>();
  for (const [key, value] of Object.entries(parsed)) {
    if (!isObject(value)) continue;
    if ('commit' in value && typeof value.commit === 'string' && value.commit.length > 0)
      entries.set(key, { commit: value.commit });
  }
  return entries;
}

export function repoRootOf(cwd: string): string {
  return execFileSync('git', ['-C', cwd, 'rev-parse', '--show-toplevel'], {
    encoding: 'utf8',
  }).trim();
}

export function pinnedState(repoPath: string): PinnedState | null {
  if (!existsSync(join(repoPath, '.git'))) return null;
  try {
    const head = execFileSync('git', ['-C', repoPath, 'rev-parse', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const status = execFileSync(
      'git',
      ['-C', repoPath, 'status', '--porcelain', '--untracked-files=no'],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    ).trim();
    return { head, dirtyTracked: status.length > 0 };
  } catch {
    return null;
  }
}

export function gitShow(repoPath: string, commit: string, filePath: string): string | null {
  try {
    return execFileSync('git', ['-C', repoPath, 'show', `${commit}:${filePath}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: MAX_BUFFER,
    });
  } catch {
    return null;
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
