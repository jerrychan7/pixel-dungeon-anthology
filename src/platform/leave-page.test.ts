import { expect, test } from 'vitest';
import { Signal } from '@shared/Signal';
import { guardUnload, watchPage } from './leave-page';

const show = (persisted: boolean): Event => Object.assign(new Event('pageshow'), { persisted });

function page() {
  const target = new EventTarget();
  const done: string[] = [];
  const state = { visible: true };
  watchPage(target, {
    leave: () => done.push('leave'),
    reload: () => done.push('reload'),
    visible: () => state.visible,
  });
  const fire = (event: Event | string, visible = true): void => {
    state.visible = visible;
    target.dispatchEvent(typeof event === 'string' ? new Event(event) : event);
  };
  return { done, fire };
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
