import { renderToString } from '@solidjs/web';
import { setLanguage, setTestDirection } from '@shared/i18n';
import { expect, test } from 'vitest';
import { Words } from './Words';

const html = (text: string) =>
  renderToString(() => Words({ text })).replaceAll(/<!--.*?-->| _hk="?\w+"?/g, '');

test('每个词单独成元素，空白原样留着', () => {
  expect(html('ab cd')).toBe('<span class="pd-word">ab</span> <span class="pd-word">cd</span>');
});

test('下划线括起来的部分放进 em，下划线不显示', () => {
  const out = html('a _dried rose_ b');
  expect(out).not.toContain('_');
  expect(out).toContain(
    '<em><span class="pd-word">dried</span> <span class="pd-word">rose</span></em>',
  );
});

test('从右往左时不拆词，整段是一个文字节点', () => {
  setTestDirection('rtl');
  setLanguage('test');
  try {
    expect(html('ab cd _e f_')).toBe('ab cd <em>e f</em>');
  } finally {
    setLanguage('en');
    setTestDirection('ltr');
  }
});
