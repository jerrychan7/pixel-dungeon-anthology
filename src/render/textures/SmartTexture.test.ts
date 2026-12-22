// 覆盖：[SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#SmartTexture,width,height,fModeMin,fModeMax,wModeH,wModeV,filter,wrap,uvRect)。

import { expect, test } from 'vitest';
import { SmartTexture } from './SmartTexture';

const source = { kind: 'image', name: 'hero.png' } as const;

test('默认取最近的像素、不平铺', () => {
  const texture = new SmartTexture(256, 128, source);
  expect(texture).toMatchObject({ width: 256, height: 128, filter: 'nearest', wrap: 'clamp' });
  expect(texture.source).toBe(source);
});

test('过滤和平铺方式可以在构造时给，也可以之后改', () => {
  const texture = new SmartTexture(1, 1, source, 'linear', 'repeat');
  expect(texture).toMatchObject({ filter: 'linear', wrap: 'repeat' });
  texture.filter = 'nearest';
  texture.wrap = 'clamp';
  expect(texture).toMatchObject({ filter: 'nearest', wrap: 'clamp' });
});

test('uvRect 横向除以宽，纵向除以高', () => {
  const rect = new SmartTexture(256, 128, source).uvRect(64, 32, 128, 96);
  expect(rect).toMatchObject({ left: 0.25, top: 0.25, right: 0.5, bottom: 0.75 });
});
