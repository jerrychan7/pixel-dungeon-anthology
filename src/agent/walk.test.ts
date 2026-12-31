import { expect, test } from 'vitest';
import { cellAt, knownFrom } from './testing/known-fixture';
import { stepsFromHero } from './walk';

test('只走已知能走的格子，斜着算一步', () => {
  const k = knownFrom(['#####', '#@.#.', '#..#.', '##.##', '  .  ']);
  const steps = stepsFromHero(k);
  expect(steps[cellAt(1, 1)]).toBe(0);
  expect(steps[cellAt(2, 2)]).toBe(1);
  expect(steps[cellAt(2, 3)]).toBe(2);
  expect(steps[cellAt(3, 1)]).toBe(-1);
  expect(steps[cellAt(4, 1)]).toBe(-1);
  expect(steps[cellAt(0, 4)]).toBe(-1);
});

test('不从地图一边绕到另一边', () => {
  const row = `@${' '.repeat(30)}.`;
  expect(stepsFromHero(knownFrom([row, row.replace('@', '.')]))[cellAt(31, 0)]).toBe(-1);
});
