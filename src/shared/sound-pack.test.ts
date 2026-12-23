import { describe, expect, it } from 'vitest';
import { encodeSoundPack, isPacked, PACK_ORDER, readSoundPack } from './sound-pack';
import { chunked } from './testing-stream';

const bytes = (text: string) => new TextEncoder().encode(text);
const files = (...names: string[]) => new Map(names.map((name) => [name, bytes(`<${name}>`)]));

async function read(pack: Uint8Array, size: number) {
  const found: [string, string][] = [];
  await readSoundPack(chunked(pack, size), (name, content) => {
    found.push([name, new TextDecoder().decode(content)]);
  });
  return found;
}

describe('声音包', () => {
  it('不管流分成多大的块，切出的每一段都和原文件相同', async () => {
    const pack = encodeSoundPack(files('b', 'a'));
    for (const size of [1, 3, 7, pack.length]) {
      await expect(read(pack, size)).resolves.toEqual([
        ['a', '<a>'],
        ['b', '<b>'],
      ]);
    }
  });

  it('先用到的排在前面，其余按名字，和交进来的次序无关', async () => {
    const [first, second] = PACK_ORDER;
    const names = ['z', second ?? '', 'a', first ?? ''];
    const pack = encodeSoundPack(files(...names));

    expect((await read(pack, pack.length)).map(([name]) => name)).toEqual([
      first,
      second,
      'a',
      'z',
    ]);
    expect(encodeSoundPack(files(...names.toReversed()))).toEqual(pack);
  });

  it('缺尾巴、多字节、根本不是声音包时拒绝，已经到齐的段照样交出', async () => {
    const pack = encodeSoundPack(files('a', 'b'));
    const found: string[] = [];
    const short = readSoundPack(chunked(pack.slice(0, -1), 4), (name) => found.push(name));

    await expect(short).rejects.toThrow('没有下完整');
    expect(found).toEqual(['a']);
    await expect(read(new Uint8Array([...pack, 0]), 5)).rejects.toThrow('长');
    await expect(read(bytes('<!doctype html>'), 5)).rejects.toThrow('不是声音包');
    await expect(read(new Uint8Array(0), 5)).rejects.toThrow('没有下完整');
  });

  it('短声音进包，曲子不进', () => {
    expect([isPacked('snd_hit.mp3'), isPacked('theme.mp3')]).toEqual([true, false]);
  });
});
