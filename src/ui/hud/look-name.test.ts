// 覆盖：src/ui/hud/look-name.ts

import { afterEach, expect, test } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { Generator } from '@logic/items/Generator';
import { storedClasses } from '@logic/register-all';
import { openNpcScene } from '@logic/testing/npc-scene';
import { useTestLanguage } from '@logic/testing/use-language';
import { setLanguage } from '@shared/i18n';
import { lookName } from './look-name';

afterEach(() => {
  setLanguage('en');
});

test('每种怪物和任务角色的种类标识都有译名', () => {
  openNpcScene();
  Generator.reset();
  useTestLanguage('zh-Hans');
  const missing = storedClasses().flatMap((entry) => {
    if (!entry.restorable || !entry.id.startsWith('actors.mobs.')) {
      return [];
    }
    const mob: unknown = new entry.cl();
    if (!(mob instanceof Mob)) {
      return [];
    }
    const name = lookName(mob.look());
    return /Sprite/.test(name) ? [entry.id] : [];
  });
  expect(missing).toEqual([]);
  expect(lookName({ kind: 'RatSprite' })).toBe('啮齿小鼠');
  expect(lookName({ kind: 'SheepSprite' })).toBe('绵羊');
});

test('选职业页用的职业名跟着语言走', () => {
  useTestLanguage('zh-Hans');
  expect(HeroClass.values.map((cl) => HeroClass.title(cl).toUpperCase())).toEqual([
    '战士',
    '法师',
    '盗贼',
    '女猎手',
  ]);
});
