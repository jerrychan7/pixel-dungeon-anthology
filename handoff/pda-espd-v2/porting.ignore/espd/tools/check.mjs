// 在独立 Node 进程中按正式路径检查一份快照。没有临时目录、目录链接或共享写入。
import fs from 'node:fs';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import { basename, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { loadExcludes } from '../../../scripts/lib/porting/exclude.ts';
import { loadLock, locateRepo } from '../../../scripts/lib/refs/lock.ts';
import { buildIndex } from '../../../scripts/lib/refs/query.ts';
import { listJavaTrees, researchLinks, memberCoverageOf } from '../../../scripts/lib/refs/coverage.ts';
import { openMemberSource } from '../../../scripts/lib/refs/repo-members.ts';

const root = resolve(import.meta.dirname, '../../..');
const variant = 'espd';
const sha = data => createHash('sha256').update(data).digest('hex');

function input(path, suffix) {
  if (!path?.endsWith(suffix) || isAbsolute(path) || path.includes(':'))
    throw Error(`需要仓库内的 ${suffix} 相对路径：${path}`);
  const rel = relative(root, fs.realpathSync(resolve(root, path)));
  if (isAbsolute(rel) || rel.startsWith('..' + sep)) throw Error(`路径越界：${path}`);
  return fs.readFileSync(join(root, rel));
}

// check-refs 没有导出单稿检查函数。只替换启动语句，保留它的全部检查、诊断和资源释放。
async function loadCommands() {
  const entry = new URL('../../../scripts/check-refs.ts', import.meta.url);
  const porting = new URL('../../../scripts/lib/porting/query.ts', import.meta.url);
  const hooks = registerHooks({
    load(url, context, next) {
      if (url === porting.href) {
        // 本进程只执行同一根目录、同一变体、无 scope 的 show。避免每个目标都再解析一遍 5 MB 的清单。
        const text = fs.readFileSync(porting, 'utf8');
        const call = 'const full = loadLedger(root, issues, game);';
        if (!text.includes(call)) throw Error('show 加载清单的入口已变化，请核对后再运行');
        const source = 'let ledger;\n' + text.replace(call, 'const full = ledger ??= loadLedger(root, issues, game);');
        return { format: 'module-typescript', source, shortCircuit: true };
      }
      if (url !== entry.href) return next(url, context);
      const text = fs.readFileSync(entry, 'utf8').replaceAll('\r\n', '\n');
      const start = text.indexOf('try {\n  process.exitCode = await main();');
      const end = text.indexOf('async function checkAll(');
      if (start < 0 || end <= start) throw Error('check-refs 入口已变化，请核对后再运行');
      const source = text.slice(0, start) + 'export { runCheck };\n' + text.slice(end);
      return { format: 'module-typescript', source, shortCircuit: true };
    },
  });
  try {
    const { runCheck } = await import(entry.href);
    const { runQuery } = await import(porting.href);
    return { runCheck, runQuery };
  }
  finally { hooks.deregister(); }
}

async function checkDraft(runCheck, file, snapshot, data) {
  const { readFileSync, existsSync, statSync } = fs;
  // 仅本进程、仅该文件。其余目标（含相对路径、锚点）从真实仓库只读解析。
  fs.existsSync = path => path === file || existsSync(path);
  fs.statSync = (path, options) => statSync(path === file ? resolve(root, snapshot) : path, options);
  fs.readFileSync = (path, options) => path !== file ? readFileSync(path, options)
    : options === 'utf8' ? data.toString('utf8') : Buffer.from(data);
  syncBuiltinESMExports();
  try {
    const index = buildIndex(root, [file], []);
    const code = await runCheck(root, true, [], [file], []);
    return { index, code };
  } finally {
    Object.assign(fs, { readFileSync, existsSync, statSync });
    syncBuiltinESMExports();
  }
}

function show(runQuery, file) {
  let record;
  const code = runQuery('show', [file, '--variant', variant, '--json'], {
    repoRoot: () => root, out: text => { record = JSON.parse(text); }, err: console.error,
  });
  if (code || record?.file !== file || !record.parsed || !record.items.length)
    throw Error(`show 未准确命中可解析的文件：${file}`);
  return record.items;
}

async function main() {
  const [snapshot, list] = process.argv.slice(2);
  if (process.argv.length !== 4) throw Error('用法：node porting.ignore/espd/tools/check.mjs <快照.md> <目标.txt>');
  const data = input(snapshot, '.md');
  const targets = input(list, '.txt');
  const files = targets.toString('utf8').trim().split(/\r?\n/).map(s => s.trim());
  if (new Set(files).size !== files.length || files.some(f => !f.endsWith('.java')))
    throw Error('清单不能为空、重复或有空行；每行填写一个仓库内完整 Java 路径');
  const lock = loadLock(root);
  const commit = lock.get(variant)?.commit;
  const [tree] = listJavaTrees(root, lock, new Set([variant]));
  if (!commit || !tree?.fromPinnedTree) throw Error('读不到 ESPD 钉住提交的文件树');
  for (const file of files) if (!tree.files.includes(file)) throw Error(`不在 ESPD 范围：${file}`);
  const errors = [];
  const exclusions = loadExcludes(root, variant, errors);
  if (errors.length) throw Error(errors.join('\n'));
  console.log(`espd ${commit}\n${snapshot} sha256=${sha(data)}\n${list} sha256=${sha(targets)}`);
  const { runQuery, runCheck } = await loadCommands();
  const { index, code } = await checkDraft(runCheck, join(root, 'docs/research/espd', basename(snapshot)), snapshot, data);
  const links = researchLinks(index, [{ ...tree, files }]).get(variant);
  let failed = code !== 0;
  const source = await openMemberSource();
  try {
    // 同批只开一次索引、取一次源码，按文件分别计算，不能用总数抵消另一文件的差额。
    const lookup = await source.repo(locateRepo(root, variant), commit, files, files);
    if (lookup.total === null) throw Error(lookup.unavailable);
    for (const file of files) {
      const items = show(runQuery, file);
      const actual = lookup.membersOf(file);
      const total = lookup.memberCountOf(file);
      const ids = new Set(items.map(i => i.id));
      const same = total === items.length && ids.size === total && actual?.items.length === total
        && actual.items.every(i => ids.has(i.id));
      const fragments = links.has(file) ? new Map([[file, links.get(file)]]) : new Map();
      const skip = exclusions.filter(x => x.repo === variant && x.file === file);
      const members = memberCoverageOf({ ...lookup, files: [file], total },
        fragments, variant, skip.length ? new Map([[file, skip]]) : new Map());
      const missing = total - members.pointed - members.excluded;
      const unlinked = fragments.size === 0 && !skip.some(x => x.name === undefined);
      const ok = same && !unlinked && missing === 0 && !members.partial.length;
      console.log(`${ok ? 'PASS' : 'FAIL'} ${file} show=${items.length} coverage=${total} 一致=${same} 已指到=${members.pointed} 排除=${members.excluded} 未引用文件=${+unlinked} 未指到=${missing}`);
      if (!ok) {
        failed = true;
        for (const partial of members.partial)
          console.error(partial.missing.map(m => `${m.name}:L${m.startLine}-L${m.endLine}`).join(' '));
      }
    }
    if (lookup.total === null) throw Error(lookup.unavailable);
  } finally { source.close(); }
  console.log(`${failed ? 'FAIL' : 'PASS'} check=${code} targets=${files.length}`);
  return failed ? 1 : 0;
}

try { process.exitCode = await main(); }
catch (error) { console.error(error.message); process.exitCode = 2; }
