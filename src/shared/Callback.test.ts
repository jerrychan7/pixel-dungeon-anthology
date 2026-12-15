// 覆盖： [Callback.java](/pd.ignore/original/PD-classes/com/watabou/utils/Callback.java#Callback,call)。

import { expect, test } from 'vitest';
import type { Callback } from './Callback';

function invoke(callback: Callback): void {
  callback.call();
}

test('Callback 以无参数 call 方法作为回调约定', () => {
  let calls = 0;
  const callback: Callback = {
    call(): void {
      calls += 1;
    },
  };
  invoke(callback);
  expect(calls).toBe(1);
});
