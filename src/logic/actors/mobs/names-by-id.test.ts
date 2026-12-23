// 覆盖：src/logic/actors/mobs/names-by-id.ts

import { expect, test } from 'vitest';
import { MOB_NAMES } from '@logic/actors/mobs/names-by-id';
import { classOfId } from '@logic/class-ids';
import { openNpcScene } from '@logic/testing/npc-scene';

test('表里的编号都能查到类', () => {
  openNpcScene();
  for (const id of MOB_NAMES.keys()) {
    expect(classOfId(id), id).not.toBeNull();
  }
});

test('默认给英文名', () => {
  expect(MOB_NAMES.get('actors.mobs.Rat')?.()).toBe('marsupial rat');
});
