// 覆盖： [Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph,setPrice,buildDistanceMap,buildPath,Node,distance,price,edges)。

import { expect, test } from 'vitest';
import { Graph, type Node } from './Graph';

class TestNode implements Node {
  private storedDistance = 0;
  private storedPrice = 1;
  public readonly id: string;
  public readonly neighbors: TestNode[] = [];

  constructor(id: string) {
    this.id = id;
  }

  distance(): number;
  distance(value: number): void;
  distance(value?: number): number | void {
    if (value === undefined) {
      return this.storedDistance;
    }
    this.storedDistance = value;
  }

  price(): number;
  price(value: number): void;
  price(value?: number): number | void {
    if (value === undefined) {
      return this.storedPrice;
    }
    this.storedPrice = value;
  }

  edges(): Iterable<Node> {
    return this.neighbors;
  }
}

function connect(a: TestNode, b: TestNode, bidirectional = true): void {
  a.neighbors.push(b);
  if (bidirectional) {
    b.neighbors.push(a);
  }
}

class SpecialTestNode extends TestNode {}

// 和 TestNode 不同类的节点，用来验证 buildPath 会检查路径里节点的类型。
class OtherNode implements Node {
  private readonly inner: TestNode;

  constructor(inner: TestNode) {
    this.inner = inner;
  }

  distance(): number;
  distance(value: number): void;
  distance(value?: number): number | void {
    if (value === undefined) {
      return this.inner.distance();
    }
    this.inner.distance(value);
  }

  price(): number;
  price(value: number): void;
  price(value?: number): number | void {
    if (value === undefined) {
      return this.inner.price();
    }
    this.inner.price(value);
  }

  edges(): Iterable<Node> {
    return this.inner.edges();
  }
}

test('Node 接口暴露距离、价格和边集合', () => {
  const node: Node = new TestNode('a');
  expect(node.distance()).toBe(0);
  node.distance(7);
  expect(node.distance()).toBe(7);
  expect(node.price()).toBe(1);
  node.price(3);
  expect(node.price()).toBe(3);
  expect([...node.edges()]).toEqual([]);
});

test('setPrice 给集合中的每个节点写入相同价格', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  Graph.setPrice([a, b], 4);
  expect(a.price()).toBe(4);
  expect(b.price()).toBe(4);
});

test('buildDistanceMap 沿边累加当前节点自己的价格', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  connect(a, b);
  connect(b, c);
  c.price(1);
  b.price(3);
  a.price(2);

  Graph.buildDistanceMap([a, b, c], c);
  expect(c.distance()).toBe(0);
  expect(b.distance()).toBe(1);
  expect(a.distance()).toBe(4);
});

test('buildDistanceMap 每次运行都会重置集合中节点的距离', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  connect(a, b);
  connect(b, c);
  a.price(2);
  b.price(3);
  c.price(1);

  c.distance(10);
  b.distance(20);
  a.distance(30);
  Graph.buildDistanceMap([a, b, c], a);
  expect(a.distance()).toBe(0);
  expect(b.distance()).toBe(2);
  expect(c.distance()).toBe(5);
});

test('buildDistanceMap 会在得到更短距离时重新入队更新节点', () => {
  const s = new TestNode('s');
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  s.price(5);
  a.price(10);
  b.price(1);
  s.neighbors.push(a, b);
  a.neighbors.push(c);
  b.neighbors.push(c);

  Graph.buildDistanceMap([s, a, b, c], s);
  expect(a.distance()).toBe(5);
  expect(b.distance()).toBe(5);
  expect(c.distance()).toBe(6);
});

test('buildDistanceMap 只重置集合内节点，并可从集合外的焦点遍历到集合外节点', () => {
  const inside = new TestNode('inside');
  const focus = new TestNode('focus');
  const outsideNeighbor = new TestNode('outside');
  const untouched = new TestNode('untouched');
  focus.price(2);
  inside.price(5);
  focus.neighbors.push(inside, outsideNeighbor);

  inside.distance(42);
  focus.distance(99);
  outsideNeighbor.distance(500);
  untouched.distance(77);
  Graph.buildDistanceMap([inside], focus);

  expect(focus.distance()).toBe(0);
  expect(inside.distance()).toBe(2);
  expect(outsideNeighbor.distance()).toBe(2);
  expect(untouched.distance()).toBe(77);
});

test('buildPath 沿严格递减的距离返回不包含起点、包含终点的路径', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  connect(a, b);
  connect(b, c);
  a.distance(2);
  b.distance(1);
  c.distance(0);

  const path = Graph.buildPath([a, b, c], a, c);
  expect(path).not.toBeNull();
  expect(path).toHaveLength(2);
  expect(path?.[0]).toBe(b);
  expect(path?.[1]).toBe(c);
});

test('buildPath 在起点等于终点时返回空路径', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  connect(a, b);
  a.distance(1);
  b.distance(0);

  const path = Graph.buildPath([a, b], a, a);
  expect(path).not.toBeNull();
  expect(path).toHaveLength(0);
});

test('buildPath 找不到更小距离的邻居时返回 null 并丢弃已走的部分路径', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  a.distance(3);
  b.distance(2);
  c.distance(0);
  a.neighbors.push(b);

  expect(Graph.buildPath([a, b, c], a, c)).toBeNull();
});

test('buildPath 遇到距离相同的邻居时保留遍历顺序中的第一个', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  a.distance(2);
  b.distance(1);
  c.distance(1);
  a.neighbors.push(b, c);

  expect(Graph.buildPath([a, b, c], a, c)).toBeNull();

  a.neighbors.splice(0, a.neighbors.length, c, b);
  const path = Graph.buildPath([a, b, c], a, c);
  expect(path).toHaveLength(1);
  expect(path?.[0]).toBe(c);
});

test('buildPath 用引用而不是字段值判断是否到达终点', () => {
  const start = new TestNode('same');
  const middle = new TestNode('middle');
  const target = new TestNode('same');
  start.distance(2);
  middle.distance(1);
  target.distance(0);
  start.neighbors.push(middle);
  middle.neighbors.push(target);

  const path = Graph.buildPath([start, middle, target], start, target);
  expect(path).toHaveLength(2);
  expect(path?.[0]).toBe(middle);
  expect(path?.[1]).toBe(target);
});

test('buildPath 不使用 nodes 集合，只沿节点的 edges 查找', () => {
  const a = new TestNode('a');
  const b = new TestNode('b');
  const c = new TestNode('c');
  connect(a, b);
  connect(b, c);
  a.distance(2);
  b.distance(1);
  c.distance(0);
  const empty: TestNode[] = [];

  const path = Graph.buildPath(empty, a, c);
  expect(path).toHaveLength(2);
  expect(path?.[0]).toBe(b);
  expect(path?.[1]).toBe(c);
});

test('buildPath 在路径里出现与起点不同类的节点时抛 TypeError', () => {
  const inner = new TestNode('inner');
  const b = new TestNode('b');
  connect(inner, b);
  inner.distance(2);
  b.distance(1);
  const from = new OtherNode(inner);
  const to = new OtherNode(new TestNode('to'));

  expect(() => Graph.buildPath([], from, to)).toThrow(TypeError);
  expect(() => Graph.buildPath([], from, to)).toThrow(
    'Graph.buildPath：路径里有一个节点不是 OtherNode 的实例（以起点的类型为准）。',
  );
});

test('buildPath 在路径里的节点是起点所在类的子类实例时照常返回', () => {
  const a = new TestNode('a');
  const special = new SpecialTestNode('special');
  const c = new TestNode('c');
  connect(a, special);
  connect(special, c);
  a.distance(2);
  special.distance(1);
  c.distance(0);

  const path = Graph.buildPath([a, special, c], a, c);
  expect(path).toHaveLength(2);
  expect(path?.[0]).toBe(special);
  expect(path?.[1]).toBe(c);
});

test('buildPath 以起点运行时的类为准：起点是子类实例时，路径里的父类实例也会抛错', () => {
  const start = new SpecialTestNode('start');
  const b = new TestNode('b');
  connect(start, b);
  start.distance(2);
  b.distance(1);

  expect(() => Graph.buildPath([], start, new SpecialTestNode('to'))).toThrow(TypeError);
});
