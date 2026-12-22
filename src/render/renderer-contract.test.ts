import { expect, test } from 'vitest';
import { rendererContract } from './renderer-contract';
import { ReferencePainter } from './reference-painter';

test.each(rendererContract)('RecordingRenderer 加参考画法：$name', (contract) => {
  expect(() => {
    contract.run(() => {
      const painter = new ReferencePainter();
      return { renderer: painter, pixel: (x, y) => painter.pixel(x, y) };
    });
  }).not.toThrow();
});
