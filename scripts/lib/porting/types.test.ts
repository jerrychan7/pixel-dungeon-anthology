// types.ts（加上 scripts/lib/refs/members.ts 里条目的形状）是 ledger.json 与 coverage.json 唯一的数据结构说明：
// 这里用 TypeScript 7 的同步 API 把这两个文件解析成语法树，逐个核对每个类型声明、每个属性签名上面都有一句非空的 JSDoc，
// 包括类型字面量里嵌套的属性。
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Node } from 'typescript/ast';
import {
  getLeadingCommentRanges,
  isInterfaceDeclaration,
  isMethodSignatureDeclaration,
  isPropertySignatureDeclaration,
  isTypeAliasDeclaration,
} from 'typescript/ast';
import { API, ScriptKind } from 'typescript/sync';
import { describe, expect, it } from 'vitest';

/** 一处该有说明的地方：全名（如 TypeItem.owner）、在第几行、JSDoc 的正文。 */
interface Doc {
  readonly name: string;
  readonly line: number;
  readonly doc: string;
}

interface Collected {
  /** interface 与 type 别名。 */
  readonly types: Doc[];
  /** 属性签名与方法签名，含类型字面量里嵌套的。 */
  readonly properties: Doc[];
}

const FILE = join(import.meta.dirname, 'types.ts');
const MEMBERS = join(import.meta.dirname, '..', 'refs', 'members.ts');

/** JSDoc 的正文：去掉首尾的注释符号，每行开头的星号和空白也去掉。 */
function bodyOf(comment: string): string {
  return comment
    .slice(3, -2)
    .split('\n')
    .map((line) => line.trim().replace(/^\*(?:\s|$)/, ''))
    .join('\n')
    .trim();
}

/** 节点前面的 JSDoc 合起来的正文；只有普通注释（双斜杠的、或者单个星号的）时是空的。 */
function jsdocOf(node: Node, text: string): string {
  const ranges = getLeadingCommentRanges(text, node.getFullStart()) ?? [];
  return ranges
    .map((range) => text.slice(range.pos, range.end))
    .filter((comment) => comment.startsWith('/**'))
    .map(bodyOf)
    .join('\n')
    .trim();
}

/** 收下每个类型声明和每个属性签名，连同它的 JSDoc 正文。属性的全名从外层的类型名写起。 */
function collect(fileName: string, text: string): Collected {
  const api = new API();
  try {
    const lease = api.createSourceFile(fileName, text, { scriptKind: ScriptKind.TS });
    try {
      const sourceFile = lease.sourceFile;
      const types: Doc[] = [];
      const properties: Doc[] = [];
      const record = (node: Node, name: string, into: Doc[]): void => {
        into.push({
          name,
          line: sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile)).line + 1,
          doc: jsdocOf(node, text),
        });
      };
      const visit = (node: Node, path: string): void => {
        if (isInterfaceDeclaration(node) || isTypeAliasDeclaration(node)) {
          const name = node.name.text;
          record(node, name, types);
          node.forEachChild((child): void => {
            visit(child, name);
          });
          return;
        }
        if (isPropertySignatureDeclaration(node) || isMethodSignatureDeclaration(node)) {
          const name = `${path}.${node.name.getText(sourceFile)}`;
          record(node, name, properties);
          node.forEachChild((child): void => {
            visit(child, name);
          });
          return;
        }
        node.forEachChild((child): void => {
          visit(child, path);
        });
      };
      visit(sourceFile, '');
      return { types, properties };
    } finally {
      lease.dispose();
    }
  } finally {
    api.close();
  }
}

/** 说明是空的那些，写成「名字（第 N 行）」。 */
function undocumented(docs: readonly Doc[]): string[] {
  return docs.filter((doc) => doc.doc === '').map((doc) => `${doc.name}（第 ${doc.line} 行）`);
}

describe('types.ts 与 refs/members.ts：每个类型、每个属性都有一句非空的 JSDoc', () => {
  const here = collect(FILE, readFileSync(FILE, 'utf8'));
  const members = collect(MEMBERS, readFileSync(MEMBERS, 'utf8'));
  const types = [...here.types, ...members.types];
  const properties = [...here.properties, ...members.properties];

  it('每个 interface 与 type 别名上面都有说明', () => {
    expect(types.map((type) => type.name)).toEqual(
      expect.arrayContaining([
        'Ledger',
        'LedgerRepo',
        'LedgerItem',
        'TypeItem',
        'MethodItem',
        'AttributeKind',
        'AttributeItem',
        'ItemKind',
        'Coverage',
        'CoverageFile',
        'ItemStatus',
      ]),
    );
    expect(types.length).toBeGreaterThan(15);
    expect(undocumented(types)).toEqual([]);
  });

  it('每个属性都有说明，类型字面量里嵌套的属性也算', () => {
    expect(properties.map((property) => property.name)).toEqual(
      expect.arrayContaining([
        'TypeItem.owner',
        'TypeItem.declEndLine',
        'AttributeItem.owner',
        'ItemCoverage.kind',
        'Counts.attributes',
        'LedgerRepo.java',
        'Coverage.errors',
        'Coverage.testOnly',
        'CoverageFile.repos',
        'CoverageSummaryJson.counts.unresolved',
        'CoverageSummaryJson.counts.testOnly',
      ]),
    );
    expect(properties.length).toBeGreaterThan(80);
    expect(undocumented(properties)).toEqual([]);
  });
});

describe('核对本身', () => {
  it('能发现没写说明的、说明是空的、只有普通注释的，以及嵌套在属性类型里的属性', () => {
    const sample = [
      '/** 有说明。 */',
      'export interface A {',
      '  x: number;',
      '  /**   */',
      '  y: string;',
      '  // 只是普通注释',
      '  z: boolean;',
      '  /** 多行的说明，',
      '   * 这是第二行。 */',
      '  w: string;',
      '}',
      'export type B = { nested: number };',
      '/** 有说明。 */',
      'export type C = {',
      '  /** 外层的说明。 */',
      '  nested: {',
      '    deeper: number;',
      '  };',
      '};',
      'export type D = A | C;',
    ].join('\n');
    const found = collect('sample.ts', sample);
    expect(found.types.map((type) => type.name)).toEqual(['A', 'B', 'C', 'D']);
    expect(undocumented(found.types)).toEqual(['B（第 12 行）', 'D（第 20 行）']);
    expect(undocumented(found.properties)).toEqual([
      'A.x（第 3 行）',
      'A.y（第 5 行）',
      'A.z（第 7 行）',
      'B.nested（第 12 行）',
      'C.nested.deeper（第 17 行）',
    ]);
  });
});
