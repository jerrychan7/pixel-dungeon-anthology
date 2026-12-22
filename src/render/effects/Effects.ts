// 对应 [Effects.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Effects.java)。

import { Assets } from '@content/Assets';
import { Image } from '@render/noosa/Image';

export type EffectType = 'ripple' | 'lightning' | 'wound' | 'ray';

const RECTS: Readonly<Record<EffectType, readonly [number, number, number, number]>> = {
  ripple: [0, 0, 16, 16],
  lightning: [16, 0, 32, 8],
  wound: [16, 8, 32, 16],
  ray: [16, 16, 32, 24],
};

export class Effects {
  static get(type: EffectType): Image {
    const icon = new Image(Assets.EFFECTS);
    icon.frame(icon.texture.uvRect(...RECTS[type]));
    return icon;
  }
}
