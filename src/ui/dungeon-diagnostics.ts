// 地牢画面出错时，连同调用栈记下出错时在做什么，方便只凭控制台的输出查原因。新写的。
// 只记场景、层数和事件的种类，不记事件的内容和任何玩家的信息。

import type { GameEvent } from '@logic/GameEvent';

const KEPT_EVENTS = 10;

export interface DungeonState {
  readonly halted: boolean;
  /** 最后一次要换层时的去向 */
  readonly leaving: string;
}

export function createDiagnostics(launch: string, state: () => DungeonState) {
  const events: string[] = [];
  return {
    /** 现在是哪个场景，换场景时改 */
    scene: 'travel',
    /** 最后一次进到的层数；还没进过任何一层是 null */
    depth: null as number | null,
    /** 每收到一个事件调用一次 */
    record(event: GameEvent): void {
      events.push(event.kind === 'leave' ? `leave:${event.to}` : event.kind);
      if (events.length > KEPT_EVENTS) {
        events.shift();
      }
    },
    /** source 是错误从哪里冒出来的 */
    report(source: string, error: unknown): void {
      const { scene, depth } = this;
      const at = { scene, ...state(), launch, depth, events };
      console.error(
        `地牢画面出错（${source}）：${JSON.stringify(at)}\n`,
        error instanceof Error ? error.stack : error,
      );
    },
  };
}
