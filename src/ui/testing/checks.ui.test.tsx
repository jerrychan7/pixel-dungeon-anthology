// 通用检查自己能不能查出毛病：摆几个有毛病的小页面。新写的。

import { expect, test } from 'vitest';
import { clippedText, covered, outside, scrollbars, textProblems } from './checks';
import { onCleanUp, setUp } from './env';

function page(html: string): void {
  setUp({ width: 320, height: 568, density: 2 }, 'en');
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.append(root);
  onCleanUp(() => {
    root.remove();
  });
}

const found = (problems: readonly { check: string }[]) => problems.map((p) => p.check);

test('裁掉超出部分的区域里放不下，也算横向放不下', () => {
  page(
    '<div style="width:100px;overflow:hidden"><p style="width:200px;background:red">a</p></div>',
  );
  expect(found(scrollbars())).toEqual(['scroll']);
});

test('标题和正文被裁掉能查出来', () => {
  page(
    '<div style="width:40px;overflow:hidden"><h2 style="white-space:nowrap">Very long title</h2></div>',
  );
  expect(found(clippedText())).toContain('clipped');
});

test('两个按钮的字叠在一起单独算一种问题', () => {
  const button =
    'position:absolute;top:0;width:20px;height:20px;border:0;padding:0;white-space:nowrap';
  page(
    `<button style="${button};left:100px">Rankings</button><button style="${button};left:120px">Badges</button>`,
  );
  expect(found(textProblems())).toContain('overlap');
});

test('能滚动的区域里，看得到的按钮照样查超出屏幕和被盖住', () => {
  page(
    '<div style="position:absolute;left:0;top:0;width:400px;height:100px;overflow:auto">' +
      '<button style="position:absolute;left:300px;top:0;width:60px;height:30px">out</button>' +
      '<button style="position:absolute;left:0;top:0;width:60px;height:30px">under</button>' +
      '<div style="height:300px"></div></div>' +
      '<div style="position:absolute;left:0;top:0;width:80px;height:40px;background:red"></div>',
  );
  expect(outside().map((p) => p.target.textContent)).toEqual(['out']);
  expect(covered().map((p) => p.target.textContent)).toContain('under');
});

test('滚到滚动区域边框底下的部分不算看得到', () => {
  page(
    '<div style="position:absolute;left:0;top:0;width:100px;height:60px;overflow:auto;border:10px solid red">' +
      '<button style="display:block;width:60px;height:60px;margin-top:20px">half</button></div>',
  );
  expect(covered()).toEqual([]);
});

test('滚出滚动区域的按钮字，不算和区域外面的按钮重叠', () => {
  const button = 'display:block;width:80px;height:20px;border:0;padding:0;white-space:nowrap';
  page(
    '<div style="position:absolute;left:0;top:0;width:100px;height:40px;overflow:auto">' +
      `<div style="height:40px"></div><button style="${button}">Scrolled</button></div>` +
      `<button style="${button};position:absolute;left:0;top:40px">Close</button>`,
  );
  expect(found(textProblems())).not.toContain('overlap');
});
