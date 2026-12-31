// 执行一批命令，做到出现意外为止，见方案第 3、4 节。全新编写。
// 推进和停下在 run-steps.ts，近战和远程在 attack.ts。
// 读局面只经 GameQueries，操作只经 port.input、port.step、port.answer。

import { GameQueries } from '@logic/GameQueries';
import type { CharRef, ItemRef } from '@logic/GameEvent';
import type { Known } from '@logic/queries/known';
import type { ItemDetails } from '@logic/queries/item-view';
import type { Question } from '@logic/questions';
import { answerOf } from './answers';
import { attack } from './attack';
import { explore } from './explore';
import { go } from './go';
import { numberedItem, respond } from './items';
import { explain, sprung } from './messages';
import type { Command } from './parse';
import { RunSteps } from './run-steps';
import { searchWalls } from './search-walls';
export type { Events, ExecuteContext } from './situation';
import {
  cellOf,
  DONE,
  ended,
  invalid,
  stop,
  where,
  type ExecuteContext,
  type Result,
  known,
  readable,
  still,
  underfoot,
} from './situation';
import type { Stop } from './types';

export interface Outcome {
  readonly stop: Stop | null;
  /** 一条命令都没能开始时的说明，例如命令在当前局面下不合法 */
  readonly invalid?: string;
  /** 停下的补充说明 */
  readonly message?: string;
  readonly warnings: readonly string[];
  /** 每条执行过的命令的结果 */
  readonly results: readonly { readonly outcome: string; readonly steps: number }[];
  readonly steps: number;
  readonly turns: number;
  readonly hpChange: number;
}

/** 执行时要选格子的动作 */
const CELL_ACTIONS: ReadonlySet<string> = new Set(['THROW', 'ZAP', 'HEROIC LEAP', 'SMOKE BOMB']);
const hunger = (k: Known): Known['hero']['buffs'][number] | undefined =>
  k.hero.buffs.find((buff) => buff.id.endsWith('Hunger'));

/** 已经认出的药水和卷轴 */
const identified = (): ReadonlySet<string> =>
  new Set(
    [...GameQueries.catalogue('potions'), ...GameQueries.catalogue('scrolls')]
      .filter((entry) => entry.known)
      .map((entry) => entry.name),
  );

/** 这次使用让玩家认出了一种东西时，写出原来的样子是什么 */
function learned(before: ReadonlySet<string>, title: string): string | undefined {
  const fresh = [...identified()].filter((name) => !before.has(name));
  return fresh.length === 1 ? `${title} = ${fresh[0]}` : undefined;
}

/** 种子种下或扔出以后，那一格上还看得见植物就是种住了，不然是当场触发了 */
function sowing(details: ItemDetails, action: string, cell: number): string | undefined {
  if (!details.actions.includes('PLANT') || (action !== 'PLANT' && action !== 'THROW')) {
    return undefined;
  }
  const there = known().plants.some((plant) => plant.cell === cell);
  return there ? `seed planted at ${where(cell)}` : `seed gone off at ${where(cell)}`;
}

class Run extends RunSteps {
  // 只做一下的操作

  private async wait(command: Command, turns: number): Promise<Result> {
    this.begin(command);
    for (let turn = 0; turn < turns; turn += 1) {
      this.port.input.rest(false);
      const advance = await this.advance();
      if (advance !== 'ready') {
        return stop(advance);
      }
    }
    return DONE;
  }

  private async rest(command: Command): Promise<Result> {
    const start = this.begin(command);
    if (start.hero.hp >= start.hero.maxHp) {
      return { ...DONE, message: 'hp is already full' };
    }
    if (hunger(start) !== undefined) {
      this.warn(['hungry: resting uses food']);
    }
    for (;;) {
      const before = known();
      if (before.hero.hp >= before.hero.maxHp) {
        const turns = before.turns - start.turns;
        return { ...DONE, message: `rested ${turns} turns, +${before.hero.hp - start.hero.hp} hp` };
      }
      // 饿坏时游戏不让一直睡
      const food = hunger(before);
      if (food?.damaging === true) {
        return { ...stop('no effect'), message: `${food.name}: eat before resting` };
      }
      this.port.input.rest(true);
      const advance = await this.advance();
      if (advance !== 'ready') {
        return stop(advance);
      }
      if (this.exceeded()) {
        return stop('limit');
      }
    }
  }

  private async search(command: Command): Promise<Result> {
    this.begin(command);
    this.port.input.search();
    this.context.memory.markSearched(known());
    return ended(await this.advance());
  }

  /** use 写得对不对：返回要做的动作，或者说明 */
  private usable(
    number: number,
    ref: ItemRef,
    action: string | undefined,
    aimed: boolean,
  ): { readonly chosen: string; readonly details: ItemDetails } | string {
    const details = GameQueries.itemDetails(ref);
    if (details === null) {
      return `no item ${number}`;
    }
    const chosen = action ?? details.defaultAction;
    if (chosen === null || !details.actions.includes(chosen)) {
      return `item ${number} actions: ${details.actions.join(', ')}`;
    }
    return aimed && !CELL_ACTIONS.has(chosen)
      ? `${chosen} takes no target; use "use ${number} ${chosen}"`
      : { chosen, details };
  }

  private async use(
    command: Command,
    { item: number, action, pos }: Extract<Command, { verb: 'use' }>,
  ): Promise<Result> {
    const found = numberedItem(this.context, number);
    if (typeof found === 'string') {
      return invalid(found);
    }
    const item = found.ref;
    const usable = this.usable(number, item, action, pos !== undefined);
    if (typeof usable === 'string') {
      return invalid(usable);
    }
    const { chosen, details } = usable;
    const known0 = identified();
    const before = this.begin(command);
    const logged = this.context.log.length;
    this.port.input.useItem(item, chosen);
    const asked = this.context.question();
    if (pos !== undefined && asked?.kind === 'cell') {
      respond(this.context, asked, { cell: cellOf(pos) });
    }
    const advance = await this.advance();
    if (advance !== 'ready') {
      return stop(advance);
    }
    // 喝掉、扔掉以后物品没了，也算有变化
    const after = GameQueries.itemDetails(item);
    const unchanged = still(before, known()) && JSON.stringify(after) === JSON.stringify(details);
    if (unchanged && (asked === null || this.context.log.length === logged)) {
      return stop('no effect');
    }
    const text = learned(known0, details.title);
    const sown = sowing(details, chosen, pos === undefined ? before.hero.cell : cellOf(pos));
    const parts = [text, chosen === 'PLANT' || pos !== undefined ? sown : undefined].filter(
      (part) => part !== undefined,
    );
    return parts.length === 0 ? DONE : { ...DONE, report: parts.join('; ') };
  }

  private async choose(
    command: Command,
    { first, second }: Extract<Command, { verb: 'choose' }>,
    question: Question,
  ): Promise<Result> {
    const answer = answerOf(question, first, second, (number) =>
      this.context.memory.itemOfNumber(number),
    );
    if (typeof answer === 'string') {
      return invalid(answer);
    }
    this.begin(command);
    respond(this.context, question, answer.answer);
    return ended(await this.advance());
  }

  /** 给停下的结果补上原因；explore 停下时脚下还有东西就写出来 */
  private explained(command: Command, result: Result): Result {
    const { reason } = result;
    const start = this.startedWith;
    const now = start !== null && readable() ? known() : null;
    if (start !== null && now !== null) {
      this.notes.push(...sprung(start, now));
    }
    if (reason === null) {
      return result;
    }
    const since =
      start === null || now === null
        ? null
        : {
            start,
            now,
            letter: (ref: CharRef) => this.letter(ref),
            engaged: this.engaged,
            lettered: this.lettered,
          };
    const left = command.verb === 'explore' && now !== null ? underfoot(now) : undefined;
    const parts = [
      result.message ?? explain(reason, since),
      left === undefined ? undefined : `under your feet: ${left.name}`,
    ].filter((part) => part !== undefined);
    return parts.length === 0 ? result : { ...result, message: parts.join('; ') };
  }

  async perform(command: Command): Promise<Result> {
    this.startedWith = null;
    const steps = this.steps;
    const result = this.explained(command, await this.attempt(command));
    return { ...result, steps: this.steps - steps };
  }

  private async attempt(command: Command): Promise<Result> {
    this.context.events.left = false;
    const reason = this.outside();
    if (reason !== null) {
      return stop(reason);
    }
    // 英雄没就绪时操作会被静默忽略，先等它停下。等的时候外面可能要求打断，等完再看一次
    const interrupted = (await this.drain()) ?? this.outside();
    if (interrupted !== null) {
      await this.halt(interrupted);
      return stop(interrupted);
    }
    if (this.context.events.ended || !readable()) {
      return stop('ended');
    }
    const question = this.context.question();
    if (command.verb === 'choose' || command.verb === 'target') {
      return this.reply(command, question);
    }
    if (question !== null) {
      return invalid('there is a question to answer first: use choose or target');
    }
    if (!known().hero.alive) {
      return stop('dead');
    }
    return this.settled() ? this.dispatch(command) : stop('limit');
  }

  private async reply(
    command: Extract<Command, { verb: 'choose' | 'target' }>,
    question: Question | null,
  ): Promise<Result> {
    if (question === null) {
      return invalid('there is no question to answer');
    }
    if (command.verb === 'choose') {
      return this.choose(command, command, question);
    }
    if (question.kind !== 'cell') {
      return invalid('the question does not ask for a cell; use choose');
    }
    this.begin(command);
    respond(this.context, question, { cell: cellOf(command.pos) });
    return ended(await this.advance());
  }

  private async dispatch(
    command: Exclude<Command, { verb: 'choose' | 'target' }>,
  ): Promise<Result> {
    switch (command.verb) {
      case 'go':
        return go(this, command, cellOf(command.pos));
      case 'explore':
        return explore(this, command, command.pos === undefined ? undefined : cellOf(command.pos));
      case 'rest':
        return this.rest(command);
      case 'wait':
        return this.wait(command, command.turns);
      case 'search':
        return this.search(command);
      case 'use':
        return this.use(command, command);
      case 'attack':
        return attack(this, command, command);
      case 'searchWalls':
        return searchWalls(this, command);
      case 'new':
      case 'continue':
        return invalid('new and continue must be the first command');
    }
  }
}

export async function execute(
  context: ExecuteContext,
  commands: readonly Command[],
  signal?: AbortSignal,
): Promise<Outcome> {
  const start = known();
  const run = new Run(context, signal);
  let outcome: Pick<Outcome, 'stop' | 'invalid' | 'message'> = { stop: null };
  const results: { outcome: string; steps: number }[] = [];
  const messages: string[] = [];
  context.events.reported.clear();
  for (const [index, command] of commands.entries()) {
    const result = await run.perform(command);
    // 这条命令里新拿到的物品按命令的次序编号
    if (readable()) {
      context.memory.numberItems(GameQueries.carriedItems());
    }
    if (result.invalid !== undefined) {
      if (index === 0) {
        outcome = { stop: null, invalid: result.invalid };
      } else {
        outcome = { stop: { reason: 'invalid', command: index } };
        messages.push(result.invalid);
        results.push({ outcome: 'invalid', steps: 0 });
      }
      break;
    }
    results.push({ outcome: result.reason ?? 'done', steps: result.steps ?? 0 });
    messages.push(...[result.report, result.message].filter((text) => text !== undefined));
    if (result.reason !== null) {
      outcome = {
        stop: {
          reason: result.reason,
          command: index,
          ...(result.by === undefined ? {} : { by: result.by }),
        },
      };
      if (result.reason !== 'target dead') {
        break;
      }
    }
  }
  // 停在换层途中时读不到局面，按开始时的算
  const after = readable() ? known() : start;
  // 死了以后只说做了什么和死因，提醒都没有用了
  const died = outcome.stop?.reason === 'dead';
  const message = [...messages, ...(died ? [] : run.notes)].join('; ');
  return {
    ...outcome,
    ...(message === '' ? {} : { message }),
    warnings: run.warnings,
    results,
    steps: run.steps,
    turns: Math.round((after.turns - start.turns) * 10) / 10,
    hpChange: after.hero.hp - start.hero.hp,
  };
}
