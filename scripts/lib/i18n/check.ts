// 找出规则代码、画面和界面里没经过 t、会显示给玩家的英文字面量，和没人用的词条键。新写的。
// 按代码位置和写法判断「会不会显示」，判断不了全部情况，漏掉的靠测试语言查。

import { parseSync } from 'vite';

export interface Hit {
  readonly line: number;
  readonly text: string;
}

/** 每个源文件里还有几处没经过 t 的英文。没列出的文件按 0 处算，一处都不能有。 */
export type Remaining = Readonly<Record<string, number>>;

/** 和记录对比：多了的是新写的英文；少了的要把记录改小，免得以后又加回来。 */
export function compareRemaining(
  recorded: Remaining,
  found: Remaining,
): { more: string[]; fewer: string[] } {
  const files = [...new Set([...Object.keys(recorded), ...Object.keys(found)])].toSorted((a, b) =>
    a.localeCompare(b),
  );
  return {
    more: files.filter((file) => (found[file] ?? 0) > (recorded[file] ?? 0)),
    fewer: files.filter((file) => (found[file] ?? 0) < (recorded[file] ?? 0)),
  };
}

/** 改小记录：每个文件取记录和现状里小的那个，归零的删掉。没有旧记录时照现状写。 */
export function lowerRemaining(recorded: Remaining | null, found: Remaining): Remaining {
  return Object.fromEntries(
    Object.entries(found)
      .map(([file, count]): [string, number] => [
        file,
        recorded === null ? count : Math.min(count, recorded[file] ?? 0),
      ])
      .filter(([, count]) => count > 0)
      .toSorted(([a], [b]) => a.localeCompare(b)),
  );
}

const TEXT_ATTRIBUTES = new Set([
  'label',
  'title',
  'healthLabel',
  'alt',
  'placeholder',
  'aria-label',
]);
const SKIPPED_ATTRIBUTES = new Set([
  'class',
  'style',
  'id',
  'type',
  'role',
  'for',
  'tone',
  'click',
]);
const TEXT_METHODS = new Set(['name', 'desc', 'info', 'description', 'defenseVerb']);
const TEXT_CALLS = /^GLog\.[inpwh]$|\.(showStatus|yell)$|(^|\.)(tell|talk)$/;
const SKIPPED_CALLS = /^(console\.\w+|classOf|onReset)$/;
/** 这些文件里的字符串不是给玩家看的文字（存进存档的标识、着色器代码、测试用的关键字），不计数。 */
const IDENTIFIER_FILES: ReadonlySet<string> = new Set([
  'src/content/item-looks.ts',
  // upstream-table.ts 只给测试用，里面的字符串是拿来切 Java 源码的关键字。
  'src/content/upstream-table.ts',
  // 这个文件里的字符串是着色器的源代码。
  'src/render/webgl2/shaders.ts',
  // 只有存档里键名的后缀（例如 '_label'）。
  'src/logic/items/ItemStatusHandler.ts',
  // 语言表：各语言自己的名字就该照原样显示，别的是语言代码里的部分。
  'src/shared/languages.ts',
  // 开源许可清单：名称、作者名、许可名按要求不翻译，原样显示。
  'src/shared/license-list.ts',
  // 游戏里 wiki 链接上的字「Wiki」：各种语言都原样写，其余是地址。
  'src/shared/wiki-path.ts',
  // 游戏的原名和简称：专有名称不翻译，页面上原样显示。
  'src/content/game-info.ts',
  // 这两个文件里只有拿来认系统的浏览器标识和出错信息里的方法名。
  'src/platform/browser-input.ts',
  'src/platform/Random.ts',
  // 沙箱里执行的脚本源码，和给 AI 看、不给玩家看的出错说明。
  'src/ui/agent/sandbox.ts',
  'src/ui/agent/sandbox-worker.ts',
]);
/** 这些属性名下面的字符串是给玩家看的。name 不算：事件里用它放标识。 */
const TEXT_PROPERTIES = new Set(['title', 'prompt', 'text', 'label', 'desc', 'description']);
const TEXT_CONSTANT = /^[A-Z0-9_]*(NAME|TITLE|TEXT|DESC|LABEL|PROMPT)[A-Z0-9_]*$/;
const COMPARISONS = new Set(['===', '!==', '==', '!=']);
/** 这些方法收到的函数当场就执行。 */
const RUNS_AT_ONCE =
  /(\.(map|flatMap|forEach|filter|reduce|some|every|find|toSorted)|^Array\.from)$/;
const TONES = /^(positive|negative|warning|neutral|default|highlight)$/;

interface Node {
  readonly type: string;
  readonly start: number;
  readonly end: number;
  readonly [key: string]: unknown;
}

function isNode(value: unknown): value is Node {
  return (
    typeof value === 'object' && value !== null && typeof Reflect.get(value, 'type') === 'string'
  );
}

/** 字符串、模板串、用 + 接起来的串的文字；不是这些时返回 null。插值记成 {}。 */
function literalText(node: unknown): string | null {
  if (!isNode(node)) {
    return null;
  }
  if (node.type === 'Literal') {
    return typeof node['value'] === 'string' ? node['value'] : null;
  }
  if (node.type === 'TemplateLiteral') {
    const quasis = node['quasis'];
    if (!Array.isArray(quasis)) {
      return null;
    }
    return quasis
      .map((quasi: unknown) => {
        const value: unknown = isNode(quasi) ? quasi['value'] : null;
        return typeof value === 'object' && value !== null
          ? String(Reflect.get(value, 'cooked'))
          : '';
      })
      .join('{}');
  }
  if (node.type === 'BinaryExpression' && node['operator'] === '+') {
    const left = literalText(node['left']);
    const right = literalText(node['right']);
    return left === null && right === null ? null : `${left ?? '{}'}${right ?? '{}'}`;
  }
  return null;
}

/** 长得像文字、其实是给浏览器看的写法。shown 为真时按键名仍算文字。 */
function isBrowserSyntax(text: string, shown: boolean): boolean {
  return (
    // 媒体查询，例如 (prefers-reduced-motion: reduce)。
    /^\([\w-]+: [^()]*\)$/.test(text) ||
    // CSS 的字体写法，以通用字体族结尾。
    /, (sans-serif|serif|monospace)$/.test(text) ||
    // 键盘事件的按键名。
    (!shown && /^(Escape|Enter|Home|End|Tab|Arrow(Up|Down|Left|Right))$/.test(text))
  );
}

/** shown：这个位置的字符串一定给玩家看，一个小写单词也算。 */
function looksShown(text: string, shown: boolean): boolean {
  const trimmed = text.trim();
  if (
    !/[A-Za-z]/.test(trimmed) ||
    /[\u4e00-\u9fff]/.test(trimmed) ||
    isBrowserSyntax(trimmed, shown)
  ) {
    return false;
  }
  // 词条键、常量名、路径和文件名、类名和样式值。
  // 全大写的单词一般是标识；写在一定给玩家看的位置时仍算文字。
  if (
    /^[A-Z]\w*(\.\w+)+$|^describeCell\./.test(trimmed) ||
    // 异常类的名字。
    /^[A-Z]\w+Error$/.test(trimmed) ||
    (/^[A-Z0-9_]+$/.test(trimmed) && (!shown || trimmed.includes('_'))) ||
    /^[./@#]|\.(png|mp3|dat|woff2)$/.test(trimmed) ||
    /^(pd-[\w-]+ ?)+$/.test(trimmed) ||
    /(calc|var|translate)\(/.test(trimmed)
  ) {
    return false;
  }
  return (
    shown ||
    /[a-z]{2,}[^ ]* [^ ]|[^ ] [a-z]{2,}/.test(trimmed) ||
    /^[A-Z][a-z]+[.!?]?$/.test(trimmed)
  );
}

/** 这种节点整个不看。 */
function skipped(node: Node, slice: (node: unknown) => string): boolean {
  const { type } = node;
  // 类型里的字符串不是值；as、satisfies 里面的表达式是。
  if (/^TS(?!As|Satisfies|NonNull|ParameterProperty|EnumDeclaration)/.test(type)) {
    return true;
  }
  switch (type) {
    case 'ImportDeclaration':
    case 'ThrowStatement':
      return true;
    case 'NewExpression':
      return slice(node['callee']).endsWith('Error');
    case 'CallExpression':
      return SKIPPED_CALLS.test(slice(node['callee']));
    case 'JSXAttribute':
      return SKIPPED_ATTRIBUTES.has(slice(node['name']));
    default:
      return false;
  }
}

/** 进到这个节点里面以后，字符串是不是一定给玩家看。 */
function shownInside(node: Node, slice: (node: unknown) => string, outer: boolean): boolean {
  switch (node.type) {
    case 'CallExpression':
      return TEXT_CALLS.test(slice(node['callee']));
    case 'JSXAttribute':
      return TEXT_ATTRIBUTES.has(slice(node['name']));
    case 'JSXElement':
    case 'JSXFragment':
      return true;
    case 'MethodDefinition':
      return TEXT_METHODS.has(slice(node['key']));
    case 'PropertyDefinition':
      return /^(name|nameValue|nameText|plantName)$/.test(slice(node['key'])) || outer;
    case 'Property':
      return TEXT_PROPERTIES.has(slice(node['key'])) || outer;
    case 'VariableDeclarator':
      return TEXT_CONSTANT.test(slice(node['id'])) || outer;
    case 'AssignmentExpression':
      return /\.(name|nameValue|nameText|plantName)$/.test(slice(node['left']));
    case 'BinaryExpression':
      return COMPARISONS.has(String(node['operator'])) ? false : outer;
    default:
      return outer;
  }
}

/** 只有一部分参数要看的调用；别的节点返回 null。 */
function partOfCall(
  node: Node,
  slice: (node: unknown) => string,
  translate: ReadonlySet<string>,
): { args: unknown[]; shown: boolean | null } | null {
  if (node.type !== 'CallExpression') {
    return null;
  }
  const passed: unknown = node['arguments'];
  const args = Array.isArray(passed) ? (passed as unknown[]) : [];
  const name = slice(node['callee']);
  // 取词函数的键不是给玩家看的；填进去的参数是。
  if (translate.has(name)) {
    return { args: args.slice(1), shown: true };
  }
  // present 的第二个参数是开发时看的说明。
  return name === 'present' ? { args: args.slice(0, 1), shown: null } : null;
}

export function findText(file: string, source: string): Hit[] {
  if (IDENTIFIER_FILES.has(file)) {
    return [];
  }
  const hits: Hit[] = [];
  const slice = (node: unknown): string => (isNode(node) ? source.slice(node.start, node.end) : '');
  const translate = new Set(['t', ...translators(file, source).keys()]);
  const add = (node: Node, text: string, shown: boolean): void => {
    if (looksShown(text, shown && !TONES.test(text))) {
      hits.push({ line: source.slice(0, node.start).split('\n').length, text: text.trim() });
    }
  };

  const walk = (node: unknown, shown: boolean): void => {
    if (Array.isArray(node)) {
      for (const child of node) {
        walk(child, shown);
      }
      return;
    }
    if (!isNode(node) || skipped(node, slice)) {
      return;
    }
    const partial = partOfCall(node, slice, translate);
    if (partial !== null) {
      walk(partial.args, partial.shown ?? shown);
      return;
    }
    const next = shownInside(node, slice, shown);
    const jsx = node.type === 'JSXText';
    const text = jsx ? String(node['value']) : literalText(node);
    if (text !== null) {
      add(node, text, next || jsx);
      // 插值里嵌着的三元表达式等继续找。
      walk(node['expressions'], next);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (key !== 'key') {
        walk(value, next);
      }
    }
  };

  walk(parseSync(file, source).program, false);
  return hits;
}

/** 哪些键没有在用这个目录的文件里出现。`Potion.colors.${x}` 这样拼的键按固定的前缀算用到了。 */
export function unusedKeys(keys: readonly string[], sources: readonly string[]): string[] {
  const prefixes = sources.flatMap((source) =>
    [...source.matchAll(/\(`([\w.]+\.)\$\{/g)].map((match) => match[1] ?? ''),
  );
  return keys.filter(
    (key) =>
      !prefixes.some((prefix) => key.startsWith(prefix)) &&
      !sources.some((source) => source.includes(`'${key}'`) || source.includes(`"${key}"`)),
  );
}

/** 文件里从词条目录引入的取词函数：本地名字和目录（从仓库根算）。 */
export function translators(file: string, source: string): Map<string, string> {
  const found = new Map<string, string>();
  const pattern = /import \{ t(?: as (\w+))? \} from '([^']*i18n)(?:\/index)?';/g;
  for (const [, alias, from = ''] of source.matchAll(pattern)) {
    const path = from.startsWith('@')
      ? from.replace(/^@/, 'src/')
      : new URL(from, `file:///${file}`).pathname.slice(1);
    found.set(alias ?? 't', path);
  }
  return found;
}

const FUNCTIONS = new Set(['FunctionDeclaration', 'FunctionExpression', 'ArrowFunctionExpression']);

function isFunction(node: unknown): node is Node {
  return isNode(node) && FUNCTIONS.has(node.type);
}

/** 模块顶层写的、里面会取词的函数常量，调用它们等于取词。 */
function textFunctions(program: unknown, names: ReadonlyMap<string, string>, source: string) {
  const found = new Set<string>(names.keys());
  const body: unknown = isNode(program) ? program['body'] : null;
  for (const statement of Array.isArray(body) ? (body as unknown[]) : []) {
    const declaration: unknown =
      isNode(statement) && statement.type === 'ExportNamedDeclaration'
        ? statement['declaration']
        : statement;
    const list: unknown = isNode(declaration) ? declaration['declarations'] : null;
    for (const one of Array.isArray(list) ? (list as unknown[]) : []) {
      if (!isNode(one) || !isFunction(one['init']) || !isNode(one['id'])) {
        continue;
      }
      const text = source.slice(one['init'].start, one['init'].end);
      if ([...names.keys()].some((name) => new RegExp(`(^|[^\\w.])${name}\\(`).test(text))) {
        found.add(source.slice(one['id'].start, one['id'].end));
      }
    }
  }
  return found;
}

/** 名字函数每个对象新造一个时返回要报的话：同类的两个对象会比较不相等。 */
function misplacedNameFunction(
  node: Node,
  constructing: boolean,
  slice: (node: unknown) => string,
): string | null {
  const assigned =
    constructing && node.type === 'AssignmentExpression' && isFunction(node['right']);
  if (assigned && slice(node['left']).endsWith('.nameText')) {
    return '名字函数要写成模块常量，不要在构造函数里现写';
  }
  const field = node.type === 'PropertyDefinition' && node['static'] !== true;
  return field && slice(node['key']) === 'nameText' && isFunction(node['value'])
    ? '名字函数要写成模块常量，不要写在类字段里（每个对象会得到一个新函数）'
    : null;
}

/**
 * 加载模块时、造对象时就取了词的地方：那时语言还没定，也不会跟着切换。
 * 还有在构造函数里现写名字函数的地方：每个对象一个函数，同类的两个对象会比较不相等。
 * 经过别的普通函数或方法间接取词的查不出来。
 */
export function earlyCalls(file: string, source: string): Hit[] {
  const names = translators(file, source);
  const program: unknown = parseSync(file, source).program;
  const eager = textFunctions(program, names, source);
  const hits: Hit[] = [];
  const slice = (node: unknown): string => (isNode(node) ? source.slice(node.start, node.end) : '');
  const add = (node: Node, text: string): void => {
    hits.push({ line: source.slice(0, node.start).split('\n').length, text });
  };

  // runsNow：这段代码在加载或构造时就执行。
  const walk = (node: unknown, runsNow: boolean, constructing: boolean): void => {
    if (Array.isArray(node)) {
      for (const child of node) {
        walk(child, runsNow, constructing);
      }
      return;
    }
    if (!isNode(node)) {
      return;
    }
    const misplaced = misplacedNameFunction(node, constructing, slice);
    if (misplaced !== null) {
      add(node, misplaced);
    }
    if (node.type === 'CallExpression') {
      visitCall(node, runsNow, constructing);
      return;
    }
    // 构造函数虽然是函数，里面的语句在造对象时就执行。
    if (node.type === 'MethodDefinition' && node['kind'] === 'constructor') {
      const value = node['value'];
      walk(isNode(value) ? value['body'] : null, true, true);
      return;
    }
    const later = FUNCTIONS.has(node.type);
    for (const value of Object.values(node)) {
      walk(value, runsNow && !later, constructing && !later);
    }
  };

  const visitCall = (node: Node, runsNow: boolean, constructing: boolean): void => {
    let callee: unknown = node['callee'];
    while (isNode(callee) && callee.type === 'ParenthesizedExpression') {
      callee = callee['expression'];
    }
    const name = slice(callee);
    if (runsNow && eager.has(name)) {
      add(node, `加载或构造时调用了 ${name}()`);
    }
    // 立即执行的函数、交给 map 这类方法的函数，里面的代码当场就跑。
    const passed: unknown = node['arguments'];
    const args = Array.isArray(passed) ? (passed as unknown[]) : [];
    const immediate = [callee, ...(RUNS_AT_ONCE.test(name) ? args : [])];
    for (const child of [callee, ...args]) {
      if (isFunction(child) && immediate.includes(child)) {
        walk(child['body'], runsNow, constructing);
      } else {
        walk(child, runsNow, constructing);
      }
    }
  };

  walk(program, true, false);
  return hits;
}

/** 文件里声明的动作名（AC_ 开头的常量）。它们的值不改，按钮文字在 src/ui/action-label.ts 里按值查。 */
export function actionNames(source: string): string[] {
  return [...source.matchAll(/\bAC_\w+(?::\s*string)?\s*=\s*'([^']+)'/g)].map(
    (match) => match[1] ?? '',
  );
}
