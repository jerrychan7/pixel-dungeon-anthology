// 覆盖：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader,FADE_TIME,light,time,update,draw)。

import { Game } from '@platform/Game';
import { afterEach, expect, test } from 'vitest';
import { Camera } from '../noosa/Camera';
import { Group } from '../noosa/Group';
import { type RecordedDraw, RecordingRenderer } from '../recording-renderer';
import { Fader } from './Fader';

afterEach(() => {
  Game.elapsed = 0;
});

const camera = new Camera(3, 0, 40, 30, 2);

function draw(fader: Fader): RecordedDraw {
  const renderer = new RecordingRenderer();
  renderer.beginFrame(80, 60);
  fader.draw(renderer);
  renderer.endFrame();
  const [record, ...rest] = renderer.draws;
  if (record === undefined || rest.length > 0) {
    throw new Error('应当正好画一次。');
  }
  return record;
}

test('用给定的镜头，盖满它的范围，一开始不透明', () => {
  const fader = new Fader(camera, 0xff123456, false);
  const record = draw(fader);
  expect(record).toMatchObject({
    blend: 'normal',
    camera: { x: 3 },
    matrix: [40, 0, 0, 30, 0, 0],
    width: 1,
    height: 1,
    color: { am: 1, aa: 0 },
    texture: { source: { kind: 'solid', color: 0xff123456 } },
  });
});

test('light 是真时用加法混合，画完改回普通', () => {
  // 没有改回的话，RecordingRenderer.endFrame 会抛错。
  expect(draw(new Fader(camera, 0xffffffff, true)).blend).toBe('add');
});

test('一秒里均匀变透明，时间到了移走自己', () => {
  const group = new Group();
  const fader = group.add(new Fader(camera, 0xff000000, false));
  Game.elapsed = 0.25;
  group.update();
  expect(fader.alpha()).toBe(0.75);
  group.update();
  expect(fader.alpha()).toBe(0.5);
  group.update();
  expect(fader.parent).toBe(group);
  group.update();
  expect(fader.alpha()).toBe(0);
  expect(fader.parent).toBeNull();
  expect(group.length).toBe(0);
});

test('更新时也照常移动', () => {
  const fader = new Fader(camera, 0xff000000, false);
  fader.speed.x = 4;
  Game.elapsed = 0.5;
  fader.update();
  expect(fader.x).toBe(2);
});

test('镜头改了大小，下一次画的时候跟着变', () => {
  const own = new Camera(0, 0, 40, 30, 2);
  const fader = new Fader(own, 0xff000000, false);
  own.resize(50, 60);
  expect(draw(fader).matrix).toEqual([50, 0, 0, 60, 0, 0]);
});
