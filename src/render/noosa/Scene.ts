// 对应 [Scene.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Scene.java#Scene,create,destroy,pause,update,camera)。
// 原版的 create 和 destroy 只登记、取消返回键和菜单键的监听，按键归界面，所以这里的 create 是空的，destroy 用 Group 的。
// update 在原版里只调用父类，也直接用 Group 的。
// 原版的方法 camera() 在这里叫 getCamera()，见 [Gizmo.ts](/src/render/noosa/Gizmo.ts)。
// 原版的 resume 没有调用处，不移植。

import { Camera } from './Camera';
import { Group } from './Group';

export class Scene extends Group {
  /** 建立场景的内容。换场景时，主镜头设好、旧场景销毁以后才调用。 */
  create(): void {}

  /** 画布的大小或屏幕密度变了时调用，由场景改自己的镜头和布局。原版没有：原版这时整个场景重建。 */
  fitCanvas(): void {}

  /** 页面切到后台时调用。 */
  pause(): void {}

  // 没有指定镜头的物体一路问到这里，所以都用主镜头。
  override getCamera(): Camera | null {
    return Camera.main;
  }
}
