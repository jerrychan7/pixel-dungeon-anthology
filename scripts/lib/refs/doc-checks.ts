// 文档整篇的规则：docs/ 下每份文档恰好一个一级标题；docs/README.md 的索引表列出 docs/ 下的其余文档。
import { resolveLinkTarget } from './links.ts';
import { analyzeMarkdown, type LinkRef, type MdInfo } from './markdown.ts';

export interface DocProblem {
  readonly line: number;
  readonly col: number;
  readonly message: string;
}

const README_REL = 'docs/README.md';
const INDEX_HEADER = ['文件', '一句话'] as const;
const SEPARATOR = /^:?-+:?$/;

/** 一级标题恰好一个时不报；一个都没有时报在文件开头，多于一个时报在每一条多出来的标题所在行。 */
export function headingProblems(info: MdInfo): DocProblem[] {
  const headings = info.headings.filter((heading) => heading.level === 1);
  if (headings.length === 1) return [];
  if (headings.length === 0) return [{ line: 1, col: 1, message: '文档缺少一级标题' }];
  return headings.slice(1).map((heading) => ({
    line: heading.line,
    col: 1,
    message: `文档有多个一级标题：${heading.text}`,
  }));
}

interface Cell {
  readonly text: string;
  /** 在原行里的起止列，从 0 算；end 不含。 */
  readonly start: number;
  readonly end: number;
}

interface IndexRow {
  readonly line: number;
  readonly cells: readonly Cell[];
}

interface IndexTable {
  readonly headerLine: number;
  readonly rows: readonly IndexRow[];
}

/**
 * 检查 docs/README.md 的索引表：每行第一列的链接指向 docs/ 下的 .md 文档，
 * docsFiles 里的每份文档（相对仓库根的路径，不含 docs/README.md）在表里有一行。
 * 目标存在与否由链接核对负责，这里只看表格本身列了谁。
 */
export function indexProblems(readmeText: string, docsFiles: readonly string[]): DocProblem[] {
  const info = analyzeMarkdown(readmeText);
  const table = findIndexTable(info);
  const problems: DocProblem[] = [];
  const listed = new Set<string>();
  for (const row of table?.rows ?? []) checkRow(info, row, listed, problems);
  const line = table?.headerLine ?? 1;
  for (const rel of docsFiles)
    if (!listed.has(rel)) problems.push({ line, col: 1, message: `索引表缺少：${rel}` });
  return problems;
}

function checkRow(info: MdInfo, row: IndexRow, listed: Set<string>, problems: DocProblem[]): void {
  const first = row.cells[0];
  const links =
    first === undefined ? [] : info.links.filter((link) => inCell(link, row.line, first));
  if (links.length === 0) {
    problems.push({ line: row.line, col: 1, message: '索引表的这一行没有链接' });
    return;
  }
  for (const link of links) checkIndexLink(link, listed, problems);
}

function inCell(link: LinkRef, line: number, cell: Cell): boolean {
  if (link.line !== line) return false;
  const index = link.col - 1;
  return index >= cell.start && index < cell.end;
}

function checkIndexLink(link: LinkRef, listed: Set<string>, problems: DocProblem[]): void {
  const resolved = resolveLinkTarget(README_REL, link.target);
  const repoRel = resolved.repoRel;
  if (
    resolved.external ||
    repoRel === undefined ||
    !repoRel.startsWith('docs/') ||
    !repoRel.endsWith('.md')
  ) {
    problems.push({
      line: link.line,
      col: link.col,
      message: `索引表的链接不是 docs/ 下的 .md 文档：${link.target}`,
    });
    return;
  }
  listed.add(repoRel);
}

function findIndexTable(info: MdInfo): IndexTable | undefined {
  const lines = info.lines;
  for (let index = 0; index < lines.length - 1; index += 1) {
    if (!isIndexHeader(cellsOf(lines[index] ?? ''))) continue;
    if (!isSeparator(cellsOf(lines[index + 1] ?? ''))) continue;
    const rows: IndexRow[] = [];
    for (let rowIndex = index + 2; rowIndex < lines.length; rowIndex += 1) {
      const cells = cellsOf(lines[rowIndex] ?? '');
      if (cells.length < 2) break;
      rows.push({ line: rowIndex + 1, cells });
    }
    return { headerLine: index + 1, rows };
  }
  return undefined;
}

function isIndexHeader(cells: readonly Cell[]): boolean {
  return (
    cells.length >= 2 && cells[0]?.text === INDEX_HEADER[0] && cells[1]?.text === INDEX_HEADER[1]
  );
}

function isSeparator(cells: readonly Cell[]): boolean {
  return cells.length >= 2 && cells.every((cell) => SEPARATOR.test(cell.text));
}

/** 按竖线把一行拆成单元格，带上起止列；行首行尾的竖线不算单元格。 */
function cellsOf(line: string): Cell[] {
  const cells: Cell[] = [];
  let start = 0;
  for (let index = 0; index <= line.length; index += 1) {
    if (index < line.length && line[index] !== '|') continue;
    const text = line.slice(start, index).trim();
    if (text.length > 0 || cells.length > 0) cells.push({ text, start, end: index });
    start = index + 1;
  }
  while (cells.length > 0 && (cells[cells.length - 1]?.text ?? '') === '') cells.pop();
  return cells;
}
