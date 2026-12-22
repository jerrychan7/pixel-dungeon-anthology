// 对应 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#paint)。
// 原版用反射从画师类取出 paint 方法，存在 Room.Type 的常量里。这里由启动时登记，写法见 [画师](/docs/architecture/logic-core.md#画师)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import type { RoomType } from '@logic/levels/RoomType';
import { onReset } from '@logic/reset';
import { NotRegisteredError } from '@shared/NotRegisteredError';

export type PaintRoom = (level: Level, room: Room) => void;

type Painters = Readonly<Record<Exclude<RoomType, 'NULL'>, PaintRoom>>;

let painters: Painters | null = null;

onReset(() => {
  painters = null;
});

export function registerPainters(all: Painters): void {
  painters = all;
}

// 画师抛出的异常照原版捕获，关卡接着生成，只写到控制台。原版真的会遇到：花园里两株植物抽到同一格时，
// 画师停在半路。漏登记是程序写错，不捕获。
export function paintRoom(level: Level, room: Room): void {
  if (painters === null) {
    throw new NotRegisteredError('还没有登记画师，先调用 registerPainters。');
  }
  try {
    // NULL 没有画师，原版在这里抛空指针，同样被捕获。
    if (room.type === 'NULL') {
      throw new TypeError('没有类型的房间不能画。');
    }
    painters[room.type](level, room);
  } catch (error) {
    if (error instanceof NotRegisteredError) {
      throw error;
    }
    console.error(`画 ${room.type} 房间时出错：`, error);
  }
}
