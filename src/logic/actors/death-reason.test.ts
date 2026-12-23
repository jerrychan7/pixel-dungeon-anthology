// 中文下英雄被怪物打死，排行榜文件里记的仍是英文整句。新写的。

import { afterEach, expect, test } from 'vitest';
import { Gnoll } from '@logic/actors/mobs/Gnoll';
import { files } from '@logic/outside';
import { Rankings } from '@logic/Rankings';
import { putMob } from '@logic/testing/item-scene';
import { openNpcScene } from '@logic/testing/npc-scene';
import { useTestLanguage } from '@logic/testing/use-language';
import { setLanguage } from '@shared/i18n';
import { present } from '@shared/at';

afterEach(() => {
  setLanguage('en');
});

test('死因的 reason 是英文，日志是中文', () => {
  const scene = openNpcScene();
  useTestLanguage('zh-Hans');
  const gnoll = putMob(new Gnoll(), scene.center + 1);
  for (let i = 0; i < 100 && scene.hero.isAlive(); i += 1) {
    scene.hero.HP = 1;
    gnoll.attack(scene.hero);
  }
  expect(scene.hero.isAlive()).toBe(false);
  expect(scene.logs.map((log) => log.text).join('')).toContain(gnoll.name);

  expect(files.read(Rankings.RANKINGS_FILE)).not.toBeNull();
  Rankings.recordsOrNull = null;
  Rankings.load();
  expect(present(Rankings.records[0], '记录').info).toBe('Killed by a gnoll scout on level 1');
});
