import { expect, test } from 'vitest';
import { cached } from './languages.ts';

test('词条没变时不重算；算失败的下次重算', async () => {
  let calls = 0;
  const value = cached(() => {
    calls += 1;
    return calls === 1 ? Promise.reject(new Error('坏的词条')) : Promise.resolve(calls);
  });
  await expect(value.get()).rejects.toThrow('坏的词条');
  expect(await value.get()).toBe(2);
  expect(await value.get()).toBe(2);
  value.forget();
  expect(await value.get()).toBe(3);
});
