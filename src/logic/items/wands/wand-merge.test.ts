// 合并两根同种法杖，原版 1.9.1 没有这个功能。
// 1.9.2a 的部分对照 [Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE,TIME_TO_MERGE,TXT_MERGED,TXT_SELECT_WAND,mergeItemSelector,actions,doMerge,execute)、[Belongings.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/hero/Belongings.java#getItems)。

import type { ItemScene } from '@logic/testing/item-scene';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { Assets } from '@content/Assets';
import { Badge } from '@content/Badge';
import { Badges } from '@logic/Badges';
import { QuickSlot } from '@logic/QuickSlot';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { idOfClass } from '@logic/class-ids';
import { itemRef } from '@logic/item-refs';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { Charger, type Wand } from '@logic/items/wands/Wand';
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

afterEach(() => {
  vi.restoreAllMocks();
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

describe('拿走装备着的那根', () => {
  test('刷新快捷栏，它的充能状态不停止', () => {
    const source = wield();
    const target = carry();
    expect(scene.hero.buffsOf(Charger).size).toBe(2);
    // 只有放在快捷栏里的物品刷新时才通知快捷栏。
    QuickSlot.primaryValue = source;
    const refresh = vi.spyOn(QuickSlot, 'refresh');
    const question = startMerge(source);
    expect(refresh).toHaveBeenCalled();
    expect(scene.hero.buffsOf(Charger).size).toBe(2);
    answerQuestion(question, { item: itemRef(target) });
    expect(scene.hero.buffsOf(Charger).size).toBe(2);
  });

  test('拿走包里的那根时停止它的充能状态', () => {
    const source = carry();
    carry();
    startMerge(source);
    expect(scene.hero.buffsOf(Charger).size).toBe(1);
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

  test('只有被消耗的那根充能未知时，结果不显示充能数', () => {
    const source = carry();
    const target = carry();
    source.levelKnown = true;
    target.identify();
    mergeInto(source, target);
    expect(target.status()).toBe('?/3');
  });

  test('放声音，出升级特效和 evoke 的光点', () => {
    const source = carry();
    const target = carry();
    const question = startMerge(source);
    scene.view.events.length = 0;
    answerQuestion(question, { item: itemRef(target) });
    const char = scene.hero.sprite.ref;
    expect(scene.view.events).toContainEqual({ kind: 'sound', name: Assets.SND_EVOKE });
    expect(scene.view.events).toContainEqual({
      kind: 'particles',
      at: { char, part: 'area' },
      name: 'up',
      count: 3,
      interval: 0.2,
    });
    expect(scene.view.events).toContainEqual({
      kind: 'particles',
      at: { char, part: 'area' },
      name: 'evoke',
      count: 5,
      interval: 0,
    });
  });

  test('合成的等级够了就发物品等级徽章', () => {
    const source = carry();
    const target = carry();
    source.upgradeBy(1);
    target.upgradeBy(2);
    source.levelKnown = true;
    target.levelKnown = true;
    expect(Badges.filtered(false)).not.toContain(Badge.ITEM_LEVEL_1);
    mergeInto(source, target);
    expect(Badges.filtered(false)).toContain(Badge.ITEM_LEVEL_1);
  });

  test.each([
    ['被消耗的那根', true, false],
    ['选中的那根', false, true],
  ])('%s有诅咒时，合出来的没有诅咒', (_name, sourceCursed, targetCursed) => {
    const source = carry();
    const target = carry();
    source.cursed = sourceCursed;
    target.cursed = targetCursed;
    mergeInto(source, target);
    expect(target.cursed).toBe(false);
    expect(target.cursedKnown).toBe(true);
  });

  test('装备着的诅咒法杖也能这样拿下来', () => {
    const source = wield();
    source.cursed = true;
    source.cursedKnown = true;
    const target = carry();
    mergeInto(source, target);
    expect(scene.hero.belongings.weapon).toBeNull();
    expect(target.cursed).toBe(false);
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
