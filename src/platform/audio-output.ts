// 放声音的两个类 [Sample.ts](/src/platform/Sample.ts)、[Music.ts](/src/platform/Music.ts) 向运行环境要的能力。
// 浏览器里的实现是 [web-audio.ts](/src/platform/web-audio.ts)。见[声音调研](/docs/research/original/audio.md#网页版怎么做)。

/** 运行环境放不出声音。实现已经自己警告过，调用的一方不用再警告。 */
export class AudioUnsupportedError extends Error {}

export interface PlayOptions {
  /** 左右声道的音量，0 到 1。 */
  readonly left: number;
  readonly right: number;
  /** 播放速度，1 是原速。 */
  readonly rate: number;
  readonly loop: boolean;
  /** 放完或被停掉时调用一次。 */
  readonly onEnded?: () => void;
}

export interface Voice {
  stop(): void;
  /** 左右声道设成同一个音量。 */
  setVolume(value: number): void;
}

export interface AudioOutput<B> {
  /** 取回并解码一个文件，name 是素材的文件名。失败时拒绝。 */
  load(name: string): Promise<B>;
  play(data: B, options: PlayOptions): Voice;
  /** 现在开始放的短声音能不能马上听到。页面在后台，或玩家还没操作过时是假。 */
  audible(): boolean;
}
