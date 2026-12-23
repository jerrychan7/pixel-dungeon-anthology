// 页面怎样取一个声音文件的字节：内嵌在主程序里的直接解开；进了声音包的，整包只下载一次，
// 那一段一到齐就给；别的单独下载。包的格式见 [sound-pack.ts](/src/shared/sound-pack.ts)。新写的。

import { isPacked, readSoundPack, SOUND_PACK } from '../shared/sound-pack';

export interface SoundFetcherOptions {
  /** 文件名 → 内嵌的 base64 data 地址。 */
  readonly inline: Readonly<Record<string, string>>;
  /** 下载素材目录里的一个单独的文件，取不到时拒绝。 */
  readonly fetchFile: (name: string) => Promise<ArrayBuffer>;
  /** 开始下载素材目录里的一个文件，返回内容的流，取不到时拒绝。 */
  readonly fetchStream: (name: string) => Promise<ReadableStream<Uint8Array>>;
  /** 声音包下载失败后，返回的 Promise 完成时再试一次。 */
  readonly beforeRetry: () => Promise<void>;
}

function fromDataUrl(url: string): ArrayBuffer {
  const text = atob(url.slice(url.indexOf(',') + 1));
  return Uint8Array.from(text, (char) => char.charCodeAt(0)).buffer;
}

interface Waiter {
  resolve(content: ArrayBuffer): void;
  reject(error: unknown): void;
}

/** 返回按文件名取字节的函数。每次返回新的一份，解码会把交给它的那份清空。 */
export function createSoundFetcher(
  options: SoundFetcherOptions,
): (name: string) => Promise<ArrayBuffer> {
  const { inline, fetchFile, fetchStream, beforeRetry } = options;
  // 包里已经到齐的各段，和还在等的请求。
  const arrived = new Map<string, ArrayBuffer>();
  const waiting = new Map<string, Waiter[]>();
  let started = false;
  // 下载结束以后是真。failure 是两次都失败时的原因。
  let finished = false;
  let failure: Error | null = null;

  const deliver = (name: string, content: ArrayBuffer): void => {
    arrived.set(name, content);
    for (const waiter of waiting.get(name) ?? []) {
      waiter.resolve(content.slice(0));
    }
    waiting.delete(name);
  };

  const missing = (name: string): Error => failure ?? new Error(`声音包里没有 ${name}`);

  const read = async (): Promise<void> => {
    await readSoundPack(await fetchStream(SOUND_PACK), deliver);
  };

  // 整包只下载一次。两次都失败的结果也记着，以后不再请求，刷新页面才重来。
  const download = async (): Promise<void> => {
    try {
      await read().catch(async () => {
        await beforeRetry();
        await read();
      });
    } catch (error) {
      failure = error instanceof Error ? error : new Error(String(error));
    }
    finished = true;
    for (const [name, waiters] of waiting) {
      for (const waiter of waiters) {
        waiter.reject(missing(name));
      }
    }
    waiting.clear();
  };

  const fromPack = (name: string): Promise<ArrayBuffer> => {
    const content = arrived.get(name);
    if (content !== undefined) {
      return Promise.resolve(content.slice(0));
    }
    if (finished) {
      return Promise.reject(missing(name));
    }
    const result = new Promise<ArrayBuffer>((resolve, reject) => {
      waiting.set(name, [...(waiting.get(name) ?? []), { resolve, reject }]);
    });
    if (!started) {
      started = true;
      void download();
    }
    return result;
  };

  return async (name) => {
    const url = inline[name];
    if (url !== undefined) {
      return fromDataUrl(url);
    }
    return isPacked(name) ? fromPack(name) : fetchFile(name);
  };
}
