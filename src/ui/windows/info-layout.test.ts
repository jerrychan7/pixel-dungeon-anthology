import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';
import { describe, expect, it } from 'vitest';
import { heroStats, largeBuffRect, plantRect, terrainRect } from './info-layout';

describe('英雄窗口和查看窗口的数据', () => {
  it('数值分两组，生命和经验写成分数', () => {
    const rows = heroStats({
      title: 'LEVEL 1 WARRIOR',
      strength: 11,
      hp: 15,
      ht: 20,
      exp: 3,
      maxExp: 10,
      goldCollected: 40,
      deepestFloor: 2,
    });
    expect(rows.map((group) => group.map(([, value]) => value))).toEqual([
      ['11', '15/20', '3/10'],
      ['40', '2'],
    ]);
  });

  it('大状态图标一行 8 个', () => {
    expect(largeBuffRect(BuffIcon.LIGHT)).toMatchObject({ x: 96, y: 32, width: 16 });
    expect(largeBuffRect(BuffIcon.DISGUISE)).toMatchObject({ x: 0, y: 64 });
  });

  it('水用水面贴图，别的地形按编号切地砖图', () => {
    expect(terrainRect(Assets.TILES_SEWERS, null, 17)).toMatchObject({ x: 16, y: 16 });
    expect(terrainRect(Assets.TILES_SEWERS, Assets.WATER_SEWERS, 63)).toMatchObject({
      sheet: Assets.WATER_SEWERS,
      x: 0,
      y: 0,
    });
    expect(plantRect(5)).toMatchObject({ x: 80, y: 0 });
  });
});
