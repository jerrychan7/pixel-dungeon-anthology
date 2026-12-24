// 合并两根同种法杖，原版 1.9.1 没有这个功能。
// 1.9.2a 的部分对照 [Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE,TIME_TO_MERGE,TXT_MERGED,TXT_SELECT_WAND,mergeItemSelector,actions,doMerge,execute)、[Belongings.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItems)。

import type { ItemScene } from '@logic/testing/item-scene';
import { beforeEach, describe, expect, test } from 'vitest';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { idOfClass } from '@logic/class-ids';
import { itemRef } from '@logic/item-refs';
import { WandHolster } from '@logic/items/bags/WandHolster';
import type { Wand } from '@logic/items/wands/Wand';
import { WandOfPoison } from '@logic/items/wands/WandOfPoison';
import { WandOfSlowness } from '@logic/items/wands/WandOfSlowness';
import { answerQuestion } from '@logic/questions';
import { openMagicScene } from '@logic/testing/magic-scene';
import { present } from '@shared/at';

let scene: ItemScene;

beforeEach(() => {
  scene = openMagicScene();
  scene.hero.heroClass = HeroClass.MAGE;
});

function carry(wand: Wand = new WandOfSlowness()): Wand {
  wand.collect(scene.hero.belongings.backpack);
  return wand;
}

function wield(): Wand {
  const wand = new WandOfSlowness();
  scene.hero.belongings.weapon = wand;
  wand.activate(scene.hero);
  return wand;
}

const carried = (): unknown[] => [...scene.hero.belongings];

const actions = (wand: Wand): string[] => wand.actions(scene.hero);

function startMerge(wand: Wand): number {
  wand.execute(scene.hero, 'MERGE');
  return present(scene.view.questions.at(-1), '合并的提问').id;
}

function mergeInto(source: Wand, target: Wand): void {
  const question = startMerge(source);
  scene.logs.length = 0;
  answerQuestion(question, { item: itemRef(target) });
}

describe('MERGE 什么时候出现', () => {
  test('只有一根时没有；别的种类不算', () => {
    const wand = carry();
    carry(new WandOfPoison());
    expect(actions(wand)).not.toContain('MERGE');
  });

  test('两根同种时两根都有', () => {
    const one = carry();
    const two = carry();
    expect(actions(one)).toContain('MERGE');
    expect(actions(two)).toContain('MERGE');
  });

  test('装备着的和法杖套里的都算，别的职业也有', () => {
    scene.hero.heroClass = HeroClass.WARRIOR;
    const equipped = wield();
    new WandHolster().collect(scene.hero.belongings.backpack);
    const other = carry();
    expect(scene.hero.belongings.backpack.items).not.toContain(other);
    expect(actions(equipped)).toContain('MERGE');
    expect(actions(other)).toContain('MERGE');
  });
});

describe('提问', () => {
  test('先把这根拿走，只许选同一种', () => {
    const source = carry();
    const target = carry();
    startMerge(source);
    expect(carried()).not.toContain(source);
    expect(carried()).toContain(target);
    expect(scene.view.questions.at(-1)).toMatchObject({
      kind: 'item',
      mode: 'wand',
      wandClass: idOfClass(WandOfSlowness),
      title: 'Select a wand to merge',
    });
  });

  test('没有选就关掉时放回背包，不花时间', () => {
    const source = carry();
    carry();
    answerQuestion(startMerge(source), null);
    expect(carried()).toContain(source);
    expect(scene.hero.cooldown()).toBe(0);
  });

  test('装备着的那根没有选时放回武器槽', () => {
    const source = wield();
    carry();
    const question = startMerge(source);
    expect(scene.hero.belongings.weapon).toBeNull();
    answerQuestion(question, null);
    expect(scene.hero.belongings.weapon).toBe(source);
    expect(scene.hero.belongings.backpack.items).not.toContain(source);
  });
});

describe('选中以后', () => {
  test.each([
    [0, 0, 1],
    [3, 1, 4],
    [1, 3, 4],
  ])('点 MERGE 的 %i 级，选中的 %i 级：合成 %i 级', (from, to, result) => {
    const source = carry();
    const target = carry();
    source.upgradeBy(from);
    target.upgradeBy(to);
    mergeInto(source, target);
    expect(target.level()).toBe(result);
    expect(carried()).toContain(target);
    expect(carried()).not.toContain(source);
    expect(scene.hero.cooldown()).toBe(2);
  });

  test('充能是选中那根原有的加 1，上限随新等级', () => {
    const source = carry();
    const target = carry();
    source.identify();
    target.identify();
    source.upgradeBy(3);
    target.curCharges = 1;
    mergeInto(source, target);
    expect(target.maxCharges).toBe(6);
    expect(target.status()).toBe('2/6');
  });

  test.each([
    ['两根都认得', true, true, '3/3'],
    ['点 MERGE 的那根没鉴定', false, true, null],
    ['选中的那根没鉴定', true, false, null],
  ])('%s', (_name, sourceKnown, targetKnown, status) => {
    const source = carry();
    const target = carry();
    if (sourceKnown) {
      source.identify();
    }
    if (targetKnown) {
      target.identify();
    }
    mergeInto(source, target);
    expect(target.levelKnown).toBe(status !== null);
    expect(target.status()).toBe(status);
  });

  test('日志用原版的句子', () => {
    const source = carry();
    const target = carry();
    source.setKnown();
    mergeInto(source, target);
    expect(scene.logs).toContainEqual({
      kind: 'warning',
      text: `you merged two your wands to create one ${target.toString()}`,
    });
  });

  test('点的是装备着的那根时，合并后武器槽空着', () => {
    const source = wield();
    const target = carry();
    mergeInto(source, target);
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(carried()).not.toContain(source);
    expect(target.level()).toBe(1);
  });
});
