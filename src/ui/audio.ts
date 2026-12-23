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
import { WebAudioOutput } from '@platform/web-audio';
import { renderRandom } from '@render/render-random';
import { setSoundPlayer } from '@render/sound';
import { ASSET_PATH } from './asset-path';
import { deployUrl } from './deploy-url';

const output = new WebAudioOutput({
  createContext: () => new AudioContext(),
  fetchFile: async (name) => {
    const response = await fetch(deployUrl(`${ASSET_PATH}${name}`));
    if (!response.ok) {
      throw new Error(`取不到 ${name}：${response.status}`);
    }
    return response.arrayBuffer();
  },
});

/** 界面放声音和改开关都用这两个。 */
export const sample = new Sample(output);
export const music = new Music(output);

export function soundNames(): string[] {
  return Object.keys(Assets)
    .filter((key) => key.startsWith('SND_'))
    .map((key) => String(Reflect.get(Assets, key)));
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
 * 短声音的文件等第一帧画出来以后才载入，不和画面抢。
 */
export function startAudio(
  target: Window,
  page: Document,
  settings: Pick<Settings, 'music' | 'soundFx'>,
): () => void {
  music.enable(settings.music());
  sample.enable(settings.soundFx());
  const stopListening = output.listen(target, page);
  setSoundPlayer((name, left, right, rate) => sample.play(name, left, right, rate));
  playSceneMusic('title');
  let loading = 0;
  const load = () => {
    void sample.load(...soundNames());
  };
  // 第二次回调时第一帧已经画出来了。
  loading = target.requestAnimationFrame(() => {
    loading = target.requestAnimationFrame(load);
  });

  return () => {
    target.cancelAnimationFrame(loading);
    setSoundPlayer(() => {});
    music.mute();
    sample.reset();
    stopListening();
  };
}
