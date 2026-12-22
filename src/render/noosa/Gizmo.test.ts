// 覆盖：[Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#Gizmo,exists,alive,active,visible,parent,camera,destroy,kill,revive,isVisible,isActive,killAndErase,remove)。

import { expect, test } from 'vitest';
import { Camera } from './Camera';
import { Gizmo } from './Gizmo';
import { Group } from './Group';

test('新建时四个开关都是真，没有父节点，没有镜头', () => {
  const g = new Gizmo();
  expect([g.exists, g.alive, g.active, g.visible]).toEqual([true, true, true, true]);
  expect(g.parent).toBeNull();
  expect(g.camera).toBeNull();
  expect(g.getCamera()).toBeNull();
});

test('kill 和 revive 只改 alive 和 exists', () => {
  const g = new Gizmo();
  g.kill();
  expect([g.exists, g.alive, g.active, g.visible]).toEqual([false, false, true, true]);
  g.active = false;
  g.visible = false;
  g.revive();
  expect([g.exists, g.alive, g.active, g.visible]).toEqual([true, true, false, false]);
});

test('destroy 只清空 parent，不从父节点里移除自己', () => {
  const group = new Group();
  const g = group.add(new Gizmo());
  g.destroy();
  expect(g.parent).toBeNull();
  expect(group.indexOf(g)).toBe(0);
});

test('getCamera 先看自己的，没有就逐层向上问', () => {
  const outer = new Group();
  const inner = outer.add(new Group());
  const g = inner.add(new Gizmo());
  expect(g.getCamera()).toBeNull();
  const outerCamera = new Camera(0, 0, 1, 1, 1);
  outer.camera = outerCamera;
  expect(g.getCamera()).toBe(outerCamera);
  const own = new Camera(0, 0, 1, 1, 1);
  g.camera = own;
  expect(g.getCamera()).toBe(own);
});

test('isVisible 和 isActive 要求自己和全部上级都打开', () => {
  const outer = new Group();
  const g = outer.add(new Group()).add(new Gizmo());
  expect([g.isVisible(), g.isActive()]).toEqual([true, true]);
  outer.visible = false;
  expect([g.isVisible(), g.isActive()]).toEqual([false, true]);
  outer.visible = true;
  outer.active = false;
  expect([g.isVisible(), g.isActive()]).toEqual([true, false]);
  outer.active = true;
  g.visible = false;
  expect([g.isVisible(), g.isActive()]).toEqual([false, true]);
  g.visible = true;
  g.active = false;
  expect([g.isVisible(), g.isActive()]).toEqual([true, false]);
  expect(outer.isActive()).toBe(true);
});

test('killAndErase 让出位置但不改变列表长度，removeSelf 真正删掉', () => {
  const group = new Group();
  const a = group.add(new Gizmo());
  const b = group.add(new Gizmo());
  a.killAndErase();
  expect([a.exists, a.alive, a.parent]).toEqual([false, false, null]);
  expect([group.length, group.indexOf(a), group.indexOf(b)]).toEqual([2, -1, 1]);
  b.removeSelf();
  expect([b.exists, b.parent]).toEqual([true, null]);
  expect([group.length, group.indexOf(b)]).toEqual([1, -1]);
});

test('没有父节点时 killAndErase 照样 kill，removeSelf 什么也不做', () => {
  const g = new Gizmo();
  g.removeSelf();
  g.killAndErase();
  expect(g.exists).toBe(false);
});
