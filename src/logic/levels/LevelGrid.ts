// 对应 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#WIDTH,HEIGHT,LENGTH,NEIGHBOURS4,NEIGHBOURS8,NEIGHBOURS9,fieldOfView,passable,losBlocking,flamable,secret,solid,avoid,water,pit,discoverable,distance,adjacent)。
// 只放尺寸、相邻格子和标志数组，关卡本身在 Level.ts。别的文件加载时就会用到它，所以这个文件运行时只能 import reset.ts。

import { onReset } from '@logic/reset';

const WIDTH = 32;
const HEIGHT = 32;
const LENGTH = WIDTH * HEIGHT;

function flags(): boolean[] {
  return Array.from({ length: LENGTH }, () => false);
}

// 能改的版本，只给 Level.ts 和 ShadowCaster.ts 用。
export const writableGrid = {
  fieldOfView: flags(),

  passable: flags(),
  losBlocking: flags(),
  flamable: flags(),
  secret: flags(),
  solid: flags(),
  avoid: flags(),
  water: flags(),
  pit: flags(),

  discoverable: flags(),
};

onReset(() => {
  for (const array of Object.values(writableGrid)) {
    array.fill(false);
  }
});

export class LevelGrid {
  static readonly WIDTH = WIDTH;
  static readonly HEIGHT = HEIGHT;
  static readonly LENGTH = LENGTH;

  // 按次序遍历时先后会影响结果，所以次序和原版一样。
  static readonly NEIGHBOURS4: readonly number[] = [-WIDTH, +1, +WIDTH, -1];
  static readonly NEIGHBOURS8: readonly number[] = [
    +1,
    -1,
    +WIDTH,
    -WIDTH,
    +1 + WIDTH,
    +1 - WIDTH,
    -1 + WIDTH,
    -1 - WIDTH,
  ];
  static readonly NEIGHBOURS9: readonly number[] = [0, ...LevelGrid.NEIGHBOURS8];

  // 当前关卡每一格的标志。数组本身不更换，换层时改写内容。
  static readonly fieldOfView: readonly boolean[] = writableGrid.fieldOfView;

  static readonly passable: readonly boolean[] = writableGrid.passable;
  static readonly losBlocking: readonly boolean[] = writableGrid.losBlocking;
  static readonly flamable: readonly boolean[] = writableGrid.flamable;
  static readonly secret: readonly boolean[] = writableGrid.secret;
  static readonly solid: readonly boolean[] = writableGrid.solid;
  static readonly avoid: readonly boolean[] = writableGrid.avoid;
  static readonly water: readonly boolean[] = writableGrid.water;
  static readonly pit: readonly boolean[] = writableGrid.pit;

  static readonly discoverable: readonly boolean[] = writableGrid.discoverable;

  static distance(a: number, b: number): number {
    const ax = a % WIDTH;
    const ay = Math.trunc(a / WIDTH);
    const bx = b % WIDTH;
    const by = Math.trunc(b / WIDTH);
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by));
  }

  // 只看两个编号的差，所以一行的最后一格和下一行的第一格也算相邻，和原版一样。
  static adjacent(a: number, b: number): boolean {
    const diff = Math.abs(a - b);
    return diff === 1 || diff === WIDTH || diff === WIDTH + 1 || diff === WIDTH - 1;
  }
}
