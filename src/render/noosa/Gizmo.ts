// 对应 [Gizmo.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Gizmo.java#Gizmo,exists,alive,active,visible,parent,camera,destroy,update,draw,kill,revive,isVisible,isActive,killAndErase,remove)。
// 原版的方法 camera() 在这里叫 getCamera()：TypeScript 里字段和方法不能同名。
// 原版的 remove() 在这里叫 removeSelf()：Group 另有 remove(g)，同名时误传 undefined 会把组自己移走。

import type { Renderer } from '../Renderer';
import type { Camera } from './Camera';
import type { Group } from './Group';

export class Gizmo {
  public exists = true;
  public alive = true;
  public active = true;
  public visible = true;

  public parent: Group | null = null;

  /** 自己指定的镜头。要知道实际用哪个镜头，调用 getCamera。 */
  public camera: Camera | null = null;

  /** 只清空 parent，不会从父节点里移除自己。 */
  destroy(): void {
    this.parent = null;
  }

  update(): void {}

  draw(_renderer: Renderer): void {}

  kill(): void {
    this.alive = false;
    this.exists = false;
  }

  // 和 kill 不完全相反：组的 kill 会连子节点一起，revive 不会。
  revive(): void {
    this.alive = true;
    this.exists = true;
  }

  getCamera(): Camera | null {
    if (this.camera !== null) {
      return this.camera;
    }
    return this.parent === null ? null : this.parent.getCamera();
  }

  isVisible(): boolean {
    return this.visible && (this.parent === null || this.parent.isVisible());
  }

  isActive(): boolean {
    return this.active && (this.parent === null || this.parent.isActive());
  }

  killAndErase(): void {
    this.kill();
    this.parent?.erase(this);
  }

  removeSelf(): void {
    this.parent?.remove(this);
  }
}
