// 期望值照规则代码算。

import { describe, expect, it } from 'vitest';
import { testCategory } from '../core/testing';
import { collect } from './collect';
import { heroes } from '.';

testCategory(heroes);

const data = collect();

describe('英雄页的取数', () => {
  it('开局的生命和力量', () => {
    expect(data.classes.map(({ health, strength }) => [health, strength])).toEqual([
      [20, 11],
      [20, 10],
      [20, 10],
      [15, 10],
    ]);
  });

  it('法师的 +0 法杖充能不比别人快', () => {
    expect(data.charging[0]).toEqual({ level: 0, mage: 40, other: 40 });
    expect(data.charging[2]).toEqual({ level: 3, mage: 20, other: 40 });
  });

  it('女猎手隔墙只看得见两格的怪物', () => {
    expect(data.sensed).toEqual({ huntress: [2], other: [] });
  });
});
