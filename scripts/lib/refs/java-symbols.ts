// 在原版 Java 源码里找声明的名字与行段：先屏蔽注释和字符串，再按花括号配对。
export interface SymRange {
  readonly name: string;
  readonly startLine: number;
  readonly endLine: number;
}

const TYPE_DECL = /\b(?:class|interface|enum)\s+([A-Za-z_$][\w$]*)/;
const CONSTRUCTOR_DECL =
  /^\s*(?:public|protected|private)\s+([A-Za-z_$][\w$]*)\s*\(.*\)\s*(?:throws\s+[\w$.,\s]+)?\{\s*$/;
// 第一处的负向断言要把空白也算进去：放在 `\s*` 之后、`\s*` 能回退到不消耗空白时，
// `  return actInteract( npc );` 这种行会被当成方法声明。
const METHOD_DECL =
  /^(?!\s*(?:return|throw|new|else|case|assert|break|continue|if|for|while|switch|try|catch|finally|do)\b)\s*(?:(?:public|protected|private|static|final|abstract|synchronized|native|default|strictfp)\s+)*[\w$.<>[\], ?]+\s+([A-Za-z_$][\w$]*)\s*\([^;{}]*\)\s*(?:throws\s+[\w$.,\s]+)?[{;]\s*$/;
const FIELD_DECL =
  /^\s*(?:public|protected|private|static|final|transient|volatile)\s+[\w$.<>[\], ?]+\s+([A-Za-z_$][\w$]*)\s*(?:=|;|,)/;

export function javaSymbols(text: string): SymRange[] {
  const lines = maskJava(text).split('\n');
  const symbols: SymRange[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? '';
    const matched = TYPE_DECL.exec(line) ?? CONSTRUCTOR_DECL.exec(line) ?? METHOD_DECL.exec(line);
    if (matched !== null) {
      symbols.push({
        name: matched[1] ?? '',
        startLine: index + 1,
        endLine: blockEnd(lines, index),
      });
      continue;
    }
    const field = FIELD_DECL.exec(line);
    if (field !== null)
      symbols.push({ name: field[1] ?? '', startLine: index + 1, endLine: index + 1 });
  }
  return symbols;
}

function blockEnd(lines: readonly string[], start: number): number {
  let depth = 0;
  let opened = false;
  for (let index = start; index < lines.length; index += 1) {
    const line = lines[index] ?? '';
    for (const character of line) {
      if (character === '{') {
        depth += 1;
        opened = true;
      } else if (character === '}') {
        depth -= 1;
        if (opened && depth <= 0) return index + 1;
      }
    }
    if (!opened && line.includes(';')) return start + 1;
  }
  return start + 1;
}

function maskJava(text: string): string {
  let masked = '';
  let index = 0;
  while (index < text.length) {
    const character = text[index] ?? '';
    const next = text[index + 1] ?? '';
    if (character === '/' && next === '/') {
      const end = text.indexOf('\n', index);
      const stop = end === -1 ? text.length : end;
      masked += blank(text, index, stop);
      index = stop;
      continue;
    }
    if (character === '/' && next === '*') {
      const end = text.indexOf('*/', index + 2);
      const stop = end === -1 ? text.length : end + 2;
      masked += blank(text, index, stop);
      index = stop;
      continue;
    }
    if (character === '"' || character === "'") {
      let cursor = index + 1;
      while (cursor < text.length && text[cursor] !== character) {
        if (text[cursor] === '\\') cursor += 1;
        cursor += 1;
      }
      const stop = Math.min(cursor + 1, text.length);
      masked += blank(text, index, stop);
      index = stop;
      continue;
    }
    masked += character;
    index += 1;
  }
  return masked;
}

function blank(text: string, start: number, stop: number): string {
  return text.slice(start, stop).replace(/[^\n]/g, ' ');
}
