// 画面用的四张表：角色、物品堆、植物、气体，见 [找到事件说的那个对象](/docs/research/original/game-scene.md#找到事件说的那个对象)。
// 全新编写，不对应 Java。表跟着一个地牢画面，离开这一层时随画面一起丢掉。

import type { Char } from '@logic/actors/Char';
import { Dungeon } from '@logic/Dungeon';
import type { CharRef } from '@logic/GameEvent';
import { present } from '@shared/at';
import type { BlobEmitter } from '../effects/BlobEmitter';
import type { CharSprite } from '../sprites/CharSprite';
import type { ItemSprite } from '../sprites/ItemSprite';
import type { PlantSprite } from '../sprites/PlantSprite';

export interface CharEntry {
  readonly char: Char;
  readonly sprite: CharSprite;
  readonly isHero: boolean;
  /** 只对英雄有用，由 shown 事件改。 */
  shown: boolean;
  removed: boolean;
  /** 移除那一刻看不看得见。 */
  visibleWhenRemoved: boolean;
}

/** 怪物按逻辑里现在的格子现查，英雄看 shown 事件，已经移除的用移除那一刻的结果。 */
export function visibleNow(entry: CharEntry): boolean {
  if (entry.removed) {
    return entry.visibleWhenRemoved;
  }
  return entry.isHero ? entry.shown : Dungeon.visible[entry.char.pos] === true;
}

export class SpriteRegistry {
  readonly chars = new Map<CharRef, CharEntry>();
  readonly heaps = new Map<number, ItemSprite>();
  readonly plants = new Map<number, PlantSprite>();
  readonly blobs = new Map<string, BlobEmitter>();

  addChar(char: Char, sprite: CharSprite, isHero = false): CharEntry {
    const entry: CharEntry = {
      char,
      sprite,
      isHero,
      shown: true,
      removed: false,
      visibleWhenRemoved: false,
    };
    this.chars.set(char.sprite.ref, entry);
    return entry;
  }

  /** 编号没有登记过时抛错：建一层时漏了，或者事件的次序错了。 */
  char(ref: CharRef): CharEntry {
    return present(this.chars.get(ref), `画面里没有角色 ${ref}`);
  }

  heap(cell: number): ItemSprite {
    return present(this.heaps.get(cell), `画面里第 ${cell} 格没有物品堆`);
  }

  refreshVisibility(): void {
    for (const entry of this.chars.values()) {
      if (!entry.removed) {
        entry.sprite.visible = visibleNow(entry);
      }
    }
  }
}
