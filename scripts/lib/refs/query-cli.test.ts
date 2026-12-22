// 查询子命令的选项解析：--json 与 --limit 只在对它们生效的子命令上可用，其余参数按位置收集。
import { describe, expect, it } from 'vitest';
import { parseQueryArgs, type QueryParse } from './query-cli.ts';

/** 解析失败时的报错信息；解析其实通过了时让用例直接失败。 */
function failureMessage(parsed: QueryParse): string {
  if (parsed.ok) throw new Error(`应当解析失败，实际通过了：${JSON.stringify(parsed)}`);
  return parsed.message;
}

describe('parseQueryArgs', () => {
  describe('--json', () => {
    it.each(['find', 'unused', 'coverage', 'explore'])('%s --json 合法', (command) => {
      expect(parseQueryArgs(command, ['--json'])).toMatchObject({
        ok: true,
        options: { json: true },
      });
    });

    it.each(['headings', 'outline', 'section'])('%s 不支持 --json', (command) => {
      expect(failureMessage(parseQueryArgs(command, ['--json']))).toContain('不支持 --json');
    });

    it('check 不支持 --json 和 --limit', () => {
      expect(failureMessage(parseQueryArgs('check', ['--json']))).toContain('不支持 --json');
      expect(failureMessage(parseQueryArgs('check', ['--limit', '3']))).toContain('不支持 --limit');
    });

    it('不给 --json 时 json 是 false', () => {
      expect(parseQueryArgs('find', ['docs/x.md'])).toMatchObject({
        ok: true,
        options: { json: false },
        positional: ['docs/x.md'],
      });
    });
  });

  describe('--limit', () => {
    it('explore --limit N 与 --limit=N 都生效', () => {
      expect(parseQueryArgs('explore', ['--limit', '3'])).toEqual({
        ok: true,
        options: { json: false, limit: 3 },
        positional: [],
      });
      expect(parseQueryArgs('explore', ['--limit=7'])).toEqual({
        ok: true,
        options: { json: false, limit: 7 },
        positional: [],
      });
    });

    it('explore 不给 --limit 时默认 10 条', () => {
      expect(parseQueryArgs('explore', [])).toEqual({
        ok: true,
        options: { json: false, limit: 10 },
        positional: [],
      });
    });

    it.each([
      { label: '--limit 0', args: ['--limit', '0'] },
      { label: '--limit=0', args: ['--limit=0'] },
      { label: '--limit abc', args: ['--limit', 'abc'] },
      { label: '--limit=abc', args: ['--limit=abc'] },
      { label: '--limit 后面没有值', args: ['--limit'] },
      { label: '--limit= 等号后面是空的', args: ['--limit='] },
    ] as const)('explore $label 报错：--limit 要给一个正整数', ({ args }) => {
      expect(failureMessage(parseQueryArgs('explore', args))).toContain('--limit');
    });

    it.each(['find', 'unused', 'coverage', 'headings', 'outline', 'section'])(
      '%s 不支持 --limit',
      (command) => {
        expect(failureMessage(parseQueryArgs(command, ['--limit', '3']))).toContain(
          '不支持 --limit',
        );
      },
    );
  });

  describe('不认识的选项', () => {
    it('不是 --json、--limit 的选项报错，报错里写着那个选项', () => {
      expect(failureMessage(parseQueryArgs('explore', ['--foo']))).toContain('--foo');
      expect(failureMessage(parseQueryArgs('find', ['docs/x.md', '--foo']))).toContain('--foo');
    });
  });

  describe('位置参数', () => {
    it('关键词按给出的顺序收集', () => {
      expect(parseQueryArgs('explore', ['foo', 'bar'])).toEqual({
        ok: true,
        options: { json: false, limit: 10 },
        positional: ['foo', 'bar'],
      });
    });

    it('选项夹在关键词中间时，选项和它的值不进位置参数', () => {
      expect(parseQueryArgs('explore', ['关键词', '--limit', '2'])).toEqual({
        ok: true,
        options: { json: false, limit: 2 },
        positional: ['关键词'],
      });
      expect(parseQueryArgs('explore', ['foo', '--limit', '2', 'bar', '--json'])).toEqual({
        ok: true,
        options: { json: true, limit: 2 },
        positional: ['foo', 'bar'],
      });
    });
  });
});
