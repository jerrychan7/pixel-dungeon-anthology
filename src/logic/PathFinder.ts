// 对应 [PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#PathFinder,distance,goals,queue,size,dir,setMapSize,find,getStep,getStepBack,buildDistanceMap,buildEscapeDistanceMap,Path)。
// 原版的 buildDistanceMap 有四个重载，这里的公开方法 buildDistanceMap 对应带 limit 的那个。
// 对应 [收一个终点的重载](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:134-174)：这里的 buildDistanceMapToCell。
// 对应 [收一组终点的重载](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:210-254)：这里的 buildDistanceMapToGoals。
// 原版没有调用 [不带 limit 的私有重载](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#buildDistanceMap:302-331)，它的结果和 limit 传 2147483647 时相同，所以并进公开方法，不单独写。
// UNREACHABLE 就是原版直接写的 Integer.MAX_VALUE，原版没有给它起名字。

// 依次要走到的格子，不含起点，含终点。
export type Path = number[];

// Java 读数组越界会抛异常，JavaScript 得到 undefined，比较大小时会被悄悄跳过，所以在这里抛错。
function read<T extends number | boolean>(name: string, array: readonly T[], index: number): T {
  const value = array[index];
  if (value === undefined) {
    throw new RangeError(`PathFinder：读 ${name}[${index}] 越界，长度是 ${array.length}。`);
  }
  return value;
}

// Java 写数组越界会抛异常，JavaScript 会把数组加长，所以在这里抛错。
function write(name: string, array: number[], index: number, value: number): void {
  if (index < 0 || index >= array.length) {
    throw new RangeError(`PathFinder：写 ${name}[${index}] 越界，长度是 ${array.length}。`);
  }
  array[index] = value;
}

export class PathFinder {
  // 走不到的格子的步数。别的类拿它比较、把它写进 distance 时，都用这个常量。
  static readonly UNREACHABLE = 2147483647;

  // 每一格到终点的步数，走不到的格子是 UNREACHABLE。别的类会直接读它，也会直接改它。
  // 每次计算都改写同一个数组，不换新数组。
  static distance: number[] = [];

  private static goals: boolean[] = [];
  private static queue: number[] = [];

  private static size = 0;

  private static dir: readonly number[] = [];

  // 只比较格子总数：总数没变时什么都不做，宽度变了也不会更新 dir，和原版一样。
  static setMapSize(width: number, height: number): void {
    const size = width * height;
    // Java 用负数作长度建数组会抛异常，Array.from 会得到空数组。
    if (size < 0) {
      throw new RangeError(`PathFinder.setMapSize：格子总数是 ${size}，不能小于 0。`);
    }

    if (PathFinder.size !== size) {
      PathFinder.size = size;
      PathFinder.distance = Array.from({ length: size }, () => 0);
      PathFinder.goals = Array.from({ length: size }, () => false);
      PathFinder.queue = Array.from({ length: size }, () => 0);

      // 几个方向的步数相同时选排在前面的，所以次序不能改。
      PathFinder.dir = [-1, +1, -width, +width, -width - 1, -width + 1, +width - 1, +width + 1];
    }
  }

  static find(from: number, to: number, passable: readonly boolean[]): Path | null {
    if (!PathFinder.buildDistanceMapToCell(from, to, passable)) {
      return null;
    }

    const result: Path = [];
    let s = from;

    do {
      s = PathFinder.stepDown(s);
      result.push(s);
    } while (s !== to);

    return result;
  }

  static getStep(from: number, to: number, passable: readonly boolean[]): number {
    if (!PathFinder.buildDistanceMapToCell(from, to, passable)) {
      return -1;
    }

    return PathFinder.stepDown(from);
  }

  static getStepBack(cur: number, from: number, passable: readonly boolean[]): number {
    const d = PathFinder.buildEscapeDistanceMap(cur, from, 2, passable);
    for (let i = 0; i < PathFinder.size; i += 1) {
      PathFinder.goals[i] = PathFinder.distance[i] === d;
    }
    if (!PathFinder.buildDistanceMapToGoals(cur, PathFinder.goals, passable)) {
      return -1;
    }

    return PathFinder.stepDown(cur);
  }

  // 算出离 to 不超过 limit 步的格子各要几步，写进 distance。
  static buildDistanceMap(to: number, passable: readonly boolean[], limit: number): void {
    PathFinder.distance.fill(PathFinder.UNREACHABLE);

    let head = 0;
    let tail = PathFinder.enqueue(0, to, 0);

    while (head < tail) {
      const step = read('queue', PathFinder.queue, head);
      head += 1;

      const nextDistance = read('distance', PathFinder.distance, step) + 1;
      if (nextDistance > limit) {
        return;
      }

      tail = PathFinder.expand(step, nextDistance, null, passable, tail);
    }
  }

  private static buildDistanceMapToCell(
    from: number,
    to: number,
    passable: readonly boolean[],
  ): boolean {
    if (from === to) {
      return false;
    }

    PathFinder.distance.fill(PathFinder.UNREACHABLE);

    return PathFinder.spreadUntil(from, passable, PathFinder.enqueue(0, to, 0));
  }

  private static buildDistanceMapToGoals(
    from: number,
    to: readonly boolean[],
    passable: readonly boolean[],
  ): boolean {
    if (read('goals', to, from)) {
      return false;
    }

    PathFinder.distance.fill(PathFinder.UNREACHABLE);

    let tail = 0;
    for (let i = 0; i < PathFinder.size; i += 1) {
      if (read('goals', to, i)) {
        tail = PathFinder.enqueue(tail, i, 0);
      }
    }

    return PathFinder.spreadUntil(from, passable, tail);
  }

  // 从 from 向外算步数，返回逃跑要去的格子离 from 几步。
  private static buildEscapeDistanceMap(
    cur: number,
    from: number,
    factor: number,
    passable: readonly boolean[],
  ): number {
    PathFinder.distance.fill(PathFinder.UNREACHABLE);

    let destDist = PathFinder.UNREACHABLE;

    let head = 0;
    let tail = PathFinder.enqueue(0, from, 0);

    let dist = 0;

    while (head < tail) {
      const step = read('queue', PathFinder.queue, head);
      head += 1;
      dist = read('distance', PathFinder.distance, step);

      if (dist > destDist) {
        return destDist;
      }

      if (step === cur) {
        destDist = Math.trunc(dist * factor) + 1;
      }

      tail = PathFinder.expand(step, dist + 1, null, passable, tail);
    }

    return dist;
  }

  // 下面四个方法是从上面几个方法里重复的代码抽出来的，原版没有对应的方法。

  // 队列里已经放好终点，向外算步数，直到从队列里取出 from。返回能不能走到 from。
  private static spreadUntil(from: number, passable: readonly boolean[], start: number): boolean {
    let head = 0;
    let tail = start;

    while (head < tail) {
      const step = read('queue', PathFinder.queue, head);
      head += 1;
      if (step === from) {
        return true;
      }

      const nextDistance = read('distance', PathFinder.distance, step) + 1;
      tail = PathFinder.expand(step, nextDistance, from, passable, tail);
    }

    return false;
  }

  // 把 step 周围该走的格子放进队列，返回新的队尾。
  // from 不看能不能通行，也不看是不是已经放过，所以可能放进队列好几次；没有这种格子时传 null。
  private static expand(
    step: number,
    nextDistance: number,
    from: number | null,
    passable: readonly boolean[],
    start: number,
  ): number {
    let tail = start;
    for (const offset of PathFinder.dir) {
      const n = step + offset;
      if (
        n === from ||
        (n >= 0 &&
          n < PathFinder.size &&
          read('passable', passable, n) &&
          read('distance', PathFinder.distance, n) > nextDistance)
      ) {
        tail = PathFinder.enqueue(tail, n, nextDistance);
      }
    }
    return tail;
  }

  private static enqueue(tail: number, cell: number, distance: number): number {
    write('queue', PathFinder.queue, tail, cell);
    write('distance', PathFinder.distance, cell, distance);
    return tail + 1;
  }

  // 返回 s 周围步数最小、并且比 s 自己小的格子；没有这样的格子时返回 s。
  private static stepDown(s: number): number {
    let minD = read('distance', PathFinder.distance, s);
    let mins = s;

    for (const offset of PathFinder.dir) {
      const n = s + offset;
      const thisD = read('distance', PathFinder.distance, n);
      if (thisD < minD) {
        minD = thisD;
        mins = n;
      }
    }

    return mins;
  }
}
