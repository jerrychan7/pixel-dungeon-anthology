// generate 与 status 的实现。generate 读钉住提交的 git 树和索引，写清单；status 读清单，接上我方源码与测试文件头的声明，写覆盖率。
// 写出去的对象就是 types.ts 里的 Ledger 与 CoverageFile：构造它们的代码都按这两个类型标注了类型，
// 实现里改了字段而类型没跟着改，pnpm run typecheck 会在构造的地方报出来，所以写文件之前不再另外校验。
// 参数解析在 scripts/porting.ts。打印都经过传进来的函数，--json 时才好把汇总挪到 stderr。
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { loadLock, locateRepo } from '../refs/lock.ts';
import { repoRelOf } from '../refs/paths.ts';
import { listSource } from '../refs/scan.ts';
import { buildLedger } from './build.ts';
import { crossCheckOf } from './crosscheck-input.ts';
import { crossCheckLines } from './crosscheck.ts';
import { renderCoverageMd, statusLines } from './coverage-report.ts';
import { excludeIds, loadExcludes } from './exclude.ts';
import { headerOf, type ClaimLine, type Header } from './headers.ts';
import {
  COVERAGE_JSON,
  COVERAGE_MD,
  LEDGER_JSON,
  LEDGER_MD,
  loadLedger,
  outputDir,
} from './load.ts';
import { ledgerSummaryLines, renderLedgerMd } from './report.ts';
import { createLookup, includesRef, type Lookup } from './resolve.ts';
import { noFiles, scopedLedger, type Game } from './selection.ts';
import { computeCoverage, type Hit } from './status.ts';
import type { CoverageFile, Issue, Ledger, RepoCommit } from './types.ts';
import { lockProblems, gameRepos } from './upstream.ts';

export type Write = (line: string) => void;

/** empty 表示范围没有命中。--all 时，只有全部变体都没命中才因此退出 1。 */
interface ReportResult {
  readonly code: number;
  readonly empty?: boolean;
}

export async function runGenerate(
  repoRoot: string,
  log: Write,
  game: Game = 'original',
  scope?: string,
): Promise<ReportResult> {
  const lock = loadLock(repoRoot);
  // upstream.lock.json 是手写的外部数据：只在这条命令的开始核对一次，别的命令不重复核对。
  // 排在 loadLock 后面：文件读不了时还是 loadLock 那句报错。有问题就不往下走，也不写清单。
  const lockErrors = lockProblems(repoRoot);
  if (lockErrors.length > 0) {
    for (const problem of lockErrors) log(`错误：${problem}`);
    log('upstream.lock.json 有上面这些问题，没有生成清单。');
    return { code: 1 };
  }
  const pins = gameRepos(lock, repoRoot, game);
  const first = pins[0];
  if (!first) {
    log(`upstream.lock.json 里没有 ${game} 的仓库，没有东西可以盘点。`);
    return { code: 1 };
  }
  const build = await buildLedger(
    pins,
    locateRepo(repoRoot, first.repo).indexRoot,
    repoRoot,
    scope,
  ).catch((error: unknown) => {
    log(`建不了清单：${errorText(error)}`);
    return null;
  });
  if (build === null) return { code: 1 };
  // 这里交出去写盘的清单是 Ledger 类型：buildLedger 的返回类型、repoOf 与 javaFileOf 里构造它的地方都标了类型（见 build.ts、ledger.ts）。
  const ledger: Ledger = build.ledger;
  // 汇总与问题照样逐条打印；有问题时不写清单，上一次生成的两个文件原样留着，退出码是 1。
  for (const line of ledgerSummaryLines(ledger, build.problems)) log(line);
  if (build.problems.length > 0) {
    log('清单有上面这些问题，没有生成清单。');
    return { code: 1 };
  }
  if (!ledger.repos.some((repo) => repo.java.length > 0)) {
    log(noFiles(scope));
    return { code: 1, empty: scope !== undefined };
  }
  if (scope !== undefined) {
    log(`只预览 --scope ${scope}，没有写入清单。`);
    return { code: 0 };
  }
  const out = join(repoRoot, outputDir(game));
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, LEDGER_JSON), `${JSON.stringify(ledger, null, 2)}\n`);
  writeFileSync(join(out, LEDGER_MD), renderLedgerMd(ledger));
  log(`已写入 ${outputDir(game)}/${LEDGER_JSON} 与 ${outputDir(game)}/${LEDGER_MD}。`);
  return { code: 0 };
}

/** 写覆盖率文件并在终端打印汇总；返回退出码和写下去的内容，调用方决定要不要把汇总另打成 JSON。 */
// 互查要开索引、读钉住提交里的文件内容，所以是异步的：已移植或已验证的条目都要被调研文档指到，
// 算不了互查时问题记进错误，退出码是 1。汇总打印完以后再打印互查的那一段。
export async function runStatus(
  repoRoot: string,
  log: Write,
  game: Game = 'original',
  scope?: string,
  headers = new Map<string, Header>(),
): Promise<ReportResult & { readonly coverage: CoverageFile | null }> {
  const errors: string[] = [];
  const full = loadLedger(repoRoot, errors, game);
  if (full === null) {
    for (const error of errors) log(`错误：${error}`);
    return { code: 1, coverage: null };
  }
  const ledger = scopedLedger(full, scope);
  if (!ledger.repos.some((repo) => repo.java.length > 0)) {
    log(noFiles(scope));
    return { code: 1, coverage: null, empty: scope !== undefined };
  }
  const exclusion = excludeIds(ledger, loadExcludes(repoRoot, game, errors), game, scope);
  errors.push(...exclusion.errors);
  const collected = collectClaims(repoRoot, full, game, scope, headers);
  errors.push(...collected.errors);
  // 互查只看状态是已移植或已验证的条目，所以先算出每个条目的状态。
  const computed = computeCoverage(ledger, collected.hits, exclusion.ids);
  const check = await crossCheckOf(repoRoot, ledger, computed.items);
  errors.push(...check.errors);
  // 这里标了 CoverageFile：多写、少写一个字段，typecheck 都会报在这一段上。
  const coverage: CoverageFile = {
    ...computed,
    unresolved: collected.unresolved,
    ignored: collected.ignored,
    testOnly: collected.testOnly,
    errors,
    repos: ledger.repos.map((repo): RepoCommit => ({ repo: repo.repo, commit: repo.commit })),
  };
  for (const line of statusLines(coverage)) log(line);
  if (scope === undefined) {
    const out = join(repoRoot, outputDir(game));
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, COVERAGE_JSON), `${JSON.stringify(coverage, null, 2)}\n`);
    writeFileSync(join(out, COVERAGE_MD), renderCoverageMd(coverage, ledger, check));
    log(`已写入 ${outputDir(game)}/${COVERAGE_JSON} 与 ${outputDir(game)}/${COVERAGE_MD}。`);
  } else log(`只统计 --scope ${scope}，没有写入进度。`);
  for (const line of crossCheckLines(check)) log(line);
  // 互查发现的问题已经推进了 errors；没有被调研文档指到的条目在这里算。
  const bad =
    errors.length +
    coverage.unresolved.length +
    coverage.conflicts.length +
    coverage.testOnly.length +
    check.unpointed.length;
  return { code: bad === 0 ? 0 : 1, coverage };
}

interface Collected {
  readonly hits: Hit[];
  readonly unresolved: Issue[];
  readonly ignored: Issue[];
  readonly testOnly: Issue[];
  readonly errors: string[];
}

/** 我方 src 下每个源文件与测试文件的文件头声明，接到清单条目上。 */
function collectClaims(
  repoRoot: string,
  ledger: Ledger,
  game: Game,
  scope: string | undefined,
  headers: Map<string, Header>,
): Collected {
  const lookup = createLookup(ledger);
  const collected: Collected = {
    hits: [],
    unresolved: [],
    ignored: [],
    testOnly: [],
    errors: [],
  };
  for (const fileAbs of listSource(repoRoot)) {
    const sourceRel = repoRelOf(repoRoot, fileAbs);
    let header = headers.get(fileAbs);
    try {
      if (!header) {
        header = headerOf(basename(fileAbs), readFileSync(fileAbs, 'utf8'));
        headers.set(fileAbs, header);
      }
    } catch (error) {
      collected.errors.push(`读不了 ${sourceRel}：${errorText(error)}`);
      continue;
    }
    if (header.diagnostics > 0) {
      collected.errors.push(
        `解析失败，文件头的声明不采信：${sourceRel}（${header.diagnostics} 个诊断）`,
      );
      continue;
    }
    const included = (ref: ClaimLine['refs'][number]) =>
      includesRef(ref, sourceRel, lookup, game, scope);
    const legacy = game === 'original' && scope === undefined;
    for (const claim of header.claims) {
      const refs = claim.refs.filter(included);
      if (refs.length > 0 || (legacy && claim.refs.length === 0))
        claimHits({ ...claim, refs }, sourceRel, lookup, collected);
    }
    for (const skipped of header.skipped) {
      if (!(skipped.refs.length === 0 ? legacy : skipped.refs.some(included))) continue;
      collected.ignored.push({
        file: sourceRel,
        line: skipped.line,
        col: skipped.col,
        message: `${skipped.reason}，没有采信`,
      });
    }
  }
  // 两份声明对不对得上要看全部文件：某个条目有没有源文件的「对应」，要把源文件都读完才知道。
  collected.testOnly.push(...testOnlyIssues(collected.hits));
  return collected;
}

/**
 * 只有测试文件的「覆盖：」声明接到、没有任何源文件的「对应」声明接到的条目，每个声明它的位置记一条。
 * 只凭「覆盖：」条目就算已验证，源文件漏了同一个方法或字段时数字上看不出来，所以要在这里报出来。
 * 反过来不记：源文件声明了、测试没声明，是已移植、还没有验证的正常状态。
 */
function testOnlyIssues(hits: readonly Hit[]): Issue[] {
  const ported = new Set(hits.filter((hit) => hit.source.marker === '对应').map((hit) => hit.id));
  return hits
    .filter((hit) => hit.source.marker === '覆盖' && !ported.has(hit.id))
    .map((hit) => ({
      file: hit.source.file,
      line: hit.source.line,
      col: hit.source.col,
      message: `条目 ${hit.id} 只有测试的「覆盖：」声明，没有任何源文件的「对应」声明。在对应源文件开头的「对应」里补上它，或去掉测试里的这条。`,
    }));
}

function claimHits(
  claim: ClaimLine,
  sourceRel: string,
  lookup: Lookup,
  collected: Collected,
): void {
  if (claim.stray)
    collected.unresolved.push({
      file: sourceRel,
      line: claim.line,
      col: claim.col,
      message: '「含 a()、b()」或「第 N 行」前面要紧挨着一个 Java 引用',
    });
  for (const ref of claim.refs) {
    const at = { file: sourceRel, line: claim.line, col: ref.col };
    const place = lookup.locate(ref, sourceRel);
    if (place.kind !== 'found') {
      collected.unresolved.push({
        ...at,
        message:
          place.kind === 'ambiguous'
            ? `同名的文件不止一个，要写带包的路径：${place.path}`
            : `清单里没有这个文件：${place.path}`,
      });
      continue;
    }
    const selection = lookup.select(place.located.file, ref);
    for (const item of selection.items)
      collected.hits.push({
        id: item.id,
        source: { ...at, marker: claim.marker },
      });
    for (const message of selection.errors) collected.unresolved.push({ ...at, message });
  }
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
