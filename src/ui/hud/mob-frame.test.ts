import { Assets } from '@content/Assets';
import { describe, expect, test } from 'vitest';
import { mobFrame } from './mob-frame';

describe('mobFrame', () => {
  test('取待机第一帧，按图宽折行', () => {
    const frame = mobFrame({ kind: 'AcidicSprite' }, 'MAGE', () => ({ width: 180, height: 68 }));
    expect(frame).toMatchObject({ x: 72, y: 17, width: 18, height: 17 });
  });

  test('镜像分身取英雄职业的图，护甲阶数决定行', () => {
    const frame = mobFrame({ kind: 'MirrorSprite', armorTier: 3 }, 'MAGE', () => undefined);
    expect(frame).toMatchObject({ sheet: Assets.MAGE, x: 0, y: 45, width: 12, height: 15 });
  });

  test('不认识的种类和没载入的图返回 null', () => {
    expect(mobFrame({ kind: 'x' }, 'MAGE', () => ({ width: 1, height: 1 }))).toBeNull();
    expect(mobFrame({ kind: 'RatSprite' }, 'MAGE', () => undefined)).toBeNull();
  });
});
