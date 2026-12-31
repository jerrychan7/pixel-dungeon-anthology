// 一帧一帧推进游戏，判断要不要停下，见方案第 3、4 节。全新编写。
// 读局面只经 GameQueries，操作只经 port.input、port.step、port.answer。

import type { CharRef } from '@logic/GameEvent';
import { GameQueries } from '@logic/GameQueries';
import type { Known, KnownEnemy, KnownThing } from '@logic/queries/known';
import { defaultConditions, watch } from './conditions';
import type { Command } from './parse';
import {
  adjacent,
  cutBy,
  stop,
  type Advance,
  type ExecuteContext,
  type Result,
  type Runner,
  known,
  newcomer,
  reachable,
  readable,
  rooted,
} from './situation';
import type { ConditionName, Port, StopReason } from './types';
import { stepsFromHero } from './walk';

const MAX_STEPS = 60;
const MAX_TURNS = 100;
const MAX_REST_TURNS = 1000;
/** search walls 要沿着整层的墙走，一次给得多一些 */
const MAX_WALL_STEPS = 200;
const MAX_WALL_TURNS = 300;
const MAX_MILLISECONDS = 30_000;
/** 一条命令最多推进的帧数，只防止游戏卡住时调用不返回 */
const MAX_FRAMES = 20_000;
/** 停下以后等英雄收住，最多这么多帧 */
const SETTLE_FRAMES = 60;

/** 没有选项、能直接关掉的窗口（告示牌之类）自动关掉，文字放进返回 */
export function closeNotices(context: ExecuteContext): void {
  for (;;) {
    const question = context.question();
    if (question?.kind !== 'dialog' || question.options.length > 0 || !question.closable) {
      return;
    }
    context.log.push([question.title, question.text].filter((part) => part !== '').join(': '));
    context.port.answer(question.id, null);
    context.answered(question.id);
  }
}

/** 一次调用里推进游戏、判断停下的部分 */
export class RunSteps implements Runner {
  readonly context: ExecuteContext;
  readonly port: Port;
  private readonly startedAt: number;
  private readonly signal: AbortSignal | undefined;
  steps = 0;
  private cell: number;
  /** 正在做的这条命令开始时的步数和回合数 */
  private mark = { steps: 0, turns: 0 };
  private frames = 0;
  private stepLimit = MAX_STEPS;
  private turnLimit = MAX_TURNS;
  /** 正在做的这条命令开始时的局面 */
  startedWith: Known | null = null;
  /** 这条命令要打的敌人，它醒来不算新情况 */
  engaged: CharRef | undefined;
  attacksBefore = 0;
  present: ReadonlySet<CharRef> = new Set();
  lettered: ReadonlySet<CharRef> = new Set();
  readonly warnings: string[] = [];
  /** 这次调用里的提醒之外、和结果一起写的话 */
  readonly notes: string[] = [];
  /** 走路和攻击时出现新敌人一定停，不看 until */
  private forced = false;
  /** 这条命令有没有重点过 */
  private retried = false;
  private watcher: (now: Known) => ConditionName | null = () => null;

  constructor(context: ExecuteContext, signal: AbortSignal | undefined) {
    this.context = context;
    this.signal = signal;
    this.port = context.port;
    this.startedAt = context.port.now();
    this.cell = known().hero.cell;
  }

  begin(command: Command, engaged?: CharRef, target?: CharRef): Known {
    const start = known();
    this.startedWith = start;
    this.mark = { steps: this.steps, turns: start.turns };
    this.frames = 0;
    this.retried = false;
    this.engaged = engaged;
    const walls = command.verb === 'searchWalls';
    this.stepLimit = walls ? MAX_WALL_STEPS : MAX_STEPS;
    const turns = command.verb === 'rest' ? MAX_REST_TURNS : MAX_TURNS;
    this.turnLimit = walls ? MAX_WALL_TURNS : turns;
    const { memory, events } = this.context;
    const conditions = command.until ?? defaultConditions(command.verb);
    // 离不开水的敌人再次出现不算新情况，别的仍算
    this.present = new Set([...start.enemies.map((one) => one.ref), ...memory.seenAquatic()]);
    this.lettered = memory.lettered();
    this.forced = ['go', 'explore', 'searchWalls', 'attack'].includes(command.verb);
    const hits = (): number => events.taken;
    this.watcher = watch(conditions, start, { target, engaged, present: this.present, hits });
    const low = start.hero.hp * 10 < start.hero.maxHp * 3;
    const guarded = conditions.some((one) => one.name === 'hp');
    if (command.until !== null && low && !guarded && defaultConditions(command.verb).length > 0) {
      this.notes.push('note: no hp stop in effect');
    }
    return start;
  }

  /** 要打断执行的外部原因 */
  outside(): StopReason | null {
    const interrupted = this.port.interrupted();
    if (interrupted !== null) {
      return interrupted;
    }
    if (this.port.hidden()) {
      return 'hidden';
    }
    if (this.signal?.aborted === true) {
      return 'aborted';
    }
    return this.port.now() - this.startedAt > MAX_MILLISECONDS ? 'limit' : null;
  }

  private async step(): Promise<void> {
    const before = readable() ? known() : null;
    const taken = this.context.events.taken;
    await this.port.step();
    this.frames += 1;
    this.track();
    if (before !== null && readable()) {
      this.measure(before, known(), this.context.events.taken > taken);
    }
  }

  /** 持续掉血的状态最近一回合掉了多少，从实际的生命变化得出 */
  private measure(before: Known, after: Known, struck: boolean): void {
    const { events } = this.context;
    const passed = after.turns - before.turns;
    const drop = before.hero.hp - after.hero.hp;
    if (!after.hero.buffs.some((buff) => buff.damaging)) {
      events.tick = null;
    } else if (!struck && passed > 0 && drop > 0) {
      events.tick = Math.round(drop / passed);
    }
  }

  /** 位置变了就记一步 */
  private track(): void {
    if (!readable()) {
      return;
    }
    const cell = known().hero.cell;
    if (cell !== this.cell) {
      this.steps += 1;
      this.cell = cell;
    }
  }

  settled(): boolean {
    return !this.port.frozen() && readable() && known().hero.ready && !GameQueries.isAnimating();
  }

  /** 游戏停下来了：在等玩家、有问题、英雄死了，或者地牢已经关掉 */
  private idle(): boolean {
    closeNotices(this.context);
    const { events } = this.context;
    if (events.ended || this.context.question() !== null || this.settled()) {
      return true;
    }
    // 退回标题页不发 leave，读不了局面也不会再变
    return readable() ? !known().hero.alive : !events.left;
  }

  /** 推进到游戏停下来为止，不看停下条件；外面要求打断时返回原因 */
  async drain(): Promise<StopReason | null> {
    for (let frame = 0; frame < MAX_FRAMES; frame += 1) {
      if (this.idle()) {
        return null;
      }
      const reason = this.outside();
      if (reason !== null) {
        return reason;
      }
      await this.step();
    }
    return 'limit';
  }

  /**
   * 打断英雄正在做的事，再推进几帧让它收住。这时多半已经暂停或超时，所以只看帧数、后台和真人。
   * 真人接手时不取消，免得取消掉真人的操作。
   */
  async halt(reason: StopReason): Promise<void> {
    if (reason === 'human') {
      return;
    }
    // 英雄在等操作时 cancel 会关掉正在问的选格子，所以只在忙的时候取消
    if (readable() && !known().hero.ready) {
      this.port.input.cancel();
    }
    for (let frame = 0; frame < SETTLE_FRAMES; frame += 1) {
      if (this.idle() || this.port.hidden() || this.port.interrupted() === 'human') {
        return;
      }
      await this.step();
    }
  }

  /** 地牢已经关掉。写成方法，是因为等待期间它会变 */
  private over(): boolean {
    return this.context.events.ended;
  }

  /** 停下并收住以后再看一次：收住的途中可能死了、被提问、换了层，按实际情况报 */
  private async interrupt(reason: StopReason): Promise<StopReason> {
    await this.halt(reason);
    const { events } = this.context;
    closeNotices(this.context);
    if (this.context.question() !== null) {
      return 'question';
    }
    if (events.ended) {
      return 'ended';
    }
    if (events.left) {
      return 'level';
    }
    return readable() && !known().hero.alive ? 'dead' : reason;
  }

  /** 发出操作以后调用：一帧一帧推进，直到游戏又等玩家操作，或者出现要停下的事。 */
  async advance(): Promise<Advance> {
    // 点下去的那一下里英雄可能已经走了一格，免得和下一帧算成一步
    this.track();
    for (;;) {
      const reason = this.outside();
      if (reason !== null) {
        return this.interrupt(reason);
      }
      await this.step();
      const found = await this.inspect();
      if (found !== null) {
        return found;
      }
    }
  }

  /** 一帧以后看要不要停：返回停下的原因、ready，或者 null 接着推进 */
  private async inspect(): Promise<Advance | null> {
    const { events } = this.context;
    if (events.ended) {
      return 'ended';
    }
    // 先看有没有未答问题：复活提问时英雄生命是 0，也可能报就绪
    closeNotices(this.context);
    if (this.context.question() !== null) {
      return 'question';
    }
    if (events.left) {
      const reason = await this.drain();
      return reason ?? (this.over() ? 'ended' : 'level');
    }
    if (!readable()) {
      return 'ended';
    }
    const k = known();
    if (!k.hero.alive) {
      return 'dead';
    }
    const ready = k.hero.ready && !GameQueries.isAnimating() && !this.port.frozen();
    // 走路时发现新敌人由游戏自己打断，轮到玩家时这里报出来
    if (ready && this.forced && newcomer(k, this.present)) {
      return 'new';
    }
    const reason = this.firing(k);
    if (reason !== null) {
      return this.interrupt(reason);
    }
    return ready ? 'ready' : null;
  }

  /** 步数和回合数只在两次点击之间查，途中只防帧数停不下来（30 秒在 outside 里） */
  private firing(k: Known): StopReason | null {
    return this.watcher(k) ?? (this.frames >= MAX_FRAMES ? 'limit' : null);
  }

  /** 一条命令反复发操作时用：超过上限返回 true */
  exceeded(): boolean {
    return (
      this.steps - this.mark.steps >= this.stepLimit ||
      known().turns - this.mark.turns >= this.turnLimit ||
      this.frames >= MAX_FRAMES
    );
  }

  letter(ref: CharRef): string | undefined {
    const { memory } = this.context;
    return memory.enemies(known()).find((enemy) => memory.enemyRef(enemy.id) === ref)?.id;
  }

  /**
   * 游戏在英雄发现新敌人时打断刚点下的操作。开始时就看得见、游戏却还没记过的敌人会让第一次点击白点，
   * 所以看得见敌人时，什么都没变要再点一次。
   */
  retry(k: Known): boolean {
    if (this.retried || k.enemies.length === 0 || rooted(k)) {
      return false;
    }
    this.retried = true;
    return true;
  }

  warn(warnings: readonly string[]): void {
    this.warnings.push(...warnings);
  }

  /** 发了操作却什么都没变时，说明是哪种情况 */
  stuckReason(k: Known, target: number): Result {
    if (rooted(k)) {
      return stop('no effect');
    }
    if ((stepsFromHero(k)[target] ?? -1) < 0) {
      const barrier = cutBy(k, target);
      return barrier === undefined
        ? stop('no path')
        : { ...stop('no path'), message: `the known way is cut by ${barrier}` };
    }
    // 目标自己不算挡路：打不到身边的敌人是被魅惑之类
    const beside = (cell: number): number => Number(!adjacent(cell, k.hero.cell));
    const enemies = k.enemies
      .filter((one) => one.cell !== target)
      .toSorted((a, b) => beside(a.cell) - beside(b.cell));
    const others: readonly (KnownEnemy | KnownThing)[] = [
      ...enemies,
      ...k.npcs.filter((one) => one.cell !== target),
    ];
    if (reachable(k, target, new Set(others.map((one) => one.cell)))) {
      return stop('no effect');
    }
    const blocker = others.find((one) => !reachable(k, target, new Set([one.cell]))) ?? others[0];
    if (blocker === undefined) {
      return stop('no effect');
    }
    const enemy = enemies.find((one) => one === blocker);
    return enemy !== undefined
      ? stop('blocked', this.letter(enemy.ref))
      : { ...stop('blocked', `NPC ${blocker.name}`), message: 'wait for the NPC to move' };
  }
}
