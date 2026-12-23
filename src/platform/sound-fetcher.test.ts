import { describe, expect, it, vi } from 'vitest';
import { encodeSoundPack, SOUND_PACK } from '../shared/sound-pack';
import { chunked } from '../shared/testing-stream';
import { createSoundFetcher } from './sound-fetcher';

const bytes = (text: string) => new TextEncoder().encode(text);
const decode = (content: ArrayBuffer) => new TextDecoder().decode(content);
const PACK = encodeSoundPack(
  new Map([
    ['snd_a', bytes('aa')],
    ['snd_b', bytes('bbb')],
  ]),
);
const whole = () => chunked(PACK, 4);

function create(answers: (ReadableStream<Uint8Array> | Error)[]) {
  const fetchStream = vi.fn((_name: string) => {
    const answer = answers.shift() ?? new Error('没有了');
    return answer instanceof Error ? Promise.reject(answer) : Promise.resolve(answer);
  });
  const fetchFile = vi.fn((_name: string) => Promise.resolve(bytes('song').buffer));
  const beforeRetry = vi.fn(() => Promise.resolve());
  const inline = { snd_click: `data:audio/mpeg;base64,${btoa('hi')}` };
  const load = createSoundFetcher({ inline, fetchFile, fetchStream, beforeRetry });
  return { load, fetchFile, fetchStream, beforeRetry };
}

describe('按文件名取声音的字节', () => {
  it('包只下载一次，每次给新的一份', async () => {
    const { load, fetchStream } = create([whole()]);
    const [a, b] = await Promise.all([load('snd_a'), load('snd_b')]);
    expect([decode(a), decode(b)]).toEqual(['aa', 'bbb']);
    expect(await load('snd_a')).not.toBe(await load('snd_a'));
    await expect(load('snd_none')).rejects.toThrow('snd_none');
    expect(fetchStream.mock.calls).toEqual([[SOUND_PACK]]);
  });

  it('前面的段到齐就给，不等整包下完', async () => {
    let send: ReadableStreamDefaultController<Uint8Array> | undefined;
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        send = controller;
      },
    });
    const { load } = create([stream]);
    const first = load('snd_a');
    const second = load('snd_b');
    send?.enqueue(PACK.slice(0, -3));
    expect(decode(await first)).toBe('aa');
    send?.enqueue(PACK.slice(-3));
    send?.close();
    expect(decode(await second)).toBe('bbb');
  });

  it('内嵌的不请求，曲子单独下载', async () => {
    const { load, fetchFile, fetchStream } = create([]);
    expect(decode(await load('snd_click'))).toBe('hi');
    expect(decode(await load('theme'))).toBe('song');
    expect(fetchFile.mock.calls).toEqual([['theme']]);
    expect(fetchStream).not.toHaveBeenCalled();
  });

  it('下载失败或者中途断了，等一下再试一次', async () => {
    for (const first of [new Error('断了'), chunked(PACK.slice(0, -1), 4)]) {
      const { load, fetchStream, beforeRetry } = create([first, whole()]);
      expect(decode(await load('snd_b'))).toBe('bbb');
      expect(beforeRetry).toHaveBeenCalledOnce();
      expect(fetchStream).toHaveBeenCalledTimes(2);
    }
  });

  it('两次都失败以后不再请求，已经到齐的段照样给', async () => {
    const { load, fetchStream } = create([chunked(PACK.slice(0, -1), 4), new Error('又断了')]);
    await expect(load('snd_b')).rejects.toThrow('又断了');
    expect(decode(await load('snd_a'))).toBe('aa');
    await expect(load('snd_b')).rejects.toThrow('又断了');
    expect(fetchStream).toHaveBeenCalledTimes(2);
  });
});
