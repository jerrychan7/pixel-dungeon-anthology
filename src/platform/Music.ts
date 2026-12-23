// 对应 [Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#Music,INSTANCE,player,lastPlayed,lastLooping,enabled,play,mute,onPrepared,onError,stop,volume,isPlaying,enable,isEnabled)。
// 有两处有意和原版不同，都在曲子还在载入时，因为网页版要先下载，等得久：关掉音乐后载完不再放；
// 再要放同一首时不重新载入。网页版另外可以让曲子晚一点开始下载（构造时给的 hold）。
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
  // 现在要先等什么才能开始载入曲子；null 是不用等。
  private readonly hold: () => Promise<unknown> | null;
  private player: Player | null = null;
  private lastPlayed: string | null = null;
  private lastLooping = false;
  private enabled = true;
  // 警告过的曲子。换场景时会反复要同一首，没有文件时只说一次。
  private readonly warned = new Set<string>();

  public constructor(output: AudioOutput<B>, hold: () => Promise<unknown> | null = () => null) {
    this.output = output;
    this.hold = hold;
  }

  public play(name: string | null, looping: boolean): void {
    if (this.player !== null && this.lastPlayed === name) {
      if (this.player.voice !== null) {
        return;
      }
      if (this.lastLooping === looping) {
        // 还在载入的这一首接着用，音量和新建的一样是满的。
        this.player.volume = 1;
        return;
      }
    }
    this.stop();
    this.lastPlayed = name;
    this.lastLooping = looping;
    if (!this.enabled || name === null) {
      return;
    }
    const player: Player = { voice: null, volume: 1 };
    this.player = player;
    const wait = this.hold();
    if (wait === null) {
      this.load(player, name, looping);
      return;
    }
    void wait.then(() => {
      // 等的时候换了曲子或停了：这一首不下载。
      if (this.player === player) {
        this.load(player, name, looping);
      }
    });
  }

  private load(player: Player, name: string, looping: boolean): void {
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
    if (!(error instanceof AudioUnsupportedError) && !this.warned.has(name)) {
      this.warned.add(name);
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
    // 原版只停正在放的，还在准备的会照样放出来。这里连准备中的也丢掉。
    if (!value) {
      this.stop();
    } else if (!this.isPlaying()) {
      this.play(this.lastPlayed, this.lastLooping);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }
}
