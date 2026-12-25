import { describe, expect, it } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Terrain } from '@logic/levels/Terrain';
import { heroSprite, sheetSize, terrainSprite } from './png';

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

describe('terrainSprite', () => {
  it('水面的类名写出哪几边不画岸', () => {
    const name = (bits: number) => terrainSprite(Terrain.WATER_TILES + bits).name;
    expect([3, 6, 9, 11, 12, 14].map(name)).toEqual([
      'terrain-sewers-water-up-right',
      'terrain-sewers-water-right-down',
      'terrain-sewers-water-up-left',
      'terrain-sewers-water-up-right-left',
      'terrain-sewers-water-down-left',
      'terrain-sewers-water-right-down-left',
    ]);
    const all = Array.from({ length: 16 }, (_, bits) => name(bits));
    expect(new Set(all).size).toBe(16);
  });
});
