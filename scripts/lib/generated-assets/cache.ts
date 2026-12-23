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
import { type CodeSnapshot, hashFiles } from './code-files.ts';

export interface AssetGenerator {
  /** 缓存的子目录名。只用字母、数字和连字符。 */
  readonly name: string;
  /** 这个部署路径归不归它生成。路径相对部署的根，例如 `original-assets/atlas.json`。 */
  readonly owns: (path: string) => boolean;
  /**
   * 产物里哪些部署路径的网址要带内容哈希，见 [generated-assets.plugin.ts](/scripts/generated-assets.plugin.ts)。
   * 不用生成就能列出来。
   */
  readonly hashed?: () => readonly string[];
  /** 决定产物的源素材的绝对路径。有一个变了就重新生成。 */
  readonly inputs: () => readonly string[];
  /** 生成它的代码，用 snapshotCode 在模块载入时取。 */
  readonly code?: CodeSnapshot;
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

/** 由 salt、代码的哈希和每个输入文件的内容算出，和项目放在机器上的哪个目录无关。 */
export function contentKey({ inputs, code, salt = '' }: AssetGenerator): string {
  const hash = createHash('sha256').update(`${salt}\0${code?.digest ?? ''}`);
  hashFiles(hash, inputs());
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

/** 缓存索引里的一项。长度和哈希用来认出断电或截断以后留下的坏文件。 */
interface Stored {
  readonly path: string;
  readonly bytes: number;
  readonly sha256: string;
}

const describe = (path: string, content: Buffer): Stored => ({
  path,
  bytes: content.length,
  sha256: createHash('sha256').update(content).digest('hex'),
});

function isStored(value: unknown): value is Stored {
  return (
    typeof value === 'object' &&
    value !== null &&
    'path' in value &&
    typeof value.path === 'string' &&
    'bytes' in value &&
    typeof value.bytes === 'number' &&
    'sha256' in value &&
    typeof value.sha256 === 'string'
  );
}

function readStored(directory: string): Outputs | null {
  try {
    const index: unknown = JSON.parse(readFileSync(join(directory, INDEX), 'utf8'));
    if (!Array.isArray(index) || !index.every(isStored)) {
      return null;
    }
    const outputs = new Map<string, Buffer>();
    for (const { path, bytes, sha256 } of index) {
      const content = readFileSync(join(directory, 'files', path));
      const actual = describe(path, content);
      if (actual.bytes !== bytes || actual.sha256 !== sha256) {
        return null;
      }
      outputs.set(path, content);
    }
    return outputs;
  } catch {
    // 没有缓存，或者缓存不完整：重新生成。
    return null;
  }
}

/** 别的进程可能正在写它的临时目录，放了这么久还在的才是上次中断留下的。 */
const ABANDONED_MS = 60 * 60 * 1000;

/** 先写进临时目录再改名，读的一方看不到写了一半的缓存。旧的键和中断留下的临时目录删掉。 */
function store(parent: string, key: string, outputs: Outputs): void {
  const temporary = join(parent, `.${randomUUID()}`);
  try {
    mkdirSync(temporary, { recursive: true });
    for (const [path, content] of outputs) {
      const file = join(temporary, 'files', path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, content);
    }
    const index = Array.from(outputs, ([path, content]) => describe(path, content));
    writeFileSync(join(temporary, INDEX), JSON.stringify(index));
    rmSync(join(parent, key), { recursive: true, force: true });
    try {
      renameSync(temporary, join(parent, key));
    } catch (error) {
      // 另一个进程刚写好了同一个键时改名失败是正常的。
      if (readStored(join(parent, key)) === null) {
        throw error;
      }
    }
    for (const name of readdirSync(parent)) {
      const path = join(parent, name);
      let inUse = false;
      if (name.startsWith('.')) {
        // 另一个进程可能刚把它的临时目录改名或删掉。
        const found = statSync(path, { throwIfNoEntry: false });
        if (found === undefined) {
          continue;
        }
        inUse = Date.now() - found.mtimeMs < ABANDONED_MS;
      }
      if (name !== key && !inUse) {
        rmSync(path, { recursive: true, force: true });
      }
    }
  } finally {
    rmSync(temporary, { recursive: true, force: true });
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
  // 生成途中源文件又改了的话，这份结果对应哪个内容说不清，不记。
  if (contentKey(generator) === key) {
    try {
      store(parent, key, outputs);
    } catch (error) {
      console.warn(`生成缓存写不进 ${parent}，下次重新生成。`, error);
    }
  }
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
