import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  symlink,
  utimes,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { type AssetGenerator, contentKey, createAssetCache } from './cache.ts';
import { snapshotCode } from './code-files.ts';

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

test.each([
  ['被截断', ''],
  ['长度没变、内容坏了', 'x'],
])('缓存里的文件%s时重新生成', async (_, broken) => {
  const cache = join(root, 'cache');
  const first = generator();
  await createAssetCache(cache)(first);
  await writeFile(join(cache, 'g', contentKey(first), 'files/out'), broken);
  const second = generator();

  const outputs = await createAssetCache(cache)(second);

  expect(outputs.get('out')?.toString()).toBe('a');
  expect(second.generate).toHaveBeenCalledOnce();
  const third = generator();
  await createAssetCache(cache)(third);
  expect(third.generate).not.toHaveBeenCalled();
});

test('缓存键里的代码部分是载入时的内容', async () => {
  const entry = join(root, 'code.ts');
  await writeFile(entry, 'export const a = 1;');
  const loaded = { ...generator(), code: snapshotCode(entry) };
  const key = contentKey(loaded);

  await writeFile(entry, 'export const a = 2;');

  expect(contentKey(loaded)).toBe(key);
  expect(contentKey({ ...loaded, code: snapshotCode(entry) })).not.toBe(key);
});

test('清理时条目已经被别的进程删掉，不算写不进', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const parent = join(root, 'cache/g');
  await mkdir(parent, { recursive: true });
  // 指向不存在位置的链接：列目录时看得到，取状态时是 ENOENT。
  await symlink(join(root, 'nothing'), join(parent, '.gone'));

  await createAssetCache(join(root, 'cache'))(generator());

  expect(warn).not.toHaveBeenCalled();
  warn.mockRestore();
});
