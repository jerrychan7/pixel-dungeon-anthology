// 对应 [SummoningTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/SummoningTrap.java#SummoningTrap,DELAY,DUMMY,trigger)。

import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at } from '@shared/at';

const DELAY = 2;

// 只借来占住格子，不参加行动。
class Dummy extends Mob {}

let dummy: Dummy | null = null;

onReset(() => {
  dummy = null;
});

function occupy(pos: number): void {
  dummy ??= new Dummy();
  dummy.pos = pos;
  Actor.occupyCell(dummy);
}

function randomCount(): number {
  if (Random.Int(2) !== 0) {
    return 1;
  }
  return Random.Int(2) === 0 ? 3 : 2;
}

function freeNeighbours(pos: number): number[] {
  return LevelGrid.NEIGHBOURS8.map((offset) => pos + offset).filter(
    (p) => Actor.findChar(p) === null && (at(LevelGrid.passable, p) || at(LevelGrid.avoid, p)),
  );
}

export class SummoningTrap {
  static trigger(pos: number, c: Char | null): void {
    if (Dungeon.bossLevel()) {
      return;
    }

    if (c !== null) {
      Actor.occupyCell(c);
    }

    let nMobs = randomCount();

    const candidates = freeNeighbours(pos);

    const respawnPoints: number[] = [];

    while (nMobs > 0 && candidates.length > 0) {
      const index = Random.index(candidates);
      const point = at(candidates, index);

      occupy(point);

      candidates.splice(index, 1);
      respawnPoints.push(point);
      nMobs -= 1;
    }

    // 出现时会踩格子，可能又触发召唤陷阱，嵌套执行到这里。
    for (const point of respawnPoints) {
      const mob = Bestiary.mob(Dungeon.depth);
      mob.state = mob.WANDERING;
      GameScene.addMob(mob, DELAY);
      WandOfBlink.appear(mob, point);
    }
  }
}
