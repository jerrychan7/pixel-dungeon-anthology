// 比较同一页的两份 HTML，给改写 wiki 页面的写法时用：显示出来的东西应当一处不差。新写的。
//
// 下面这些写法上的差别浏览器解析以后没有区别，不算不同：
// - 属性的次序，属性之间的空白，没有值的属性写成 hidden 还是 hidden=""，单引号还是双引号；
// - 同一个字符直接写还是写成 &gt;、&#39; 这类转义；
// - 不能有内容的元素写成 <br> 还是 <br />，SVG 里没有内容的元素写成 <path/> 还是 <path></path>；
// - 看不出来的空白：连着的几个空白字符和一个空格一样；段落、表格、列表项这类各占一块的元素的开头、结尾和
//   它们之间的空白不显示；上级是 flex 或 grid 的元素之间的空白也不显示。
// 行内元素之间有没有空格是看得见的差别，要报；空格在链接里面还是外面也要报。注释要报。
//
// 有几种看得见的差别它报不出来，现在的页面里没有：<pre> 里的空白；用样式做成一块的行内元素（例如页脚的
// 链接）里面开头和结尾的空格；class="icon" 的元素不管在哪都当成 grid。

const VOID = new Set(
  'area base br col embed hr img input link meta param source track wbr'.split(' '),
);

// 各占一块的元素：前后的空白不显示。<head> 里的几种也算在内。
const BLOCK = new Set(
  (
    'html head body title meta link address article aside blockquote caption col colgroup dd details ' +
    'dialog div dl dt fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 header hgroup hr li main ' +
    'nav ol p pre search section summary table tbody td tfoot th thead tr ul'
  ).split(' '),
);

// 不显示也不断开前后文字的元素。
const HIDDEN = new Set(['script', 'style', 'template']);

// 内容不解析成标签的元素。
const RAW = new Set(['script', 'style']);

const ENTITIES: Readonly<Record<string, string>> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00A0',
};

function decode(text: string): string {
  return text.replaceAll(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (whole, decimal, hex, name) => {
    if (decimal !== undefined || hex !== undefined) {
      return String.fromCodePoint(
        decimal === undefined ? Number.parseInt(String(hex), 16) : Number(decimal),
      );
    }
    const known = ENTITIES[String(name)];
    if (known === undefined) {
      throw new Error(`不认识的转义 ${whole}。`);
    }
    return known;
  });
}

interface Element {
  readonly name: string;
  readonly attributes: ReadonlyMap<string, string>;
  readonly parent: Element | null;
  /** 在第几个同名的兄弟，从 1 数。 */
  readonly index: number;
  /** 各种名字的下级元素有几个。 */
  readonly children: Map<string, number>;
  /** 里面写过能看见的东西。 */
  filled: boolean;
}

/** 一页拆成的一小段：一个标签、一段文字、一段脚本或样式、一个注释。 */
export interface Piece {
  text: string;
  /** 在哪个元素里。 */
  readonly parent: Element | null;
}

function hasClass(element: Element | null, name: string): boolean {
  return element?.attributes.get('class')?.split(/\s+/).includes(name) === true;
}

function inside(element: Element | null, test: (one: Element) => boolean): boolean {
  for (let one = element; one !== null; one = one.parent) {
    if (test(one)) {
      return true;
    }
  }
  return false;
}

/**
 * 样式表（src/wiki/layout/style/base.css）和剧透提示（layout/spoiler）里写了 display: flex 或 grid 的元素：
 * 直接写在它们里面的元素各占一块，之间的空白不显示。样式改了这里跟着改。
 */
function arranges(element: Element | null): boolean {
  if (element === null) {
    return false;
  }
  const { name, parent } = element;
  return (
    name === 'header' ||
    ['crumbs', 'tools', 'tiles', 'icon', 'top', 'spoiler-choices'].some((one) =>
      hasClass(element, one),
    ) ||
    (name === 'li' && hasClass(parent, 'tiles')) ||
    (name === 'a' &&
      parent?.name === 'th' &&
      inside(parent, (one) => one.name === 'tbody') &&
      inside(parent, (one) => hasClass(one, 'overview')))
  );
}

function isBlock(element: Element): boolean {
  return (
    BLOCK.has(element.name) ||
    arranges(element.parent) ||
    (element.name === 'small' && inside(element, (one) => hasClass(one, 'overview')))
  );
}

function tagText({ name, attributes }: Element): string {
  const written = [...attributes]
    .toSorted(([a], [b]) => (a < b ? -1 : 1))
    .map(([key, value]) => ` ${key}=${JSON.stringify(value)}`);
  return `<${name}${written.join('')}>`;
}

const ATTRIBUTE = /\s+([^\s=>/"'<]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/y;

// 边读边决定一段空白要不要留。
class Reader {
  readonly #html: string;
  readonly pieces: Piece[] = [];
  #at = 0;
  #open: Element | null = null;
  /** 刚过一块的开头；前面有能看见的东西；前面那段文字以空格结尾。 */
  #before: 'edge' | 'content' | 'space' = 'edge';
  #lastText: Piece | null = null;

  constructor(html: string) {
    this.#html = html;
  }

  #fail(problem: string): never {
    const near = this.#html.slice(Math.max(0, this.#at - 60), this.#at + 60);
    throw new Error(`第 ${this.#at} 个字符：${problem}\n${near}`);
  }

  #push(text: string): Piece {
    const piece = { text, parent: this.#open };
    this.pieces.push(piece);
    return piece;
  }

  // 走到一块的边上：刚写下的结尾空格不显示。
  #edge(): void {
    if (this.#before === 'space' && this.#lastText !== null) {
      this.#lastText.text = this.#lastText.text.slice(0, -1);
    }
    this.#before = 'edge';
  }

  #fill(): void {
    for (let one = this.#open; one !== null && !one.filled; one = one.parent) {
      one.filled = true;
    }
  }

  #text(source: string): void {
    // 只有这几个字符算空白，不断行空格不算。
    let text = decode(source).replaceAll(/[ \t\n\r\f]+/g, ' ');
    if (text === ' ' && (arranges(this.#open) || this.#open?.name === 'svg')) {
      return;
    }
    if (this.#before !== 'content' && text.startsWith(' ')) {
      text = text.slice(1);
    }
    if (text === '') {
      return;
    }
    this.#lastText = this.#push(text);
    this.#before = text.endsWith(' ') ? 'space' : 'content';
    if (text !== ' ') {
      this.#fill();
    }
  }

  #start(name: string): void {
    const attributes = new Map<string, string>();
    ATTRIBUTE.lastIndex = this.#at;
    for (let found = ATTRIBUTE.exec(this.#html); found; found = ATTRIBUTE.exec(this.#html)) {
      const [whole, key = '', double, single, bare] = found;
      if (attributes.has(key.toLowerCase())) {
        this.#fail(`<${name}> 的属性 ${key} 写了两次。`);
      }
      attributes.set(key.toLowerCase(), decode(double ?? single ?? bare ?? ''));
      this.#at += whole.length;
      ATTRIBUTE.lastIndex = this.#at;
    }
    const end = /\s*(\/?)>/y;
    end.lastIndex = this.#at;
    const found = end.exec(this.#html);
    if (found === null) {
      this.#fail(`<${name}> 没有写完。`);
    }
    this.#at += found[0].length;
    this.#enter(name, attributes, found[1] === '/');
  }

  #enter(name: string, attributes: ReadonlyMap<string, string>, closed: boolean): void {
    const parent = this.#open;
    const index = (parent?.children.get(name) ?? 0) + 1;
    parent?.children.set(name, index);
    const element: Element = {
      name,
      attributes,
      parent,
      index,
      children: new Map(),
      filled: false,
    };
    const block = isBlock(element);
    if (block || name === 'br') {
      this.#edge();
    }
    this.#push(tagText(element));
    if (VOID.has(name)) {
      if (!block && name !== 'br') {
        this.#before = 'content';
        this.#fill();
      }
      return;
    }
    this.#open = element;
    if (closed) {
      if (!inside(parent, (one) => one.name === 'svg')) {
        this.#fail(`<${name}/> 不是不能有内容的元素，浏览器会当成没有结束。`);
      }
      this.#leave(name);
    } else if (RAW.has(name)) {
      const end = this.#html.indexOf(`</${name}`, this.#at);
      if (end === -1) {
        this.#fail(`<${name}> 没有结束。`);
      }
      this.#push(this.#html.slice(this.#at, end).trim());
      this.#at = end;
    }
  }

  #leave(name: string): void {
    const element = this.#open;
    if (element === null || element.name !== name) {
      this.#fail(`</${name}> 和前面的 <${element?.name ?? '无'}> 对不上。`);
    }
    if (isBlock(element)) {
      this.#edge();
    } else if (!element.filled && !HIDDEN.has(name)) {
      // 空的行内元素（图标）本身占地方，它后面的空格看得见。
      this.#before = 'content';
      this.#fill();
    }
    this.#open = element.parent;
    this.#push(`</${name}>`);
  }

  read(): Piece[] {
    const markup = /<!--([\s\S]*?)-->|<!(doctype [^>]*)>|<\/([a-z][\w-]*)\s*>|<([a-z][\w-]*)/giy;
    while (this.#at < this.#html.length) {
      const next = this.#html.indexOf('<', this.#at);
      if (next !== this.#at) {
        const end = next === -1 ? this.#html.length : next;
        const text = this.#html.slice(this.#at, end);
        this.#at = end;
        this.#text(text);
        continue;
      }
      markup.lastIndex = this.#at;
      const found = markup.exec(this.#html);
      if (found === null) {
        this.#fail('这个 < 不是标签的开头，要写成 &lt;。');
      }
      const [whole, comment, doctype, closing, opening] = found;
      this.#at += whole.length;
      if (comment !== undefined) {
        this.#push(whole);
      } else if (doctype !== undefined) {
        this.#push(`<!${doctype.toLowerCase()}>`);
      } else if (closing !== undefined) {
        this.#leave(closing.toLowerCase());
      } else {
        this.#start((opening ?? '').toLowerCase());
      }
    }
    if (this.#open !== null) {
      this.#fail(`<${this.#open.name}> 没有结束。`);
    }
    return this.pieces.filter(({ text }) => text !== '');
  }
}

/** 把一页拆成一小段一小段，去掉看不出来的差别。标签对不上、有不认识的转义时抛错。 */
export function piecesOf(html: string): Piece[] {
  return new Reader(html).read();
}

/** 写成从最近的带 id 的元素起的路径，例如 section#goo > table > tr[3] > td[2]。 */
function placeOf(piece: Piece | undefined): string {
  const steps: string[] = [];
  for (let one = piece?.parent ?? null; one !== null; one = one.parent) {
    const id = one.attributes.get('id');
    steps.unshift(
      `${one.name}${id === undefined ? '' : `#${id}`}${one.index > 1 ? `[${one.index}]` : ''}`,
    );
    if (id !== undefined) {
      break;
    }
  }
  return steps.length === 0 ? '最外层' : steps.join(' > ');
}

export interface Difference {
  /** 在页面的哪里。 */
  readonly place: string;
  readonly before: string;
  readonly after: string;
}

/** 接上以后要连着几段相同，才算两份又对上了。 */
const AGREE = 4;
/** 往后找多少段还对不上就不找了。 */
const REACH = 400;

function agrees(a: readonly Piece[], b: readonly Piece[], i: number, j: number): boolean {
  for (let k = 0; k < AGREE; k += 1) {
    if (a[i + k]?.text !== b[j + k]?.text) {
      return false;
    }
  }
  return true;
}

// 从 i、j 起各跳过几段以后两份又一样。跳过的总数最少的一种；找不到时返回 null。
function resume(
  a: readonly Piece[],
  b: readonly Piece[],
  i: number,
  j: number,
): [number, number] | null {
  for (let total = 1; total <= REACH; total += 1) {
    for (let skip = 0; skip <= total; skip += 1) {
      if (
        i + skip <= a.length &&
        j + total - skip <= b.length &&
        agrees(a, b, i + skip, j + total - skip)
      ) {
        return [i + skip, j + total - skip];
      }
    }
  }
  return null;
}

const shown = (pieces: readonly Piece[]): string => pieces.map(({ text }) => text).join('');

/** 两份 HTML 不同的地方，按出现的次序。没有不同时是空数组。 */
export function differences(before: string, after: string): Difference[] {
  if (before === after) {
    return [];
  }
  const a = piecesOf(before);
  const b = piecesOf(after);
  const found: Difference[] = [];
  let [i, j] = [0, 0];
  while (i < a.length || j < b.length) {
    if (a[i]?.text === b[j]?.text) {
      i += 1;
      j += 1;
      continue;
    }
    const [nextI, nextJ] = resume(a, b, i, j) ?? [a.length, b.length];
    // 前后各带一段一样的，看得出是在哪两样东西之间。
    found.push({
      place: placeOf(b[j] ?? a[i]),
      before: shown(a.slice(Math.max(0, i - 1), nextI + 1)),
      after: shown(b.slice(Math.max(0, j - 1), nextJ + 1)),
    });
    [i, j] = [nextI, nextJ];
  }
  return found;
}
