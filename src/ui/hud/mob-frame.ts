// 怪物待机动画的第一帧在图上的位置，攻击按钮用。
// 对应 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#updateImage)。

import { parseFrames, SPRITE_SPECS, type SpriteSpec } from '@render/sprites/mob-specs';

export interface SheetSize {
  readonly width: number;
  readonly height: number;
}

const specs = new Map<string, SpriteSpec>(Object.entries(SPRITE_SPECS));

/** 不认识的种类或者图还没载入时返回 null。 */
export function mobFrame(kind: string, sheetSize: (name: string) => SheetSize | undefined) {
  const spec = specs.get(kind);
  const size = spec === undefined ? undefined : sheetSize(spec.sheet);
  if (spec === undefined || size === undefined) {
    return null;
  }
  const { sheet, width } = spec;
  const height = spec.height ?? size.height;
  const [frame = 0] = parseFrames(spec.idle[2]);
  const columns = Math.floor(size.width / width);
  return {
    sheet,
    size: [size.width, size.height] as const,
    x: (frame % columns) * width,
    y: Math.floor(frame / columns) * height,
    width,
    height,
  };
}
