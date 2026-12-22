import { beforeEach, expect, test } from 'vitest';
import { classOfId, idOfClass } from './class-ids';
import { registerAll, storedClasses } from './register-all';
import { resetAll } from './reset';

// 类名和编号最后一段不同的类：原版写在别的类里面的类，和重名而改过名的类。键是编号，值是现在的类名。
const OTHER_NAMES: ReadonlyMap<string, string> = new Map<string, string>([
  ['Journal.Record', 'JournalRecord'],
  ['Rankings.Record', 'RankingsRecord'],
  ['items.rings.RingOfShadows.Shadows', 'RingShadows'],
  ['plants.Dreamweed.Seed', 'DreamweedSeed'],
  ['plants.Earthroot.Seed', 'EarthrootSeed'],
  ['plants.Fadeleaf.Seed', 'FadeleafSeed'],
  ['plants.Firebloom.Seed', 'FirebloomSeed'],
  ['plants.Icecap.Seed', 'IcecapSeed'],
  ['plants.Rotberry.Seed', 'RotberrySeed'],
  ['plants.Sorrowmoss.Seed', 'SorrowmossSeed'],
  ['plants.Sungrass.Seed', 'SungrassSeed'],
  ['plants.Earthroot.Armor', 'EarthrootArmor'],
  ['plants.Sungrass.Health', 'SungrassHealth'],
]);

beforeEach(() => {
  resetAll();
});

test('登记以后，存进存档的每个类和它的编号能互相查到', () => {
  registerAll();
  for (const { id, cl } of storedClasses()) {
    expect(idOfClass(cl)).toBe(id);
    expect(classOfId(id)).toBe(cl);
  }
  // 一个类都没有登记时，表也算填过了。
  expect(classOfId('nothing')).toBeNull();
});

test('类名等于编号的最后一段，例外都列在上面的表里', () => {
  const wrong = storedClasses()
    .filter(({ id, cl }) => cl.name !== (OTHER_NAMES.get(id) ?? id.split('.').at(-1)))
    .map(({ id, cl }) => `${id} 登记成了 ${cl.name}`);
  expect(wrong).toEqual([]);
});

test('例外的表里没有多余的行', () => {
  const ids = new Set(storedClasses().map(({ id }) => id));
  const extra = [...OTHER_NAMES].filter(
    ([id, name]) => !ids.has(id) || name === id.split('.').at(-1),
  );
  expect(extra).toEqual([]);
});
