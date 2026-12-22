// 对应 [Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#Music,INSTANCE,player,lastPlayed,lastLooping,enabled,play,mute,onPrepared,onError,stop,volume,isPlaying,enable,isEnabled)。
// 暂停和继续在 [web-audio.ts](/src/platform/web-audio.ts)。原版的单例由创建它的一方持有。

import { AudioUnsupportedError } from './audio-output';
import type { AudioOutput, Voice } from './audio-output';

// 相当于原版的一个 MediaPlayer：voice 是 null 表示还在准备。
interface Player {
  voice: Voice | null;
  volume: number;
}

export class Music<B> {
  private readonly output: AudioOutput<B>;
  private player: Player | null = null;
  private lastPlayed: string | null = null;
  private lastLooping = false;
  private enabled = true;

  public constructor(output: AudioOutput<B>) {
    this.output = output;
  }

  public play(name: string | null, looping: boolean): void {
    if (this.isPlaying() && this.lastPlayed === name) {
      return;
    }
    this.stop();
    this.lastPlayed = name;
    this.lastLooping = looping;
    if (!this.enabled || name === null) {
      return;
    }
    const player: Player = { voice: null, volume: 1 };
    this.player = player;
    this.output.load(name).then(
      (data) => {
        this.onPrepared(player, data, looping);
      },
      (error: unknown) => {
        this.onError(player, name, error);
      },
    );
  }

  public mute(): void {
    this.lastPlayed = null;
    this.stop();
  }

  private onPrepared(player: Player, data: B, loop: boolean): void {
    // 准备的时候已经换了曲子或停了。
    if (this.player !== player) {
      return;
    }
    player.voice = this.output.play(data, {
      left: player.volume,
      right: player.volume,
      rate: 1,
      loop,
      onEnded: () => {
        if (this.player === player) {
          this.player = null;
        }
      },
    });
  }

  private onError(player: Player, name: string, error: unknown): void {
    if (!(error instanceof AudioUnsupportedError)) {
      console.warn(`音乐 ${name} 没有载入成功。`, error);
    }
    if (this.player === player) {
      this.player = null;
    }
  }

  public stop(): void {
    const voice = this.player?.voice;
    this.player = null;
    voice?.stop();
  }

  /** 只改现在这一首，下一首的音量还是满的。 */
  public volume(value: number): void {
    if (this.player !== null) {
      this.player.volume = Math.min(Math.max(value, 0), 1);
      this.player.voice?.setVolume(this.player.volume);
    }
  }

  public isPlaying(): boolean {
    return this.player !== null && this.player.voice !== null;
  }

  public enable(value: boolean): void {
    this.enabled = value;
    // 还在准备时关掉不会停，这是原版的行为。
    if (this.isPlaying() && !value) {
      this.stop();
    } else if (!this.isPlaying() && value) {
      this.play(this.lastPlayed, this.lastLooping);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }
}
