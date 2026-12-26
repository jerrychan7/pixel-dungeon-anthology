// 决定等待编号什么时候交还给逻辑，规则见 [什么时候交还等待编号](/docs/research/original/game-scene.md#什么时候交还等待编号)。
// 精灵和特效放完、被顶掉或者不用放时都只调用 finish，不用自己判断时机。

import type { GameEvent, WaitId } from '@logic/GameEvent';

export class WaitReturns {
  private readonly finishWait: (wait: WaitId) => void;

  // 收到了、还没有放完的编号。
  private readonly open = new Set<WaitId>();
  // 收到以后 process() 还没有返回过的编号，不能交还。
  private readonly fresh = new Set<WaitId>();
  // 已经放完、等着交还的编号，按放完的先后排。
  private queue: WaitId[] = [];
  private handling = false;

  /** finishWait 把编号交给逻辑，也就是 GameInput.finish。 */
  constructor(finishWait: (wait: WaitId) => void) {
    this.finishWait = finishWait;
  }

  /** 记下事件里的编号，再执行 handle 处理这条事件。 */
  handle(event: GameEvent, handle: () => void): void {
    if ('wait' in event && event.wait !== undefined) {
      this.open.add(event.wait);
      this.fresh.add(event.wait);
    }
    this.handling = true;
    try {
      handle();
    } finally {
      this.handling = false;
    }
  }

  /** 这个编号对应的动画放完了。多调用几次没有影响。 */
  finish(wait: WaitId): void {
    if (!this.open.delete(wait)) {
      return;
    }
    // 逻辑在 notify 执行期间不接受任何调用，所以处理事件的途中也只能先排队。
    if (this.handling || this.fresh.has(wait)) {
      this.queue.push(wait);
    } else {
      this.finishWait(wait);
    }
  }

  /** 交还排着队的编号。每帧更新子节点之前调用。 */
  flush(): void {
    const queued = this.queue;
    // 先换成新的列表：交还的途中逻辑会发新的事件，新的编号可能马上又排进来，留到下一次。
    this.queue = [];
    for (const wait of queued) {
      if (this.fresh.has(wait)) {
        this.queue.push(wait);
      } else {
        this.finishWait(wait);
      }
    }
  }

  /** 每次 GameInput.process() 返回以后调用。 */
  afterProcess(): void {
    this.fresh.clear();
  }

  /** 离开这一层时调用。没有交还的都作废，逻辑那边的等待表已经清空。 */
  clear(): void {
    this.open.clear();
    this.fresh.clear();
    this.queue = [];
  }
}
