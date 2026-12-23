// 画面上角色的种类给人看的名字。新写的。

import type { CharLook } from '@logic/GameEvent';

/** 现在是种类标识本身。按标识取各语言怪物名的表在角色那一支里，合并以后在这里接上。 */
export function lookName(look: CharLook): string {
  return look.kind;
}
