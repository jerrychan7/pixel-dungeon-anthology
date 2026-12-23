import { describe, expect, it } from 'vitest';
import { encodeSoundPack, isPacked, readSoundPack } from './sound-pack';

const bytes = (text: string) => new TextEncoder().encode(text);
const files = (...names: string[]) => new Map(names.map((name) => [name, bytes(`<${name}>`)]));

describe('声音包', () => {
  it('位置表指到的每一段和原文件相同', () => {
    const pack = encodeSoundPack(files('b', 'a'));
    const entries = readSoundPack(pack.buffer);

    expect([...entries.keys()]).toEqual(['a', 'b']);
    for (const [name, [start, length]] of entries) {
      expect(new TextDecoder().decode(pack.subarray(start, start + length))).toBe(`<${name}>`);
    }
  });

  it('交进来的次序不影响结果', () => {
    expect(encodeSoundPack(files('a', 'b'))).toEqual(encodeSoundPack(files('b', 'a')));
  });

  it('缺了尾巴或者根本不是声音包时抛错', () => {
    const pack = encodeSoundPack(files('a', 'b'));
    expect(() => readSoundPack(pack.slice(0, -1).buffer)).toThrow('字节');
    expect(() => readSoundPack(bytes('<!doctype html>').buffer)).toThrow(RangeError);
  });

  it('短声音进包，曲子不进', () => {
    expect([isPacked('snd_hit.mp3'), isPacked('theme.mp3')]).toEqual([true, false]);
  });
});
