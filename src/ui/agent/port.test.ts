import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { GameInput } from '@logic/GameInput';
import { createBrowserPort, watchHuman, type BrowserGame } from './port';

let visibility: DocumentVisibilityState = 'visible';
let onVisibility: (() => void) | null = null;

beforeEach(() => {
  visibility = 'visible';
  onVisibility = null;
  vi.stubGlobal('document', {
    get visibilityState() {
      return visibility;
    },
    addEventListener: (_type: string, listener: () => void) => {
      onVisibility = listener;
    },
    removeEventListener: () => {
      onVisibility = null;
    },
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
});

function fakeInput() {
  return {
    tapCell: vi.fn<GameInput['tapCell']>(),
    cancel: vi.fn<GameInput['cancel']>(() => true),
    useItem: vi.fn<GameInput['useItem']>(),
    rest: vi.fn<GameInput['rest']>(),
    search: vi.fn<GameInput['search']>(),
    resume: vi.fn<GameInput['resume']>(),
    tapQuickslot: vi.fn<GameInput['tapQuickslot']>(),
    answer: vi.fn<GameInput['answer']>(),
  };
}

function setup(background?: BrowserGame['background']) {
  const input = fakeInput();
  const state = { paused: false, frozen: false };
  const withdrawWindow = vi.fn<BrowserGame['withdrawWindow']>();
  const port = createBrowserPort({
    input,
    withdrawWindow,
    frozen: () => state.frozen,
    paused: () => state.paused,
    ...(background === undefined ? {} : { background }),
  });
  return { input, state, withdrawWindow, port };
}

async function settled(promise: Promise<void>): Promise<boolean> {
  let done = false;
  void promise.then(() => {
    done = true;
  });
  await new Promise((resolve) => setTimeout(resolve, 5));
  return done;
}

test('step 等到下一个画面帧结束才返回', async () => {
  const { port } = setup();
  const step = port.step();
  expect(await settled(step)).toBe(false);
  port.tick();
  expect(await settled(step)).toBe(true);
});

test('页面在后台时 hidden 是真，step 不等画面帧', async () => {
  const { port } = setup();
  const waiting = port.step();
  expect(port.hidden()).toBe(false);
  visibility = 'hidden';
  onVisibility?.();
  expect(port.hidden()).toBe(true);
  expect(await settled(waiting)).toBe(true);
  expect(await settled(port.step())).toBe(true);
});

test('页面在后台或离开地牢时，step 不靠画面帧和定时器返回', async () => {
  const { port } = setup();
  const waiting = port.step();
  vi.useFakeTimers();
  try {
    visibility = 'hidden';
    onVisibility?.();
    await waiting;
    await port.step();
    visibility = 'visible';
    port.dispose();
    await port.step();
  } finally {
    vi.useRealTimers();
  }
});

test('回答以后收起对应的窗口', () => {
  const { port, input, withdrawWindow } = setup();
  port.answer(7, { option: 0 });
  expect(input.answer).toHaveBeenCalledWith(7, { option: 0 });
  expect(withdrawWindow).toHaveBeenCalledWith(7);
});

test('暂停和真人操作让 interrupted 有值；下一次 act 开始时忘掉以前的真人操作', () => {
  const { port, state } = setup();
  expect(port.interrupted()).toBeNull();
  port.humanActed();
  expect(port.interrupted()).toBe('human');
  state.paused = true;
  expect(port.interrupted()).toBe('paused');
  state.paused = false;
  port.beginAct();
  expect(port.interrupted()).toBeNull();
});

test('AI 只取消自己发起的动作：开始时玩家正在走的路、正在做的休息不动', () => {
  const { port, input } = setup();
  // AI 的调用开始时玩家的动作还在做，AI 等它做完途中按了暂停。
  port.beginAct();
  expect(port.input.cancel()).toBe(false);
  expect(input.cancel).not.toHaveBeenCalled();
  port.input.tapCell(3);
  expect(port.input.cancel()).toBe(true);
});

test('真人接手以后 AI 那边的 cancel 不能打断真人点出来的动作', () => {
  const { port, input } = setup();
  port.input.tapCell(3);
  expect(port.input.cancel()).toBe(true);
  port.humanActed();
  expect(port.input.cancel()).toBe(false);
  expect(input.cancel).toHaveBeenCalledTimes(1);
});

test('离开地牢以后等着的 step 返回，interrupted 是 human，不再调用规则代码', async () => {
  const { port, input } = setup();
  const waiting = port.step();
  port.dispose();
  expect(await settled(waiting)).toBe(true);
  expect(await settled(port.step())).toBe(true);
  expect(port.interrupted()).toBe('human');
  port.input.tapCell(3);
  port.input.rest(true);
  port.answer(1, null);
  expect(input.tapCell).not.toHaveBeenCalled();
  expect(input.rest).not.toHaveBeenCalled();
  expect(input.answer).not.toHaveBeenCalled();
});

test('界面用的 GameInput 记下改变局面的操作；没有可以取消的事时不算', () => {
  const input = fakeInput();
  const acted = vi.fn<() => void>();
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 假的只给会用到的方法
  const watched = watchHuman(input as unknown as GameInput, acted);
  watched.tapCell(1);
  watched.answer(2, null);
  watched.useItem(3, 'DRINK');
  watched.rest(false);
  watched.search();
  watched.resume();
  watched.tapQuickslot(1);
  watched.cancel();
  expect(acted).toHaveBeenCalledTimes(8);
  expect(input.tapCell).toHaveBeenCalledWith(1);
  expect(input.tapQuickslot).toHaveBeenCalledWith(1);
  input.cancel.mockReturnValue(false);
  expect(watched.cancel()).toBe(false);
  expect(acted).toHaveBeenCalledTimes(8);
});

function hide(): void {
  visibility = 'hidden';
  onVisibility?.();
}

test('能在后台推进时 hidden 是假，有 step 在等才推进；回到前台就不再推进', async () => {
  const background = { advance: vi.fn<() => boolean>(() => true), save: vi.fn<() => void>() };
  const { port } = setup(background);
  hide();
  expect(port.hidden()).toBe(false);
  expect(await settled(port.step())).toBe(true);
  expect(background.advance).toHaveBeenCalledTimes(1);
  await settled(Promise.resolve());
  expect(background.advance).toHaveBeenCalledTimes(1);

  // 排了推进以后页面回到前台：什么也不做，step 等画面帧。
  const step = port.step();
  visibility = 'visible';
  expect(await settled(step)).toBe(false);
  expect(background.advance).toHaveBeenCalledTimes(1);
  // 前台等着的 step 在页面切走时改由 port 推进。
  hide();
  expect(await settled(step)).toBe(true);
  expect(background.advance).toHaveBeenCalledTimes(2);
});

test('后台推进过的 act 结束时存一次档', async () => {
  const background = { advance: () => true, save: vi.fn<() => void>() };
  const { port } = setup(background);
  port.endAct();
  expect(background.save).not.toHaveBeenCalled();
  hide();
  await port.step();
  await port.step();
  port.endAct();
  port.endAct();
  expect(background.save).toHaveBeenCalledTimes(1);
});

test('画面停掉、推进不了时 step 返回，hidden 是真', async () => {
  const { port } = setup({ advance: () => false, save: () => {} });
  hide();
  await port.step();
  expect(port.hidden()).toBe(true);
});
