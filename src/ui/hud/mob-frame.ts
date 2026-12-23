// 怪物待机动画的第一帧在图上的位置，攻击按钮和查看怪物的窗口用。
// 对应 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#updateImage)、
// 对应 [MirrorSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MirrorSprite.java#MirrorSprite,updateArmor)。

import { Assets } from '@content/Assets';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { CharLook } from '@logic/GameEvent';
import { parseFrames, SPRITE_SPECS, type SpriteSpec } from '@render/sprites/mob-specs';
import { avatarFrame } from './hud-data';

export interface SheetSize {
  readonly width: number;
  readonly height: number;
}

const specs = new Map<string, SpriteSpec>(Object.entries(SPRITE_SPECS));

// 镜像没有自己的图，用英雄职业的图，护甲阶数决定行；待机第一帧是那一行的第 0 帧。
function mirrorFrame(tier: number, heroClass: HeroClass) {
  return {
    ...avatarFrame(tier),
    x: 0,
    sheet: Assets[heroClass],
    size: [256, 128] as const,
  };
}

/** 不认识的种类或者图还没载入时返回 null。 */
export function mobFrame(
  look: CharLook,
  heroClass: HeroClass,
  sheetSize: (name: string) => SheetSize | undefined,
) {
  const { kind } = look;
  if (kind === 'MirrorSprite') {
    return mirrorFrame(look.armorTier ?? 0, heroClass);
  }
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
