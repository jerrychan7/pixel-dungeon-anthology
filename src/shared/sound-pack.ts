// 声音包：几个 MP3 的原始字节首尾相接成一个文件，位置表放在文件开头。不重新编码，每一段和原文件
// 逐字节相同。打包时由 [audio.ts](/scripts/lib/generated-assets/audio.ts) 写，页面由
// [sound-fetcher.ts](/src/platform/sound-fetcher.ts) 读。新写的。
//
// 格式：4 字节小端整数 n；n 字节 UTF-8 的 JSON `[[文件名, 长度], …]`；之后按这个次序接各个文件。

/** 声音包的文件名。部署路径是素材目录加这个名字。 */
export const SOUND_PACK = 'sounds.pack';

/**
 * 哪些声音文件拼进包，别的单独下载。打包和页面都按这一条判断。
 * 要把三首曲子也拼进去，改成 `name.endsWith('.mp3')`。
 */
export function isPacked(name: string): boolean {
  return name.startsWith('snd_');
}

const HEADER_LENGTH = 4;

/** 各段按文件名排序，结果和交进来的次序无关。 */
export function encodeSoundPack(files: ReadonlyMap<string, Uint8Array>): Uint8Array<ArrayBuffer> {
  const sorted = [...files].toSorted(([a], [b]) => (a < b ? -1 : 1));
  const header = new TextEncoder().encode(
    JSON.stringify(sorted.map(([name, content]) => [name, content.length])),
  );
  const length = sorted.reduce(
    (sum, [, content]) => sum + content.length,
    HEADER_LENGTH + header.length,
  );
  const pack = new Uint8Array(length);
  new DataView(pack.buffer).setUint32(0, header.length, true);
  let at = HEADER_LENGTH;
  for (const content of [header, ...sorted.map(([, part]) => part)]) {
    pack.set(content, at);
    at += content.length;
  }
  return pack;
}

/**
 * 返回每个文件在包里的起点和长度。包不完整或者不是这种文件时抛错，例如下载到一半断了、
 * 服务器用首页应答：按错的位置切出来的东西解码器可能照样收下。
 */
export function readSoundPack(pack: ArrayBuffer): ReadonlyMap<string, readonly [number, number]> {
  const size = new DataView(pack).getUint32(0, true);
  const list: unknown = JSON.parse(
    new TextDecoder().decode(new Uint8Array(pack, HEADER_LENGTH, size)),
  );
  if (!Array.isArray(list)) {
    throw new Error('声音包开头不是位置表');
  }
  const entries = new Map<string, readonly [number, number]>();
  let start = HEADER_LENGTH + size;
  for (const item of list) {
    const pair: readonly unknown[] = Array.isArray(item) ? item : [];
    const [name, length] = pair;
    if (typeof name !== 'string' || typeof length !== 'number') {
      throw new Error('声音包的位置表里有认不出的一项');
    }
    entries.set(name, [start, length]);
    start += length;
  }
  if (start !== pack.byteLength) {
    throw new Error(`声音包应有 ${start} 字节，实际 ${pack.byteLength} 字节`);
  }
  return entries;
}
