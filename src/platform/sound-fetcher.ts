// 页面怎样取一个声音文件的字节：内嵌在主程序里的直接解开；进了声音包的，整包下载一次再切出那一段；
// 别的单独下载。包的格式见 [sound-pack.ts](/src/shared/sound-pack.ts)。新写的。

import { isPacked, readSoundPack, SOUND_PACK } from '../shared/sound-pack';

export interface SoundFetcherOptions {
  /** 文件名 → 内嵌的 base64 data 地址。 */
  readonly inline: Readonly<Record<string, string>>;
  /** 下载素材目录里的一个文件，取不到时拒绝。 */
  readonly fetchFile: (name: string) => Promise<ArrayBuffer>;
  /** 声音包下载失败后，返回的 Promise 完成时再试一次。 */
  readonly beforeRetry: () => Promise<void>;
}

function fromDataUrl(url: string): ArrayBuffer {
  const text = atob(url.slice(url.indexOf(',') + 1));
  return Uint8Array.from(text, (char) => char.charCodeAt(0)).buffer;
}

/** 返回按文件名取字节的函数。每次返回新的一份，解码会把交给它的那份清空。 */
export function createSoundFetcher(
  options: SoundFetcherOptions,
): (name: string) => Promise<ArrayBuffer> {
  const { inline, fetchFile, beforeRetry } = options;

  const fetchPack = async () => {
    const content = await fetchFile(SOUND_PACK);
    return { content, entries: readSoundPack(content) };
  };
  // 整包只下载一次。两次都失败的结果也记着，以后不再请求，刷新页面才重来。
  let pack: ReturnType<typeof fetchPack> | null = null;

  return async (name) => {
    const url = inline[name];
    if (url !== undefined) {
      return fromDataUrl(url);
    }
    if (!isPacked(name)) {
      return fetchFile(name);
    }
    pack ??= fetchPack().catch(async () => {
      await beforeRetry();
      return fetchPack();
    });
    const { content, entries } = await pack;
    const entry = entries.get(name);
    if (entry === undefined) {
      throw new Error(`声音包里没有 ${name}`);
    }
    const [start, length] = entry;
    return content.slice(start, start + length);
  };
}
