import { expect, it } from 'vitest';
import { View } from './view.tsx';

it('按大小返回', () => {
  expect(View({ n: 2 })).toBe('big');
});
