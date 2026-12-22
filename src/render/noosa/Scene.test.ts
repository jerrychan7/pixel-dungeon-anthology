// 覆盖：[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#Scene,destroy,update,camera)。

import { expect, test, vi } from 'vitest';
import { Camera } from './Camera';
import { Gizmo } from './Gizmo';
import { Scene } from './Scene';

test('没有指定镜头的物体用主镜头，场景自己的 camera 字段不起作用', () => {
  const scene = new Scene();
  const g = scene.add(new Gizmo());
  Camera.main = null;
  expect(g.getCamera()).toBeNull();
  Camera.main = new Camera(0, 0, 1, 1, 1);
  scene.camera = new Camera(0, 0, 2, 2, 1);
  expect(g.getCamera()).toBe(Camera.main);
});

test('更新和销毁都传到子节点', () => {
  const scene = new Scene();
  const g = scene.add(new Gizmo());
  const update = vi.spyOn(g, 'update');
  scene.update();
  expect(update).toHaveBeenCalledOnce();
  scene.destroy();
  expect(g.parent).toBeNull();
  expect(scene.length).toBe(0);
});
