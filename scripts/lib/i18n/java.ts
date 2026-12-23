// 从 Java 源码里取一个成员的字符串，给「英文词条和原版一致」的核对用。新写的。

function tokenize(source: string): string[] {
  const tokens = source.match(
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\w+(?:\.\w+)*(?:\(\s*\))?|\S/g,
  );
  return (tokens ?? []).filter((token) => !token.startsWith('//') && !token.startsWith('/*'));
}

/** 按次序列出字符串。用 + 接起来的算一条，接在中间的变量或调用记成 %s。 */
function strings(tokens: readonly string[]): string[] {
  const found: string[] = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const terms = [tokens[i] ?? ''];
    while (tokens[i + 1] === '+' && tokens[i + 2] !== undefined) {
      terms.push(tokens[i + 2] ?? '');
      i += 2;
    }
    if (terms.some((term) => term.startsWith('"'))) {
      found.push(
        terms
          .map((term) =>
            term.startsWith('"')
              ? term
                  .slice(1, -1)
                  .replaceAll(/\\(["'])/g, '$1')
                  .replaceAll(String.raw`\n`, '\n')
              : '%s',
          )
          .join(''),
      );
    }
  }
  return found;
}

/** 从 open 处的左花括号到配对的右花括号。 */
function block(tokens: readonly string[], open: number): string[] {
  let depth = 0;
  for (let i = open; i < tokens.length; i += 1) {
    if (tokens[i] === '{') {
      depth += 1;
    } else if (tokens[i] === '}') {
      depth -= 1;
      if (depth === 0) {
        return tokens.slice(open, i + 1);
      }
    }
  }
  return [];
}

/** 定义是「返回类型 名字(参数) {」，调用后面不会紧跟花括号。 */
function methodBodies(tokens: readonly string[], method: string): string[] {
  return tokens.flatMap((token, i) => {
    let close = -1;
    if (token === `${method}()`) {
      close = i;
    } else if (token === method && tokens[i + 1] === '(') {
      close = tokens.indexOf(')', i);
    }
    return close !== -1 && tokens[close + 1] === '{' ? strings(block(tokens, close + 1)) : [];
  });
}

/** 枚举常量「名字( 参数 )」括号里的字符串。 */
function enumArguments(tokens: readonly string[], member: string): string[] {
  return tokens.flatMap((token, i) =>
    token === member && tokens[i + 1] === '('
      ? strings(tokens.slice(i + 2, tokens.indexOf(')', i)))
      : [],
  );
}

/**
 * member 是常量或字段名、枚举常量名、后面带 () 的方法名，或者 static（静态初始化块）。
 * 常量和字段取等号到分号。
 */
export function memberStrings(source: string, member: string): string[] {
  const tokens = tokenize(source);
  if (member.endsWith('()')) {
    return methodBodies(tokens, member.slice(0, -2));
  }
  if (member === 'static') {
    return tokens.flatMap((token, i) =>
      token === member && tokens[i + 1] === '{' ? strings(block(tokens, i + 1)) : [],
    );
  }
  const assigned = tokens.flatMap((token, i) =>
    token === member && tokens[i + 1] === '='
      ? strings(tokens.slice(i + 2, tokens.indexOf(';', i)))
      : [],
  );
  return assigned.length > 0 ? assigned : enumArguments(tokens, member);
}
