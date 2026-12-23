// 用测试语言走一遍药水：玩家看到的每段文字都要带记号，没带记号的字母就是没迁的。
// 铺开时每迁完一个目录，在这里或那个目录里加一段走它的流程并收集输出；全部迁完以后改成让整局测试
// 用测试语言跑一遍，收集全部日志、提问和名字。

import { afterEach, beforeEach, expect, test } from 'vitest';
import type { Potion } from '@logic/items/potions/Potion';
import type { ItemScene } from '@logic/testing/item-scene';
import { setLanguage } from '@shared/i18n';
import { Badges } from '@logic/Badges';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { PotionOfLevitation } from '@logic/items/potions/PotionOfLevitation';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfMindVision } from '@logic/items/potions/PotionOfMindVision';
import { PotionOfParalyticGas } from '@logic/items/potions/PotionOfParalyticGas';
import { PotionOfPurity } from '@logic/items/potions/PotionOfPurity';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { PotionOfToxicGas } from '@logic/items/potions/PotionOfToxicGas';
import { openItemScene, use } from '@logic/testing/item-scene';

const ALL: readonly (new () => Potion)[] = [
  PotionOfExperience,
  PotionOfFrost,
  PotionOfHealing,
  PotionOfInvisibility,
  PotionOfLevitation,
  PotionOfLiquidFlame,
  PotionOfMight,
  PotionOfMindVision,
  PotionOfParalyticGas,
  PotionOfPurity,
  PotionOfStrength,
  PotionOfToxicGas,
];

let scene: ItemScene;

beforeEach(() => {
  scene = openItemScene();
  Badges.loadGlobal();
  setLanguage('test');
});

afterEach(() => {
  setLanguage('en');
});

/** 去掉记号里面的部分以后还剩字母，就是漏了。记号可以套着记号。 */
function leaked(text: string): boolean {
  let rest = text;
  let before = '';
  while (rest !== before) {
    before = rest;
    rest = rest.replaceAll(/\[\[[^[\]]*\]\]/g, '');
  }
  return /[A-Za-z]/.test(rest);
}

test('认出前后的名字说明、喝下去、扔出去和确认框里没有漏迁的文字', () => {
  const seen: string[] = [];
  for (const PotionClass of ALL) {
    const potion = new PotionClass();
    seen.push(potion.name(), potion.info());
    potion.shatter(scene.hero.pos);
    use(scene.hero, new PotionClass(), 'DRINK');
    const known = new PotionClass();
    known.setKnown();
    seen.push(known.name(), known.info());
    known.doThrow(scene.hero);
    use(scene.hero, new PotionClass(), 'DRINK');
  }
  // 认全药水会发徽章消息，徽章还没迁，不算在药水里。
  seen.push(...scene.logs.map((log) => log.text).filter((text) => !/badge/i.test(text)));
  for (const question of scene.view.questions) {
    if (question.kind === 'dialog') {
      seen.push(question.title, question.text, ...question.options.map((option) => option.label));
    } else if (question.kind === 'cell') {
      seen.push(question.prompt);
    }
  }
  expect(seen.length).toBeGreaterThan(50);
  expect([...new Set(seen.filter(leaked))]).toEqual([]);
});
