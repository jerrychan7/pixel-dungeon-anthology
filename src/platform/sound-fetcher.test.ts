import { describe, expect, it, vi } from 'vitest';
import { encodeSoundPack, SOUND_PACK } from '../shared/sound-pack';
import { createSoundFetcher } from './sound-fetcher';

const bytes = (text: string) => new TextEncoder().encode(text);
const decode = (content: ArrayBuffer) => new TextDecoder().decode(content);
const PACK = encodeSoundPack(
  new Map([
    ['snd_a', bytes('aa')],
    ['snd_b', bytes('bbb')],
  ]),
).buffer;

function create(answers: (ArrayBuffer | Error)[]) {
  const fetchFile = vi.fn((_name: string) => {
    const answer = answers.shift() ?? new Error('没有了');
    return answer instanceof Error ? Promise.reject(answer) : Promise.resolve(answer);
  });
  const beforeRetry = vi.fn(() => Promise.resolve());
  const inline = { snd_click: `data:audio/mpeg;base64,${btoa('hi')}` };
  const load = createSoundFetcher({ inline, fetchFile, beforeRetry });
  return { load, fetchFile, beforeRetry };
}

describe('按文件名取声音的字节', () => {
  it('包只下载一次，按位置切出各段', async () => {
    const { load, fetchFile } = create([PACK]);
    const [a, b] = await Promise.all([load('snd_a'), load('snd_b')]);
    expect([decode(a), decode(b)]).toEqual(['aa', 'bbb']);
    expect(decode(await load('snd_a'))).toBe('aa');
    await expect(load('snd_none')).rejects.toThrow('snd_none');
    expect(fetchFile.mock.calls).toEqual([[SOUND_PACK]]);
  });

  it('内嵌的不请求，曲子单独下载', async () => {
    const { load, fetchFile } = create([bytes('song').buffer]);
    expect(decode(await load('snd_click'))).toBe('hi');
    expect(fetchFile).not.toHaveBeenCalled();
    expect(decode(await load('theme'))).toBe('song');
    expect(fetchFile.mock.calls).toEqual([['theme']]);
  });

  it('下载失败或者下到的不完整时，等一下再试一次', async () => {
    for (const first of [new Error('断了'), PACK.slice(0, -1)]) {
      const { load, fetchFile, beforeRetry } = create([first, PACK]);
      expect(decode(await load('snd_b'))).toBe('bbb');
      expect(beforeRetry).toHaveBeenCalledOnce();
      expect(fetchFile).toHaveBeenCalledTimes(2);
    }
  });

  it('两次都失败以后不再请求', async () => {
    const { load, fetchFile } = create([new Error('断了'), new Error('又断了')]);
    await expect(load('snd_a')).rejects.toThrow('又断了');
    await expect(load('snd_b')).rejects.toThrow('又断了');
    expect(fetchFile).toHaveBeenCalledTimes(2);
  });
});
