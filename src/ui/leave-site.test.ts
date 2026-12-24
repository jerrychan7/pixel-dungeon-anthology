// 回首页时拦不拦浏览器离开前的问话。新写的。

import { expect, test, vi } from 'vitest';
import { guardUnload } from '@platform/leave-page';
import { Signal } from '@shared/Signal';
import { goToHub, holdLeaveQuestion } from './leave-site';
import { SITE_ROOT } from './site-root';

test.each([
  [false, true],
  [true, false],
])('仍然离开是 %s 时，浏览器问话是 %s，只影响这一次', (anyway, asks) => {
  const page = new EventTarget();
  holdLeaveQuestion(page);
  // 和应用里一样，存档打开以后才有没写成的内容。
  const unwritten = new Signal<boolean>();
  guardUnload(page, { unwritten });
  unwritten.dispatch(true);

  const unload = () => {
    const event = new Event('beforeunload', { cancelable: true });
    page.dispatchEvent(event);
    return event.defaultPrevented;
  };
  const replace = vi.fn();
  goToHub(anyway, { location: { replace } });

  expect(replace).toHaveBeenCalledExactlyOnceWith(SITE_ROOT);
  expect(unload()).toBe(asks);
  expect(unload()).toBe(true);
});
