// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#add:448-452,add:454-459,add:461-465,discard,add:473-478,add:480-485,updateMap,discoverTile,gameOver,bossSlain)。
// 这里是规则代码会调用的静态方法，画地牢的那一半在 src/render/。原版的几个 add 按加的东西分别叫 addPlant、addBlob、addHeap、addMob，
// discard 叫 discardHeap；两个 updateMap 合成一个，不写格子表示整张。

import type { Blob } from '@logic/actors/blobs/Blob';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { CharRef } from '@logic/GameEvent';
import type { Heap } from '@logic/items/Heap';
import type { Plant } from '@logic/plants/Plant';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { CharSprite } from '@logic/actors/CharSprite';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { notify } from '@logic/outside';
import { onReset } from '@logic/reset';

// 怪物怎样登场。都不写就是直接出现。
interface Entrance {
  // 淡入的秒数。
  readonly fadeIn?: number;
  // 接替哪个角色，画面沿用它的朝向。
  readonly replaces?: CharRef;
}

export class GameScene {
  // 原版的 scene != null。是假时，原版检查 scene 的那些方法不发事件。
  static isOpen = false;

  static addPlant(plant: Plant): void {
    if (GameScene.isOpen) {
      notify({ kind: 'plantAdded', cell: plant.pos, image: plant.image });
    }
  }

  // 同一团气体再加一次不做任何事：它已经在行动者里，画面也已经有它了。
  static addBlob(gas: Blob): void {
    if (Actor.all().has(gas)) {
      return;
    }
    Actor.add(gas);
    if (GameScene.isOpen) {
      notify({ kind: 'blobAdded', blob: idOfClass(gas.constructor) });
    }
  }

  static addHeap(heap: Heap): void {
    if (GameScene.isOpen) {
      const look = { image: heap.image(), glowing: heap.glowing() };
      notify({ kind: 'heapAdded', cell: heap.pos, look });
    }
  }

  // 掉进深坑的物品堆，只放坠落的动画。要先把物品放进堆里再调用，否则取不到图。
  static discardHeap(heap: Heap): void {
    if (GameScene.isOpen) {
      const look = { image: heap.image(), glowing: heap.glowing() };
      notify({ kind: 'itemFell', cell: heap.pos, look });
    }
  }

  // 原版不检查 scene。写了 delay 时，怪物过这么久才开始行动。
  static addMob(mob: Mob, delay = 0, entrance: Entrance = {}): void {
    Dungeon.level.mobs.add(mob);
    Actor.addDelayed(mob, delay);
    Actor.occupyCell(mob);
    mob.spriteOrNull ??= new CharSprite(mob);
    notify({
      kind: 'charAdded',
      char: mob.sprite.ref,
      look: mob.look(),
      cell: mob.pos,
      states: mob.spriteStates(),
      ...entrance,
    });
  }

  static updateMap(cell?: number): void {
    if (GameScene.isOpen) {
      notify(cell === undefined ? { kind: 'mapChanged' } : { kind: 'mapChanged', cell });
    }
  }

  static discoverTile(cell: number, oldTile: number): void {
    if (GameScene.isOpen) {
      notify({ kind: 'tileDiscovered', cell, oldTile });
    }
  }

  static gameOver(): void {
    notify({ kind: 'gameOver' });
    notify({ kind: 'sound', name: Assets.SND_DEATH });
  }

  static bossSlain(): void {
    if (Dungeon.hero.isAlive()) {
      notify({ kind: 'bossSlain' });
      notify({ kind: 'sound', name: Assets.SND_BOSS });
    }
  }
}

onReset(() => {
  GameScene.isOpen = false;
});
