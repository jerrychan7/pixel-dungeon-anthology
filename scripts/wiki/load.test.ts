// 载入 wiki 的组件时，花括号里放了显示不出来的对象要抛错。Solid 自己什么都不写也不报。

import { resolve } from 'node:path';
import { normalizePath, type Plugin } from 'vite';
import { expect, test } from 'vitest';
import { importWiki } from './load.ts';

const root = resolve(import.meta.dirname, '../..');
const sampleId = normalizePath(resolve(root, 'src/wiki/sample.tsx'));

const SAMPLE = `
import { markupOf } from './core/markup';
const data = { min: 1, max: 2 };
const Part = (props) => <>a{props.children}</>;
export const views = {
  cell: () => <td>{data}</td>,
  list: () => <ul>{[data].map((one) => <li>{one}</li>)}</ul>,
  array: () => <p>{['a', [data]]}</p>,
  fragment: () => <p><Part>{data}</Part></p>,
  computed: () => <p>{(() => data)()}</p>,
  fine: () => <p title={data.min} hidden={false}>{['<', 1, null, false, <b>{data.max}</b>]}<Part>b</Part></p>,
};
export const render = (name) => markupOf(views[name]);
`;

// 只在这个测试里有的文件。
const sample: Plugin = {
  name: 'sample',
  enforce: 'pre',
  resolveId: (id) => (normalizePath(id) === sampleId ? sampleId : null),
  load: (id) => (id === sampleId ? SAMPLE : null),
};

test('显示不出来的对象抛错，文字、数和组件照常', async () => {
  const { render } = await importWiki<{ render: (name: string) => string }>(
    root,
    'src/wiki/sample.tsx',
    [sample],
  );
  for (const name of ['cell', 'list', 'array', 'fragment', 'computed']) {
    expect(() => render(name), name).toThrow('{"min":1,"max":2}');
  }
  expect(render('fine')).toBe('<p title="1">&lt;1<b>2</b>ab</p>');
});
