// 上游仓库的钉住信息和 git 查询。对应 docs/conventions/references.md 的「钉住的第三方源码」。
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface PinnedEntry {
  readonly commit: string;
}

export type PinnedState =
  | { readonly kind: 'ok'; readonly head: string; readonly dirtyTracked: boolean }
  | { readonly kind: 'error'; readonly message: string }
  | { readonly kind: 'missing' };

const MAX_BUFFER = 64 * 1024 * 1024;

export function loadLock(repoRoot: string): Map<string, PinnedEntry> {
  const file = join(repoRoot, 'upstream.lock.json');
  let raw: string;
  try {
    raw = readFileSync(file, 'utf8');
  } catch (error) {
    throw new Error(
      `读不了 upstream.lock.json：${error instanceof Error ? error.message : String(error)}`,
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new Error(
      `upstream.lock.json 不是合法的 JSON：${error instanceof Error ? error.message : String(error)}`,
    );
  }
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

/** 仓库存在但 git 读取失败时返回 error，不能当成「仓库不存在」放行。 */
export function pinnedState(repoPath: string): PinnedState {
  if (!existsSync(join(repoPath, '.git'))) return { kind: 'missing' };
  try {
    const head = gitText(repoPath, ['rev-parse', 'HEAD']);
    const status = gitText(repoPath, ['status', '--porcelain', '--untracked-files=no']);
    return { kind: 'ok', head, dirtyTracked: status.length > 0 };
  } catch (error) {
    return { kind: 'error', message: gitFailure(error) };
  }
}

function gitText(repoPath: string, args: readonly string[]): string {
  return execFileSync('git', ['-C', repoPath, ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

function gitFailure(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'stderr' in error) {
    const stderr = error.stderr;
    if (typeof stderr === 'string' && stderr.trim().length > 0) return stderr.trim();
    if (stderr instanceof Uint8Array) {
      const text = new TextDecoder().decode(stderr).trim();
      if (text.length > 0) return text;
    }
  }
  return error instanceof Error ? error.message : String(error);
}

/** 钉住提交里某个路径的对象类型：blob（文件）、tree（目录）或 null（不存在）。 */
export function gitType(repoPath: string, commit: string, filePath: string): string | null {
  try {
    return execFileSync('git', ['-C', repoPath, 'cat-file', '-t', `${commit}:${filePath}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

/** 钉住提交里全部文件（含子目录）的路径；读不到时返回 null。 */
export function gitTree(repoPath: string, commit: string): string[] | null {
  try {
    const output = execFileSync('git', ['-C', repoPath, 'ls-tree', '-r', '--name-only', commit], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      maxBuffer: MAX_BUFFER,
    });
    return output.split('\n').filter((line) => line.length > 0);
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
