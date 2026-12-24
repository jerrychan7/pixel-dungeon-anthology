import { expect, test } from 'vitest';
import { Signal } from '@shared/Signal';
import { guardUnload, watchPage } from './leave-page';

const show = (persisted: boolean): Event => Object.assign(new Event('pageshow'), { persisted });

function page() {
  const target = new EventTarget();
  const done: string[] = [];
  const state = { visible: true };
  const frames: (() => void)[] = [];
  watchPage(target, {
    leave: () => done.push('leave'),
    reload: () => done.push('reload'),
    visible: () => state.visible,
    nextFrame: (callback) => frames.push(callback),
  });
  const draw = (visible = true): void => {
    state.visible = visible;
    for (const frame of frames.splice(0)) {
      frame();
    }
  };
  const fire = (event: Event | string, visible = true): void => {
    state.visible = visible;
    target.dispatchEvent(typeof event === 'string' ? new Event(event) : event);
  };
  return { done, fire, draw };
}

test('第一次打开和切换标签页时什么都不做', () => {
  const { done, fire } = page();
  fire(show(false));
  fire('visibilitychange', false);
  fire('visibilitychange');
  expect(done).toEqual([]);
});

test('每次 pagehide 都做离开的步骤；从内存里恢复时只刷新一次', () => {
  const { done, fire } = page();
  fire('pagehide');
  fire('visibilitychange', false);
  expect(done).toEqual(['leave']);
  // 恢复时的次序。
  fire('visibilitychange');
  fire(show(true));
  expect(done).toEqual(['leave', 'reload']);
  // 刷新本身发出的 pagehide 之后又回来，还要能刷新。
  fire('pagehide');
  fire(show(true));
  expect(done).toEqual(['leave', 'reload', 'leave', 'reload']);
});

test.each([
  ['pageshow 不带 persisted', show(false)],
  ['重新变成可见', new Event('visibilitychange')],
])('页面没有真的离开又回来（%s）：刷新', (_title, event) => {
  const { done, fire } = page();
  fire('pagehide');
  fire(event);
  expect(done).toEqual(['leave', 'reload']);
});

test('只在有没写成的内容时让浏览器在关页面以前问一句', () => {
  const target = new EventTarget();
  const unwritten = new Signal<boolean>();
  guardUnload(target, { unwritten });
  const asked = (): boolean =>
    !target.dispatchEvent(new Event('beforeunload', { cancelable: true }));
  expect(asked()).toBe(false);
  unwritten.dispatch(true);
  expect(asked()).toBe(true);
  unwritten.dispatch(false);
  expect(asked()).toBe(false);
});

test('离开以后两个事件都没来、页面还看得见：下一帧刷新', () => {
  const { done, fire, draw } = page();
  draw();
  fire('pagehide');
  draw();
  draw();
  expect(done).toEqual(['leave', 'reload']);
});

test.each(['pointerdown', 'keydown'])('离开以后页面还看得见时收到 %s：刷新一次', (type) => {
  const { done, fire } = page();
  fire(type);
  expect(done).toEqual([]);
  fire('pagehide');
  fire(type, false);
  expect(done).toEqual(['leave']);
  fire(type);
  fire(type);
  expect(done).toEqual(['leave', 'reload']);
});

test('自己刷新时发出的 pagehide 以后，下一帧和输入都不再刷新', () => {
  const { done, fire, draw } = page();
  fire('pagehide');
  draw();
  fire('pagehide');
  draw();
  fire('keydown');
  fire('pointerdown');
  expect(done).toEqual(['leave', 'reload', 'leave']);
});
