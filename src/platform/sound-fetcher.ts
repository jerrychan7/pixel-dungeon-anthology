// 页面怎样取一个声音文件的字节：内嵌在主程序里的直接解开；进了声音包的，整包只下载一次，
// 那一段一到齐就给；别的单独下载。交出去的字节不再留着，再要时重新下载整包（一般从浏览器缓存里读）。包的格式见 [sound-pack.ts](/src/shared/sound-pack.ts)。新写的。

import { isPacked, readSoundPack, SOUND_PACK } from '../shared/sound-pack';

export interface SoundFetcherOptions {
  /** 文件名 → 内嵌的 base64 data 地址。 */
  readonly inline: Readonly<Record<string, string>>;
  /** 下载素材目录里的一个单独的文件，取不到时拒绝。 */
  readonly fetchFile: (name: string) => Promise<ArrayBuffer>;
  /** 开始下载素材目录里的一个文件，返回内容的流，取不到时拒绝。signal 中止时停止下载。 */
  readonly fetchStream: (name: string, signal: AbortSignal) => Promise<ReadableStream<Uint8Array>>;
  /** 下载声音包时这么多毫秒没有收到新数据，就中止，当作失败。 */
  readonly stallMs: number;
  /** 声音包下载失败后，返回的 Promise 完成时再试一次。 */
  readonly beforeRetry: () => Promise<void>;
}

export interface SoundFetcher {
  /** 取一个声音文件的字节。每次返回单独的一份，解码会把交给它的那份清空。 */
  readonly load: (name: string) => Promise<ArrayBuffer>;
  /** 声音包第一次下载结束（下完，或者重试以后仍然失败）时完成，不会拒绝。 */
  readonly packDone: Promise<void>;
}

function fromDataUrl(url: string): ArrayBuffer {
  const text = atob(url.slice(url.indexOf(',') + 1));
  return Uint8Array.from(text, (char) => char.charCodeAt(0)).buffer;
}

const asError = (error: unknown): Error =>
  error instanceof Error ? error : new Error(String(error));

/** 打开一个下载流。等应答和等下一块数据超过 stallMs 时中止下载，流以错误结束。 */
async function watched(
  open: (signal: AbortSignal) => Promise<ReadableStream<Uint8Array>>,
  stallMs: number,
): Promise<ReadableStream<Uint8Array>> {
  const controller = new AbortController();
  const inTime = <T>(work: Promise<T>): Promise<T> =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const error = new Error(`${stallMs / 1000} 秒没有收到声音包的新数据`);
        controller.abort(error);
        reject(error);
      }, stallMs);
      work.then(
        (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        (error: unknown) => {
          clearTimeout(timer);
          reject(asError(error));
        },
      );
    });
  const reader = (await inTime(open(controller.signal))).getReader();
  return new ReadableStream({
    async pull(stream) {
      const { done, value } = await inTime(reader.read());
      if (done) {
        stream.close();
      } else {
        stream.enqueue(value);
      }
    },
    cancel: () => reader.cancel(),
  });
}

interface Waiter {
  resolve(content: ArrayBuffer): void;
  reject(error: Error): void;
}

export function createSoundFetcher(options: SoundFetcherOptions): SoundFetcher {
  const { inline, fetchFile, fetchStream, stallMs, beforeRetry } = options;
  // 到齐了还没人取的各段，和还在等的请求。
  const arrived = new Map<string, ArrayBuffer>();
  const waiting = new Map<string, Waiter[]>();
  // 包里有哪些文件，下完一次以后才知道。
  let known: ReadonlySet<string> | null = null;
  let downloading = false;
  // 两次都失败时的原因。记着，以后不再请求，刷新页面才重来。
  let failure: Error | null = null;
  let finishFirst: () => void = () => {};
  const packDone = new Promise<void>((resolve) => {
    finishFirst = resolve;
  });

  const missing = (name: string): Error => failure ?? new Error(`声音包里没有 ${name}`);

  const download = async (): Promise<void> => {
    downloading = true;
    const seen = new Set<string>();
    const deliver = (name: string, content: ArrayBuffer): void => {
      seen.add(name);
      const waiters = waiting.get(name);
      if (waiters !== undefined) {
        for (const waiter of waiters) {
          waiter.resolve(content.slice(0));
        }
        waiting.delete(name);
      } else if (inline[name] === undefined) {
        arrived.set(name, content);
      }
    };
    const read = async (): Promise<void> => {
      await readSoundPack(
        await watched((signal) => fetchStream(SOUND_PACK, signal), stallMs),
        deliver,
      );
    };
    try {
      await read().catch(async () => {
        await beforeRetry();
        await read();
      });
      known = seen;
    } catch (error) {
      failure = asError(error);
    }
    downloading = false;
    finishFirst();
    for (const [name, waiters] of waiting) {
      // 这一遍交出过的段，是交出以后又有人要，下面再下一遍。
      if (failure !== null || !seen.has(name)) {
        for (const waiter of waiters) {
          waiter.reject(missing(name));
        }
        waiting.delete(name);
      }
    }
    if (waiting.size > 0) {
      void download();
    }
  };

  const fromPack = (name: string): Promise<ArrayBuffer> => {
    const content = arrived.get(name);
    if (content !== undefined) {
      arrived.delete(name);
      return Promise.resolve(content);
    }
    if (failure !== null || (known !== null && !known.has(name))) {
      return Promise.reject(missing(name));
    }
    const result = new Promise<ArrayBuffer>((resolve, reject) => {
      waiting.set(name, [...(waiting.get(name) ?? []), { resolve, reject }]);
    });
    if (!downloading) {
      void download();
    }
    return result;
  };

  const load = async (name: string): Promise<ArrayBuffer> => {
    const url = inline[name];
    if (url !== undefined) {
      return fromDataUrl(url);
    }
    return isPacked(name) ? fromPack(name) : fetchFile(name);
  };
  return { load, packDone };
}
