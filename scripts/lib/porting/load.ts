// 读 porting.ignore/ 下生成好的 ledger.json 与 coverage.json：核对形状，核对提交，收窄成有类型的值。
// status 与三条查询子命令走这里。形状只在最上面几层核对（shape.ts）：这两个文件是工具自己写出来的，
// 只用来重新生成，深处的字段靠写文件那一头的类型检查保证，数据结构见 types.ts。
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadLock } from '../refs/lock.ts';
import { readJson } from './json.ts';
import { shortCommit } from './report.ts';
import { isCoverageFile, isLedger, coverageShapeErrors, ledgerShapeErrors } from './shape.ts';
import type { CoverageFile, Ledger } from './types.ts';
import { originalRepos, type RepoPin } from './upstream.ts';

/** 生成物所在的目录，在仓库根，不进版本库。 */
export const OUTPUT_DIR = 'porting.ignore';
export const LEDGER_JSON = 'ledger.json';
export const LEDGER_MD = 'ledger.md';
export const COVERAGE_JSON = 'coverage.json';
export const COVERAGE_MD = 'coverage.md';
/** 文件形状不对时，在终端最多列这么多条，其余只报个数。 */
const MAX_REPORTED = 20;

/** 读清单并核对它与 upstream.lock.json 钉住的提交一致；有问题时把原因记进 errors，返回 null。 */
export function loadLedger(repoRoot: string, errors: string[]): Ledger | null {
  const raw = readGenerated(repoRoot, LEDGER_JSON, errors);
  if (raw === undefined) return null;
  // 交回去的就是读进来的那个对象，不另外重建一个只留已知字段的：show --json 输出的是文件里原有的内容。
  if (isLedger(raw)) return checkCommits(raw, originalRepos(loadLock(repoRoot), repoRoot), errors);
  errors.push(
    ...shapeErrors(LEDGER_JSON, ledgerShapeErrors(raw), '先重新跑 pnpm run porting generate'),
  );
  return null;
}

/** 读覆盖率文件。只核对形状；它和现在这份清单对不对得上，由用它的命令自己核对。 */
export function loadCoverage(repoRoot: string, errors: string[]): CoverageFile | null {
  const raw = readGenerated(repoRoot, COVERAGE_JSON, errors);
  if (raw === undefined) return null;
  if (isCoverageFile(raw)) return raw;
  errors.push(
    ...shapeErrors(COVERAGE_JSON, coverageShapeErrors(raw), '先重新跑 pnpm run porting status'),
  );
  return null;
}

/** 读 porting.ignore/ 下的一个 JSON 文件；文件缺了或不是 JSON 时记一条错误，返回 undefined。 */
function readGenerated(repoRoot: string, file: string, errors: string[]): unknown {
  const path = join(repoRoot, OUTPUT_DIR, file);
  if (!existsSync(path)) {
    errors.push(
      `没有 ${OUTPUT_DIR}/${file}，先跑 pnpm run porting ${file === LEDGER_JSON ? 'generate' : 'status'}。`,
    );
    return undefined;
  }
  try {
    return readJson(path);
  } catch (error) {
    errors.push(errorText(error));
    return undefined;
  }
}

/** 形状不对时记的错误：逐条列出，最后一句说该怎么做。 */
function shapeErrors(file: string, problems: readonly string[], redo: string): string[] {
  const lines = problems.slice(0, MAX_REPORTED).map((problem) => `${file} 的形状不对：${problem}`);
  if (problems.length > MAX_REPORTED) lines.push(`……共 ${problems.length} 条。`);
  lines.push(`${OUTPUT_DIR}/${file} 的形状不对，${redo}。`);
  return lines;
}

/** 清单里的提交要和 upstream.lock.json 钉住的一致；不一致时清单过期了，不能用。 */
function checkCommits(ledger: Ledger, pins: readonly RepoPin[], report: string[]): Ledger | null {
  const listed = new Map(ledger.repos.map((repo) => [repo.repo, repo.commit]));
  const regenerate = '清单过期了，重新跑 pnpm run porting generate。';
  for (const pin of pins) {
    const commit = listed.get(pin.repo);
    if (commit === undefined) report.push(`清单里没有 ${pin.repo}，${regenerate}`);
    else if (commit !== pin.commit)
      report.push(
        `清单里 ${pin.repo} 的提交（${shortCommit(commit)}）和 upstream.lock.json 钉住的（${shortCommit(pin.commit)}）不一样，${regenerate}`,
      );
  }
  for (const repo of ledger.repos)
    if (!pins.some((pin) => pin.repo === repo.repo))
      report.push(`清单里有 ${repo.repo}，upstream.lock.json 没有钉住它，${regenerate}`);
  return report.length === 0 ? ledger : null;
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
