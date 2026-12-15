/**
 * 冒烟测试：确认测试框架能跑起来，并且能在 Node 里加载 solid-js 2。
 *
 * 为什么只检查导出、不真的去读写信号：在 Node 里 solid-js 解析到的是它的服务器端构建，
 * 那份构建把「直接写入信号」列为已弃用（会打印 SERVER_WRITE 警告，以后会直接报错）。
 * 所以界面的逻辑不能放在 Node 测试里验证，以后要测界面得另外配浏览器环境。
 * 等有了真正的测试，这个文件可以删掉。
 */
import * as solid from 'solid-js';
import { expect, test } from 'vitest';

test('能在 Node 里加载 solid-js 2', () => {
  expect(typeof solid.createSignal).toBe('function');
  expect(typeof solid.flush).toBe('function');
});
