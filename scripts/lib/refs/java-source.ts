// 从钉住提交里读出来的 Java 文本里找类声明的结束行：类体左花括号所在的那一行。
// 注解参数里的花括号、注释和字符串里的花括号都不算。

/** 扫过一行时带着的状态：圆括号的深度，以及扫到行末时是不是还在块注释里。 */
interface Scan {
  depth: number;
  inBlockComment: boolean;
}

/**
 * 从 startLine 起（从 1 数）找第一个圆括号深度为 0 的 `{`，返回它所在的行号；
 * 到文件末尾都没找到时是 null。lines 是文件按行拆开的内容。
 */
export function declEndLine(lines: readonly string[], startLine: number): number | null {
  const scan: Scan = { depth: 0, inBlockComment: false };
  for (let index = startLine - 1; index < lines.length; index += 1)
    if (braceInLine(lines[index] ?? '', scan)) return index + 1;
  return null;
}

/** 扫过一行：跳过注释与字符串、字符字面量，数圆括号。遇到圆括号深度为 0 的 `{` 时返回 true。 */
function braceInLine(line: string, scan: Scan): boolean {
  for (let col = 0; col < line.length; col += 1) {
    const char = line.charAt(col);
    const next = line.charAt(col + 1);
    if (scan.inBlockComment) {
      if (char === '*' && next === '/') {
        scan.inBlockComment = false;
        col += 1;
      }
    } else if (char === '/' && next === '/') return false;
    else if (char === '/' && next === '*') {
      scan.inBlockComment = true;
      col += 1;
    } else if (char === '"' || char === "'") col = endOfLiteral(line, col);
    else if (char === '(') scan.depth += 1;
    else if (char === ')') scan.depth -= 1;
    else if (char === '{' && scan.depth === 0) return true;
  }
  return false;
}

/** 字符串或字符字面量从 open 这一列起到结束引号所在的列；这一行里没有结束引号时是行的长度。 */
function endOfLiteral(line: string, open: number): number {
  for (let col = open + 1; col < line.length; col += 1) {
    if (line.charAt(col) === '\\') col += 1;
    else if (line.charAt(col) === line.charAt(open)) return col;
  }
  return line.length;
}
