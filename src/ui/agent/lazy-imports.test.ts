// 不用 AI 的玩家首屏不该下载命令执行和脚本沙箱：从游戏页入口沿着静态 import 走，走不到它们。
// 全新编写。

import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { expect, test } from 'vitest';

const src = resolve(import.meta.dirname, '../..');

function fileOf(from: string, specifier: string): string | null {
  let base: string;
  if (specifier.startsWith('.')) {
    base = join(dirname(from), specifier);
  } else {
    const alias = /^@(agent|ui|logic|platform|render|content|shared)(\/.*)?$/.exec(specifier);
    if (alias === null) {
      return null;
    }
    base = join(src, alias[1] ?? '', alias[2] ?? '');
  }
  const found = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(
    (path) => existsSync(path) && statSync(path).isFile(),
  );
  return found ?? null;
}

// 打包时留下的静态引用：import type 和动态 import() 不算。
const STATIC = /^(?:import|export)\s+(?!type\s)(?:[^'";]*?\sfrom\s+)?'([^']+)'/gm;

test('游戏页入口的静态引用里没有 AI 第一次调用才用的代码', () => {
  const seen = new Set<string>();
  const queue = [join(src, 'ui/main.tsx')];
  for (let file = queue.pop(); file !== undefined; file = queue.pop()) {
    if (seen.has(file) || !/\.tsx?$/.test(file)) {
      continue;
    }
    seen.add(file);
    for (const [, specifier] of readFileSync(file, 'utf8').matchAll(STATIC)) {
      const next = fileOf(file, specifier ?? '');
      if (next !== null) {
        queue.push(next);
      }
    }
  }
  const loaded = [...seen].map((file) => file.slice(src.length + 1));
  expect(loaded).toContain('ui/agent/bridge.ts');
  const lazy = [
    'agent/index.ts',
    'agent/execute.ts',
    'agent/format.ts',
    'agent/messages.ts',
    'agent/wiki-text.ts',
    'ui/agent/runtime.ts',
    'ui/agent/run.ts',
    'ui/agent/sandbox.ts',
    'ui/agent/sandbox-worker.ts',
    'ui/agent/read-wiki.ts',
  ];
  expect(lazy.filter((file) => loaded.includes(file))).toEqual([]);
});
