// 声音包：几个 MP3 的原始字节首尾相接成一个文件，位置表放在文件开头。不重新编码，每一段和原文件
// 逐字节相同。页面边下载边切，一段到齐了就能解码，不用等整包。打包时由
// [audio.ts](/scripts/lib/generated-assets/audio.ts) 写，页面由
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

/**
 * 包里排在前面的文件，按刚进游戏时大致先用到的次序；排在前面的先下完、先能放。
 * 没列在这里的按文件名接在后面。
 */
export const PACK_ORDER: readonly string[] = [
  'snd_click.mp3',
  'snd_step.mp3',
  'snd_door_open.mp3',
  'snd_hit.mp3',
  'snd_miss.mp3',
  'snd_item.mp3',
  'snd_gold.mp3',
  'snd_water.mp3',
  'snd_secret.mp3',
  'snd_unlock.mp3',
  'snd_eat.mp3',
  'snd_drink.mp3',
  'snd_read.mp3',
  'snd_trap.mp3',
  'snd_descend.mp3',
];

const LENGTH_BYTES = 4;
// 位置表远小于这个数。开头读出更大的数说明下到的不是声音包，不用再往下读。
const MAX_HEADER = 65_536;

function position(name: string): number {
  const at = PACK_ORDER.indexOf(name);
  return at === -1 ? PACK_ORDER.length : at;
}

/** 各段按 PACK_ORDER 排，其余按文件名，结果和交进来的次序无关。 */
export function encodeSoundPack(files: ReadonlyMap<string, Uint8Array>): Uint8Array<ArrayBuffer> {
  const sorted = [...files].toSorted(([a], [b]) => position(a) - position(b) || (a < b ? -1 : 1));
  const header = new TextEncoder().encode(
    JSON.stringify(sorted.map(([name, content]) => [name, content.length])),
  );
  const length = sorted.reduce(
    (sum, [, content]) => sum + content.length,
    LENGTH_BYTES + header.length,
  );
  const pack = new Uint8Array(length);
  new DataView(pack.buffer).setUint32(0, header.length, true);
  let at = LENGTH_BYTES;
  for (const content of [header, ...sorted.map(([, part]) => part)]) {
    pack.set(content, at);
    at += content.length;
  }
  return pack;
}

function parseHeader(bytes: Uint8Array): (readonly [string, number])[] {
  const list: unknown = JSON.parse(new TextDecoder().decode(bytes));
  if (!Array.isArray(list)) {
    throw new Error('声音包开头不是位置表');
  }
  return list.map((item) => {
    const pair: readonly unknown[] = Array.isArray(item) ? item : [];
    const [name, length] = pair;
    if (typeof name !== 'string' || typeof length !== 'number') {
      throw new Error('声音包的位置表里有认不出的一项');
    }
    return [name, length] as const;
  });
}

function join(head: Uint8Array, tail: Uint8Array): Uint8Array {
  const all = new Uint8Array(head.length + tail.length);
  all.set(head);
  all.set(tail, head.length);
  return all;
}

/**
 * 从下载流里读声音包，每个文件的字节到齐时交给 onFile，给的是单独的一份。
 * 流提前结束、多出字节或者不是这种文件时拒绝；在那以前已经交出去的各段是完整的。
 */
export async function readSoundPack(
  stream: ReadableStream<Uint8Array>,
  onFile: (name: string, content: ArrayBuffer) => void,
): Promise<void> {
  const reader = stream.getReader();
  // 已经到了、还没交出去的字节。整个包只有几百 KiB，复制几次不要紧。
  let pending: Uint8Array = new Uint8Array(0);
  // 读出位置表以前是空的。
  let files: (readonly [string, number])[] = [];
  const header = { read: false };
  let next = 0;

  const take = (length: number): Uint8Array => {
    const part = pending.slice(0, length);
    pending = pending.subarray(length);
    return part;
  };
  const consume = (): void => {
    if (!header.read) {
      if (pending.length < LENGTH_BYTES) {
        return;
      }
      const size = new DataView(pending.buffer, pending.byteOffset).getUint32(0, true);
      if (size > MAX_HEADER) {
        throw new Error('下到的不是声音包');
      }
      if (pending.length < LENGTH_BYTES + size) {
        return;
      }
      take(LENGTH_BYTES);
      files = parseHeader(take(size));
      header.read = true;
    }
    for (let file = files[next]; file !== undefined; file = files[next]) {
      const [name, length] = file;
      if (pending.length < length) {
        return;
      }
      next += 1;
      onFile(name, Uint8Array.from(take(length)).buffer);
    }
    if (pending.length > 0) {
      throw new Error('声音包比位置表写的长');
    }
  };

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      pending = join(pending, value);
      consume();
    }
    if (!header.read || next < files.length) {
      throw new Error('声音包没有下完整');
    }
  } catch (error) {
    // 不读了就让连接停下。
    reader.cancel().catch(() => {});
    throw error;
  }
}
