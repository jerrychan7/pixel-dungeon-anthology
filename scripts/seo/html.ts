// 把一页 HTML 读成元素的树，给打包后的检查用。新写的。
// 只读本项目生成和手写的页面：标签和属性写得规整，结构另由 html-validate 查。这里不做容错。

export interface Element {
  readonly name: string;
  readonly attributes: ReadonlyMap<string, string>;
  readonly parent: Element | null;
  /** 子元素和文字，按出现的次序。<script> 和 <style> 里的内容原样作为文字。 */
  readonly children: (Element | string)[];
}

export interface Document {
  readonly source: string;
  /** 全部元素，按出现的次序。 */
  readonly elements: readonly Element[];
}

const VOID: ReadonlySet<string> = new Set(
  'area base br col embed hr img input link meta source track wbr'.split(' '),
);

const NAMED: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
};

/** 还原一层转义。 */
function decode(text: string): string {
  return text.replaceAll(/&(#x?[\da-fA-F]+|\w+);/g, (whole, name: string) => {
    if (!name.startsWith('#')) {
      return NAMED[name] ?? whole;
    }
    const code = name[1] === 'x' ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1));
    return String.fromCodePoint(code);
  });
}

const TOKEN = /<!--[\s\S]*?-->|<![^>]*>|<(\/?)([a-zA-Z][\w:-]*)((?:[^"'>]|"[^"]*"|'[^']*')*)>/g;
const ATTRIBUTE = /([^\s"'=/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;

function attributesOf(text: string): Map<string, string> {
  return new Map(
    [...text.matchAll(ATTRIBUTE)].map(([, name = '', double, single, bare]) => [
      name.toLowerCase(),
      decode(double ?? single ?? bare ?? ''),
    ]),
  );
}

export function parseHtml(source: string): Document {
  const elements: Element[] = [];
  const open: Element[] = [];
  let from = 0;
  const addText = (to: number, raw: boolean): void => {
    const text = source.slice(from, to);
    if (text !== '') {
      open.at(-1)?.children.push(raw ? text : decode(text));
    }
  };
  TOKEN.lastIndex = 0;
  for (let match = TOKEN.exec(source); match !== null; match = TOKEN.exec(source)) {
    const [whole, slash, tag, rest = ''] = match;
    addText(match.index, false);
    from = match.index + whole.length;
    if (tag === undefined) {
      continue;
    }
    const name = tag.toLowerCase();
    if (slash === '/') {
      const at = open.findLastIndex((one) => one.name === name);
      if (at !== -1) {
        open.length = at;
      }
      continue;
    }
    const element: Element = {
      name,
      attributes: attributesOf(rest.replace(/\/\s*$/, '')),
      parent: open.at(-1) ?? null,
      children: [],
    };
    element.parent?.children.push(element);
    elements.push(element);
    if (name === 'script' || name === 'style') {
      const end = source.indexOf(`</${name}`, from);
      const to = end === -1 ? source.length : end;
      element.children.push(source.slice(from, to));
      from = to;
      open.push(element);
      TOKEN.lastIndex = to;
    } else if (!VOID.has(name) && !rest.endsWith('/')) {
      open.push(element);
    }
  }
  return { source, elements };
}

/** 元素里显示出来的文字。 */
export function textOf(element: Element): string {
  return element.children
    .map((child) => (typeof child === 'string' ? child : textOf(child)))
    .join('');
}

/** 元素自己和它外面的各层。 */
export function* upwards(element: Element): Generator<Element> {
  for (let one: Element | null = element; one !== null; one = one.parent) {
    yield one;
  }
}
