// 用 CodeGraph 的索引核对 Java 符号：索引里的名字与行段来自语法树解析。
// 打开索引时顺带增量同步，调用方要保证工作区已经在钉住提交上。
import { createRequire } from 'node:module';
import type { CodeGraph as CodeGraphInstance } from '@colbymchenry/codegraph';

// 包是 CommonJS 的，ESM 的具名导入拿不到，用 createRequire 取。
const require = createRequire(import.meta.url);
// require 的返回值是 any，这里只取需要的两个成员；库是 CommonJS，具名导入在 ESM 里取不到。
// oxlint-disable-next-line typescript/no-unsafe-type-assertion
const { CodeGraph } = require('@colbymchenry/codegraph') as {
  CodeGraph: {
    isInitialized(projectRoot: string): boolean;
    open(
      projectRoot: string,
      options?: { sync?: boolean; readOnly?: boolean },
    ): Promise<CodeGraphInstance>;
  };
};

// 只有这些种类的节点算「符号」，局部变量、参数、导入不算。
const SYMBOL_KINDS = new Set([
  'class',
  'interface',
  'method',
  'function',
  'field',
  'constant',
  'enum',
  'enum_member',
  'type_alias',
  'namespace',
]);

export interface SymbolRange {
  readonly startLine: number;
  readonly endLine: number;
}

export type SymbolMap = Map<string, SymbolRange[]>;

export interface SymbolIndex {
  /** 文件在索引里查到的符号；文件不在索引里时返回 undefined。 */
  symbolsIn(relativePath: string): SymbolMap | undefined;
  close(): void;
}

export async function openSymbolIndex(indexRoot: string): Promise<SymbolIndex> {
  if (!CodeGraph.isInitialized(indexRoot)) throw new Error('没有 .codegraph 索引');
  const graph = await CodeGraph.open(indexRoot, { sync: true });
  return {
    symbolsIn(relativePath: string): SymbolMap | undefined {
      const nodes = graph.getNodesInFile(relativePath);
      if (nodes.length === 0) return undefined;
      const map: SymbolMap = new Map();
      for (const node of nodes) {
        if (!SYMBOL_KINDS.has(node.kind)) continue;
        const list = map.get(node.name) ?? [];
        list.push({ startLine: node.startLine, endLine: node.endLine });
        map.set(node.name, list);
      }
      return map;
    },
    close(): void {
      graph.close();
    },
  };
}
