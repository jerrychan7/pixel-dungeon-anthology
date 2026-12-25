// 机制说明用的 Markdown。只认这几种写法：# 到 #### 的标题（末尾必须写 {#锚点}，同一页不重复，
// 中英文相同）、写依据文件的注释行（见 rulesProblems）、段落、- 开头的列表、| 分隔的表格、
// **粗体**、`代码`、链接。链接的地址写 entry:条目编号、page:页面名
// 或 page:页面名#锚点。文字里的 {名字} 是占位符，
// 由取数结果填；正文里的数字只能来自占位符。
// 这里是认标题的办法和各项检查，变成页面在 components/Markdown.tsx。

import { readFileSync } from 'node:fs';
import type { LanguageCode } from '@shared/languages';
import { type PageId, pageLanguage } from './pages';
import { digestOf } from './draft-format';
import { placeholders } from './fill';

/** 读一个分类目录里的正文。here 写 import.meta.url，name 是不带 .md 的文件名。 */
export function readMarkdown(here: string, name: string): string {
  return readFileSync(new URL(`./${name}.md`, here), 'utf8');
}

/** 机制说明或打法页的正文在 src/wiki/ 下的哪个文件。 */
function markdownFile(page: PageId, language: LanguageCode): string {
  return page.startsWith('tactics/') ? `${page}.${language}.md` : `${page}/${language}.md`;
}

/**
 * 机制说明或打法页上锚点是 anchor 的那一节的标题，取读者点开链接以后看到的那种语言的正文。别的页面
 * 指到某一节、要写出它的标题时用它，不在词条里另抄一份。带占位符的标题取不了。
 */
export function sectionTitle(page: PageId, anchor: string, language: LanguageCode): string {
  const file = markdownFile(page, pageLanguage(page, language));
  const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
  const found = headings(source).find((one) => one.anchor === anchor);
  if (found === undefined || found.text.includes('{')) {
    throw new Error(`${file} 里没有锚点是 ${anchor}、不带占位符的标题。`);
  }
  return found.text;
}

const HEADING = /^(#{1,4}) +(.*)$/;
// 标题末尾手写的锚点。
const ANCHOR = / *\{#([a-z0-9]+(?:-[a-z0-9]+)*)\}$/;
// 写依据文件和摘要的注释行。
const RULES = /^<!-- *rules: *([^|]*?) *\| *digest: *([0-9a-f]*) *-->$/;

export interface MarkdownHeading {
  readonly depth: number;
  readonly text: string;
  readonly anchor: string | null;
}

export function headingOf(line: string): MarkdownHeading | null {
  const found = HEADING.exec(line.trim());
  if (found === null) {
    return null;
  }
  const [, marks = '', rest = ''] = found;
  return {
    depth: marks.length,
    text: rest.replace(ANCHOR, ''),
    anchor: ANCHOR.exec(rest)?.[1] ?? null,
  };
}

export function headings(source: string): MarkdownHeading[] {
  return source.split('\n').flatMap((line) => headingOf(line) ?? []);
}

interface Section {
  readonly heading: MarkdownHeading | null;
  /** 这一节自己写了依据文件，或者它上面某一级写了。 */
  covered: boolean;
  hasText: boolean;
  readonly rules: { readonly files: string[]; readonly digest: string }[];
}

// 按标题分节；第一个标题以前算一节，写在那里的依据管整篇。
function sections(source: string): Section[] {
  const preamble: Section = { heading: null, covered: false, hasText: false, rules: [] };
  const all: Section[] = [preamble];
  const open: Section[] = [];
  let current = preamble;
  for (const line of source.replaceAll('\r\n', '\n').split('\n')) {
    const heading = headingOf(line);
    const rules = RULES.exec(line.trim());
    if (heading !== null) {
      while ((open.at(-1)?.heading?.depth ?? 0) >= heading.depth) {
        open.pop();
      }
      const covered = preamble.covered || open.some((one) => one.covered);
      current = { heading, covered, hasText: false, rules: [] };
      open.push(current);
      all.push(current);
    } else if (rules !== null) {
      const [, files = '', digest = ''] = rules;
      current.rules.push({ files: files.split(/[\s,]+/).filter((file) => file !== ''), digest });
      current.covered = true;
    } else if (line.trim() !== '') {
      current.hasText = true;
    }
  }
  return all;
}

/**
 * 机制说明依据的规则文件。有文字的每一节，自己或上一级标题或文件开头要有一行
 * `<!-- rules: logic/a.ts logic/b.ts | digest: 摘要 -->`，路径从 src/ 起，摘要用
 * `pnpm run wiki digest <文件…>` 算。没写、文件不存在、摘要对不上都算问题。
 */
export function rulesProblems(sources: Readonly<Record<string, string>>): string[] {
  const problems: string[] = [];
  for (const [language, source] of Object.entries(sources)) {
    for (const { heading, covered, hasText, rules } of sections(source)) {
      const where = `${language} 的「${heading?.text ?? '开头'}」一节`;
      if (hasText && !covered) {
        problems.push(`${where}没有写依据的规则文件（<!-- rules: … | digest: … -->）`);
      }
      problems.push(...rules.flatMap((one) => staleRules(where, one.files, one.digest)));
    }
  }
  return problems;
}

function staleRules(where: string, files: readonly string[], digest: string): string[] {
  if (files.length === 0) {
    return [`${where}的依据里没有文件`];
  }
  let now: string;
  try {
    now = digestOf(files);
  } catch {
    return [`${where}依据的文件读不到：${files.join('、')}`];
  }
  return now === digest
    ? []
    : [`${where}依据的规则文件改过（${files.join('、')}），核对以后把 digest 改成 ${now}`];
}

function anchorProblems(sources: Readonly<Record<string, string>>): string[] {
  const problems: string[] = [];
  let first: { language: string; anchors: string } | null = null;
  for (const [language, text] of Object.entries(sources)) {
    const found = headings(text);
    const anchors = found.flatMap(({ anchor }) => anchor ?? []);
    for (const one of found) {
      if (one.anchor === null) {
        problems.push(`${language} 的标题「${one.text}」没有写 {#锚点}`);
      }
    }
    for (const one of new Set(anchors.filter((anchor, i) => anchors.indexOf(anchor) !== i))) {
      problems.push(`${language} 里锚点 ${one} 写了两次`);
    }
    first ??= { language, anchors: anchors.join() };
    if (anchors.join() !== first.anchors) {
      problems.push(`${language} 的标题锚点和 ${first.language} 不一样`);
    }
  }
  return problems;
}

/**
 * 同一页几种语言的 Markdown 里的问题：占位符或标题锚点不一样，标题没写锚点或重复，依据的规则
 * 文件没写或改过（rulesProblems），正文里写了数字。allowed 是允许直接写的
 * 数字，逐个列出。
 */
export function markdownProblems(
  sources: Readonly<Record<string, string>>,
  allowed: readonly string[] = [],
): string[] {
  const problems: string[] = [];
  const used = Object.entries(sources).map(
    ([language, text]) => [language, placeholders(text).join()] as const,
  );
  for (const [language, names] of used) {
    if (names !== used[0]?.[1]) {
      problems.push(`${language} 用的占位符和 ${used[0]?.[0]} 不一样`);
    }
  }
  problems.push(...anchorProblems(sources), ...rulesProblems(sources));
  for (const [language, text] of Object.entries(sources)) {
    const bare = text.replaceAll(/<!--.*?-->|\{#?[\w.-]+\}|\]\([^)]+\)/g, '');
    for (const [number] of bare.matchAll(/\d+(\.\d+)?/g)) {
      if (!allowed.includes(number)) {
        problems.push(`${language} 正文里直接写了数字 ${number}`);
      }
    }
  }
  return problems;
}
