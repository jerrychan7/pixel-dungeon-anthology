import { describe, expect, test } from 'vitest';
import { mobFrame } from './mob-frame';

describe('mobFrame', () => {
  test('取待机第一帧，按图宽折行', () => {
    const frame = mobFrame('AcidicSprite', () => ({ width: 180, height: 68 }));
    expect(frame).toMatchObject({ x: 72, y: 17, width: 18, height: 17 });
  });

  test('不认识的种类和没载入的图返回 null', () => {
    expect(mobFrame('x', () => ({ width: 1, height: 1 }))).toBeNull();
    expect(mobFrame('RatSprite', () => undefined)).toBeNull();
  });
});
