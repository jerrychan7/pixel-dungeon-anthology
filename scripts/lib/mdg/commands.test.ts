// outline、find、explore、section 四条子命令的表格与 JSON，以及命令行选项的读取与校验。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_OPTS, HELP, type Context, type Opts, parseArgs, validate } from './cli.ts';
import { openCorpus } from './corpus.ts';
import { cmdExplore } from './explore.ts';
import { cmdFind } from './find.ts';
import { cmdOutline } from './outline.ts';
import { cmdSection } from './section.ts';
import { NO_SYMBOLS } from './symbols.ts';

let root: string;
let ctx: Context;
/** docs/a.md 的绝对路径：路径参数按当前目录解析，测试里要给绝对的。 */
let A: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'mdg-cmd-'));
  mkdirSync(join(root, 'docs'));
  writeFileSync(
    join(root, 'docs/a.md'),
    [
      '# 甲',
      '',
      '开头。',
      '',
      '## 乙',
      '',
      '正文 锚点。',
      '',
      '### 丙',
      '',
      '更多',
      '',
      '## 丁',
      '',
      '锚点 锚点。',
      '',
    ].join('\n'),
  );
  writeFileSync(join(root, 'docs/b.md'), '# 乙\n\n锚点。\n');
  ctx = {
    repoRoot: root,
    corpus: openCorpus(root, ['docs/a.md', 'docs/b.md']),
    symbols: NO_SYMBOLS.lookup,
  };
  A = join(root, 'docs/a.md');
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

const OUTLINE: Pick<Opts, 'depth' | 'dirDepth' | 'anchor' | 'json'> = {
  ...DEFAULT_OPTS,
  depth: 2,
};

describe('outline', () => {
  it('按深度筛过的表，多份文档末尾有汇总行', () => {
    expect(cmdOutline([], OUTLINE, ctx)).toBe(
      [
        'docs/a.md — 15 行,4 节,列出 3',
        '行  跨度  章节',
        ' 1    15  # 甲',
        ' 5     8  ## 乙',
        '13     3  ## 丁',
        '',
        'docs/b.md — 3 行,1 节',
        '行  跨度  章节',
        ' 1     3  # 乙',
        '',
        '共 2 份文档,5 节,18 行',
      ].join('\n'),
    );
  });

  it('-a 多一列锚点，拼上抬头的路径就是小节 id', () => {
    expect(cmdOutline([A], { ...OUTLINE, anchor: true }, ctx)).toBe(
      [
        'docs/a.md — 15 行,4 节,列出 3',
        '行  跨度  章节   #anchor',
        ' 1    15  # 甲   #甲',
        ' 5     8  ## 乙  #乙',
        '13     3  ## 丁  #丁',
      ].join('\n'),
    );
  });

  it('-d 0 每份只给一行汇总；路径不存在时什么都不列', () => {
    expect(cmdOutline([], { ...OUTLINE, depth: 0 }, ctx)).toBe(
      ['docs/a.md — 15 行,4 节', 'docs/b.md — 3 行,1 节', '', '共 2 份文档,5 节,18 行'].join('\n'),
    );
    expect(cmdOutline([join(root, 'nodocs.md')], OUTLINE, ctx)).toBe('');
  });

  it('JSON 每份文档一条，小节带深度', () => {
    const got = cmdOutline([A], { ...OUTLINE, json: true }, ctx);
    expect(got).toMatchObject([
      {
        file: 'docs/a.md',
        lines: 15,
        sections: [
          { id: 'docs/a.md#甲', line: 1, span: 15, depth: 1, parent: null },
          { id: 'docs/a.md#乙', line: 5, span: 8, depth: 2, parent: 'docs/a.md#甲' },
          { id: 'docs/a.md#丁', line: 13, span: 3, depth: 2 },
        ],
      },
    ]);
  });
});

describe('find', () => {
  it('命中次数降序，次数相同跨度小的在前', () => {
    expect(cmdFind(['锚点'], DEFAULT_OPTS, ctx)).toBe(
      [
        '3 节命中,来自 2 份文档',
        '次数  行  跨度  章节   小节 id',
        '   2  13     3  ## 丁  docs/a.md#丁',
        '   1   1     3  # 乙   docs/b.md#乙',
        '   1   5     8  ## 乙  docs/a.md#乙',
      ].join('\n'),
    );
  });

  it('-n 限制条数，抬头写明只显示前几条', () => {
    const got = String(cmdFind(['锚点'], { ...DEFAULT_OPTS, limit: 1 }, ctx));
    expect(got.split('\n')).toEqual([
      '3 节命中,来自 2 份文档(显示前 1)',
      '次数  行  跨度  章节   小节 id',
      '   2  13     3  ## 丁  docs/a.md#丁',
    ]);
  });

  it('零命中：文字带提示，JSON 是空数组', () => {
    expect(cmdFind(['没有的词'], DEFAULT_OPTS, ctx)).toBe(
      [
        '没有小节同时包含:没有的词',
        '按字面量匹配 —— 换个近义词,或拆成几个词(AND,不要求连着、不管顺序)',
      ].join('\n'),
    );
    expect(cmdFind(['没有的词'], { ...DEFAULT_OPTS, json: true }, ctx)).toEqual([]);
  });

  it('JSON 每条是不带 file 与 anchor 的小节，加次数', () => {
    expect(cmdFind(['锚点'], { ...DEFAULT_OPTS, json: true, limit: 1 }, ctx)).toEqual([
      {
        id: 'docs/a.md#丁',
        title: '丁',
        line: 13,
        span: 3,
        depth: 2,
        parent: 'docs/a.md#甲',
        crumb: ['甲', '丁'],
        count: 2,
      },
    ]);
  });

  it('不给关键词时报错', () => {
    expect(() => cmdFind([], DEFAULT_OPTS, ctx)).toThrow('find 要给关键词');
  });
});

describe('explore', () => {
  it('每条带从顶级标题到本节的路径', () => {
    expect(cmdExplore(['锚点'], DEFAULT_OPTS, ctx)).toBe(
      [
        'docs/a.md#丁  甲 › 丁  (13 行起,跨 3 行,命中 2)',
        'docs/b.md#乙  乙  (1 行起,跨 3 行,命中 1)',
        'docs/a.md#乙  甲 › 乙  (5 行起,跨 8 行,命中 1)',
        '',
        '加 --text 带上正文,或按上面的行号与跨度自己去读',
      ].join('\n'),
    );
  });

  it('--text 带上正文，每行是行号、tab、原文', () => {
    expect(cmdExplore(['锚点'], { ...DEFAULT_OPTS, text: true, limit: 1 }, ctx)).toBe(
      [
        'docs/a.md#丁  甲 › 丁  (13 行起,跨 3 行,命中 2)',
        '13\t## 丁',
        '14\t',
        '15\t锚点 锚点。',
        '',
      ].join('\n'),
    );
  });

  it('JSON 是完整的小节加次数；零命中与 find 同一句；不给关键词报错', () => {
    expect(cmdExplore(['锚点'], { ...DEFAULT_OPTS, json: true, limit: 1 }, ctx)).toMatchObject([
      { id: 'docs/a.md#丁', file: 'docs/a.md', anchor: '丁', crumb: ['甲', '丁'], count: 2 },
    ]);
    expect(
      String(cmdExplore(['没有的词'], DEFAULT_OPTS, ctx)).startsWith('没有小节同时包含:'),
    ).toBe(true);
    expect(() => cmdExplore([], DEFAULT_OPTS, ctx)).toThrow('explore 要给关键词');
  });
});

describe('section', () => {
  it('按 id 给正文，跨度含子节', () => {
    expect(cmdSection(['docs/a.md#丙'], DEFAULT_OPTS, ctx)).toBe(
      [
        'docs/a.md#丙  甲 › 乙 › 丙  (9 行起,跨 4 行)',
        '9\t### 丙',
        '10\t',
        '11\t更多',
        '12\t',
        '',
      ].join('\n'),
    );
  });

  it('一次给多个 id，读不到的放在末尾', () => {
    expect(cmdSection(['docs/b.md', 'docs/none.md#x'], DEFAULT_OPTS, ctx)).toBe(
      [
        'docs/b.md#乙  乙  (1 行起,跨 3 行)',
        '1\t# 乙',
        '2\t',
        '3\t锚点。',
        '',
        '读不到 docs/none.md',
      ].join('\n'),
    );
    expect(cmdSection(['docs/none.md#x'], DEFAULT_OPTS, ctx)).toBe('读不到 docs/none.md');
  });

  it('JSON 带 text；不给 id 报错', () => {
    expect(cmdSection(['docs/a.md#丙'], { ...DEFAULT_OPTS, json: true }, ctx)).toEqual([
      {
        id: 'docs/a.md#丙',
        title: '丙',
        line: 9,
        span: 4,
        depth: 3,
        parent: 'docs/a.md#乙',
        crumb: ['甲', '乙', '丙'],
        text: '### 丙\n\n更多\n',
      },
    ]);
    expect(() => cmdSection([], DEFAULT_OPTS, ctx)).toThrow('section 要给至少一个小节 id');
  });
});

describe('parseArgs', () => {
  it('带值的选项、开关与位置参数', () => {
    expect(parseArgs(['find', '锚点', '归一化', '-n', '3', '--re'])).toEqual({
      opts: { ...DEFAULT_OPTS, limit: 3, re: true },
      rest: ['find', '锚点', '归一化'],
    });
    expect(parseArgs(['outline', 'docs', '-d', '2', '-D', '1', '--anchor'])).toEqual({
      opts: { ...DEFAULT_OPTS, depth: 2, dirDepth: 1, anchor: true },
      rest: ['outline', 'docs'],
    });
    expect(
      parseArgs(['refs', '--top', '--deg', '--in', '-o', '-s', '--all', '--json', '--text']),
    ).toEqual({
      opts: {
        ...DEFAULT_OPTS,
        top: true,
        deg: true,
        showIn: true,
        showOut: true,
        showSrc: true,
        all: true,
        json: true,
        text: true,
      },
      rest: ['refs'],
    });
  });

  it('--help 在任何位置都接住；不认识的选项原样返回；带值的选项没给值时交给校验', () => {
    expect(parseArgs(['outline', '--help', '-h'])).toEqual({
      opts: DEFAULT_OPTS,
      rest: ['outline'],
    });
    expect(parseArgs(['outline', '--bogus'])).toBe('--bogus');
    expect(parseArgs(['find', '-n'])).toEqual({
      opts: { ...DEFAULT_OPTS, limit: Number.NaN },
      rest: ['find'],
    });
  });
});

describe('validate', () => {
  it('三条取值范围的提示', () => {
    expect(validate({ ...DEFAULT_OPTS, depth: 7 })).toBe(
      '--depth 取 0..6(0 = 每份文档只给一行汇总)',
    );
    expect(validate({ ...DEFAULT_OPTS, depth: -1 })).toBe(
      '--depth 取 0..6(0 = 每份文档只给一行汇总)',
    );
    expect(validate({ ...DEFAULT_OPTS, depth: Number.NaN })).toBe(
      '--depth 取 0..6(0 = 每份文档只给一行汇总)',
    );
    expect(validate({ ...DEFAULT_OPTS, limit: 0 })).toBe('--limit 取正整数');
    expect(validate({ ...DEFAULT_OPTS, dirDepth: 0 })).toBe(
      '--dir-depth 取正整数(1 = 只扫起点当层,不进子目录)',
    );
    expect(validate({ ...DEFAULT_OPTS, depth: 0, dirDepth: 1 })).toBeNull();
  });
});

describe('HELP', () => {
  it('五条命令与通用选项都在同一份帮助里', () => {
    for (const word of [
      'outline',
      'find',
      'section',
      'refs',
      'explore',
      '--json',
      '--all',
      '--top',
      '--text',
      '--re',
    ])
      expect(HELP).toContain(word);
  });
});
