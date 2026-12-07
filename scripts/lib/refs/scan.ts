// 检查范围：docs/ 下全部 md、仓库根级 md、src/ 下全部 ts 与 tsx。
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP_DIRS = new Set(['node_modules', 'dist', 'coverage', '.git', '.codegraph', 'pd.ignore']);

export function listMarkdown(repoRoot: string): string[] {
  const files: string[] = [];
  for (const name of readdirSync(repoRoot)) {
    const path = join(repoRoot, name);
    if (name.endsWith('.md') && isFile(path)) files.push(path);
  }
  walk(join(repoRoot, 'docs'), (path) => path.endsWith('.md'), files);
  return files;
}

export function listSource(repoRoot: string): string[] {
  const files: string[] = [];
  walk(join(repoRoot, 'src'), (path) => path.endsWith('.ts') || path.endsWith('.tsx'), files);
  return files;
}

function walk(dir: string, match: (path: string) => boolean, files: string[]): void {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) walk(path, match, files);
      continue;
    }
    if (entry.isFile() && match(path)) files.push(path);
  }
}

function isFile(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}
