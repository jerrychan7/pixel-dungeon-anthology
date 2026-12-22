// 覆盖：[PathFinder.java](/pd.ignore/original/PD-classes/com/watabou/utils/PathFinder.java#distance,goals,queue,size,dir,setMapSize,find,getStep,getStepBack,buildDistanceMap,buildEscapeDistanceMap)。

import { beforeEach, describe, expect, test } from 'vitest';
import { PathFinder } from './PathFinder';

const MAX = 2147483647;

// 一行一个字符串，# 是不能走的格子，. 是能走的格子。
function parse(rows: string[]): boolean[] {
  return rows.flatMap((row) => Array.from(row, (c) => c === '.'));
}

// setMapSize 在格子总数不变时什么都不做，所以先设成 0，保证每个测试都从新地图开始。
function resize(width: number, height: number): void {
  PathFinder.setMapSize(0, 0);
  PathFinder.setMapSize(width, height);
}

function useMap(rows: string[]): boolean[] {
  resize(rows[0]?.length ?? 0, rows.length);
  return parse(rows);
}

// 步数等于 value 的格子。
function cellsAt(value: number): number[] {
  return PathFinder.distance.flatMap((d, cell) => (d === value ? [cell] : []));
}

// 宽 12 的一条横道，能走的格子是 13 到 22。
const CORRIDOR = ['############', '#..........#', '############'];

const OPEN_5 = ['#####', '#...#', '#...#', '#...#', '#####'];

beforeEach(() => {
  PathFinder.setMapSize(0, 0);
});

describe('setMapSize', () => {
  test('总数变了就换成新数组，内容全是 0', () => {
    PathFinder.setMapSize(3, 2);
    const before = PathFinder.distance;
    expect(before).toEqual([0, 0, 0, 0, 0, 0]);
    PathFinder.setMapSize(2, 2);
    expect(PathFinder.distance).not.toBe(before);
    expect(PathFinder.distance).toEqual([0, 0, 0, 0]);
  });

  test('总数没变时保留原来的数组和内容', () => {
    PathFinder.setMapSize(3, 2);
    const before = PathFinder.distance;
    before[4] = 7;
    PathFinder.setMapSize(3, 2);
    expect(PathFinder.distance).toBe(before);
    expect(PathFinder.distance).toEqual([0, 0, 0, 0, 7, 0]);
  });

  test('总数没变、宽度变了，仍按原来的宽度找相邻的格子', () => {
    PathFinder.setMapSize(5, 6);
    PathFinder.setMapSize(6, 5);
    PathFinder.buildDistanceMap(
      12,
      Array.from({ length: 30 }, () => true),
      1,
    );
    expect(cellsAt(1)).toEqual([6, 7, 8, 11, 13, 16, 17, 18]);
  });

  test('总数是负数时抛错', () => {
    expect(() => {
      PathFinder.setMapSize(-1, 5);
    }).toThrow(RangeError);
  });

  test('没有设过大小时不能计算', () => {
    expect(() => {
      PathFinder.buildDistanceMap(0, [], 1);
    }).toThrow(RangeError);
    expect(() => PathFinder.getStep(0, 1, [])).toThrow(RangeError);
    expect(() => PathFinder.getStepBack(0, 1, [])).toThrow(RangeError);
  });
});

describe('getStep', () => {
  // 地图宽 7，起点在正中间（3, 3）。能走的只有离起点两格的一整圈，和紧挨起点的两个格子。
  // 终点在圈上，从这两个格子走过去步数相同，应当选方向表里排在前面的那个。
  // 每行：排在前面的方向，紧接着的方向，终点相对起点的位置。
  test.each([
    ['左', '右', [-1, 0], [1, 0], [0, -2]],
    ['右', '上', [1, 0], [0, -1], [2, -2]],
    ['上', '下', [0, -1], [0, 1], [2, 0]],
    ['下', '左上', [0, 1], [-1, -1], [-2, 1]],
    ['左上', '右上', [-1, -1], [1, -1], [0, -2]],
    ['右上', '左下', [1, -1], [-1, 1], [-2, -2]],
    ['左下', '右下', [-1, 1], [1, 1], [0, 2]],
  ] as const)('步数相同时先选%s，再选%s', (_first, _second, a, b, target) => {
    const passable = useMap([
      '#######',
      '#.....#',
      '#.###.#',
      '#.###.#',
      '#.###.#',
      '#.....#',
      '#######',
    ]);
    const cell = ([x, y]: readonly [number, number]): number => (3 + y) * 7 + 3 + x;
    passable[cell(a)] = true;
    passable[cell(b)] = true;
    expect(PathFinder.getStep(cell([0, 0]), cell(target), passable)).toBe(cell(a));

    // 堵住排在前面的，才走另一个。
    passable[cell(a)] = false;
    expect(PathFinder.getStep(cell([0, 0]), cell(target), passable)).toBe(cell(b));
  });

  test('起点和终点本身不能走也能找到路', () => {
    const passable = useMap(CORRIDOR);
    passable[14] = false;
    passable[18] = false;
    expect(PathFinder.getStep(14, 18, passable)).toBe(15);
  });

  test('走不到时返回 -1', () => {
    const passable = useMap(CORRIDOR);
    passable[16] = false;
    expect(PathFinder.getStep(14, 18, passable)).toBe(-1);
    expect(PathFinder.distance[14]).toBe(MAX);
    expect(PathFinder.distance[17]).toBe(1);
  });

  test('起点就是终点时返回 -1，不改步数', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.getStep(14, 14, passable)).toBe(-1);
    expect(cellsAt(0)).toHaveLength(36);
  });

  test('从队列里取到起点就停，更远的格子没有步数', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.getStep(15, 17, passable)).toBe(16);
    expect(PathFinder.distance.slice(13, 23)).toEqual([MAX, MAX, 2, 1, 0, 1, 2, MAX, MAX, MAX]);
  });

  test('起点会重复放进队列，步数被后来的格子改大，选出的格子不变', () => {
    const passable = useMap(OPEN_5);
    // 先从 6 走到 7、11、12，再处理 7 和 11 时，12 又被放进队列，步数从 1 变成 2。
    expect(PathFinder.getStep(12, 6, passable)).toBe(6);
    expect(PathFinder.distance[12]).toBe(2);
  });

  test('队列放不下时抛错', () => {
    // 3×3 全都能走，中间的起点放进队列三次，总次数超过格子数 9。
    resize(3, 3);
    expect(() =>
      PathFinder.getStep(
        4,
        0,
        Array.from({ length: 9 }, () => true),
      ),
    ).toThrow(RangeError);
  });

  test('队列正好少一格时也抛错', () => {
    // 从 8 到 4，队列一共要放 10 次，比格子数多 1。
    resize(3, 3);
    expect(() =>
      PathFinder.getStep(
        4,
        8,
        Array.from({ length: 9 }, () => true),
      ),
    ).toThrow(RangeError);
  });

  test('起点在地图边上，走得到时因为读越界抛错，走不到时返回 -1', () => {
    const top = useMap(['....', '####', '####', '####']);
    expect(() => PathFinder.getStep(1, 3, top)).toThrow(RangeError);
    // 左右边缘连到相邻的行，3 减去「宽度减一」是 0，所以 0 也要堵住。
    top[0] = false;
    top[2] = false;
    expect(PathFinder.getStep(1, 3, top)).toBe(-1);

    const bottom = useMap(['####', '####', '####', '....']);
    expect(() => PathFinder.getStep(14, 12, bottom)).toThrow(RangeError);

    // 第 1 行第 0 列的左上，和倒数第 2 行最后一列的右下，编号也在地图外面。
    const inner = useMap(['####', '....', '....', '####']);
    expect(() => PathFinder.getStep(4, 6, inner)).toThrow(RangeError);
    expect(() => PathFinder.getStep(11, 9, inner)).toThrow(RangeError);
    expect(PathFinder.getStep(5, 7, inner)).toBe(4);
  });

  test('起点不在地图里，又紧挨着处理到的格子时抛错', () => {
    const passable = useMap(['....', '####', '####', '####']);
    expect(() => PathFinder.getStep(-1, 1, passable)).toThrow(RangeError);
  });
});

describe('find', () => {
  test('路径不含起点、含终点', () => {
    const passable = useMap(['######', '#.##.#', '#.##.#', '##..##', '######']);
    expect(PathFinder.find(7, 10, passable)).toEqual([13, 20, 21, 16, 10]);
  });

  test('步数相同时每一步都按方向表的次序选', () => {
    const passable = useMap(OPEN_5);
    // 从 18 到 6：上一步只能是 12。从 8 到 6：左、左下都能到，选左。
    expect(PathFinder.find(18, 6, passable)).toEqual([12, 6]);
    expect(PathFinder.find(8, 6, passable)).toEqual([7, 6]);
    // 从 18 到 8：上、左上都能到，选上。
    expect(PathFinder.find(18, 8, passable)).toEqual([13, 8]);
  });

  test('走不到，或者起点就是终点时返回 null', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.find(14, 14, passable)).toBeNull();
    passable[16] = false;
    expect(PathFinder.find(14, 18, passable)).toBeNull();
  });
});

describe('buildDistanceMap', () => {
  test('只算到 limit 步，其余是整数最大值', () => {
    const passable = useMap(CORRIDOR);
    PathFinder.buildDistanceMap(15, passable, 2);
    expect(PathFinder.distance.slice(13, 23)).toEqual([2, 1, 0, 1, 2, MAX, MAX, MAX, MAX, MAX]);
    expect(PathFinder.distance.slice(0, 13)).toEqual(Array.from({ length: 13 }, () => MAX));
  });

  test.each([0, -1])('limit 是 %d 时只有终点的步数是 0', (limit) => {
    const passable = useMap(CORRIDOR);
    PathFinder.buildDistanceMap(15, passable, limit);
    expect(cellsAt(0)).toEqual([15]);
    expect(cellsAt(MAX)).toHaveLength(35);
  });

  test('limit 是整数最大值时，走得到的格子全都有步数', () => {
    const passable = useMap(CORRIDOR);
    PathFinder.buildDistanceMap(13, passable, MAX);
    expect(PathFinder.distance.slice(12, 24)).toEqual([MAX, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, MAX]);
  });

  test('终点本身不能走也照样从它算起', () => {
    const passable = useMap(CORRIDOR);
    passable[15] = false;
    PathFinder.buildDistanceMap(15, passable, 1);
    expect(cellsAt(0)).toEqual([15]);
    expect(cellsAt(1)).toEqual([14, 16]);
  });

  test('只判断格子编号在不在地图里，左右边缘会连到相邻的行', () => {
    resize(4, 4);
    const all = Array.from({ length: 16 }, () => true);
    PathFinder.buildDistanceMap(4, all, 1);
    expect(cellsAt(1)).toEqual([0, 1, 3, 5, 7, 8, 9]);
    PathFinder.buildDistanceMap(15, all, 1);
    expect(cellsAt(1)).toEqual([10, 11, 12, 14]);
    PathFinder.buildDistanceMap(1, all, 1);
    expect(cellsAt(1)).toEqual([0, 2, 4, 5, 6]);
    PathFinder.buildDistanceMap(10, all, 1);
    expect(cellsAt(1)).toEqual([5, 6, 7, 9, 11, 13, 14, 15]);
  });

  test('步数没有变小的格子不再放进队列，全都能走时队列也放得下', () => {
    resize(4, 4);
    PathFinder.buildDistanceMap(
      0,
      Array.from({ length: 16 }, () => true),
      MAX,
    );
    expect(cellsAt(0)).toEqual([0]);
    expect(cellsAt(MAX)).toEqual([]);
  });

  test('改写同一个数组，外面改过的值在下一次计算时清掉', () => {
    const passable = useMap(CORRIDOR);
    const before = PathFinder.distance;
    PathFinder.buildDistanceMap(15, passable, 2);
    before[15] = MAX;
    before[0] = 1;
    PathFinder.buildDistanceMap(20, passable, 1);
    expect(PathFinder.distance).toBe(before);
    expect(cellsAt(0)).toEqual([20]);
    expect(cellsAt(1)).toEqual([19, 21]);
  });

  test('getStep、find、getStepBack 也改写同一个数组', () => {
    const passable = useMap(CORRIDOR);
    const before = PathFinder.distance;
    PathFinder.getStep(14, 18, passable);
    expect(PathFinder.distance).toBe(before);
    PathFinder.find(14, 18, passable);
    expect(PathFinder.distance).toBe(before);
    PathFinder.getStepBack(15, 13, passable);
    expect(PathFinder.distance).toBe(before);
  });

  test('走不到的步数是 Java 的整数最大值', () => {
    expect(PathFinder.UNREACHABLE).toBe(MAX);
  });

  test('不改传进来的通行数组', () => {
    const passable = useMap(CORRIDOR);
    PathFinder.buildDistanceMap(15, passable, 5);
    PathFinder.getStep(14, 18, passable);
    PathFinder.getStepBack(15, 13, passable);
    expect(passable).toEqual(parse(CORRIDOR));
  });

  test('终点不在地图里，或者通行数组太短时抛错', () => {
    const passable = useMap(CORRIDOR);
    expect(() => {
      PathFinder.buildDistanceMap(-1, passable, 1);
    }).toThrow(RangeError);
    expect(() => {
      PathFinder.buildDistanceMap(36, passable, 1);
    }).toThrow(RangeError);
    expect(() => {
      PathFinder.buildDistanceMap(15, passable.slice(0, 16), 1);
    }).toThrow(RangeError);
  });
});

describe('getStepBack', () => {
  test('逃向离敌人「自己离敌人的步数的两倍加一」步的格子', () => {
    const passable = useMap(CORRIDOR);
    // 敌人在 13，自己在 15，相距 2 步，要去的格子离敌人 5 步，也就是 18。
    expect(PathFinder.getStepBack(15, 13, passable)).toBe(16);
    // 留下的步数是离 18 的步数。
    expect(cellsAt(0)).toEqual([18]);
    expect(PathFinder.distance[15]).toBe(3);
  });

  test('地图没有那么远时，去离敌人最远的格子', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.getStepBack(20, 13, passable)).toBe(21);
    expect(cellsAt(0)).toEqual([22]);
  });

  test('已经在离敌人最远的格子上时返回 -1', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.getStepBack(22, 13, passable)).toBe(-1);
  });

  test('要去的格子有几个时一起算，步数相同按方向表的次序选', () => {
    const passable = useMap(['###########', '#####.#####', '#.........#', '###########']);
    // 敌人在 16，自己在正下方的 27，相距 1 步，离敌人 3 步的格子是 24 和 30。
    expect(PathFinder.getStepBack(27, 16, passable)).toBe(26);
    expect(cellsAt(0)).toEqual([24, 30]);
  });

  test('上一次的目标不影响下一次', () => {
    const passable = useMap(CORRIDOR);
    PathFinder.getStepBack(15, 13, passable);
    expect(PathFinder.getStepBack(18, 13, passable)).toBe(19);
    expect(cellsAt(0)).toEqual([22]);
  });

  test('敌人走不到自己这里时返回 -1', () => {
    const passable = useMap(CORRIDOR);
    passable[16] = false;
    expect(PathFinder.getStepBack(18, 13, passable)).toBe(-1);
  });

  test('敌人的格子不能走不影响结果；自己的格子不能走时，反而走向敌人', () => {
    const passable = useMap(CORRIDOR);
    passable[13] = false;
    expect(PathFinder.getStepBack(15, 13, passable)).toBe(16);
    passable[15] = false;
    // 从敌人出发只能走到 14，它就成了最远的格子。
    expect(PathFinder.getStepBack(15, 13, passable)).toBe(14);
  });

  test('敌人和自己在同一格时，去相邻的格子；四周都不能走时返回 -1', () => {
    const passable = useMap(OPEN_5);
    expect(PathFinder.getStepBack(12, 12, passable)).toBe(11);
    expect(
      PathFinder.getStepBack(12, 12, useMap(['#####', '#####', '##.##', '#####', '#####'])),
    ).toBe(-1);
  });

  test('敌人和自己在同一格时，自己的格子能不能走都不影响结果', () => {
    const passable = useMap(CORRIDOR);
    expect(PathFinder.getStepBack(15, 15, passable)).toBe(14);
    passable[15] = false;
    expect(PathFinder.getStepBack(15, 15, passable)).toBe(14);
  });

  test('要去的格子可以是地图的第一格或最后一格', () => {
    const first = useMap(['.####', '#.###', '##.##', '###.#', '#####']);
    expect(PathFinder.getStepBack(12, 18, first)).toBe(6);
    const last = useMap(['#####', '#.###', '##.##', '###.#', '####.']);
    expect(PathFinder.getStepBack(12, 6, last)).toBe(18);
  });

  test('自己在地图边上，要走时因为读越界抛错', () => {
    const passable = useMap(['......', '######', '######']);
    expect(() => PathFinder.getStepBack(1, 0, passable)).toThrow(RangeError);
  });

  test('自己不在地图里时抛错', () => {
    const passable = useMap(CORRIDOR);
    expect(() => PathFinder.getStepBack(36, 13, passable)).toThrow(RangeError);
  });
});
