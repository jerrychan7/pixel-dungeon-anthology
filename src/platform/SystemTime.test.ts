// 覆盖：[SystemTime.java](/pd.ignore/original/PD-classes/com/watabou/utils/SystemTime.java#SystemTime,now,tick)。

import { expect, test, vi } from 'vitest';
import { SystemTime } from './SystemTime';

test('now 只在 tick 时更新成当前的毫秒时间戳', () => {
  const spy = vi.spyOn(Date, 'now').mockReturnValue(1000);
  try {
    expect(SystemTime.now).toBe(0);
    SystemTime.tick();
    expect(SystemTime.now).toBe(1000);
    spy.mockReturnValue(2000);
    expect(SystemTime.now).toBe(1000);
    SystemTime.tick();
    expect(SystemTime.now).toBe(2000);
  } finally {
    spy.mockRestore();
  }
});
