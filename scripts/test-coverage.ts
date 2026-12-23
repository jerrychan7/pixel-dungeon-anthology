// 跑 src 的全部测试并量 V8 块覆盖，把“已移植、没有覆盖声明”的成员分类。
// 用法：pnpm run untested [输出的 md 文件]。先要有 porting.ignore 下的 ledger.json 和 coverage.json。
import { globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { createVitest } from 'vitest/node';
import { classify, type Measured } from './lib/test-coverage/classify.ts';
import { readSource } from './lib/test-coverage/functions.ts';
import { decodeMappings } from './lib/test-coverage/positions.ts';
import { render, type Row } from './lib/test-coverage/report.ts';
import type { FileHits } from './lib/test-coverage/setup.ts';
import type { CoverageFile, Ledger } from './lib/porting/types.ts';

const output = resolve(process.argv[2] ?? 'porting.ignore/untested.md');
// 这几个 JSON 都是本仓库的脚本按同一份类型写出来的，这里不再逐层核对形状。
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const readJson = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf8')) as T;
const ledger = readJson<Ledger>('porting.ignore/ledger.json');
const coverage = readJson<CoverageFile>('porting.ignore/coverage.json');

const directory = mkdtempSync(join(tmpdir(), 'pd-coverage-'));
process.env['PD_COVERAGE_DIR'] = directory;
// 不用 startVitest：它跑完就关掉了服务器，下面还要用它重新转换源文件。
const vitest = await createVitest({ watch: false, reporters: ['dot'] });
await vitest.start(['src/']);
const project = vitest.projects[0];
if (project === undefined) {
  throw new Error('Vitest 没有建出任何项目。');
}
// 同一个源文件在各个测试进程里转换出的代码相同，按转换代码归并执行过的区间，再换算回源文件。
const merged = new Map<string, { file: string; code: string; painted: Uint8Array }>();
const results = globSync('*.json', { cwd: directory });
// 一份都没有说明量覆盖的 setupFiles 没有挂上，照样算下去会把全部方法报成没执行过。
if (results.length === 0) {
  throw new Error(
    '没有收到任何覆盖数据，检查 scripts/lib/test-projects.ts 有没有挂上 setupFiles。',
  );
}
for (const name of results)
  for (const entry of readJson<FileHits[]>(join(directory, name))) {
    const key = `${entry.file} ${entry.code}`;
    let found = merged.get(key);
    if (!found) {
      const code = readFileSync(join(directory, entry.code), 'utf8');
      found = { file: entry.file, code, painted: new Uint8Array(code.length) };
      merged.set(key, found);
    }
    for (const [start, end] of entry.ran) found.painted.fill(1, start, end);
  }

const mapped = new Map<string, Set<number>>();
const hit = new Map<string, Set<number>>();
for (const { file, code, painted } of merged.values()) {
  const transformed = await project.vite.environments.ssr.transformRequest(resolve(file));
  const offset = transformed ? code.indexOf(transformed.code) : -1;
  if (!transformed || offset < 0 || !transformed.map || !('mappings' in transformed.map))
    throw new Error(`${file} 执行的代码和 vite 转换结果对不上`);
  const all = mapped.get(file) ?? new Set<number>();
  const ran = hit.get(file) ?? new Set<number>();
  const source = readFileSync(file, 'utf8');
  for (const at of decodeMappings(transformed.map.mappings, transformed.code, source)) {
    all.add(at.source);
    if (painted[offset + at.generated] === 1) ran.add(at.source);
  }
  mapped.set(file, all);
  hit.set(file, ran);
}
await vitest.close();
rmSync(directory, { recursive: true, force: true });

const files = new Map<string, Measured>();
const fileOf = (path: string): Measured => {
  let file = files.get(path);
  if (!file) {
    const text = readFileSync(path, 'utf8');
    file = {
      ...readSource(path, text),
      path,
      text,
      mapped: [...(mapped.get(path) ?? [])].sort((a, b) => a - b),
      hit: hit.get(path) ?? new Set(),
    };
    files.set(path, file);
  }
  return file;
};

const items = new Map(
  ledger.repos.flatMap((repo) => repo.java.flatMap((java) => java.items)).map((i) => [i.id, i]),
);
const rows: Row[] = coverage.items
  .filter((entry) => entry.status === '已移植')
  .map((entry) => {
    const item = items.get(entry.id);
    if (!item) throw new Error(`清单里没有 ${entry.id}，先重新跑 porting status`);
    const paths = [...new Set((entry.sources ?? []).map((source) => source.file))];
    const verdict = classify(
      { kind: item.kind, name: item.name, owner: item.owner ?? item.name },
      paths.map(fileOf),
    );
    return {
      id: entry.id,
      path: verdict.functions[0]?.path ?? paths[0] ?? '',
      ...verdict,
    };
  });

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, render(rows));
writeFileSync(output.replace(/\.md$/, '.json'), JSON.stringify(rows));
const counts = Object.groupBy(rows, (row) => row.category);
for (const [category, list] of Object.entries(counts)) console.log(category, list.length);
console.log(`已写入 ${output}`);
