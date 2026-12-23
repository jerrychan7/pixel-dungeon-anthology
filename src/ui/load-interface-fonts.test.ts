import { expect, test } from 'vitest';
import { fontLanguage } from './font-language';
import { loadInterfaceFonts } from './load-interface-fonts';

test('语言定下来以后才记下语言、下载字体', async () => {
  let settle: (code: string) => void = () => {};
  const loaded: [string, string][] = [];
  const done = loadInterfaceFonts(
    () =>
      new Promise((resolve) => {
        settle = resolve;
      }),
    (code) => {
      loaded.push([code, fontLanguage()]);
      return Promise.resolve();
    },
  );
  await Promise.resolve();
  expect(loaded).toEqual([]);
  settle('zh-Hans');
  await done;
  expect(loaded).toEqual([['zh-Hans', 'zh-Hans']]);
});
