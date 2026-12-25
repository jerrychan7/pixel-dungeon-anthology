import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { projectVersion } from './project-version.ts';

const root = fileURLToPath(new URL('../..', import.meta.url));

test('有标签时是标签里的版本号', () => {
  expect(projectVersion(root, 'v0.1.0')).toBe('0.1.0');
  expect(projectVersion(root, 'v12.3.45')).toBe('12.3.45');
});

test.each(['0.1.0', 'v0.1', 'v0.1.0-beta', 'main', 'v0.1.0 '])('标签写成 %j 时报错', (ref) => {
  expect(() => projectVersion(root, ref)).toThrow('要写成 v数字.数字.数字');
});

test('没有标签时是 dev 加提交号，不在仓库里时只有 dev', () => {
  expect(projectVersion(root, '')).toMatch(/^dev-[0-9a-f]{8,}$/);
  expect(projectVersion(tmpdir(), '')).toBe('dev');
});
