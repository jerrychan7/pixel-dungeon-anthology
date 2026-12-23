import { renderToString } from '@solidjs/web';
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
