// 打法页里几条建议依据的行为，直接运行规则代码核对。

import { describe, expect, it } from 'vitest';
import { Goo } from '@logic/actors/mobs/Goo';
import { DM300 } from '@logic/actors/mobs/DM300';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { Room, RoomDoorType } from '@logic/levels/Room';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { paint } from '@logic/levels/painters/PoolPainter';
import { cellAt } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place } from '../core/scene';

describe('打法页依据的规则', () => {
  it('没有暗影戒指的英雄走到睡着的怪物身边，它一定醒', () => {
    for (let seed = 1; seed <= 200; seed += 1) {
      const scene = openScene({ visible: false });
      const gnoll = place(new Gnoll(), cellAt(scene, 1, 0));
      gnoll.state = gnoll.SLEEPEING;
      withRandom(seededRandom(seed), () => gnoll.act());
      expect(gnoll.state).toBe(gnoll.HUNTING);
    }
  });

  it('食人鱼房间门里第一格是水', () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const scene = openScene({ depth: 3 });
      const room = new Room().set(4, 4, 10, 10);
      const door = {
        x: 4,
        y: 7,
        type: RoomDoorType.EMPTY,
        raiseType: () => {
          /* 门的种类在这里用不到 */
        },
      };
      Reflect.set(room, 'entrance', () => door);
      withRandom(seededRandom(seed), () => {
        paint(scene.level, room);
      });
      expect(scene.level.map[door.x + 1 + door.y * LevelGrid.WIDTH]).toBe(Terrain.WATER);
    }
  });

  it('从 DM-300 身边退开一格，它跟上来', () => {
    const scene = openScene({ depth: 15, visible: false });
    const boss = place(new DM300(), cellAt(scene, 2, 0));
    boss.state = boss.HUNTING;
    scene.hero.pos = boss.pos - 2;
    withRandom(seededRandom(1), () => boss.act());
    expect(boss.distance(scene.hero)).toBe(1);
  });

  it.each([
    [2, true],
    [3, false],
  ])('Goo 蓄力时英雄相距 %i 格：蓄力一击够得着为 %s', (distance, reaches) => {
    const scene = openScene({ depth: 5, visible: false });
    const goo = place(new Goo(), cellAt(scene, 4, 0));
    goo.state = goo.HUNTING;
    scene.hero.pos = goo.pos - distance;
    Reflect.set(goo, 'pumpedUp', true);
    expect(goo.canAttack(scene.hero)).toBe(reaches);
    if (!reaches) {
      // 空地不是首领层，挪步里封门的那一步做不了，换成什么都不做。
      Reflect.set(goo, 'move', () => {});
      withRandom(seededRandom(1), () => goo.act());
      expect(Reflect.get(goo, 'pumpedUp')).toBe(false);
    }
  });
});
