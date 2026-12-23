// 对应 [Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#Sample,INSTANCE,MAX_STREAMS,ids,enabled,reset,load,loadNext,play,enable,isEnabled)。
// 暂停和继续在 [web-audio.ts](/src/platform/web-audio.ts)。原版的单例由创建它的一方持有。

import { AudioUnsupportedError } from './audio-output';
import type { AudioOutput, Voice } from './audio-output';

export const MAX_STREAMS = 8;

// 安卓 SoundPool 的取值范围。超出的值原版也按边界放。
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export class Sample<B> {
  private readonly output: AudioOutput<B>;
  // 载过的和正在载的。值是 null 表示正在载。
  private ids = new Map<string, B | null>();
  // 正在放的，最早开始的在前面。
  private playing: { voice?: Voice }[] = [];
  private enabled = true;

  public constructor(output: AudioOutput<B>) {
    this.output = output;
  }

  /** 停掉全部声音，丢掉载过的文件。 */
  public reset(): void {
    for (const slot of this.playing.splice(0)) {
      slot.voice?.stop();
    }
    this.ids = new Map();
  }

  /** 返回的 Promise 在这几个文件都载完或失败以后完成，不会拒绝。 */
  public async load(...names: readonly string[]): Promise<void> {
    // 一次载入里失败的合成一条警告：部署时没放声音文件的话，几十个全会失败。
    const failed: { name: string; error: unknown }[] = [];
    await Promise.all(names.map((name) => this.loadOne(name, failed)));
    if (failed.length > 0) {
      console.warn(
        `有 ${failed.length} 个声音没有载入成功：${failed.map((f) => f.name).join('、')}。`,
        failed[0]?.error,
      );
    }
  }

  private async loadOne(name: string, failed: { name: string; error: unknown }[]): Promise<void> {
    // reset 以后换了新表，旧的载入结果写进旧表，不影响新的。
    const ids = this.ids;
    if (ids.has(name)) {
      return;
    }
    ids.set(name, null);
    try {
      ids.set(name, await this.output.load(name));
    } catch (error) {
      // 删掉，下次 load 重新取。
      ids.delete(name);
      if (!(error instanceof AudioUnsupportedError)) {
        failed.push({ name, error });
      }
    }
  }

  /** 没开声音、没载完、或现在听不到时什么也不做，返回 false；放了返回 true。 */
  public play(name: string, left = 1, right = left, rate = 1): boolean {
    const data = this.ids.get(name);
    if (!this.enabled || data === undefined || data === null || !this.output.audible()) {
      return false;
    }
    if (this.playing.length >= MAX_STREAMS) {
      this.playing.shift()?.voice?.stop();
    }
    // 实现可能在 play 返回以前就调用 onEnded，所以先登记再放。
    const slot: { voice?: Voice } = {};
    this.playing.push(slot);
    slot.voice = this.output.play(data, {
      left: clamp(left, 0, 1),
      right: clamp(right, 0, 1),
      rate: clamp(rate, 0.5, 2),
      loop: false,
      onEnded: () => {
        this.playing = this.playing.filter((other) => other !== slot);
      },
    });
    return true;
  }

  public enable(value: boolean): void {
    this.enabled = value;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }
}
