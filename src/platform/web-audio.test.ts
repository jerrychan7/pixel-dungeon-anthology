// 测试用的假 AudioContext、假页面只实现用到的部分，要靠断言换成浏览器的类型，所以关掉这两条。
/* oxlint-disable typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions, typescript/no-unnecessary-type-assertion, eslint-js/no-restricted-syntax */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Music } from './Music';
import { Sample } from './Sample';
import { WebAudioOutput } from './web-audio';

class Node {
  public readonly gain = { value: 1 };
  public readonly links: [Node, number?, number?][] = [];
  public channelCount = 0;
  public channelCountMode = 'max';
  public disconnected = false;
  public readonly type: string;
  public constructor(type: string) {
    this.type = type;
  }
  public connect(to: Node, from?: number, into?: number): Node {
    this.links.push([to, from, into]);
    return to;
  }
  public disconnect(): void {
    this.disconnected = true;
  }
}

class Source extends Node {
  public buffer: unknown = null;
  public loop = false;
  public readonly playbackRate = { value: 1 };
  public onended: (() => void) | null = null;
  public started = false;
  public stop(): void {
    this.onended?.();
  }
  public start(): void {
    this.started = true;
  }
}

class Context {
  public state = 'suspended';
  public readonly destination = new Node('destination');
  public readonly made: Node[] = [];
  public resumes = 0;
  public suspends = 0;
  public refuse = false;
  // 浏览器没认这次操作：resume() 一直没有结果。
  public hang = false;
  // 打开后 suspend() 要等调用 finishSuspend 才完成。
  public slowSuspend = false;
  public finishSuspend: () => void = () => {};
  private add<T extends Node>(node: T): T {
    this.made.push(node);
    return node;
  }
  public createBufferSource = () => this.add(new Source('source'));
  public createGain = () => this.add(new Node('gain'));
  public createChannelSplitter = () => this.add(new Node('splitter'));
  public createChannelMerger = () => this.add(new Node('merger'));
  public decodeAudioData = (data: ArrayBuffer) => Promise.resolve({ bytes: data.byteLength });
  public resume(): Promise<void> {
    this.resumes += 1;
    if (this.hang) {
      return new Promise(() => {});
    }
    if (this.refuse) {
      return Promise.reject(new Error('不让'));
    }
    return Promise.resolve().then(() => {
      this.state = 'running';
    });
  }
  public suspend(): Promise<void> {
    this.suspends += 1;
    if (this.slowSuspend) {
      return new Promise((resolve) => {
        this.finishSuspend = () => {
          this.state = 'suspended';
          resolve();
        };
      });
    }
    this.state = 'suspended';
    return Promise.resolve();
  }
}

const settle = () => new Promise((resolve) => setTimeout(resolve));

function create() {
  const context = new Context();
  let created = 0;
  const output = new WebAudioOutput({
    createContext: () => {
      created += 1;
      return context as unknown as AudioContext;
    },
    fetchFile: () => Promise.resolve(new ArrayBuffer(3)),
  });
  const target = new EventTarget();
  const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const listen = () => output.listen(target as Window, page as unknown as Document);
  // 脚本造的事件 isTrusted 是假，这里直接调用登记的处理函数来模拟玩家操作。
  type Fake = { type: string; isTrusted: boolean; key?: string; pointerType?: string };
  const handlers = new Map<string, (event: Fake) => void>();
  const add = target.addEventListener.bind(target);
  target.addEventListener = (type: string, handler: unknown, options?: unknown) => {
    handlers.set(type, handler as (event: Fake) => void);
    add(type, handler as EventListener, options as AddEventListenerOptions);
  };
  const gesture = (type = 'pointerup', init: Partial<Fake> = {}) =>
    handlers.get(type)?.({ type, isTrusted: true, ...init });
  const show = (state: string) => {
    page.visibilityState = state;
    page.dispatchEvent(new Event('visibilitychange'));
  };
  return { context, output, listen, gesture, show, handlers, created: () => created };
}

afterEach(() => {
  vi.restoreAllMocks();
});

const data = {} as AudioBuffer;
const options = { left: 1, right: 1, rate: 1, loop: false };

describe('WebAudioOutput', () => {
  it('载入时取回并解码，全程只建一个 AudioContext', async () => {
    const { output, listen, created } = create();
    listen();
    expect(await output.load('a')).toEqual({ bytes: 3 });
    output.play(data, options);
    expect(created()).toBe(1);
  });

  it('玩家操作以前听不到，操作时马上算听得到', async () => {
    const { context, output, listen, gesture, handlers } = create();
    listen();
    expect([...handlers.keys()]).toEqual([
      'pointerdown',
      'pointerup',
      'click',
      'keydown',
      'pointercancel',
    ]);
    expect(output.audible()).toBe(false);
    gesture('keydown', { isTrusted: false });
    expect(context.resumes).toBe(0);
    gesture('keydown');
    expect(output.audible()).toBe(true);
    await settle();
    expect(context.state).toBe('running');
    expect(output.audible()).toBe(true);
    gesture();
    expect(context.resumes).toBe(1);
  });

  it('浏览器不让出声时仍算听不到，下次操作再试', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { context, output, listen, gesture } = create();
    listen();
    context.refuse = true;
    gesture();
    await settle();
    expect(output.audible()).toBe(false);
    expect(warn).toHaveBeenCalled();
    context.refuse = false;
    gesture();
    await settle();
    expect(output.audible()).toBe(true);
  });

  it('切后台挂起，回来恢复', async () => {
    const { context, output, listen, gesture, show } = create();
    listen();
    gesture();
    await settle();
    show('hidden');
    await settle();
    expect(context.suspends).toBe(1);
    expect(output.audible()).toBe(false);
    gesture();
    expect(context.resumes).toBe(1);
    show('visible');
    await settle();
    expect(context.resumes).toBe(2);
    expect(output.audible()).toBe(true);
  });

  it('浏览器不认的操作不算；resume 一直没有结果时，取消按下以后仍算听不到', () => {
    const { context, output, listen, gesture } = create();
    listen();
    context.hang = true;
    gesture('keydown', { key: 'Escape' });
    gesture('pointerdown', { pointerType: 'touch' });
    expect(context.resumes).toBe(0);
    expect(output.audible()).toBe(false);
    gesture('pointerdown', { pointerType: 'mouse' });
    expect(output.audible()).toBe(true);
    gesture('pointercancel');
    expect(output.audible()).toBe(false);
  });

  it('挂起还没完成就切回来，仍然恢复', async () => {
    const { context, listen, gesture, show } = create();
    listen();
    gesture('click');
    await settle();
    context.slowSuspend = true;
    show('hidden');
    show('visible');
    expect(context.resumes).toBe(2);
    await settle();
    context.finishSuspend();
    await settle();
    expect(context.state).toBe('running');
  });

  it('重新监听时页面可见就不再当作在后台', async () => {
    const { output, listen, gesture, show } = create();
    const stop = listen();
    show('hidden');
    stop();
    show('visible');
    listen();
    gesture();
    await settle();
    expect(output.audible()).toBe(true);
  });

  it('停止监听以后不再跟着页面', () => {
    const { context, listen, show } = create();
    listen()();
    show('hidden');
    expect(context.suspends).toBe(0);
  });

  it('浏览器不支持时不抛错，只试一次、只警告一次', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    let tries = 0;
    const output = new WebAudioOutput({
      createContext: () => {
        tries += 1;
        throw new Error('没有');
      },
      fetchFile: () => Promise.resolve(new ArrayBuffer(0)),
    });
    const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
    expect(() =>
      output.listen(new EventTarget() as Window, page as unknown as Document),
    ).not.toThrow();
    await new Sample(output).load('a', 'b');
    new Music(output).play('c', true);
    await settle();
    expect(tries).toBe(1);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(output.audible()).toBe(false);
  });

  it('左右相同时经一个音量节点；设置循环、速度和音量；放完断开', () => {
    const { context, output } = create();
    let ended = 0;
    const voice = output.play(data, {
      left: 0.5,
      right: 0.5,
      rate: 1.5,
      loop: true,
      onEnded: () => ended++,
    });
    const source = context.made[0] as Source;
    const gain = context.made[1] as Node;
    expect(source).toMatchObject({ buffer: data, loop: true, started: true });
    expect(source.playbackRate.value).toBe(1.5);
    expect(source.links[0]?.[0]).toBe(gain);
    expect(gain.links[0]?.[0]).toBe(context.destination);
    expect(gain.gain.value).toBe(0.5);
    voice.setVolume(0.2);
    expect(gain.gain.value).toBe(0.2);
    voice.stop();
    expect(ended).toBe(1);
    expect(context.made.every((node) => node.disconnected)).toBe(true);
  });

  it('左右不同时扩成两个声道分开调', () => {
    const { context, output } = create();
    output.play(data, { ...options, left: 0.2, right: 0.8 });
    const [source, stereo, splitter, merger, left, right] = context.made as Node[];
    expect(stereo).toMatchObject({ channelCount: 2, channelCountMode: 'explicit' });
    expect(source?.links[0]?.[0]).toBe(stereo);
    expect(stereo?.links[0]?.[0]).toBe(splitter);
    expect(splitter?.links).toEqual([
      [left, 0, undefined],
      [right, 1, undefined],
    ]);
    expect([left?.gain.value, right?.gain.value]).toEqual([0.2, 0.8]);
    expect(left?.links[0]).toEqual([merger, 0, 0]);
    expect(right?.links[0]).toEqual([merger, 0, 1]);
    expect(merger?.links[0]?.[0]).toBe(context.destination);
  });
});
