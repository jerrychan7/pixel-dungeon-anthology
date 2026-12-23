// 从钉住提交里读出来的 Java 文本里找类声明的结束行：类体左花括号所在的那一行。
// 也用来找字段、常量、枚举常量紧挨在前面的注解从哪一行开始。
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
  return firstStop(lines, startLine, '{')?.line ?? null;
}

/**
 * 从 startLine 起（从 1 数）的方法声明有没有方法体：圆括号外先遇到 `{` 是有，
 * 先遇到 `;` 是没有（抽象方法、接口方法、native 方法）。
 * 两个都没遇到只会是内容对不上，按有算，那种情况由核对内容的地方报出来。
 */
export function hasMethodBody(lines: readonly string[], startLine: number): boolean {
  return firstStop(lines, startLine, '{;')?.char !== ';';
}

/** 从 startLine 起找第一个圆括号深度为 0、属于 stops 的字符。 */
function firstStop(
  lines: readonly string[],
  startLine: number,
  stops: string,
): { readonly line: number; readonly char: string } | null {
  const scan: Scan = { depth: 0, inBlockComment: false };
  for (let index = startLine - 1; index < lines.length; index += 1) {
    const char = stopInLine(lines[index] ?? '', scan, stops);
    if (char !== null) return { line: index + 1, char };
  }
  return null;
}

/**
 * 从 startLine 起（从 1 数）往上找紧挨着声明的注解，返回最上面那一行的行号。
 * 连续多个注解、跨行的注解都算；注解行末尾的行注释不算注解的一部分。
 * 声明上面没有注解，或者紧挨着的是空行、Javadoc、普通注释时，返回 startLine。
 * lines 是文件按行拆开的内容。
 */
export function annotationStartLine(lines: readonly string[], startLine: number): number {
  let start = startLine;
  let cursor = startLine - 2;
  while (cursor >= 0) {
    const line = lines[cursor] ?? '';
    let blockStart = -1;
    if (/^\s*@/.test(line)) {
      if (annotationEndsAt(lines, cursor, cursor)) blockStart = cursor;
    } else if (endsWithClosingParen(line)) {
      // 跨行注解的最后一行可能以 `)` 结尾，往上找它的开头那一行。
      for (let candidate = cursor - 1; candidate >= 0; candidate -= 1) {
        const head = lines[candidate] ?? '';
        if (/^\s*@/.test(head) && annotationEndsAt(lines, candidate, cursor)) {
          blockStart = candidate;
          break;
        }
      }
    }
    if (blockStart === -1) break;
    start = blockStart + 1;
    cursor = blockStart - 1;
  }
  return start;
}

/**
 * startIndex 到 endIndex 这几行（从 0 数）是不是一整条注解，并且结束在 endIndex 这一行。
 * 注解行后面只允许空白和注释，不允许别的代码，也不允许夹着注释的下一行。
 */
function annotationEndsAt(lines: readonly string[], startIndex: number, endIndex: number): boolean {
  const text = lines.slice(startIndex, endIndex + 1).join('\n');
  const end = text.length;
  let pos = 0;

  // 跳过同一行里的空白和注释；块注释横跨到下一行时停下，让后面的检查判它不合格。
  const skipInline = (): void => {
    while (pos < end) {
      const char = text.charAt(pos);
      if (char === ' ' || char === '\t' || char === '\r') {
        pos += 1;
      } else if (char === '/' && text.charAt(pos + 1) === '/') {
        while (pos < end && text.charAt(pos) !== '\n') pos += 1;
      } else if (char === '/' && text.charAt(pos + 1) === '*') {
        const close = text.indexOf('*/', pos + 2);
        const newline = text.indexOf('\n', pos + 2);
        if (close === -1 || (newline !== -1 && newline < close)) return;
        pos = close + 2;
      } else {
        return;
      }
    }
  };

  const readName = (): boolean => {
    if (!/[A-Za-z_$]/.test(text.charAt(pos))) return false;
    pos += 1;
    while (pos < end && /[A-Za-z0-9_$]/.test(text.charAt(pos))) pos += 1;
    return true;
  };

  const skipLiteral = (quote: string): boolean => {
    pos += 1;
    while (pos < end) {
      const char = text.charAt(pos);
      if (char === '\\') {
        if (text.charAt(pos + 1) === '\n') return false;
        pos += 2;
      } else if (char === '\n') {
        return false;
      } else {
        pos += 1;
        if (char === quote) return true;
      }
    }
    return false;
  };

  const skipArguments = (): boolean => {
    pos += 1;
    let depth = 1;
    while (pos < end) {
      const char = text.charAt(pos);
      const next = text.charAt(pos + 1);
      if (char === '"' || char === "'") {
        if (!skipLiteral(char)) return false;
      } else if (char === '/' && next === '/') {
        while (pos < end && text.charAt(pos) !== '\n') pos += 1;
      } else if (char === '/' && next === '*') {
        const close = text.indexOf('*/', pos + 2);
        if (close === -1) return false;
        pos = close + 2;
      } else {
        if (char === '(') depth += 1;
        else if (char === ')') {
          depth -= 1;
          if (depth === 0) {
            pos += 1;
            return true;
          }
        }
        pos += 1;
      }
    }
    return false;
  };

  skipInline();
  if (text.charAt(pos) !== '@') return false;
  pos += 1;
  skipInline();
  if (!readName()) return false;
  skipInline();
  while (text.charAt(pos) === '.') {
    pos += 1;
    skipInline();
    if (!readName()) return false;
    skipInline();
  }
  if (text.charAt(pos) === '(') {
    if (!skipArguments()) return false;
    skipInline();
  }
  return pos === end;
}

/** 这一行去掉注释和字面量以后，最后一个非空白字符是不是 `)`。 */
function endsWithClosingParen(line: string): boolean {
  let last = '';
  for (let col = 0; col < line.length; col += 1) {
    const char = line.charAt(col);
    const next = line.charAt(col + 1);
    if (char === '/' && next === '/') break;
    if (char === '/' && next === '*') {
      const close = line.indexOf('*/', col + 2);
      if (close === -1) break;
      col = close + 1;
      continue;
    }
    if (char === '"' || char === "'") {
      const close = endOfLiteral(line, col);
      last = char;
      if (close === line.length) break;
      col = close;
      continue;
    }
    if (!/\s/.test(char)) last = char;
  }
  return last === ')';
}

/** 扫过一行：跳过注释与字符串、字符字面量，数圆括号。遇到圆括号深度为 0、属于 stops 的字符时返回它。 */
function stopInLine(line: string, scan: Scan, stops: string): string | null {
  for (let col = 0; col < line.length; col += 1) {
    const char = line.charAt(col);
    const next = line.charAt(col + 1);
    if (scan.inBlockComment) {
      if (char === '*' && next === '/') {
        scan.inBlockComment = false;
        col += 1;
      }
    } else if (char === '/' && next === '/') return null;
    else if (char === '/' && next === '*') {
      scan.inBlockComment = true;
      col += 1;
    } else if (char === '"' || char === "'") col = endOfLiteral(line, col);
    else if (char === '(') scan.depth += 1;
    else if (char === ')') scan.depth -= 1;
    else if (scan.depth === 0 && stops.includes(char)) return char;
  }
  return null;
}

/** 字符串或字符字面量从 open 这一列起到结束引号所在的列；这一行里没有结束引号时是行的长度。 */
function endOfLiteral(line: string, open: number): number {
  for (let col = open + 1; col < line.length; col += 1) {
    if (line.charAt(col) === '\\') col += 1;
    else if (line.charAt(col) === line.charAt(open)) return col;
  }
  return line.length;
}
