// 拼出来的物品名在从右往左的语言里怎样固定后缀的方向。原版没有这样的语言。

import { afterEach, expect, test } from 'vitest';
import { newItemWorld } from '@logic/testing/item-world';
import { resetAll } from '@logic/reset';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { t } from '@logic/items/i18n';
import { DewVial } from '@logic/items/DewVial';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dagger } from '@logic/items/weapon/melee/Dagger';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { setLanguage, withEnglish } from '@shared/i18n';

afterEach(() => {
  setLanguage('en');
  resetAll();
});

function items() {
  const dagger = new Dagger();
  dagger.upgrade();
  dagger.levelKnown = true;
  const armor = new ClothArmor();
  armor.levelKnown = true;
  const dart = new Dart(5);
  return [dagger, armor, dart];
}

test('从右往左时接在名字后面的每一段固定从左往右，英文结果不变', () => {
  const [dagger, armor, dart] = items();
  const english = [dagger, armor, dart].map(String);
  expect(english).toEqual(['dagger+1 :9', 'cloth armor :9', 'dart x5 :10']);

  setLanguage('he');
  expect([dagger, armor, dart].map(String)).toEqual([
    'dagger\u2066+1\u2069 \u2066:9\u2069',
    'cloth armor \u2066:9\u2069',
    'dart \u2066x5\u2069 \u2066:10\u2069',
  ]);
  // 名字本身不带隔离符；按英文拼的（存档用）也不带。
  expect(dagger?.name()).toBe('dagger');
  // 整个物品名当参数填进退回英文的句子时，隔离符不带进去。
  expect(t('Item.broken', { item: String(dagger) })).not.toContain('\u2066');
  expect(withEnglish(() => String(dagger))).toBe(english[0]);

  setLanguage('de');
  expect([dagger, armor, dart].map(String)).toEqual(english);
});

test('法杖名后面的充能整段固定从左往右，不然 ?/3 显示成 3/?', () => {
  newItemWorld();
  const wand = new WandOfMagicMissile();
  wand.levelKnown = true;
  const english = String(wand);
  expect(english).toMatch(/ \(\?\/\d\)$/);
  setLanguage('he');
  expect(String(wand)).toBe(english.replace(/\((.*)\)$/, '\u2066($1)\u2069'));
});

test('露水瓶的水量同样固定方向', () => {
  const vial = new DewVial();
  setLanguage('he');
  expect(String(vial)).toBe('dew vial \u2066(0/10)\u2069');
});
