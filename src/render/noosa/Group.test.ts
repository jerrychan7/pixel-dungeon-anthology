// 覆盖：[Group.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Group.java#Group,members,length,destroy,update,draw,kill,indexOf,add,addToBack,recycle,erase,remove,replace,getFirstAvailable,countLiving,countDead,random,clear,bringToFront,sendToBack)、[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#update,draw)。

import { afterEach, expect, test, vi } from 'vitest';
import { RecordingRenderer } from '../recording-renderer';
import { Gizmo } from './Gizmo';
import { Group } from './Group';

afterEach(() => {
  vi.restoreAllMocks();
});

class Probe extends Gizmo {
  constructor(
    private readonly name: string,
    private readonly log: string[],
    private readonly onUpdate: () => void = () => {},
  ) {
    super();
  }

  override update(): void {
    this.log.push(this.name);
    this.onUpdate();
  }

  override draw(): void {
    this.log.push(this.name);
    this.onUpdate();
  }
}

class Shot extends Gizmo {}
class SpecialShot extends Shot {}

class OpenGroup extends Group {
  get list(): readonly (Gizmo | null)[] {
    return this.members;
  }
}

function filled(...gizmos: Gizmo[]): OpenGroup {
  const group = new OpenGroup();
  for (const g of gizmos) {
    group.add(g);
  }
  return group;
}

test('add 加在最后并设好 parent；已经在组里时位置不变', () => {
  const [a, b] = [new Gizmo(), new Gizmo()];
  const group = new OpenGroup();
  expect(group.length).toBe(0);
  expect(group.add(a)).toBe(a);
  group.add(b);
  expect(group.add(a)).toBe(a);
  expect(group.list).toEqual([a, b]);
  expect(group.list[0]).toBe(a);
  expect([group.length, group.indexOf(a), group.indexOf(b)]).toEqual([2, 0, 1]);
  expect(a.parent).toBe(group);
});

test('add 填第一个空位，长度不变', () => {
  const [a, b, c, d] = [new Gizmo(), new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c);
  group.erase(b);
  group.erase(c);
  group.add(d);
  expect(group.indexOf(d)).toBe(1);
  expect(group.length).toBe(3);
  expect(d.parent).toBe(group);
});

test('add 先从旧的父节点里真正删掉，不留空位', () => {
  const [a, b] = [new Gizmo(), new Gizmo()];
  const old = filled(a, b);
  const group = filled();
  group.add(a);
  expect([old.length, old.indexOf(b)]).toEqual([1, 0]);
  expect(a.parent).toBe(group);
});

test('addToBack 插到最前；第 0 位是空位就放进去；已经在组里就移到最前', () => {
  const [a, b, c, d] = [new Gizmo(), new Gizmo(), new Gizmo(), new Gizmo()];
  const old = filled(c);
  const group = filled(a, b);
  expect(group.addToBack(c)).toBe(c);
  expect([group.indexOf(c), group.indexOf(a), group.indexOf(b)]).toEqual([0, 1, 2]);
  expect(c.parent).toBe(group);
  expect(old.length).toBe(0);
  expect(group.addToBack(b)).toBe(b);
  expect([group.indexOf(b), group.indexOf(c), group.indexOf(a)]).toEqual([0, 1, 2]);
  group.erase(b);
  group.addToBack(d);
  expect([group.indexOf(d), group.indexOf(c), group.length]).toEqual([0, 1, 3]);
  expect(d.parent).toBe(group);
});

test('addToBack 不用后面的空位', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b);
  group.erase(b);
  group.addToBack(c);
  expect([group.indexOf(c), group.indexOf(a), group.length]).toEqual([0, 1, 3]);
});

test('addToBack 在组里没有成员时抛错', () => {
  expect(() => new Group().addToBack(new Gizmo())).toThrow(RangeError);
});

test('erase 留下空位，remove 让后面的前移；找不到时返回 null', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c);
  expect(group.erase(a)).toBe(a);
  expect(a.parent).toBeNull();
  expect([group.length, group.indexOf(b)]).toEqual([3, 1]);
  expect(group.remove(b)).toBe(b);
  expect(b.parent).toBeNull();
  expect([group.length, group.indexOf(c)]).toEqual([2, 1]);

  const other = filled(a);
  expect(group.erase(a)).toBeNull();
  expect(group.remove(a)).toBeNull();
  expect(group.length).toBe(2);
  expect(a.parent).toBe(other);
});

test('组的 removeSelf 把整个组从父节点里移除', () => {
  const inner = filled(new Gizmo());
  const outer = filled(inner);
  inner.removeSelf();
  expect([outer.length, inner.length, inner.parent]).toEqual([0, 1, null]);
});

test('replace 在原位置换掉，不从新物体原来的父节点里移除', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b);
  const old = filled(c);
  expect(group.replace(a, c)).toBe(c);
  expect([group.indexOf(c), group.length]).toEqual([0, 2]);
  expect([c.parent, a.parent]).toEqual([group, null]);
  expect(old.indexOf(c)).toBe(0);
  expect(group.replace(a, c)).toBeNull();
});

test('replace 的两个参数是同一个对象时，最后 parent 是 null', () => {
  const a = new Gizmo();
  const group = filled(a);
  group.replace(a, a);
  expect(a.parent).toBeNull();
});

test('bringToFront 和 sendToBack 移动位置，长度不变，不在组里时返回 null', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c);
  expect(group.bringToFront(a)).toBe(a);
  expect([b, c, a].map((g) => group.indexOf(g))).toEqual([0, 1, 2]);
  expect(group.sendToBack(c)).toBe(c);
  expect([c, b, a].map((g) => group.indexOf(g))).toEqual([0, 1, 2]);
  expect(group.length).toBe(3);
  const stranger = new Gizmo();
  expect(group.bringToFront(stranger)).toBeNull();
  expect(group.sendToBack(stranger)).toBeNull();
  expect(group.length).toBe(3);
});

test('更新看 exists 和 active，绘制看 exists 和 visible，都按列表的先后', () => {
  const log: string[] = [];
  const probes = ['a', 'b', 'c', 'd'].map((name) => new Probe(name, log));
  const [, b, c, d] = probes;
  const group = filled(...probes);
  if (b === undefined || c === undefined || d === undefined) {
    throw new Error('缺少测试物体');
  }
  b.exists = false;
  c.active = false;
  d.visible = false;
  group.update();
  expect(log).toEqual(['a', 'd']);
  log.length = 0;
  group.draw(new RecordingRenderer());
  expect(log).toEqual(['a', 'c']);
});

test('Gizmo 的更新和绘制什么也不做，绘制时把同一个接口往下传', () => {
  const renderer = new RecordingRenderer();
  const inner = filled(new Gizmo());
  const g = inner.add(new Gizmo());
  const draw = vi.spyOn(g, 'draw');
  const outer = filled(inner);
  outer.update();
  outer.draw(renderer);
  expect(draw).toHaveBeenCalledExactlyOnceWith(renderer);
  expect(renderer.draws).toEqual([]);
});

test.each(['update', 'draw'] as const)(
  '%s 途中用 removeSelf 移走自己，紧跟着的那个这一帧轮空',
  (pass) => {
    const log: string[] = [];
    const group = filled();
    const a: Probe = new Probe('a', log, () => {
      a.removeSelf();
    });
    group.add(a);
    group.add(new Probe('b', log));
    group.add(new Probe('c', log));
    const run = (): void => {
      if (pass === 'update') {
        group.update();
      } else {
        group.draw(new RecordingRenderer());
      }
    };
    run();
    expect(log).toEqual(['a', 'c']);
    run();
    expect(log).toEqual(['a', 'c', 'b', 'c']);
  },
);

test('更新途中用 erase 移走自己，后面的不受影响', () => {
  const log: string[] = [];
  const group = filled();
  const a: Probe = new Probe('a', log, () => {
    a.killAndErase();
  });
  group.add(a);
  group.add(new Probe('b', log));
  group.update();
  expect(log).toEqual(['a', 'b']);
});

test('更新途中加在最后的，同一帧就更新到', () => {
  const log: string[] = [];
  const group = filled();
  group.add(
    new Probe('a', log, () => {
      group.add(new Probe('new', log));
    }),
  );
  group.update();
  expect(log).toEqual(['a', 'new']);
});

// 三个位置，第 1 个在更新时空出 hole 这个位置，再加一个新的，新的正好填进去。
test.each([
  { hole: 0, expected: ['a', 'b', 'c'] },
  { hole: 1, expected: ['a', 'b', 'c'] },
  { hole: 2, expected: ['a', 'b', 'new'] },
])('更新到位置 1 时填进位置 $hole 的空位', ({ hole, expected }) => {
  const log: string[] = [];
  const group = filled();
  const members = [
    new Probe('a', log),
    new Probe('b', log, () => {
      const target = members[hole];
      if (target !== undefined) {
        group.erase(target);
      }
      group.add(new Probe('new', log));
    }),
    new Probe('c', log),
  ];
  for (const g of members) {
    group.add(g);
  }
  group.update();
  expect(log).toEqual(expected);
  expect(group.length).toBe(3);
});

test('更新途中销毁整个组，循环就此结束', () => {
  const log: string[] = [];
  const group = filled();
  group.add(
    new Probe('a', log, () => {
      group.destroy();
    }),
  );
  group.add(new Probe('b', log));
  group.update();
  expect(log).toEqual(['a']);
});

test('recycle 没有可用的就新建一个加进来', () => {
  const group = filled();
  const shot = group.recycle(Shot);
  expect(shot).toBeInstanceOf(Shot);
  expect([shot.exists, shot.parent]).toEqual([true, group]);
  expect(group.recycle(Shot)).not.toBe(shot);
  expect(group.length).toBe(2);
});

test('recycle 取第一个不存在的，不复活它，位置也不变', () => {
  const [a, b, c] = [new Shot(), new Shot(), new Shot()];
  const group = filled(a, b, c);
  b.kill();
  c.kill();
  expect(group.recycle(Shot)).toBe(b);
  expect([b.exists, b.alive]).toEqual([false, false]);
  expect([group.length, group.indexOf(b)]).toEqual([3, 1]);
});

test('recycle 看的是 exists 不是 alive，类要正好一样，子类和父类都不算', () => {
  const [special, base, alive] = [new SpecialShot(), new Gizmo(), new Shot()];
  const group = filled(special, base, alive);
  special.kill();
  base.kill();
  alive.alive = false;
  expect(group.getFirstAvailable(Shot)).toBeNull();
  alive.alive = true;
  alive.exists = false;
  expect(group.getFirstAvailable(Shot)).toBe(alive);
  expect(group.getFirstAvailable(SpecialShot)).toBe(special);
});

test('recycle 跳过空位，新建的填进空位；被移走的不会再用', () => {
  const [a, b] = [new Shot(), new Shot()];
  const group = filled(a, b);
  a.killAndErase();
  const fresh = group.recycle(Shot);
  expect(fresh).not.toBe(a);
  expect([group.indexOf(fresh), group.length]).toEqual([0, 2]);
});

test('recycle 新建失败时错误直接抛出', () => {
  class Broken extends Gizmo {
    constructor() {
      super();
      throw new Error('坏的');
    }
  }
  expect(() => new Group().recycle(Broken)).toThrow('坏的');
});

test('kill 连还存在的子节点一起，子节点留在组里；revive 不管子节点', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c);
  group.erase(c);
  b.exists = false;
  group.kill();
  expect([group.exists, group.alive, a.exists, a.alive]).toEqual([false, false, false, false]);
  expect(b.alive).toBe(true);
  expect([group.length, a.parent]).toEqual([3, group]);
  group.revive();
  expect([group.exists, a.exists]).toEqual([true, false]);
});

test('destroy 销毁子节点，自己的 parent 不清空，以后再加东西会抛错', () => {
  const [a, b] = [new Gizmo(), new Gizmo()];
  const group = filled(a, b);
  group.erase(a);
  const outer = filled(group);
  const destroy = vi.spyOn(b, 'destroy');
  group.destroy();
  expect(destroy).toHaveBeenCalledOnce();
  expect(b.parent).toBeNull();
  expect(group.parent).toBe(outer);
  expect(group.length).toBe(0);
  expect(() => group.add(new Gizmo())).toThrow('已经销毁');
  expect(() => group.indexOf(b)).toThrow('已经销毁');
  group.update();
});

test('countLiving 数存在并且活着的，countDead 数 alive 是假的，空位都不算', () => {
  const [a, b, c, d, e] = [new Gizmo(), new Gizmo(), new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c, d, e);
  b.exists = false;
  c.alive = false;
  d.kill();
  group.erase(e);
  expect(group.countLiving()).toBe(1);
  expect(group.countDead()).toBe(2);
  b.exists = true;
  expect(group.countLiving()).toBe(2);
  expect(group.countDead()).toBe(2);
});

test('random 按 Math.random 取位置，可能取到空位，组是空的时候返回 null', () => {
  const [a, b, c] = [new Gizmo(), new Gizmo(), new Gizmo()];
  const group = filled(a, b, c);
  group.erase(b);
  const random = vi.spyOn(Math, 'random').mockReturnValue(0);
  expect(group.random()).toBe(a);
  random.mockReturnValue(0.5);
  expect(group.random()).toBeNull();
  random.mockReturnValue(0.999);
  expect(group.random()).toBe(c);
  expect(filled(a).random()).toBe(a);
  random.mockClear();
  expect(new Group().random()).toBeNull();
  expect(random).not.toHaveBeenCalled();
});

test('clear 清空列表和子节点的 parent，不销毁它们，之后还能再用', () => {
  const [a, b] = [new Gizmo(), new Gizmo()];
  const group = filled(a, b);
  group.erase(a);
  const destroy = vi.spyOn(b, 'destroy');
  group.clear();
  expect(destroy).not.toHaveBeenCalled();
  expect([group.length, b.parent]).toEqual([0, null]);
  group.add(b);
  expect(group.length).toBe(1);
});
