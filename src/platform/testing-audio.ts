// 只给 Sample、Music 的测试用的假输出：记下载过什么、放过什么。

import type { AudioOutput, PlayOptions, Voice } from './audio-output';

export class FakeVoice implements Voice {
  public stopped = false;
  public volume: number;
  public readonly data: string;
  public readonly options: PlayOptions;

  public constructor(data: string, options: PlayOptions) {
    this.data = data;
    this.options = options;
    this.volume = options.left;
  }

  public stop(): void {
    this.stopped = true;
    this.end();
  }

  public end(): void {
    this.options.onEnded?.();
  }

  public setVolume(value: number): void {
    this.volume = value;
  }
}

export class FakeOutput implements AudioOutput<string> {
  public canHear = true;
  public readonly loads: string[] = [];
  public readonly voices: FakeVoice[] = [];
  public readonly failing = new Set<string>();

  public load(name: string): Promise<string> {
    this.loads.push(name);
    return this.failing.has(name)
      ? Promise.reject(new Error(`取不到 ${name}`))
      : Promise.resolve(name);
  }

  public play(data: string, options: PlayOptions): Voice {
    const voice = new FakeVoice(data, options);
    this.voices.push(voice);
    return voice;
  }

  public audible(): boolean {
    return this.canHear;
  }
}
