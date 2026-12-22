// 覆盖：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#MIN_WIDTH_P,MIN_HEIGHT_P,MIN_WIDTH_L,MIN_HEIGHT_L,defaultZoom,minZoom,maxZoom,uiCamera,create:63-101,align:241-243,fadeIn:252-258,fadeIn:260-262)、[PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#landscape:218-220)。

import { Game } from '@platform/Game';
import { afterEach, expect, test } from 'vitest';
import { Camera } from '../noosa/Camera';
import { Visual } from '../noosa/Visual';
import { type RecordedDraw, RecordingRenderer } from '../recording-renderer';
import { PixelCamera } from './PixelCamera';
import { PixelScene } from './PixelScene';

afterEach(() => {
  [Game.width, Game.height, Game.density] = [0, 0, 1];
  PixelScene.defaultZoom = 0;
});

class OpenScene extends PixelScene {
  fade(color?: number, light?: boolean): void {
    this.fadeIn(color, light);
  }
}

function canvas(width: number, height: number, density: number): void {
  [Game.width, Game.height, Game.density] = [width, height, density];
}

function create(scaleUp = false): OpenScene {
  const scene = new OpenScene(scaleUp);
  scene.create();
  return scene;
}

function zoomOf(width: number, height: number, density: number, scaleUp = false): number {
  canvas(width, height, density);
  create(scaleUp);
  return PixelScene.defaultZoom;
}

function main(): Camera {
  return Camera.orMain(null);
}

function shape(c: Camera): number[] {
  return [c.x, c.y, c.width, c.height, c.screenWidth, c.screenHeight, c.zoom];
}

test('还没建场景时读界面镜头抛错', () => {
  expect(() => PixelScene.uiCamera).toThrow('界面镜头');
});

test('默认倍数是密度乘 2.5，向上取整', () => {
  expect(zoomOf(2000, 3000, 2)).toBe(5);
  expect(zoomOf(2000, 3000, 1)).toBe(3);
});

test('竖屏至少看到 128×224，不够就减小倍数，正好相等算够', () => {
  expect(zoomOf(256, 1000, 4)).toBe(2);
  expect(zoomOf(255, 1000, 4)).toBe(1);
  expect(zoomOf(400, 448, 4)).toBe(2);
  expect(zoomOf(400, 447, 4)).toBe(1);
});

test('横屏至少看到 224×160', () => {
  expect(zoomOf(448, 400, 4)).toBe(2);
  expect(zoomOf(447, 400, 4)).toBe(1);
  expect(zoomOf(1000, 320, 4)).toBe(2);
  expect(zoomOf(1000, 319, 4)).toBe(1);
});

test('画布再小，倍数也至少是 1', () => {
  expect(zoomOf(50, 50, 4)).toBe(1);
});

test('打开放大时，只要宽高仍够就一直加', () => {
  expect(zoomOf(384, 5000, 0.4, true)).toBe(3);
  expect(zoomOf(383, 5000, 0.4, true)).toBe(2);
  expect(zoomOf(5000, 480, 0.4, true)).toBe(3);
  expect(zoomOf(5000, 479, 0.4, true)).toBe(2);
  expect(zoomOf(384, 5000, 0.4, false)).toBe(1);
});

test('倍数的下限是 1，上限是默认的两倍', () => {
  zoomOf(2000, 3000, 2);
  expect([PixelScene.minZoom, PixelScene.maxZoom]).toEqual([1, 10]);
});

test('两个镜头都盖满画布，都会更新；主镜头对齐到画布像素，界面镜头是普通的', () => {
  canvas(1081, 1920, 2);
  create();
  expect(main()).toBeInstanceOf(PixelCamera);
  expect(PixelScene.uiCamera).not.toBeInstanceOf(PixelCamera);
  expect(PixelScene.uiCamera).not.toBe(main());
  expect(shape(main())).toEqual([-2, 0, 217, 384, 1085, 1920, 5]);
  expect(shape(PixelScene.uiCamera)).toEqual(shape(main()));
  Camera.updateAll();
  expect(main().matrix[0]).toBe(5);
  expect(PixelScene.uiCamera.matrix[0]).toBe(5);
});

test('align 按默认倍数对齐，不管主镜头现在的倍数', () => {
  canvas(2000, 3000, 1.6);
  create();
  main().setZoom(7);
  expect(PixelScene.defaultZoom).toBe(4);
  expect(PixelScene.align(1.7)).toBe(1.5);
  expect(PixelScene.align(-1.7)).toBe(-1.5);
});

function drawFade(scene: OpenScene): RecordedDraw | undefined {
  Camera.updateAll();
  const renderer = new RecordingRenderer();
  renderer.beginFrame(Game.width, Game.height);
  scene.draw(renderer);
  renderer.endFrame();
  return renderer.draws[0];
}

test('淡入默认是黑色、普通混合，画在界面镜头里', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  main().setZoom(8);
  scene.fade();
  expect(drawFade(scene)).toMatchObject({
    blend: 'normal',
    texture: { source: { color: 0xff000000 } },
    camera: { matrix: [5, 0, 0, 5, 0, 0] },
    matrix: [400, 0, 0, 600, 0, 0],
  });
});

test('闪光用给定的颜色，加法混合', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  scene.fade(0xff12ff34, true);
  expect(drawFade(scene)).toMatchObject({
    blend: 'add',
    texture: { source: { color: 0xff12ff34 } },
  });
});

test('画布变了：镜头不换对象，倍数差和画面中心不变，正在放的淡入跟着变', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  scene.fade();
  const [oldMain, oldUi] = [main(), PixelScene.uiCamera];
  scene.rememberZoomOffset(1);
  oldMain.setZoom(6, 100, 200);

  canvas(600, 700, 2);
  scene.fitCanvas();
  expect(PixelScene.defaultZoom).toBe(3);
  expect([PixelScene.minZoom, PixelScene.maxZoom]).toEqual([1, 6]);
  expect(main()).toBe(oldMain);
  expect(PixelScene.uiCamera).toBe(oldUi);
  expect(shape(oldUi)).toEqual([0, -1, 200, 234, 600, 702, 3]);
  // 和新建以后再改倍数一样：画布上占的大小按默认倍数算。
  expect(shape(oldMain)).toEqual([0, -1, 150, 175, 600, 702, 4]);
  const center = oldMain.center().offset(oldMain.scroll);
  expect([center.x, center.y]).toEqual([100, 200]);
  expect(drawFade(scene)?.matrix).toEqual([200, 0, 0, 234, 0, 0]);
});

test('画布变了：倍数限制在新的上下限之间', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  scene.rememberZoomOffset(5);
  canvas(300, 500, 2);
  scene.fitCanvas();
  expect(PixelScene.defaultZoom).toBe(2);
  expect(main().zoom).toBe(4);

  scene.rememberZoomOffset(-4);
  canvas(300, 500, 2);
  scene.fitCanvas();
  expect(main().zoom).toBe(1);
});

test('画布变了：有跟随的目标时，下次更新对准目标', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  main().target = new Visual(50, 60, 0, 0);
  canvas(600, 700, 2);
  scene.fitCanvas();
  Camera.updateAll();
  const center = main().center().offset(main().scroll);
  expect([center.x, center.y]).toEqual([50, 60]);
});

test('画布变小再变回来，缩放回到原来的倍数', () => {
  canvas(2000, 3000, 2);
  const scene = create();
  scene.rememberZoomOffset(4);
  scene.fitCanvas();
  canvas(200, 300, 2);
  scene.fitCanvas();
  expect([PixelScene.defaultZoom, main().zoom]).toEqual([1, 2]);
  canvas(2000, 3000, 2);
  scene.fitCanvas();
  expect([PixelScene.defaultZoom, main().zoom]).toEqual([5, 9]);
});

test('横竖屏互换：按新的方向算默认倍数，倍数差和画面中心不变', () => {
  canvas(400, 900, 4);
  const scene = create();
  expect(PixelScene.defaultZoom).toBe(3);
  scene.rememberZoomOffset(1);
  main().setZoom(4, 100, 200);
  canvas(900, 400, 4);
  scene.fitCanvas();
  expect([PixelScene.defaultZoom, main().zoom]).toEqual([2, 3]);
  expect(shape(PixelScene.uiCamera)).toEqual([0, 0, 450, 200, 900, 400, 2]);
  const center = main().center().offset(main().scroll);
  expect([center.x, center.y]).toEqual([100, 200]);
});

test('默认倍数不用建场景就能算，和建场景时一样，也不改静态字段', () => {
  expect(PixelScene.defaultZoomFor(2000, 3000, 2, false)).toBe(5);
  expect(PixelScene.defaultZoomFor(447, 400, 4, false)).toBe(1);
  expect(PixelScene.defaultZoomFor(384, 5000, 0.4, true)).toBe(3);
  expect(PixelScene.defaultZoom).toBe(0);
});
