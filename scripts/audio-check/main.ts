// 在浏览器里核对：从声音包里切出来再解码的采样，和源文件直接解码的逐个相同。
// pnpm run dev 以后打开开发服务器地址下的 /scripts/audio-check/index.html，最后一行是「失败 0 项」才算通过。

import { createSoundFetcher } from '../../src/platform/sound-fetcher.ts';
import { ASSET_PATH } from '../../src/ui/asset-path.ts';
import { deployUrl } from '../../src/ui/deploy-url.ts';

const SOURCES = import.meta.glob<string>('../../assets/original/pixel-dungeon/snd_*.mp3', {
  eager: true,
  query: '?url',
  import: 'default',
});

const fetchUrl = async (url: string): Promise<ArrayBuffer> => {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`取不到 ${url}：${response.status}`);
  }
  return response.arrayBuffer();
};
const { load } = createSoundFetcher({
  inline: {},
  fetchFile: (name) => fetchUrl(deployUrl(`${ASSET_PATH}${name}`)),
  fetchStream: async (name) => {
    const url = deployUrl(`${ASSET_PATH}${name}`);
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok || response.body === null) {
      throw new Error(`取不到 ${url}：${response.status}`);
    }
    return response.body;
  },
  stallMs: 30_000,
  beforeRetry: () => Promise.resolve(),
});

const lines: string[] = [];
const output = document.querySelector('pre');
const report = (line: string): void => {
  lines.push(line);
  if (output) {
    output.textContent = lines.join('\n');
  }
};

const context = new AudioContext();

/** 解码期间主线程上一个接一个排任务，返回两次之间最长的间隔。画面要在这些间隔里画。 */
async function longestStall<T>(work: Promise<T>): Promise<[T, number]> {
  let running = true;
  let longest = 0;
  let last = performance.now();
  const channel = new MessageChannel();
  channel.port1.addEventListener('message', () => {
    const now = performance.now();
    longest = Math.max(longest, now - last);
    last = now;
    if (running) {
      channel.port2.postMessage(null);
    }
  });
  channel.port1.start();
  channel.port2.postMessage(null);
  const result = await work;
  running = false;
  return [result, Math.max(longest, performance.now() - last)];
}

// 第一件事：和页面一样一次全部解码，量时间、主线程停顿和解出来占的内存。
{
  const names = Object.keys(SOURCES).map((path) => path.slice(path.lastIndexOf('/') + 1));
  const contents = await Promise.all(names.map((name) => load(name)));
  const started = performance.now();
  const [buffers, stall] = await longestStall(
    Promise.all(contents.map((content) => context.decodeAudioData(content))),
  );
  const elapsed = performance.now() - started;
  const memory = buffers.reduce((sum, b) => sum + b.length * b.numberOfChannels * 4, 0);
  report(
    `${names.length} 个声音；全部解码 ${elapsed.toFixed(0)} ms，主线程最长停顿 ${stall.toFixed(0)} ms，` +
      `采样占 ${(memory / 1024 / 1024).toFixed(2)} MiB（${context.sampleRate} Hz）`,
  );
}

function same(a: AudioBuffer, b: AudioBuffer): boolean {
  if (
    a.length !== b.length ||
    a.sampleRate !== b.sampleRate ||
    a.numberOfChannels !== b.numberOfChannels
  ) {
    return false;
  }
  for (let channel = 0; channel < a.numberOfChannels; channel++) {
    // 按 32 位整数比，浮点数的每一位都要相同。
    const left = new Uint32Array(a.getChannelData(channel).buffer);
    const right = new Uint32Array(b.getChannelData(channel).buffer);
    if (!left.every((value, i) => value === right[i])) {
      return false;
    }
  }
  return true;
}

let failed = 0;
for (const [path, url] of Object.entries(SOURCES)) {
  const name = path.slice(path.lastIndexOf('/') + 1);
  const whole = await context.decodeAudioData(await fetchUrl(url));
  if (!same(whole, await context.decodeAudioData(await load(name)))) {
    failed += 1;
    report(`不同：${name}`);
  }
}
report(`失败 ${failed} 项`);
