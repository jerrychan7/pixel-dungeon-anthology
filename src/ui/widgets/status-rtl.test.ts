import { expect, test } from 'vitest';
import { mirrorStatus } from './status-rtl';

test('整张翻过来以后，层数、钥匙、菜单按钮在翻过去的位置按原样重画', () => {
  const calls: unknown[][] = [];
  // 画布换成只记调用的对象，图片用不到内容。
  // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
  const image = {} as CanvasImageSource;
  mirrorStatus(
    {
      setTransform: (...at) => calls.push(['transform', ...at]),
      clearRect: (...at) => calls.push(['clear', ...at]),
      drawImage: (_image, ...at) => calls.push(['draw', ...at]),
    },
    image,
    128,
  );
  expect(calls.slice(0, 3)).toEqual([
    ['transform', -1, 0, 0, 1, 128, 0],
    ['draw', 0, 0],
    ['transform', 1, 0, 0, 1, 0, 0],
  ]);
  // 菜单按钮从右边缘到左边缘，两个图标各自落在原图标翻过去的地方。
  expect(calls.filter(([name]) => name === 'draw').slice(1)).toEqual([
    ['draw', 87, 4, 8, 10, 33, 4, 8, 10],
    ['draw', 103, 4, 7, 10, 18, 4, 7, 10],
    ['draw', 112, 0, 16, 18, 0, 0, 16, 18],
  ]);
});
