// 对应 [Ballistica.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/mechanics/Ballistica.java#Ballistica,trace,distance,cast)。

import { Actor } from '@logic/actors/Actor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { onReset } from '@logic/reset';
import { at, setAt } from '@shared/at';

function emptyTrace(): number[] {
  return Array.from({ length: Math.max(LevelGrid.WIDTH, LevelGrid.HEIGHT) }, () => 0);
}

export class Ballistica {
  // 上一次 cast 依次经过的格子，第 0 项是起点。只有前 distance 项有效，后面是以前留下的。
  static trace: number[] = emptyTrace();
  // trace 里有效的项数，起点也算一项。法杖会把它改小。
  static distance = 0;

  // 从 from 朝 to 走，返回最后打到的格子。
  // magic 为真时到了 to 也不停，一直走到被挡住；hitChars 为真时遇到角色就停。
  static cast(from: number, to: number, magic: boolean, hitChars: boolean): number {
    const w = LevelGrid.WIDTH;

    const x0 = from % w;
    const x1 = to % w;
    const y0 = Math.trunc(from / w);
    const y1 = Math.trunc(to / w);

    let dx = x1 - x0;
    let dy = y1 - y0;

    const stepX = dx > 0 ? +1 : -1;
    const stepY = dy > 0 ? +1 : -1;

    dx = Math.abs(dx);
    dy = Math.abs(dy);

    let stepA: number;
    let stepB: number;
    let dA: number;
    let dB: number;

    if (dx > dy) {
      stepA = stepX;
      stepB = stepY * w;
      dA = dx;
      dB = dy;
    } else {
      stepA = stepY * w;
      stepB = stepX;
      dA = dy;
      dB = dx;
    }

    Ballistica.distance = 1;
    setAt(Ballistica.trace, 0, from);

    let cell = from;

    let err = Math.trunc(dA / 2);
    while (cell !== to || magic) {
      cell += stepA;

      err += dB;
      if (err >= dA) {
        err -= dA;
        cell += stepB;
      }

      setAt(Ballistica.trace, Ballistica.distance, cell);
      Ballistica.distance++;

      // 走不了的格子退回前一格。要先判断它，再判断挡视线：墙两样都是，关着的门只挡视线。
      if (!at(LevelGrid.passable, cell) && !at(LevelGrid.avoid, cell)) {
        Ballistica.distance--;
        return at(Ballistica.trace, Ballistica.distance - 1);
      }

      if (at(LevelGrid.losBlocking, cell) || (hitChars && Actor.findChar(cell) !== null)) {
        return cell;
      }
    }

    // 终点已经写过一次，这里又写一次，所以 trace 的最后两项相同，和原版一样。
    setAt(Ballistica.trace, Ballistica.distance, cell);
    Ballistica.distance++;

    return to;
  }
}

onReset(() => {
  Ballistica.trace = emptyTrace();
  Ballistica.distance = 0;
});
