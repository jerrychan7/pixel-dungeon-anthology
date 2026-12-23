// [audio-output.ts](/src/platform/audio-output.ts) 用 Web Audio 的实现。代替原版里安卓的 SoundPool、MediaPlayer，
// 以及应用暂停和恢复时对两者的通知。
// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onResume,onPause)里和声音有关的部分。
// 对应 [Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#pause,resume)、[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#pause,resume)。

import { AudioUnsupportedError } from './audio-output';
import type { AudioOutput, PlayOptions, Voice } from './audio-output';

export interface WebAudioEnvironment {
  /** 第一次用到时调用一次。浏览器不支持时可以抛错。 */
  createContext(): AudioContext;
  /** 取回一个素材文件的内容，取不到时拒绝。 */
  fetchFile(name: string): Promise<ArrayBuffer>;
}

// 这些事件发生时浏览器可能允许页面开始出声，还要看 isActivation。
const GESTURES = ['pointerdown', 'pointerup', 'click', 'keydown'] as const;

// 浏览器不认 Esc。按下指针只认鼠标：手指按下后可能滑走，抬起才算。
function isActivation(event: Event): boolean {
  if (event.type === 'keydown') {
    return !('key' in event && event.key === 'Escape');
  }
  return event.type !== 'pointerdown' || ('pointerType' in event && event.pointerType === 'mouse');
}

export class WebAudioOutput implements AudioOutput<AudioBuffer> {
  private readonly environment: WebAudioEnvironment;
  private context: AudioContext | null = null;
  // 玩家操作过、恢复还没完成时是真。这时开始放的声音马上就能听到。
  private resuming = false;
  private hidden = false;
  // 还没有完成的 suspend() 有几个。这期间 state 可能仍是 running。
  private suspending = 0;
  private unsupported = false;

  public constructor(environment: WebAudioEnvironment) {
    this.environment = environment;
  }

  // 浏览器不支持时只试一次、只警告一次，以后都返回 null。
  private getContext(): AudioContext | null {
    if (this.context === null && !this.unsupported) {
      try {
        this.context = this.environment.createContext();
      } catch (error) {
        this.unsupported = true;
        console.warn('这个浏览器放不出声音。', error);
      }
    }
    return this.context;
  }

  private requireContext(): AudioContext {
    const context = this.getContext();
    if (context === null) {
      throw new AudioUnsupportedError();
    }
    return context;
  }

  public async load(name: string): Promise<AudioBuffer> {
    const context = this.requireContext();
    return context.decodeAudioData(await this.environment.fetchFile(name));
  }

  public audible(): boolean {
    return !this.hidden && (this.resuming || this.context?.state === 'running');
  }

  public play(data: AudioBuffer, options: PlayOptions): Voice {
    const context = this.requireContext();
    const source = context.createBufferSource();
    source.buffer = data;
    source.loop = options.loop;
    source.playbackRate.value = options.rate;

    const gains: GainNode[] = [];
    const nodes: AudioNode[] = [source];
    const gain = (value: number): GainNode => {
      const node = context.createGain();
      node.gain.value = value;
      gains.push(node);
      nodes.push(node);
      return node;
    };
    if (options.left === options.right) {
      source.connect(gain(options.left)).connect(context.destination);
    } else {
      // 单声道的文件要先扩成两个声道，否则分开以后右边没有声音。
      const stereo = context.createGain();
      stereo.channelCount = 2;
      stereo.channelCountMode = 'explicit';
      const splitter = context.createChannelSplitter(2);
      const merger = context.createChannelMerger(2);
      nodes.push(stereo, splitter, merger);
      source.connect(stereo).connect(splitter);
      for (const [channel, value] of [options.left, options.right].entries()) {
        const side = gain(value);
        splitter.connect(side, channel);
        side.connect(merger, 0, channel);
      }
      merger.connect(context.destination);
    }

    source.onended = () => {
      for (const node of nodes) {
        node.disconnect();
      }
      options.onEnded?.();
    };
    source.start();

    return {
      stop: () => {
        source.stop();
      },
      setVolume: (value) => {
        for (const node of gains) {
          node.gain.value = value;
        }
      },
    };
  }

  private resume(): void {
    const context = this.context;
    if (context === null || (context.state === 'running' && this.suspending === 0)) {
      return;
    }
    context.resume().then(
      () => {
        this.resuming = false;
      },
      (error: unknown) => {
        this.resuming = false;
        console.warn('没有能开始出声。', error);
      },
    );
  }

  private suspend(): void {
    const context = this.context;
    if (context === null) {
      return;
    }
    this.suspending += 1;
    context.suspend().then(
      () => {
        this.suspending -= 1;
        // 挂起完成以前页面已经切回来了。
        if (!this.hidden) {
          this.resume();
        }
      },
      (error: unknown) => {
        this.suspending -= 1;
        console.warn('声音没有暂停成功。', error);
      },
    );
  }

  /**
   * 开始等玩家操作，并跟着页面切到后台和切回来。返回停止监听的函数。
   * 浏览器不支持 Web Audio 时游戏没有声音。
   */
  public listen(target: Window, page: Document): () => void {
    const controller = new AbortController();
    const { signal } = controller;

    const unlock = (event: Event): void => {
      // 脚本造出来的事件不能让浏览器放行。
      if (
        !event.isTrusted ||
        !isActivation(event) ||
        this.hidden ||
        this.unsupported ||
        this.context?.state === 'running'
      ) {
        return;
      }
      this.resuming = true;
      this.resume();
    };
    for (const type of GESTURES) {
      // 在捕获阶段接，比画布上的处理早，也不会被别处拦住。
      target.addEventListener(type, unlock, { capture: true, signal });
    }

    // 浏览器取消了这次按下，它不会让页面出声，resume() 可能一直没有结果。
    target.addEventListener(
      'pointercancel',
      () => {
        this.resuming = false;
      },
      { capture: true, signal },
    );

    const onVisibility = (): void => {
      this.hidden = page.visibilityState === 'hidden';
      if (this.hidden) {
        this.resuming = false;
        this.suspend();
      } else {
        // 浏览器可能要求再操作一次，那时由 unlock 恢复。
        this.resume();
      }
    };
    page.addEventListener('visibilitychange', onVisibility, { signal });

    this.hidden = false;
    this.getContext();
    // 页面打开时就在后台的话，马上挂起。
    if (page.visibilityState === 'hidden') {
      onVisibility();
    }

    return () => {
      controller.abort();
    };
  }
}
