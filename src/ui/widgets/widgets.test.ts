// 覆盖：[Chrome.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Chrome.java#get)、[Button.java](/pd.ignore/original/PD-classes/com/watabou/noosa/ui/Button.java#longClick,processed,onLongClick)、[Highlighter.java](/pd.ignore/original/PD-classes/com/watabou/utils/Highlighter.java#text)。

import { Assets } from '@content/Assets';
import { Icons } from '@content/Icons';
import type { ItemView } from '@logic/queries/item-view';
import { setSoundPlayer } from '@render/sound';
import { describe, expect, test, vi } from 'vitest';
import { assetUrl, provideAssets } from './assets';
import { Chrome, chromeCss } from './chrome';
import { clickOnPress, pressSound } from './click';
import { pressHandlers } from './press-handlers';
import { splitHighlighted } from './highlight';
import { keyAction } from './key-action';
import { greenBars, shownText, slotClasses, slotLabel } from './item-slot';
import { createLongPress, LONG_PRESS_MS } from './long-press';
import { applyUiScale, uiPixel } from './scale';
import { spriteStyle } from './sprite-style';
import { nextTab } from './tab-keys';

test('没有交进图片位置时抛错，交了以后照它给网址', () => {
  expect(() => assetUrl('a.png')).toThrow();
  provideAssets((name) => `/x/${name}`);
  expect(assetUrl('a.png')).toBe('/x/a.png');
});

test('界面的一个像素是整数个画布像素', () => {
  expect(uiPixel(4, 2)).toBe(2);
  expect(uiPixel(3, 2)).toBe(1.5);
  expect(uiPixel(3.4, 1)).toBe(3);
  expect(uiPixel(0, 2)).toBe(0.5);
  const set: string[][] = [];
  applyUiScale({ style: { setProperty: (name, value) => set.push([name, value]) } }, 6, 3);
  expect(set).toEqual([['--px', '2px']]);
});

test('小图的位置和整张图的大小都按倍数放大', () => {
  expect(spriteStyle(Icons.WARRIOR, 'i.png')).toEqual({
    width: 'calc(var(--px) * 16)',
    height: 'calc(var(--px) * 16)',
    'background-image': 'url("i.png")',
    'background-position': '0px calc(var(--px) * -29)',
    'background-size': 'calc(var(--px) * 128) calc(var(--px) * 64)',
  });
  expect(() => spriteStyle({ ...Icons.WARRIOR, sheet: 'none.png' }, '')).toThrow();
});

test('外框的切图和原版相同，CSS 里四条边按上右下左写', () => {
  expect(
    Object.values(Chrome).map((p) =>
      [p.x, p.y, p.width, p.height].concat(p.left, p.top, p.right, p.bottom),
    ),
  ).toEqual([
    [0, 0, 22, 22, 7, 7, 7, 7],
    [22, 0, 18, 18, 5, 5, 5, 5],
    [40, 0, 18, 18, 5, 5, 5, 5],
    [58, 0, 6, 6, 2, 2, 2, 2],
    [22, 18, 16, 14, 3, 3, 3, 3],
    [32, 32, 32, 32, 5, 11, 5, 11],
    [64, 0, 22, 22, 7, 7, 7, 7],
    [64, 22, 10, 14, 4, 7, 4, 6],
    [74, 22, 10, 14, 4, 7, 4, 6],
  ]);
  expect(chromeCss()).toContain(
    'border-image: var(--chrome-tab-selected) 7 4 6 4 fill / 1 stretch;',
  );
});

describe('长按', () => {
  function setUp(handled: boolean | null) {
    const log: string[] = [];
    const timers: (() => void)[] = [];
    const press = createLongPress({
      onClick: () => log.push('click'),
      onLongPress:
        handled === null
          ? undefined
          : () => {
              log.push('long');
              return handled;
            },
      schedule: (run, ms) => {
        expect(ms).toBe(LONG_PRESS_MS);
        timers.push(run);
        return () => {
          timers.splice(0);
        };
      },
    });
    const elapse = () => {
      timers.splice(0).forEach((run) => {
        run();
      });
    };
    return { log, press, elapse };
  }

  test('不到时间就松开是点击', () => {
    const { log, press, elapse } = setUp(true);
    press.press();
    press.release();
    elapse();
    press.click();
    expect(log).toEqual(['click']);
  });

  test('处理了长按就不再算点击，下一次点击照常', () => {
    const { log, press, elapse } = setUp(true);
    press.press();
    elapse();
    press.release();
    press.click();
    press.click();
    expect(log).toEqual(['long', 'click']);
  });

  test('处理了长按才震动 50 毫秒', () => {
    const vibrate = vi.fn();
    vi.stubGlobal('navigator', { vibrate });
    for (const handled of [false, true]) {
      const { press, elapse } = setUp(handled);
      press.press();
      elapse();
      press.release();
    }
    expect(vibrate.mock.calls).toEqual([[50]]);
    vi.unstubAllGlobals();
  });

  test('没处理长按时松开仍算点击', () => {
    const { log, press, elapse } = setUp(false);
    press.press();
    elapse();
    press.release();
    press.click();
    expect(log).toEqual(['long', 'click']);
  });

  test('没有长按的按钮不开定时器；键盘和右键直接长按', () => {
    const plain = setUp(null);
    plain.press.press();
    plain.elapse();
    plain.press.click();
    plain.press.longPress();
    expect(plain.log).toEqual(['click']);

    const long = setUp(true);
    long.press.press();
    expect(long.press.pressing).toBe(true);
    long.press.longPress();
    expect(long.press.pressing).toBe(false);
    long.elapse();
    expect(long.log).toEqual(['long']);
  });
});

test('耐久方块四舍五入，夹在 0 到 3', () => {
  expect([-1, 0, 0.16, 0.17, 0.5, 1, 2].map(greenBars)).toEqual([0, 0, 0, 1, 2, 3, 3]);
});

test('物品格的名称把画出来的信息写全', () => {
  const sword: ItemView = {
    ref: 1,
    look: { image: 2, glowing: null },
    name: 'short sword+1 :11',
    plainName: 'short sword',
    topLeft: null,
    strength: { text: ':11', tone: 'degraded' },
    level: { text: '+1', tone: 'upgraded' },
    equipped: true,
    broken: false,
    mark: 'cursed',
    durability: 0.5,
    hasDefaultAction: true,
  };
  expect(slotLabel(sword)).toBe(
    'short sword, strength 11, too heavy, level +1, equipped, cursed, durability 2 of 3',
  );
  expect(
    slotLabel({
      ...sword,
      topLeft: '2/3',
      strength: { text: '12?', tone: 'warning' },
      level: { text: '', tone: 'degraded' },
      equipped: false,
      broken: false,
      mark: null,
      durability: null,
    }),
  ).toBe('short sword, 2/3, strength 12 (typical)');
});

test('下划线括起来的部分强调', () => {
  expect(splitHighlighted('a _b_ c_d_')).toEqual([
    { text: 'a ', highlighted: false },
    { text: 'b', highlighted: true },
    { text: ' c', highlighted: false },
    { text: 'd', highlighted: true },
  ]);
  expect(splitHighlighted('_x')).toEqual([{ text: '_x', highlighted: false }]);
});

test('标签页的按键', () => {
  expect(nextTab(2, 3, 'ArrowRight')).toBe(0);
  expect(nextTab(0, 3, 'ArrowLeft')).toBe(2);
  expect(nextTab(1, 3, 'Home')).toBe(0);
  expect(nextTab(1, 3, 'End')).toBe(2);
  expect(nextTab(1, 3, 'a')).toBeNull();
  expect(nextTab(0, 0, 'Home')).toBeNull();
  // 从右往左时标签从右排起，左右键对调，别的键不变。
  expect(nextTab(0, 3, 'ArrowLeft', 'rtl')).toBe(1);
  expect(nextTab(0, 3, 'ArrowRight', 'rtl')).toBe(2);
  expect(nextTab(1, 3, 'End', 'rtl')).toBe(2);
});

test('按住 Enter 的重复按键拦掉，Shift 加 Enter 只长按一次', () => {
  const press = (key: string, shiftKey: boolean, repeat: boolean, long = true) =>
    keyAction({ key, shiftKey, repeat }, long);
  expect(press('Enter', false, false)).toBe('default');
  expect(press('Enter', false, true)).toBe('block');
  expect(press('Enter', true, false)).toBe('long');
  expect(press('Enter', true, true)).toBe('block');
  expect(press('Enter', true, false, false)).toBe('default');
  expect(press(' ', false, true)).toBe('default');
});

test('长按处理后没有收到点击，下一次键盘点击照常', () => {
  let clicks = 0;
  let run = () => {};
  const press = createLongPress({
    onClick: () => {
      clicks += 1;
    },
    onLongPress: () => true,
    schedule: (callback) => {
      run = callback;
      return () => {};
    },
  });
  press.press();
  run();
  press.release();
  press.click(true);
  expect(clicks).toBe(1);
});

test('钥匙左上角的层数记号换成字体里另放的那个字符', () => {
  expect(shownText('7\u007F')).toBe('7\uE000');
  expect(shownText('2/3')).toBe('2/3');
  expect(shownText(null)).toBeNull();
});

test('按下时不能点的，松手时能点了也不算；键盘点击和下一次按下照常', () => {
  let usable = false;
  let clicks = 0;
  let longs = 0;
  const timers: (() => void)[] = [];
  const press = createLongPress({
    onClick: () => {
      clicks += 1;
    },
    onLongPress: () => {
      longs += 1;
      return true;
    },
    enabled: () => usable,
    schedule: (run) => {
      timers.push(run);
      return () => {};
    },
  });
  press.press();
  usable = true;
  expect(timers).toHaveLength(0);
  press.release();
  press.click();
  expect([clicks, longs]).toEqual([0, 0]);

  usable = false;
  press.press();
  usable = true;
  press.release();
  press.click(true);
  expect(clicks).toBe(1);

  press.press();
  press.release();
  press.click();
  expect(clicks).toBe(2);
});

test('占位格用穿着的底色，plain 的格子不要底色和偏色', () => {
  const item: ItemView = {
    ref: 1,
    look: { image: 2, glowing: null },
    name: 'ring',
    plainName: 'ring',
    topLeft: null,
    strength: null,
    level: null,
    equipped: true,
    broken: false,
    mark: 'cursed',
    durability: 1,
    hasDefaultAction: false,
  };
  expect(slotClasses({ item: null, placeholder: 0 })['pd-equipped']).toBe(true);
  expect(slotClasses({ item: null })['pd-equipped']).toBe(false);
  expect(slotClasses({ item })).toMatchObject({ 'pd-equipped': true, 'pd-cursed': true });
  expect(slotClasses({ item, plain: true })).toMatchObject({
    'pd-equipped': false,
    'pd-cursed': false,
    'pd-plain': true,
  });
});

test('按下就出声的按钮：按下时响，松开不再响；键盘点击时响一次', () => {
  const played: unknown[][] = [];
  setSoundPlayer((...args) => {
    played.push(args);
  });
  let clicks = 0;
  const handlers = clickOnPress(() => {
    clicks += 1;
  }, 'title');
  handlers.onPointerDown({ button: 2 });
  expect(played).toHaveLength(0);
  handlers.onPointerDown({ button: 0 });
  expect(played).toEqual([[Assets.SND_CLICK, 1, 1, 0.8]]);
  expect(clicks).toBe(0);
  handlers.onClick({ detail: 1 });
  expect([played.length, clicks]).toEqual([1, 1]);
  handlers.onClick({ detail: 0 });
  expect([played.length, clicks]).toEqual([2, 2]);
  setSoundPlayer(() => {});
});

test('手指第一次按下时放不出来的，点击时补放一次，不响两次', () => {
  let unlocked = false;
  let heard = 0;
  setSoundPlayer(() => {
    if (unlocked) {
      heard += 1;
    }
    return unlocked;
  });
  const handlers = clickOnPress(() => {});
  handlers.onPointerDown({ button: 0 });
  // 抬起时浏览器才放行。
  unlocked = true;
  handlers.onClick({ detail: 1 });
  expect(heard).toBe(1);
  handlers.onPointerDown({ button: 0 });
  handlers.onClick({ detail: 1 });
  expect(heard).toBe(2);
  setSoundPlayer(() => {});
});

test('普通按钮按下时没放出来，点击时补放一次', () => {
  const results = [false, true, true];
  let calls = 0;
  const handlers = pressHandlers(
    () => {},
    undefined,
    () => results[calls++],
  );
  // oxlint-disable typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions -- 只用到这一个字段。
  const press = () => {
    handlers.onPointerDown({ button: 0 } as PointerEvent);
    handlers.onClick({ detail: 1 } as MouseEvent);
  };
  // oxlint-enable typescript/no-unsafe-type-assertion, typescript/consistent-type-assertions
  press();
  expect(calls).toBe(2);
  press();
  expect(calls).toBe(3);
});

test('按下后移出、接着用键盘操作，只响一次', () => {
  let calls = 0;
  const sound = pressSound(() => {
    calls += 1;
    return false;
  });
  sound.press();
  // 移出后松开没有 click。键盘放一次，随后控件自己发出的 click 不再补放。
  sound.click(true);
  sound.click(false);
  expect(calls).toBe(2);
});
