// 覆盖：[TouchArea.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TouchArea.java#TouchArea,target,touch,onSignal,onTouchDown,onTouchUp,onClick,onDrag,reset,destroy)。

import { type PointerInput, type Touch, Touchscreen } from '@platform/Touchscreen';
import { afterEach, expect, test } from 'vitest';
import { Camera } from './Camera';
import { Group } from './Group';
import { TouchArea } from './TouchArea';
import { Visual } from './Visual';

class Recorder extends TouchArea {
  readonly log: string[] = [];
  /** 不是 null 时，onTouchUp 把 touch 换成它，和双指缩放一样。 */
  next: Touch | null = null;

  held(): Touch | null {
    return this.touch;
  }

  protected override onTouchDown(touch: Touch): void {
    this.record('按下', touch);
  }

  protected override onTouchUp(touch: Touch): void {
    this.record('抬起', touch);
    this.touch = this.next ?? this.touch;
  }

  protected override onClick(touch: Touch): void {
    this.record('点击', touch);
  }

  protected override onDrag(touch: Touch): void {
    this.record('拖动', touch);
  }

  // 按下的横坐标用来区分是哪根手指；后面注明这时 touch 记着的是不是它。
  private record(what: string, touch: Touch): void {
    this.log.push(`${what} ${touch.start.x}${this.touch === touch ? '' : '（没记着）'}`);
  }
}

const down = (id: number, x: number, y = 5): PointerInput => ({ kind: 'down', id, x, y });
const move = (id: number, x: number, y = 5): PointerInput => ({ kind: 'move', id, x, y });
const up = (id: number): PointerInput => ({ kind: 'up', id });
const cancel = (id: number): PointerInput => ({ kind: 'cancel', id });

function send(...events: PointerInput[]): void {
  Touchscreen.processTouchEvents(events);
}

// 范围是横纵 0 到 10，镜头不缩放。
function area(): Recorder {
  const result = new Recorder(0, 0, 10, 10);
  result.camera = new Camera(0, 0, 100, 100, 1);
  return result;
}

afterEach(() => {
  Touchscreen.event.removeAll();
  Touchscreen.pointers.clear();
});

test('按下、拖动、抬起，然后点击', () => {
  const a = area();
  send(down(1, 5), move(1, 50), up(1));
  expect(a.log).toEqual(['按下 5', '拖动 5', '抬起 5', '点击 5（没记着）']);
  expect(a.held()).toBeNull();
});

test('自己当范围时看不见，位置和大小就是给的四个数', () => {
  const a = new TouchArea(1, 2, 3, 4);
  expect(a).toMatchObject({ x: 1, y: 2, width: 3, height: 4, visible: false });
  expect(a.target).toBe(a);
});

test('给别的物体当范围时，只看那个物体', () => {
  const target = new Visual(20, 0, 10, 10);
  target.camera = new Camera(0, 0, 100, 100, 1);
  const a = new Recorder(target);
  expect(a).toMatchObject({ x: 0, y: 0, width: 0, height: 0, visible: true });
  expect(a.target).toBe(target);
  send(down(1, 5), up(1), down(1, 25), up(1));
  expect(a.log).toEqual(['按下 25', '抬起 25', '点击 25（没记着）']);
});

test('按下的位置先截断成整数再判断', () => {
  const a = area();
  // 截断以后是 (0, 0)，在范围里；(10, 5) 和 (5, 10) 不在。
  send(down(1, -0.9, 5), up(1), down(1, 5, -0.9), up(1));
  expect(a.log).toHaveLength(6);
  send(down(1, 10.5), up(1), down(1, 5, 10.5), up(1));
  expect(a.log).toHaveLength(6);
});

test('在范围外按下的手指，按下、拖动、抬起都不管', () => {
  const a = area();
  send(down(1, 50), move(1, 5), up(1));
  expect(a.log).toEqual([]);
});

test('第二根手指只有按下和抬起，拖动总是传第一根', () => {
  const a = area();
  send(down(1, 1), down(2, 2), move(2, 9), up(2), up(1));
  expect(a.log).toEqual([
    '按下 1',
    '按下 2（没记着）',
    '拖动 1',
    '抬起 2（没记着）',
    '抬起 1',
    '点击 1（没记着）',
  ]);
});

test('第二根手指在范围外按下，不影响第一根', () => {
  const a = area();
  send(down(1, 1), down(2, 50), move(2, 60));
  expect(a.log).toEqual(['按下 1', '拖动 1']);
});

test('onTouchUp 把 touch 换成另一根以后，抬起的那根不算点击', () => {
  const a = area();
  send(down(1, 1), down(2, 2));
  a.next = Touchscreen.pointers.get(2) ?? null;
  send(up(1));
  expect(a.log.slice(2)).toEqual(['抬起 1']);
  expect(a.held()).toBe(a.next);

  a.next = null;
  send(up(2));
  expect(a.log.slice(3)).toEqual(['抬起 2', '点击 2（没记着）']);
});

test('第二根手指在范围外抬起，也会忘掉还按着的第一根，和原版一样', () => {
  const a = area();
  send(down(1, 1), down(2, 50), up(2));
  expect(a.log).toEqual(['按下 1', '抬起 50（没记着）']);
  expect(a.held()).toBeNull();
  send(move(1, 3), up(1));
  expect(a.log.slice(2)).toEqual(['抬起 1（没记着）']);
});

test('浏览器取消的触摸照抬起处理，但不算点击，下一次点击正常', () => {
  const a = area();
  send(down(1, 1), cancel(1));
  expect(a.log).toEqual(['按下 1', '抬起 1']);
  expect(a.held()).toBeNull();
  send(down(2, 2), up(2));
  expect(a.log.slice(2)).toEqual(['按下 2', '抬起 2', '点击 2（没记着）']);
});

test('点中以后，先登记的收不到；没点中和移动时收得到', () => {
  const below = area();
  below.width = 100;
  const above = area();
  send(down(1, 5), move(1, 6), up(1));
  expect(below.log).toEqual([]);
  expect(above.log).toHaveLength(4);

  send(down(1, 50), move(1, 51), up(1));
  expect(below.log).toEqual(['按下 50', '拖动 50', '抬起 50', '点击 50（没记着）']);
  expect(above.log).toHaveLength(4);
});

test('自己或者上级不是 active 时忽略，也不拦住别人', () => {
  const below = area();
  const a = area();
  const group = new Group();
  group.add(a);
  group.active = false;
  send(down(1, 5), up(1));
  expect(a.log).toEqual([]);
  expect(below.log).toHaveLength(3);
});

test('reset 忘掉手指，之后抬起不算点击', () => {
  const a = area();
  send(down(1, 5));
  a.reset();
  send(move(1, 6), up(1));
  expect(a.log).toEqual(['按下 5', '抬起 5（没记着）']);
});

test('destroy 以后不再收到，也离开父节点', () => {
  const a = area();
  new Group().add(a);
  a.destroy();
  send(down(1, 5), up(1));
  expect(a.log).toEqual([]);
  expect(a.parent).toBeNull();
  expect(Touchscreen.event.numListeners()).toBe(0);
});
