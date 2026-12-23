// 打包时生成的产物和它们的磁盘缓存。新写的。
//
// 源素材进版本库，产物（大图、字体、接在一起的声音）不进，打包和开发服务器用到时生成。
// 生成一次要几秒，所以按决定产物的全部文件的内容记在磁盘上，内容没变就直接读出来。

import { createHash, randomUUID } from 'node:crypto';
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';

export interface AssetGenerator {
  /** 缓存的子目录名。只用字母、数字和连字符。 */
  readonly name: string;
  /** 这个部署路径归不归它生成。路径相对部署的根，例如 `original-assets/atlas.json`。 */
  readonly owns: (path: string) => boolean;
  /** 决定产物的全部文件的绝对路径：源素材和生成它的代码。有一个变了就重新生成。 */
  readonly inputs: () => readonly string[];
  /** 文件以外还影响产物的东西，例如编码库的版本号。 */
  readonly salt?: string;
  /** 键是部署路径，每个都要能通过 owns。 */
  readonly generate: () => Promise<ReadonlyMap<string, Buffer>>;
  /** 原样复制文件的生成器写 false：结果只留在内存里，不在磁盘上多存一份。 */
  readonly cache?: boolean;
}

export type Outputs = ReadonlyMap<string, Buffer>;

/** 缓存里记录有哪些产物的文件。最后写它，有它才算写完整了。 */
const INDEX = 'index.json';

function contentKey({ inputs, salt = '' }: AssetGenerator): string {
  const hash = createHash('sha256').update(salt);
  for (const path of inputs().toSorted()) {
    const content = readFileSync(path);
    hash.update(`\0${path}\0${content.length}\0`).update(content);
  }
  return hash.digest('hex').slice(0, 32);
}

/** 文件的大小和修改时间。没变时不用重读内容。 */
function stamp({ inputs }: AssetGenerator): string {
  return inputs()
    .map((path) => {
      const { size, mtimeMs } = statSync(path);
      return `${path}\0${size}\0${mtimeMs}`;
    })
    .join('\n');
}

function readStored(directory: string): Outputs | null {
  try {
    const paths: unknown = JSON.parse(readFileSync(join(directory, INDEX), 'utf8'));
    if (!Array.isArray(paths)) {
      return null;
    }
    return new Map(
      paths.map((path) => [String(path), readFileSync(join(directory, 'files', String(path)))]),
    );
  } catch {
    // 没有缓存，或者缓存不完整：重新生成。
    return null;
  }
}

/** 先写进临时目录再改名，读的一方看不到写了一半的缓存。旧的键删掉。 */
function store(parent: string, key: string, outputs: Outputs): void {
  const temporary = join(parent, `.${randomUUID()}`);
  for (const [path, content] of outputs) {
    const file = join(temporary, 'files', path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  mkdirSync(temporary, { recursive: true });
  writeFileSync(join(temporary, INDEX), JSON.stringify([...outputs.keys()]));
  rmSync(join(parent, key), { recursive: true, force: true });
  try {
    renameSync(temporary, join(parent, key));
  } catch {
    // 另一个进程刚写好了同一个键。
    rmSync(temporary, { recursive: true, force: true });
  }
  for (const old of readdirSync(parent)) {
    if (old !== key && !old.startsWith('.')) {
      rmSync(join(parent, old), { recursive: true, force: true });
    }
  }
}

async function load(generator: AssetGenerator, directory: string): Promise<Outputs> {
  if (generator.cache === false) {
    return generator.generate();
  }
  const parent = join(directory, generator.name);
  const key = contentKey(generator);
  const stored = readStored(join(parent, key));
  if (stored !== null) {
    return stored;
  }
  const outputs = await generator.generate();
  store(parent, key, outputs);
  return outputs;
}

/**
 * 返回取产物的函数。directory 放磁盘缓存。同时来的调用只生成一次；
 * 源文件变了下一次调用重新生成；生成失败时抛错，下一次调用重试。
 */
export function createAssetCache(
  directory: string,
): (generator: AssetGenerator) => Promise<Outputs> {
  const kept = new Map<string, { stamp: string; outputs: Promise<Outputs> }>();
  return async (generator) => {
    const now = stamp(generator);
    let entry = kept.get(generator.name);
    if (entry?.stamp !== now) {
      entry = { stamp: now, outputs: load(generator, directory) };
      kept.set(generator.name, entry);
    }
    try {
      return await entry.outputs;
    } catch (error) {
      if (kept.get(generator.name) === entry) {
        kept.delete(generator.name);
      }
      throw error;
    }
  };
}
