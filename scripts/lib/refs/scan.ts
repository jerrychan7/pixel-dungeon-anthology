// 检查范围：docs/ 下全部 md、仓库根级 md、src/ 下全部 ts 与 tsx。
import { readdirSync, realpathSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.git', '.codegraph', 'pd.ignore']);

export function listMarkdown(repoRoot: string): string[] {
  const files: string[] = [];
  for (const name of readdirSync(repoRoot)) {
    const path = join(repoRoot, name);
    if (name.endsWith('.md') && isFile(path)) files.push(path);
  }
  walk(join(repoRoot, 'docs'), (path) => path.endsWith('.md'), files, new Set([realOf(repoRoot)]));
  return files;
}

export function listSource(repoRoot: string): string[] {
  const files: string[] = [];
  walk(
    join(repoRoot, 'src'),
    (path) => path.endsWith('.ts') || path.endsWith('.tsx'),
    files,
    new Set([realOf(repoRoot)]),
  );
  return files;
}

function walk(
  dir: string,
  match: (path: string) => boolean,
  files: string[],
  visited: Set<string | undefined>,
): void {
  const real = realOf(dir);
  if (real === undefined) return;
  // 目录符号链接成环时不要无限地走下去。
  if (visited.has(real)) return;
  visited.add(real);
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    let info;
    try {
      // 跟随符号链接；链接目标不存在时按普通目录项跳过。
      info = statSync(path);
    } catch {
      continue;
    }
    if (info.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path, match, files, visited);
      continue;
    }
    if (info.isFile() && match(path)) files.push(path);
  }
}

function realOf(path: string): string | undefined {
  try {
    return realpathSync(path);
  } catch {
    return undefined;
  }
}

function isFile(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}
