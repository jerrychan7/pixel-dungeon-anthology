// 取许可原文：什么算取到了。新写的。

import { afterEach, expect, test, vi } from 'vitest';
import { loadLicenseText } from './license-text';

afterEach(() => {
  vi.unstubAllGlobals();
});

function respond(body: string, type: string, status = 200): void {
  vi.stubGlobal(
    'fetch',
    async () => new Response(body, { status, headers: { 'Content-Type': type } }),
  );
}

test('取到纯文本时原样返回', async () => {
  respond('MIT License\n\n  text', 'text/plain; charset=utf-8');
  await expect(loadLicenseText('licenses/a.txt')).resolves.toBe('MIT License\n\n  text');
});

test('开发服务器对没有的路径回首页，状态码是 200，也算取不到', async () => {
  respond('<!doctype html>', 'text/html');
  await expect(loadLicenseText('licenses/a.txt')).rejects.toThrow('licenses/a.txt');
});

test('状态码不对算取不到', async () => {
  respond('Not Found', 'text/plain', 404);
  await expect(loadLicenseText('licenses/a.txt')).rejects.toThrow('404');
});
