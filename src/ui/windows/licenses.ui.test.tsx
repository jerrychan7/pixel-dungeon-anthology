// 关于页的开源许可窗口：关窗的次序、原文的书写方向、关窗以后才到的原文。新写的。

import { afterEach, expect, test, vi } from 'vitest';
import { AboutScene } from '../pages/AboutScene';
import { press, setUp, settle, show } from '../testing/env';

afterEach(() => {
  vi.unstubAllGlobals();
});

const dialogs = () => [...document.querySelectorAll('dialog')];

/** 每次取原文都停住，调用返回数组里对应的函数时才给出文字。 */
function holdFetch(): ((text: string) => void)[] {
  const answers: ((text: string) => void)[] = [];
  vi.stubGlobal(
    'fetch',
    () =>
      new Promise<Response>((resolve) => {
        answers.push((text) => {
          resolve(new Response(text, { headers: { 'Content-Type': 'text/plain' } }));
        });
      }),
  );
  return answers;
}

async function escape(): Promise<void> {
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await settle();
}

async function open(selector: string, index = 0): Promise<void> {
  const button = document.querySelectorAll<HTMLElement>(selector)[index];
  if (button === undefined) {
    throw new Error(`页面上没有 ${selector}`);
  }
  press(button);
  await settle();
}

async function about(onBack: () => void = () => {}): Promise<void> {
  setUp({ width: 320, height: 568, density: 2 }, 'en');
  show(() => <AboutScene onBack={onBack} />);
  await settle();
  await open('.pd-about-licenses');
}

test('Esc 一次关一层，窗口关完以后才离开关于页', async () => {
  holdFetch();
  const onBack = vi.fn<() => void>();
  await about(onBack);
  await open('.pd-licenses .pd-button');
  expect(dialogs()).toHaveLength(2);
  await escape();
  expect(dialogs()).toHaveLength(1);
  expect(document.querySelector('.pd-licenses')).not.toBeNull();
  await escape();
  expect(dialogs()).toHaveLength(0);
  expect(onBack).not.toHaveBeenCalled();
  await escape();
  expect(onBack).toHaveBeenCalledOnce();
});

test('从右往左的界面里，许可原文从左往右排', async () => {
  const answers = holdFetch();
  setUp({ width: 320, height: 568, density: 2 }, 'mirror-rtl');
  show(() => <AboutScene onBack={() => {}} />);
  await settle();
  await open('.pd-about-licenses');
  await open('.pd-licenses .pd-button');
  answers[0]?.('Permission is hereby granted.');
  await vi.waitFor(() => {
    expect(document.querySelector('.pd-license-text > bdi')?.getAttribute('dir')).toBe('ltr');
  });
});

test('关掉窗口以后才到的原文，不会显示在后开的窗口里', async () => {
  const answers = holdFetch();
  await about();
  await open('.pd-licenses .pd-button');
  await escape();
  await open('.pd-licenses .pd-button', 1);
  answers[0]?.('first');
  await settle();
  expect(document.querySelector('.pd-license-text')).toBeNull();
  answers[1]?.('second');
  await vi.waitFor(() => {
    expect(document.querySelector('.pd-license-text')?.textContent).toBe('second');
  });
});
