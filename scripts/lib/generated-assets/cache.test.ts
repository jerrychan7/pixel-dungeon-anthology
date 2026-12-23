import { mkdir, mkdtemp, readdir, readFile, rm, utimes, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { type AssetGenerator, createAssetCache } from './cache.ts';

let root: string;
let source: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'asset-cache-'));
  source = join(root, 'source');
  await writeFile(source, 'a');
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});

function generator(during: () => Promise<void> = () => Promise.resolve()) {
  const generate = vi.fn<AssetGenerator['generate']>(async () => {
    const content = await readFile(source);
    await during();
    return new Map([['out', content]]);
  });
  return { name: 'g', owns: () => true, inputs: () => [source], generate };
}

test('生成途中源文件改了，结果不记进缓存', async () => {
  const changing = generator(() => writeFile(source, 'bb'));

  await createAssetCache(join(root, 'cache'))(changing);

  await expect(readdir(join(root, 'cache'))).rejects.toThrow('ENOENT');
});

test('缓存目录写不进时警告后照常给出产物', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  // 缓存目录的位置上是个文件。
  await writeFile(join(root, 'cache'), '');

  const outputs = await createAssetCache(join(root, 'cache'))(generator());

  expect(outputs.get('out')?.toString()).toBe('a');
  expect(warn).toHaveBeenCalledOnce();
  warn.mockRestore();
});

test('中断留下的临时目录清掉，别的进程刚建的不动', async () => {
  const parent = join(root, 'cache/g');
  await mkdir(join(parent, '.old'), { recursive: true });
  await mkdir(join(parent, '.fresh'));
  const yesterday = new Date(Date.now() - 24 * 3600 * 1000);
  await utimes(join(parent, '.old'), yesterday, yesterday);

  await createAssetCache(join(root, 'cache'))(generator());

  const left = await readdir(parent);
  expect(left).toHaveLength(2);
  expect(left).toContain('.fresh');
  expect(left).not.toContain('.old');
});
