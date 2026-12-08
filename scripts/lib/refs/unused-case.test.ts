// unusedDocs 怎么对待链接目标的大小写：文档都在临时目录里现写，不依赖工作区，也不联网。
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildIndex, unusedDocs } from './query.ts';

let root: string;

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'refs-unused-case-'));
});

afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

function write(rel: string, text: string): void {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, text);
}

// docs/x.md 只被 docs/index.md 链接，链接目标由 link 决定；docs/lonely.md 没有人链接。
function writeXDocs(link: string): void {
  write('docs/x.md', '# x\n正文。\n');
  write('docs/index.md', `[x](${link})\n`);
  write('docs/lonely.md', '# 没有人链接到这里\n');
}

// docs/sub/b.md 只能通过指向目录 docs/sub 的链接被引用到，链接目标由 link 决定。
function writeSubDocs(link: string): void {
  write('docs/sub/b.md', '# b\n');
  write('docs/index2.md', `[dir](${link})\n`);
}

describe('unusedDocs 与链接目标的大小写', () => {
  it('链接里的文件名大小写与实际文件不同，也算被引用', () => {
    writeXDocs('./X.md');
    const unused = unusedDocs(buildIndex(root), root);
    expect(unused).not.toContain('docs/x.md');
    expect(unused).toContain('docs/lonely.md');
    expect(unused).toEqual(['docs/index.md', 'docs/lonely.md']);
  });

  it('链接里的目录名大小写与实际目录不同，目录下的文档也算被引用', () => {
    writeSubDocs('./Sub/');
    expect(unusedDocs(buildIndex(root), root)).toEqual(['docs/index2.md']);
  });

  it('链接大小写与实际文件完全一致时，没被引用的文档照样列出来', () => {
    writeXDocs('./x.md');
    const unused = unusedDocs(buildIndex(root), root);
    expect(unused).not.toContain('docs/x.md');
    expect(unused).toEqual(['docs/index.md', 'docs/lonely.md']);
  });

  it('目录链接大小写与实际目录完全一致时，目录下的文档同样算被引用', () => {
    writeSubDocs('./sub/');
    expect(unusedDocs(buildIndex(root), root)).toEqual(['docs/index2.md']);
  });

  it('文档用不同的大小写链到自己，仍然只算引用自己', () => {
    write('docs/self.md', '[自己](./SELF.md#小节)\n');
    expect(unusedDocs(buildIndex(root), root)).toEqual(['docs/self.md']);
  });
});
