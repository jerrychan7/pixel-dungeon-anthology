// 声音在应用里接上的地方：建出声音和音乐两个实例，按设置开关，载入声音清单，接上画面放声音的出口，
// 各场景换背景音乐。
// 对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onCreate)
// 里开关和载入声音的部分，以及
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#create)、
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#create)、
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create) 里放音乐的部分。

import { Assets } from '@content/Assets';
import type { GameEvent } from '@logic/GameEvent';
import { Music } from '@platform/Music';
import type { Settings } from '@platform/Settings';
import { Sample } from '@platform/Sample';
import { createSoundFetcher } from '@platform/sound-fetcher';
import { WebAudioOutput } from '@platform/web-audio';
import { renderRandom } from '@render/render-random';
import { setSoundPlayer } from '@render/sound';
import { ASSET_PATH } from './asset-path';
import { deployUrl } from './deploy-url';
// 点击声只有几百字节，编进主程序，页面打开就能解码，不等声音包下载完。
import clickSound from '../../assets/original/pixel-dungeon/snd_click.mp3?inline';

// 声音包下载失败后隔这么久再试一次。
const RETRY_MS = 2000;
// 下载声音包时这么久没有收到新数据就当作断了。1 Mbps、300 毫秒延迟下整个包 3 到 4 秒下完，
// 数据一直在来；10 秒一点不来，多半是连接死了。
const STALL_MS = 10_000;
// 曲子最多等声音包这么久。1 Mbps、300 毫秒延迟下从开始下到下完是 3 到 4 秒，8 秒留了一倍；
// 比这还慢的网络上不再让曲子一直等。
const MUSIC_WAIT_MS = 8000;
const INLINE = { [Assets.SND_CLICK]: clickSound };

async function request(name: string, signal?: AbortSignal): Promise<Response> {
  const response = await fetch(
    deployUrl(`${ASSET_PATH}${name}`),
    signal === undefined ? {} : { signal },
  );
  if (!response.ok) {
    throw new Error(`取不到 ${name}：${response.status}`);
  }
  return response;
}

const sounds = createSoundFetcher({
  inline: INLINE,
  fetchFile: async (name) => (await request(name)).arrayBuffer(),
  fetchStream: async (name, signal) => {
    const response = await request(name, signal);
    return response.body ?? new Blob([await response.arrayBuffer()]).stream();
  },
  stallMs: STALL_MS,
  beforeRetry: () => new Promise((resolve) => setTimeout(resolve, RETRY_MS)),
});

const output = new WebAudioOutput({
  createContext: () => new AudioContext(),
  fetchFile: sounds.load,
});

// 短声音还没下完时，曲子先不下：网速慢时两边抢带宽，声音和曲子都晚。只耽误还没开始下的曲子，
// 正在放的不受影响。声音包下完或失败、等够 MUSIC_WAIT_MS、关掉音效，这几样有一样就放行。
let held: { readonly done: Promise<void>; readonly release: () => void } | null = null;

function releaseMusic(): void {
  const current = held;
  held = null;
  current?.release();
}

function holdMusic(): void {
  if (held !== null) {
    return;
  }
  let release: () => void = () => {};
  const done = new Promise<void>((resolve) => {
    const timer = setTimeout(releaseMusic, MUSIC_WAIT_MS);
    release = () => {
      clearTimeout(timer);
      resolve();
    };
  });
  const current = { done, release };
  held = current;
  void sounds.packDone.then(() => {
    if (held === current) {
      releaseMusic();
    }
  });
}

/** 界面放声音和改开关都用这两个。 */
export const sample = new Sample(output);
export const music = new Music(output, () => held?.done ?? null);

export function soundNames(): string[] {
  return Object.keys(Assets)
    .filter((key) => key.startsWith('SND_'))
    .map((key) => String(Reflect.get(Assets, key)));
}

/** 开关短声音。关着时启动不下载声音包，打开时才下载。 */
export function setSoundEffects(on: boolean): void {
  sample.enable(on);
  if (on) {
    holdMusic();
    void sample.load(...soundNames());
  } else {
    releaseMusic();
  }
}

/** 把规则代码的 sound 事件放出来。地牢页接收事件时调用。 */
export function playSoundEvent(event: Extract<GameEvent, { kind: 'sound' }>): void {
  const volume = event.volume ?? 1;
  const rate = event.rate ?? 1;
  sample.play(
    event.name,
    volume,
    volume,
    typeof rate === 'number' ? rate : renderRandom.Float(rate.min, rate.max),
  );
}

const SCENE_MUSIC = {
  /** 标题页、排行榜页、徽章页。选职业页和介绍接着放上一页的。 */
  title: Assets.THEME,
  game: Assets.TUNE,
  surface: Assets.HAPPY,
} as const;

/** 进一个场景时调用。这首正在放时不从头放，还在载入时不重新载入。 */
export function playSceneMusic(scene: keyof typeof SCENE_MUSIC): void {
  music.play(SCENE_MUSIC[scene], true);
  music.volume(1);
}

/**
 * 页面启动时调用一次，返回停止的函数。先按设置开关两样声音，再放标题页的音乐；
 * 短声音的文件等第一帧画出来以后才下载，不和画面抢，音效关着时不下载。内嵌的点击声不用下载，
 * 马上解码，第一次点击就能响。开着音效时，曲子等声音包下完才下。
 */
export function startAudio(
  target: Window,
  page: Document,
  settings: Pick<Settings, 'music' | 'soundFx'>,
): () => void {
  music.enable(settings.music());
  sample.enable(settings.soundFx());
  if (settings.soundFx()) {
    holdMusic();
  }
  const stopListening = output.listen(target, page);
  setSoundPlayer((name, left, right, rate) => sample.play(name, left, right, rate));
  playSceneMusic('title');
  void sample.load(...Object.keys(INLINE));
  let loading = 0;
  const load = () => {
    if (sample.isEnabled()) {
      void sample.load(...soundNames());
    }
  };
  // 第二次回调时第一帧已经画出来了。
  loading = target.requestAnimationFrame(() => {
    loading = target.requestAnimationFrame(load);
  });

  return () => {
    target.cancelAnimationFrame(loading);
    setSoundPlayer(() => {});
    releaseMusic();
    music.mute();
    sample.reset();
    stopListening();
  };
}
