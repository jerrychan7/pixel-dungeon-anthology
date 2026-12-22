// 对应 [Door.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/features/Door.java#Door,enter,leave)。
// 这是地图上的门。房间之间的门是 RoomDoor，不是一回事。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class Door {
  static enter(pos: number): void {
    Dungeon.level.set(pos, Terrain.OPEN_DOOR);
    GameScene.updateMap(pos);
    Dungeon.observe();

    if (at(Dungeon.visible, pos)) {
      notify({ kind: 'sound', name: Assets.SND_OPEN });
    }
  }

  // 门上有物品堆时不关。
  static leave(pos: number): void {
    if (Dungeon.level.heaps.get(pos) === null) {
      Dungeon.level.set(pos, Terrain.DOOR);
      GameScene.updateMap(pos);
      Dungeon.observe();
    }
  }
}
