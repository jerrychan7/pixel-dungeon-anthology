// 对应 [Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph,setPrice,buildDistanceMap,buildPath,Node,distance,price,edges)。

const INTEGER_MAX_VALUE = 2147483647;

export interface Node {
  distance(): number;
  distance(value: number): void;
  price(): number;
  price(value: number): void;
  edges(): Iterable<Node>;
}

// 检查 value 是不是 sample 所在类的实例（sample 的子类实例也算），查过了才把 value 当作 T 用。
// 泛型在运行时不存在，能拿来比的只有起点。
function sameTypeAs<T extends Node>(value: Node, sample: T): value is T {
  return value instanceof sample.constructor;
}

export class Graph {
  static setPrice<T extends Node>(nodes: Iterable<T>, value: number): void {
    for (const node of nodes) {
      node.price(value);
    }
  }

  static buildDistanceMap<T extends Node>(nodes: Iterable<T>, focus: Node): void {
    for (const node of nodes) {
      node.distance(INTEGER_MAX_VALUE);
    }

    const queue: Node[] = [];
    focus.distance(0);
    queue.push(focus);

    let head = 0;
    let node = queue[head];
    while (node !== undefined) {
      head += 1;
      const distance = node.distance();
      const price = node.price();
      for (const edge of node.edges()) {
        if (edge.distance() > distance + price) {
          queue.push(edge);
          edge.distance(distance + price);
        }
      }
      node = queue[head];
    }
  }

  static buildPath<T extends Node>(nodes: Iterable<T>, from: T, to: T): T[] | null {
    const path: T[] = [];
    let room: Node = from;
    while (room !== to) {
      let min = room.distance();
      let next: Node | null = null;
      for (const edge of room.edges()) {
        const distance = edge.distance();
        if (distance < min) {
          min = distance;
          next = edge;
        }
      }
      if (next === null) {
        return null;
      }
      // 原版把边节点直接强转成 T，不检查实际类型，类型不对时要等到使用路径的地方才出错。
      // 这里提前检查：路径里出现和起点不同类的节点就抛错。
      if (!sameTypeAs(next, from)) {
        throw new TypeError(
          `Graph.buildPath：路径里有一个节点不是 ${from.constructor.name} 的实例（以起点的类型为准）。`,
        );
      }
      path.push(next);
      room = next;
    }
    return path;
  }
}
