// 对应 [Halo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Halo.java)。
// 原版的 point( x, y ) 在这里叫 pointAt：Visual 已经有参数不同的 point。
// 原版用安卓的 Canvas 画两个同心圆，这里直接算像素：半径 48 以内不透明白，48 到 64 是透明度 0x88 的白。

import { Image } from '@render/noosa/Image';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';

export class Halo extends Image {
  protected static readonly RADIUS = 64;

  protected haloRadius = Halo.RADIUS;
  protected strength = 1;

  constructor(radius?: number, color = 0xffffff, brightness = 1) {
    super();

    if (!TextureCache.contains(Halo)) {
      TextureCache.add(Halo, createHaloTexture(Halo.RADIUS));
    }

    this.setTexture(Halo);
    this.origin.set(Halo.RADIUS);

    if (radius !== undefined) {
      this.hardlight(color);
      this.strength = brightness;
      this.alpha(brightness);
      this.radius(radius);
    }
  }

  pointAt(x: number, y: number): this {
    this.x = x - Halo.RADIUS;
    this.y = y - Halo.RADIUS;
    return this;
  }

  radius(value: number): void {
    this.haloRadius = value;
    this.scale.set(value / Halo.RADIUS);
  }
}

function createHaloTexture(radius: number): SmartTexture {
  const size = radius * 2;
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const d = Math.hypot(x + 0.5 - radius, y + 0.5 - radius);
      const alpha = d <= radius * 0.75 ? 0xff : d <= radius ? 0x88 : 0;
      if (alpha !== 0) {
        data.set([255, 255, 255, alpha], (y * size + x) * 4);
      }
    }
  }
  return new SmartTexture(size, size, { kind: 'pixels', data, version: 0 });
}
