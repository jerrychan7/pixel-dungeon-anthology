import { describe, expect, it } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { heroSprite, sheetSize } from './png';

describe('heroSprite', () => {
  it('四个职业依次取一格，都在图里面', () => {
    const sprites = HeroClass.values.map(heroSprite);
    expect(sprites.map(({ x }) => x)).toEqual([0, 24, 48, 72]);
    const { width, height } = sheetSize('avatars.png');
    for (const sprite of sprites) {
      expect(sprite.x + sprite.width).toBeLessThanOrEqual(width);
      expect(sprite.height).toBeLessThanOrEqual(height);
    }
  });
});
