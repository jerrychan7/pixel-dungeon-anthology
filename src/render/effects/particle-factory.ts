// 原版每种粒子各写一个匿名的 Emitter.Factory：从发射器回收一个对象，再调用它的 reset。这里合成一个函数。

import type { Gizmo } from '@render/noosa/Gizmo';
import { Emitter, EmitterFactory } from '@render/noosa/particles/Emitter';

export function particleFactory<T extends Gizmo>(
  particle: new () => T,
  reset: (p: T, x: number, y: number, index: number, emitter: Emitter) => void,
  light = false,
): EmitterFactory {
  return new (class extends EmitterFactory {
    emit(emitter: Emitter, index: number, x: number, y: number): void {
      reset(emitter.recycle(particle), x, y, index, emitter);
    }

    override lightMode(): boolean {
      return light;
    }
  })();
}
