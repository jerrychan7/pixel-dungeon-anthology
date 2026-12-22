// 声音在应用里接上的地方：建出声音和音乐两个实例，载入声音清单，接上画面放声音的出口。
// 对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#onCreate)
// 里载入声音的部分。

import { Assets } from '@content/Assets';
import type { GameEvent } from '@logic/GameEvent';
import { Music } from '@platform/Music';
import { Sample } from '@platform/Sample';
import { WebAudioOutput } from '@platform/web-audio';
import { renderRandom } from '@render/render-random';
import { setSoundPlayer } from '@render/sound';
import { ASSET_PATH } from './asset-path';

const output = new WebAudioOutput({
  createContext: () => new AudioContext(),
  fetchFile: async (name) => {
    const response = await fetch(`${import.meta.env.BASE_URL}${ASSET_PATH}${name}`);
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

/** 返回停止的函数。第一帧画出来以后才载入声音文件，不让它和画面抢。 */
export function startAudio(target: Window, page: Document): () => void {
  const stopListening = output.listen(target, page);
  setSoundPlayer((name, left, right, rate) => {
    sample.play(name, left, right, rate);
  });
  let loading = 0;
  const load = () => {
    void sample.load(...soundNames());
    // 标题页写好以后由标题页放主题曲。
    music.play(Assets.THEME, true);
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
