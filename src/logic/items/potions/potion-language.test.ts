// 药水在中英文之间切换：认出状态和外观跟着存档走，文字跟着当前语言走。新写的。

import { afterEach, beforeEach, expect, test } from 'vitest';
import type { ItemScene } from '@logic/testing/item-scene';
import { language, setLanguage } from '@shared/i18n';
import { potionLooks } from '@content/item-looks';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { openItemScene, use } from '@logic/testing/item-scene';
import { useTestLanguage } from '@logic/testing/use-language';
import { Bundle } from '@platform/Bundle';
import { present } from '@shared/at';

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
});

afterEach(() => {
  setLanguage('en');
});

/** 每种药水的名字、说明、图和认出状态。 */
function snapshot(): { known: boolean; image: number; name: string; info: string }[] {
  return Potion.allClasses().map((PotionClass) => {
    const potion = new PotionClass();
    return {
      known: potion.isKnown(),
      image: potion.image(),
      name: potion.name(),
      info: potion.info(),
    };
  });
}

test('默认是英文', () => {
  expect(language()).toBe('en');
});

test('英文存档换成中文读回来，认出状态和外观不变，换回英文文字和原来一样', () => {
  new PotionOfHealing().setKnown();
  const before = snapshot();
  const saved = new Bundle();
  Potion.save(saved);

  useTestLanguage('zh-Hans');
  Potion.restore(saved);
  const chinese = snapshot();
  expect(chinese.map(({ known, image }) => [known, image])).toEqual(
    before.map(({ known, image }) => [known, image]),
  );
  for (const { name, info } of chinese) {
    expect(name).toMatch(/药剂$/);
    expect(info).not.toMatch(/[a-z]{3}/);
  }

  // 中文下存的档里仍是英文的外观标识。
  const again = new Bundle();
  Potion.save(again);
  expect(again.toString()).not.toMatch(/[\u4e00-\u9fff]/);

  setLanguage('en');
  Potion.restore(again);
  expect(snapshot()).toEqual(before);
});

test('没认出的药水按外观取中文名和中文说明', () => {
  useTestLanguage('zh-Hans');
  const potion = new PotionOfStrength();
  const look = potionLooks.find(({ image }) => image === potion.image())?.label;
  expect(look).toBeDefined();
  expect(potion.name()).toMatch(/^.+药剂$/);
  expect(potion.trueName()).toBe('力量药剂');
  expect(potion.info()).toMatch(/^这瓶里装着些不断打旋的.+色液体/);
});

test('喝下去的日志和扔出去前的确认是中文', () => {
  useTestLanguage('zh-Hans');
  use(scene.hero, new PotionOfHealing(), 'DRINK');
  expect(scene.logs.map((log) => log.text)).toContain('你的伤口完全愈合了。');

  new PotionOfHealing().doThrow(scene.hero);
  expect(scene.view.questions).toMatchObject([
    {
      kind: 'dialog',
      title: '有益药剂',
      options: [{ label: '是的，我知道我在做什么' }, { label: '不，我改变主意了' }],
    },
  ]);
});

test('存档里的外观标识不认识时，造药水就抛错', () => {
  const saved = new Bundle();
  Potion.save(saved);
  const broken = present(Bundle.read(saved.toString().replaceAll('turquoise', 'pink')), '改过的档');
  Potion.restore(broken);
  expect(() => snapshot()).toThrow('没有「pink」这种外观');
});
