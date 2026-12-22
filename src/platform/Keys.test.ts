// 覆盖：[Keys.java](/pd.ignore/original/PD-classes/com/watabou/input/Keys.java#Keys,BACK,MENU,event,processTouchEvents,Key,code,pressed)。

import { expect, test } from 'vitest';
import { Key, Keys } from './Keys';

test('按先后发出按下和松开；后登记的监听者先收到，并能拦住后面的', () => {
  const scene: string[] = [];
  const window: string[] = [];
  const describe = ({ code, pressed }: Key): string => `${code} ${pressed ? '按下' : '松开'}`;
  const windowListener = {
    onSignal(key: Key) {
      window.push(describe(key));
      Keys.event.cancel();
    },
  };
  Keys.event.add({ onSignal: (key) => scene.push(describe(key)) });
  Keys.event.add(windowListener);

  Keys.processTouchEvents([new Key(Keys.BACK, true), new Key(Keys.BACK, false)]);
  expect(window).toEqual(['back 按下', 'back 松开']);
  expect(scene).toEqual([]);

  Keys.event.remove(windowListener);
  Keys.processTouchEvents([new Key(Keys.MENU, true)]);
  expect(scene).toEqual(['menu 按下']);
});
