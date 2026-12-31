// 执行 new 和 continue：交给 Port 换局，再一帧一帧等到新的一局能操作，见方案第 5 节。全新编写。

import { GameQueries } from '@logic/GameQueries';
import type { Command } from './parse';
import { closeNotices } from './run-steps';
import { known, readable, type ExecuteContext } from './situation';
import type { Port, StopReason } from './types';

export type Opening = Extract<Command, { verb: 'new' | 'continue' }>;

export const isOpening = (command: Command | undefined): command is Opening =>
  command?.verb === 'new' || command?.verb === 'continue';

/** ready 是新的一局能操作了；invalid 是拒绝或没开成；stop 是外面要求打断 */
export type Opened =
  | { readonly kind: 'ready' }
  | { readonly kind: 'invalid'; readonly message: string }
  | { readonly kind: 'stop'; readonly reason: StopReason };

const MAX_MILLISECONDS = 30_000;

function outside(port: Port, since: number, signal?: AbortSignal): StopReason | null {
  const interrupted = port.interrupted();
  if (interrupted !== null) {
    return interrupted;
  }
  if (port.hidden()) {
    return 'hidden';
  }
  if (signal?.aborted === true) {
    return 'aborted';
  }
  return port.now() - since > MAX_MILLISECONDS ? 'limit' : null;
}

function settled(port: Port): boolean {
  if (port.frozen() || !readable()) {
    return false;
  }
  const { hero } = known();
  return !hero.alive || (hero.ready && !GameQueries.isAnimating());
}

/** sync 在新的一局画面出现以后、看它的提问之前调用，让调用方忘掉上一局 */
export async function open(
  context: ExecuteContext,
  command: Opening,
  sync: () => void,
  signal?: AbortSignal,
): Promise<Opened> {
  const { port } = context;
  const refused = await (command.verb === 'new'
    ? port.start(command.heroClass, command.replace)
    : port.resume(command.heroClass));
  if (refused !== null) {
    return { kind: 'invalid', message: refused };
  }
  const since = port.now();
  for (;;) {
    const reason = outside(port, since, signal);
    if (reason !== null) {
      // 进地牢的过程停不下来，它会自己做完。
      return { kind: 'stop', reason };
    }
    const screen = port.screen?.() ?? 'dungeon';
    if (screen === 'dungeon') {
      sync();
      closeNotices(context);
      if (settled(port)) {
        return { kind: 'ready' };
      }
    } else if (screen !== 'loading') {
      return { kind: 'invalid', message: 'the game could not be opened' };
    }
    await port.step();
  }
}
