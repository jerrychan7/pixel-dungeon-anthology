// 覆盖：[Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#scene:62-62,requestedScene,requestedReset,sceneClass,resetScene,switchScene,scene:252-254,step:256-269,update,draw,destroyGame)、[Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#create,pause)。

import { Game } from '@platform/Game';
import { beforeEach, expect, test, vi } from 'vitest';
import type { Renderer } from './Renderer';
import { Camera } from './noosa/Camera';
import { Scene } from './noosa/Scene';
import { Visual } from './noosa/Visual';
import { RecordingRenderer } from './recording-renderer';
import { SceneLoop } from './scene-loop';

let log: string[];

class LoggedScene extends Scene {
  protected readonly label: string = '甲';

  override create(): void {
    log.push(`${this.label} create`);
  }

  override update(): void {
    log.push(`${this.label} update`);
    super.update();
  }

  override draw(renderer: Renderer): void {
    log.push(`${this.label} draw`);
    super.draw(renderer);
  }

  override destroy(): void {
    log.push(`${this.label} destroy`);
    super.destroy();
  }

  override pause(): void {
    log.push(`${this.label} pause`);
  }
}

class OtherScene extends LoggedScene {
  protected override readonly label = '乙';
}

beforeEach(() => {
  log = [];
  Game.width = 100;
  Game.height = 60;
  Game.elapsed = 0;
  Game.timeScale = 1;
  Camera.main = null;
});

function loop(sceneClass: new () => Scene = LoggedScene): SceneLoop {
  return new SceneLoop(new RecordingRenderer(), sceneClass, () => {
    log.push('touch');
  });
}

function frame(scenes: SceneLoop): void {
  scenes.switchRequestedScene();
  scenes.update();
  scenes.draw();
}

test('第一帧就建立场景，先处理触摸，再更新，再画', () => {
  const scenes = loop();
  expect(scenes.scene).toBeNull();
  frame(scenes);
  expect(scenes.scene).toBeInstanceOf(LoggedScene);
  expect(log).toEqual(['甲 create', 'touch', '甲 update', '甲 draw']);
  log = [];
  frame(scenes);
  expect(log).toEqual(['touch', '甲 update', '甲 draw']);
});

test('一帧途中请求换场景，这一帧照常做完，下一帧才换，旧的先销毁', () => {
  const scenes = loop();
  scenes.switchRequestedScene();
  log = [];
  scenes.switchScene(OtherScene);
  scenes.update();
  scenes.draw();
  frame(scenes);
  expect(log).toEqual([
    'touch',
    '甲 update',
    '甲 draw',
    '甲 destroy',
    '乙 create',
    'touch',
    '乙 update',
    '乙 draw',
  ]);
});

test('resetScene 重建最后一次请求的那种场景', () => {
  const scenes = loop();
  scenes.switchRequestedScene();
  scenes.switchScene(OtherScene);
  scenes.switchRequestedScene();
  const before = scenes.scene;
  scenes.resetScene();
  scenes.switchRequestedScene();
  expect(scenes.scene).toBeInstanceOf(OtherScene);
  expect(scenes.scene).not.toBe(before);
});

test('换场景：先构造，再重设镜头，再销毁旧的，再创建；旧场景这时读到的已经是新镜头', () => {
  const cameras: [string, Camera | null][] = [];
  class Watcher extends Scene {
    constructor() {
      super();
      cameras.push(['构造', Camera.main]);
    }
    override create(): void {
      cameras.push(['create', Camera.main]);
    }
    override destroy(): void {
      cameras.push(['destroy', Camera.main]);
      super.destroy();
    }
  }
  const scenes = loop(Watcher);
  scenes.switchRequestedScene();
  const first = Camera.main;
  expect(first).not.toBeNull();
  expect([first?.width, first?.height, first?.zoom]).toEqual([100, 60, 1]);
  scenes.resetScene();
  scenes.switchRequestedScene();
  const second = Camera.main;
  expect(second).not.toBe(first);
  expect(cameras.map(([name]) => name)).toEqual(['构造', 'create', '构造', 'destroy', 'create']);
  expect(cameras[0]?.[1]).toBeNull();
  expect(cameras[1]?.[1]).toBe(first);
  expect(cameras[2]?.[1]).toBe(first);
  expect(cameras[3]?.[1]).toBe(second);
  expect(cameras[4]?.[1]).toBe(second);
});

test('换场景以后 elapsed 是 0、timeScale 是 1，创建时还是旧的值；没有请求时不动', () => {
  let seen: number[] = [];
  class Reader extends Scene {
    override create(): void {
      seen = [Game.elapsed, Game.timeScale];
    }
  }
  const scenes = loop(Reader);
  Game.elapsed = 0.5;
  Game.timeScale = 3;
  scenes.switchRequestedScene();
  expect(seen).toEqual([0.5, 3]);
  expect([Game.elapsed, Game.timeScale]).toEqual([0, 1]);
  Game.elapsed = 0.5;
  Game.timeScale = 3;
  scenes.switchRequestedScene();
  expect([Game.elapsed, Game.timeScale]).toEqual([0.5, 3]);
});

test('镜头在场景之后更新，跟随的是目标这一帧移动以后的位置；触摸用的是上一帧的镜头', () => {
  const target = new Visual(0, 0, 0, 0);
  target.speed.set(100, 0);
  class Follow extends Scene {
    override create(): void {
      this.add(target);
      Camera.orMain(null).target = target;
    }
  }
  const scrolls: number[] = [];
  const scenes = new SceneLoop(new RecordingRenderer(), Follow, () => {
    scrolls.push(Camera.orMain(null).scroll.x);
  });
  scenes.switchRequestedScene();
  Game.elapsed = 1;
  scenes.update();
  expect(Camera.orMain(null).scroll.x).toBe(50);
  scenes.update();
  expect(scrolls).toEqual([0, 50]);
});

test('画的时候先开始一帧，传画布尺寸，场景画完再结束', () => {
  const renderer = new RecordingRenderer();
  const begin = vi.spyOn(renderer, 'beginFrame').mockImplementation(() => {
    log.push('begin');
  });
  vi.spyOn(renderer, 'endFrame').mockImplementation(() => {
    log.push('end');
  });
  const scenes = new SceneLoop(renderer, LoggedScene, () => {});
  scenes.switchRequestedScene();
  log = [];
  scenes.draw();
  expect(log).toEqual(['begin', '甲 draw', 'end']);
  expect(begin).toHaveBeenCalledExactlyOnceWith(100, 60);
});

test('暂停只通知现在的场景，还没有场景时什么也不做', () => {
  const scenes = loop();
  scenes.pause();
  expect(log).toEqual([]);
  frame(scenes);
  scenes.pause();
  frame(scenes);
  expect(log.filter((line) => line === '甲 pause')).toHaveLength(1);
});

test('还没有换过场景就更新或者绘制，抛错', () => {
  const scenes = loop();
  expect(() => {
    scenes.update();
  }).toThrow('没有场景');
  expect(() => {
    scenes.draw();
  }).toThrow('没有场景');
});

test('destroy 销毁场景，之后的每一帧什么也不做，也不再换场景', () => {
  const scenes = loop();
  scenes.switchRequestedScene();
  scenes.destroy();
  expect(log.at(-1)).toBe('甲 destroy');
  expect(scenes.scene).toBeNull();
  log = [];
  scenes.resetScene();
  frame(scenes);
  expect(log).toEqual([]);
  expect(scenes.scene).toBeNull();
});

test('处理触摸时销毁，这一帧不再更新和绘制', () => {
  const renderer = new RecordingRenderer();
  const scenes = new SceneLoop(renderer, LoggedScene, () => {
    scenes.destroy();
  });
  frame(scenes);
  expect(log).toEqual(['甲 create', '甲 destroy']);
  expect(renderer.size).toBeNull();
});

test('更新场景途中销毁，这一帧不再绘制', () => {
  const renderer = new RecordingRenderer();
  class Quit extends LoggedScene {
    override update(): void {
      super.update();
      scenes.destroy();
    }
  }
  const scenes = new SceneLoop(renderer, Quit, () => {});
  frame(scenes);
  expect(log).toEqual(['甲 create', '甲 update', '甲 destroy']);
  expect(renderer.size).toBeNull();
});

test('创建失败时错误直接抛出', () => {
  class Broken extends Scene {
    override create(): void {
      throw new Error('坏的');
    }
  }
  expect(() => {
    loop(Broken).switchRequestedScene();
  }).toThrow('坏的');
});

test('在新场景的构造函数里销毁：不再创建它，也不重设镜头', () => {
  let scenes: SceneLoop | null = null;
  class Quitting extends LoggedScene {
    constructor() {
      super();
      scenes?.destroy();
    }
  }
  scenes = loop();
  scenes.switchRequestedScene();
  const camera = Camera.main;
  log = [];
  scenes.switchScene(Quitting);
  frame(scenes);
  expect(log).toEqual(['甲 destroy']);
  expect(scenes.scene).toBeNull();
  expect(Camera.main).toBe(camera);
});

class SizedScene extends LoggedScene {
  override fitCanvas(): void {
    log.push(`fit ${Game.width}×${Game.height}@${Game.density}`);
  }
}

test('画布的宽、高、密度变了才通知场景，在处理触摸之前，只通知一次', () => {
  const scenes = loop(SizedScene);
  frame(scenes);
  for (const [width, height, density] of [
    [200, 60, 1],
    [200, 80, 1],
    [200, 80, 2],
  ] as const) {
    [Game.width, Game.height, Game.density] = [width, height, density];
    log = [];
    frame(scenes);
    expect(log).toEqual([`fit ${width}×${height}@${density}`, 'touch', '甲 update', '甲 draw']);
    log = [];
    frame(scenes);
    expect(log).toEqual(['touch', '甲 update', '甲 draw']);
  }
  Game.density = 1;
});

test('宽或高是 0 时不通知；恢复成原来的大小也不通知', () => {
  const scenes = loop(SizedScene);
  frame(scenes);
  log = [];
  for (const [width, height] of [
    [0, 60],
    [100, 0],
    [100, 60],
  ] as const) {
    [Game.width, Game.height] = [width, height];
    frame(scenes);
  }
  expect(log.filter((line) => line.startsWith('fit'))).toEqual([]);
});
