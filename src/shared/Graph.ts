// 对应 [Graph.java](/pd.ignore/original/PD-classes/com/watabou/utils/Graph.java#Graph,setPrice,buildDistanceMap,buildPath,Node,distance,price,edges)。

const INTEGER_MAX_VALUE = 2147483647;

export interface Node {
  distance(): number;
  distance(value: number): void;
  price(): number;
  price(value: number): void;
  edges(): Iterable<Node>;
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

  static buildPath<T extends Node>(nodes: Iterable<T>, from: T, to: T): T[] | null;
  static buildPath(nodes: Iterable<Node>, from: Node, to: Node): Node[] | null {
    const path: Node[] = [];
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
      path.push(next);
      room = next;
    }
    return path;
  }
}
