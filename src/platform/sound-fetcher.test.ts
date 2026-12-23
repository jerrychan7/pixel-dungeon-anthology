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
  const options = { inline, fetchFile, fetchStream, beforeRetry, stallMs: 1000 };
  const { load, packDone } = createSoundFetcher(options);
  return { load, packDone, fetchFile, fetchStream, beforeRetry };
}

describe('按文件名取声音的字节', () => {
  it('一起要的各段只下载一次整包', async () => {
    const { load, fetchStream } = create([whole()]);
    const [a, b, again] = await Promise.all([load('snd_a'), load('snd_b'), load('snd_a')]);
    expect([decode(a), decode(b), decode(again)]).toEqual(['aa', 'bbb', 'aa']);
    expect(again).not.toBe(a);
    await expect(load('snd_none')).rejects.toThrow('snd_none');
    expect(fetchStream.mock.calls.map(([name]) => name)).toEqual([SOUND_PACK]);
  });

  it('交出去的字节不留着，再要时重新下载', async () => {
    const { load, fetchStream } = create([whole(), whole()]);
    const first = load('snd_a');
    expect(decode(await first)).toBe('aa');
    // snd_b 还没人要过，留着；snd_a 已经交出去了。
    expect(decode(await load('snd_b'))).toBe('bbb');
    expect(fetchStream).toHaveBeenCalledTimes(1);
    expect(decode(await load('snd_a'))).toBe('aa');
    expect(fetchStream).toHaveBeenCalledTimes(2);
  });

  it('下载途中又要已经交出去的段时，下完再下一遍', async () => {
    let send: ReadableStreamDefaultController<Uint8Array> | undefined;
    const slow = new ReadableStream<Uint8Array>({
      start(controller) {
        send = controller;
      },
    });
    const { load, fetchStream } = create([slow, whole()]);
    const first = load('snd_a');
    send?.enqueue(PACK.slice(0, -3));
    await first;
    const again = load('snd_a');
    send?.enqueue(PACK.slice(-3));
    send?.close();
    expect(decode(await again)).toBe('aa');
    expect(fetchStream).toHaveBeenCalledTimes(2);
  });

  it('一直没有新数据时中止，重试一次，还不行就失败', async () => {
    vi.useFakeTimers();
    const signals: AbortSignal[] = [];
    // 给了开头一半以后不再有数据，也不结束。
    const stuck = () =>
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(PACK.slice(0, -3));
        },
      });
    const fetchStream = vi.fn((_name: string, signal: AbortSignal) => {
      signals.push(signal);
      return Promise.resolve(stuck());
    });
    const { load, packDone } = createSoundFetcher({
      inline: {},
      fetchFile: () => Promise.reject(new Error('不该用到')),
      fetchStream,
      stallMs: 1000,
      beforeRetry: () => Promise.resolve(),
    });
    let done = false;
    void packDone.then(() => {
      done = true;
    });
    const rest = load('snd_b').catch((error: unknown) => String(error));

    await vi.advanceTimersByTimeAsync(999);
    expect([signals.length, signals[0]?.aborted]).toEqual([1, false]);
    await vi.advanceTimersByTimeAsync(1);
    expect([signals.length, signals[0]?.aborted, done]).toEqual([2, true, false]);
    await vi.advanceTimersByTimeAsync(1000);
    expect([signals[1]?.aborted, done]).toEqual([true, true]);
    await expect(rest).resolves.toContain('no data');
    vi.useRealTimers();
  });

  it('应答一直不来时同样中止重试', async () => {
    vi.useFakeTimers();
    const fetchStream = vi.fn(() => new Promise<ReadableStream<Uint8Array>>(() => {}));
    const { load } = createSoundFetcher({
      inline: {},
      fetchFile: () => Promise.reject(new Error('不该用到')),
      fetchStream,
      stallMs: 1000,
      beforeRetry: () => Promise.resolve(),
    });
    const result = load('snd_a').catch((error: unknown) => String(error));
    await vi.advanceTimersByTimeAsync(2000);
    await expect(result).resolves.toContain('no data');
    expect(fetchStream).toHaveBeenCalledTimes(2);
    vi.useRealTimers();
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

  it('重试从头下时，交出过的段不再存', async () => {
    const { load, fetchStream } = create([chunked(PACK.slice(0, -1), 4), whole(), whole()]);
    const [a, b] = await Promise.all([load('snd_a'), load('snd_b')]);
    expect([decode(a), decode(b)]).toEqual(['aa', 'bbb']);
    // 没有留着第二遍里的 snd_a，所以再要时重新下载。
    expect(decode(await load('snd_a'))).toBe('aa');
    expect(fetchStream).toHaveBeenCalledTimes(3);
  });

  it('又下一遍整包时，以前交出过的段也不再存', async () => {
    // 整个包一次到齐。
    const once = () => chunked(PACK, PACK.length);
    const { load, fetchStream } = create([once(), once(), once()]);
    await load('snd_a');
    await load('snd_b');
    // 第二遍：要的是 snd_a，snd_b 以前交出过。
    await load('snd_a');
    await load('snd_b');
    expect(fetchStream).toHaveBeenCalledTimes(3);
  });

  it('两次都失败以后不再请求，已经到齐的段照样给', async () => {
    const { load, fetchStream } = create([chunked(PACK.slice(0, -1), 4), new Error('又断了')]);
    await expect(load('snd_b')).rejects.toThrow('又断了');
    expect(decode(await load('snd_a'))).toBe('aa');
    await expect(load('snd_b')).rejects.toThrow('又断了');
    expect(fetchStream).toHaveBeenCalledTimes(2);
  });
});
