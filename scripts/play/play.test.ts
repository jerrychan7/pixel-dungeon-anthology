import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { EXIT_MISMATCH, EXIT_OK, EXIT_USAGE, run, type Output } from './session.ts';

let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'pd-play-'));
});

afterAll(() => {
  rmSync(dir, { recursive: true, force: true });
});

function play(...argv: string[]): Promise<Output> {
  return run(argv, dir);
}

function fileText(name: string): string {
  return readFileSync(join(dir, name), 'utf8');
}

async function create(name: string): Promise<void> {
  const result = await play('new', '--file', name, '--seed', '3');
  expect(result.err).toBe('');
  expect(result.code).toBe(EXIT_OK);
}

describe('命令写错', () => {
  it.each([
    [[]],
    [['fly']],
    [['new']],
    [['new', '--file', 'a.json', '--class', 'BARD']],
    [['new', '--file', 'a.json', '--lang', 'xx']],
    [['new', '--file', 'a.json', '--seed', 'x']],
    [['act']],
    [['act', 'missing.json', 'explore']],
    [['look', 'missing.json', '--seed', '1']],
  ])('%j 返回退出码 2 和用法', async (argv) => {
    const result = await play(...argv);
    expect(result.code).toBe(EXIT_USAGE);
    expect(result.err).toContain('用法');
  });
});

describe('一局', () => {
  it('new 不覆盖已有文件', async () => {
    await create('exists.json');
    expect((await play('new', '--file', 'exists.json')).code).toBe(EXIT_USAGE);
  });

  it('执行过的命令记进文件，每次重放得到同样的局面', async () => {
    await create('a.json');
    expect((await play('act', 'a.json', 'explore')).code).toBe(EXIT_OK);
    expect((await play('debug', 'a.json', 'hp', '5')).code).toBe(EXIT_OK);
    expect((await play('act', 'a.json', 'wait 2')).code).toBe(EXIT_OK);

    const saved: unknown = JSON.parse(fileText('a.json'));
    expect(saved).toMatchObject({
      seed: 3,
      heroClass: 'WARRIOR',
      lang: 'en',
      entries: [{ act: ['explore'] }, { debug: ['hp', '5'] }, { act: ['wait 2'] }],
    });

    const first = await play('look', 'a.json', '--json');
    const second = await play('look', 'a.json', '--json');
    expect(first.code).toBe(EXIT_OK);
    expect(second.out).toBe(first.out);
  });

  it('开局以后不看背包就能按编号用物品', async () => {
    await create('use.json');
    const result = await play('act', 'use.json', 'use 2 DROP');
    expect(result.err).toBe('');
    expect(result.code).toBe(EXIT_OK);
    // 重放以后编号还对得上
    expect((await play('act', 'use.json', 'wait')).code).toBe(EXIT_OK);
  });

  it('换层的调试命令能重放', async () => {
    await create('deep.json');
    expect((await play('debug', 'deep.json', 'depth', '3')).code).toBe(EXIT_OK);
    const result = await play('look', 'deep.json', '--json');
    expect(JSON.parse(result.out)).toMatchObject({ status: { depth: 3 } });
  });

  it('换语言只改输出，不影响重放', async () => {
    await create('lang.json');
    expect((await play('act', 'lang.json', 'explore')).code).toBe(EXIT_OK);
    const result = await play('look', 'lang.json', 'bag', '--lang', 'zh-Hans');
    expect(result.code).toBe(EXIT_OK);
    expect(result.out).toMatch(/[一-鿿]/);
  });

  it('写错的命令和不能做的调试命令不改文件', async () => {
    await create('bad.json');
    const before = fileText('bad.json');
    expect((await play('act', 'bad.json', 'dance')).code).toBe(EXIT_USAGE);
    expect((await play('debug', 'bad.json', 'hp', '999')).code).toBe(EXIT_USAGE);
    expect((await play('debug', 'bad.json', 'fly')).code).toBe(EXIT_USAGE);
    expect((await play('look', 'bad.json', 'at', '1')).code).toBe(EXIT_USAGE);
    expect(fileText('bad.json')).toBe(before);
  });

  it('看一格能返回地形', async () => {
    await create('at.json');
    const result = await play('look', 'at.json', 'at', '16', '7');
    expect(result.err).toBe('');
    expect(result.code).toBe(EXIT_OK);
  });

  it('重放结果对不上时指出第几条，不给局面', async () => {
    await create('tamper.json');
    await play('act', 'tamper.json', 'wait 1');
    await play('act', 'tamper.json', 'explore');
    const text = fileText('tamper.json');
    // 把第二条改成别的命令，摘要就对不上了。
    writeFileSync(join(dir, 'tamper.json'), text.replace('"explore"', '"wait 3"'));
    const result = await play('look', 'tamper.json');
    expect(result.code).toBe(EXIT_MISMATCH);
    expect(result.err).toContain('第 2 条');
    expect(result.out).toBe('');
  });
});
