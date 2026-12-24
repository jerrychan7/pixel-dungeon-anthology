// 按固定的办法玩一局：每一步看当时的状态决定做什么，不用随机数。只给 original-baseline.test.ts 用。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Mob } from '@logic/actors/mobs/Mob';
import { vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GLog } from '@logic/GLog';
import { GameInput } from '@logic/GameInput';
import { itemRef } from '@logic/item-refs';
import { isLeaving } from '@logic/leaving';
import { ScrollOfIdentify } from '@logic/items/scrolls/ScrollOfIdentify';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { OverpricedRation } from '@logic/items/food/OverpricedRation';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { connect, clock, files } from '@logic/outside';
import { questionOf } from '@logic/questions';
import { hash, heroFields, itemsField, levelFields } from '@logic/testing/baseline-digest';
import { Play } from '@logic/testing/play';
import { Random } from '@platform/Random';

// mulberry32，和 reset-logic.ts 用的相同；这里另写一份是为了数取了几次。
function seeded(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export class Run {
  readonly play: Play;
  // 从开局或者上一次换随机数序列起，取过几次随机数。
  rolls = 0;
  // 进入当前这一层以后走了几步。
  private onFloor = 0;
  // 回答过几个问题。
  private answered = 0;
  // 看过有没有等待编号的事件个数。
  private seen = 0;
  // 下一个「请选格子」回答哪一格；null 表示指着最近的怪。
  aimAt: number | null = null;
  // 下一个对话框选第几项；null 表示不选就关掉。
  choose: number | null = null;
  // 记下的行。
  readonly lines: string[] = [];
  private logs: string[] = [];
  private recordedEvents = 0;
  private recordedQuestions = 0;

  // 不传 firstLevel 时和平常开局一样生成第 1 层。传了时开局不生成第 1 层，用它返回的那一层代替：
  // 这样生成第 1 层的规则改了，不影响这一局。调用它之前换一次随机数序列，开局时取了几次随机数
  // 也不影响后面。
  constructor(seed: number, heroClass: HeroClass, firstLevel?: () => Level) {
    this.play = new Play(seed);
    this.reseed(seed);
    GLog.update.add({ onSignal: ({ text }) => void this.logs.push(text) });
    if (firstLevel === undefined) {
      this.play.start(heroClass);
    } else {
      const stub = vi.spyOn(DungeonSetup, 'newLevel').mockImplementationOnce(() => {
        // 只替换这一次，原来的方法先放回去，firstLevel 里可以照常调用它。
        stub.mockRestore();
        this.reseed(seed);
        return firstLevel();
      });
      this.play.start(heroClass);
    }
    for (const item of [
      new OverpricedRation(),
      new PotionOfHealing(),
      new ScrollOfIdentify(),
      new WandOfMagicMissile(),
    ]) {
      item.collect(Dungeon.hero.belongings.backpack);
    }
    this.arrive();
  }

  reseed(seed: number): void {
    const next = seeded(seed);
    this.rolls = 0;
    const random = new Random(() => {
      this.rolls += 1;
      return next();
    });
    connect({ random, clock, files, output: this.play.view });
  }

  /** 记一行：英雄、这一层上的东西，和上一行以后的日志、事件、提问。 */
  record(title: string, extra: readonly string[] = []): void {
    const { events, questions } = this.play.view;
    const sent = events.slice(this.recordedEvents);
    const asked = questions.slice(this.recordedQuestions);
    this.recordedEvents = events.length;
    this.recordedQuestions = questions.length;
    this.lines.push(
      [
        title,
        ...extra,
        ...heroFields(),
        // 当前这一层上，从上次把时间归零起过了几回合。
        `时间=${Math.max(Actor['now'], 0).toFixed(3)}`,
        itemsField(),
        ...levelFields(),
        `随机数=${this.rolls}`,
        `日志=${this.logs.join(' / ').replaceAll('\n', ' ').replaceAll(' | ', ' ')}`,
        `事件=${sent.length}#${hash(sent)}`,
        `提问=${asked.map((one) => one.kind).join(',')}#${hash(asked)}`,
      ].join(' | '),
    );
    this.logs = [];
  }

  // 让英雄认得整张地图，寻路才走得到出口和物品。血量给够，能走过几层。
  private arrive(): void {
    this.onFloor = 0;
    Dungeon.level.mapped.fill(true);
    Dungeon.hero.HP = Dungeon.hero.HT = 300;
  }

  // 和 Play.settle 一样推进到轮到英雄，另外英雄一死就停：死后怪物还在走，事件不会断。
  private advance(): void {
    const { events } = this.play.view;
    for (let frame = 0; frame < 10_000 && Dungeon.hero.isAlive(); frame += 1) {
      const waits = events
        .slice(this.seen)
        .flatMap((event) => ('wait' in event && event.wait !== undefined ? [event.wait] : []));
      this.seen = events.length;
      for (const wait of waits) {
        GameInput.finish(wait);
      }
      GameInput.process();
      if (events.length === this.seen && (isLeaving() || Dungeon.hero.ready)) {
        return;
      }
    }
    if (Dungeon.hero.isAlive()) {
      throw new Error('推进了一万帧还没有停下。');
    }
  }

  /** 推进到轮到英雄，回答途中的问题，要换层时换层。 */
  settle(): void {
    this.advance();
    this.answerQuestions();
    this.changeIfLeaving();
  }

  // 选物品和能关掉的对话框不选就关掉，不能关的对话框选第一项。选格子时指着 aimAt，没给就指着最近的怪。
  private answerQuestions(): void {
    const { questions, withdrawn } = this.play.view;
    for (; this.answered < questions.length; this.answered += 1) {
      const asked = questions[this.answered];
      if (asked === undefined || withdrawn.includes(asked.id) || questionOf(asked.id) === null) {
        continue;
      }
      if (asked.kind === 'cell') {
        GameInput.answer(asked.id, {
          cell: this.aimAt ?? this.nearestMob()?.pos ?? Dungeon.hero.pos + 1,
        });
      } else if (asked.kind === 'dialog' && (this.choose !== null || !asked.closable)) {
        GameInput.answer(asked.id, { option: this.choose ?? 0 });
      } else {
        GameInput.answer(asked.id, null);
      }
      this.advance();
    }
  }

  // 带着护身符上到地面、拿到护身符这两种离开不换层。
  private changeIfLeaving(): void {
    const left = this.play.view.events.findLast((one) => one.kind === 'leave');
    const changes = left?.to !== 'surface' && left?.to !== 'amulet';
    if (isLeaving() && changes && Dungeon.hero.isAlive()) {
      const depth = Dungeon.depth;
      this.play.change();
      if (Dungeon.depth !== depth) {
        this.arrive();
      }
    }
  }

  private nearestMob(): Mob | undefined {
    const { pos } = Dungeon.hero;
    return [...Dungeon.level.mobs]
      .filter((mob) => mob.hostile && Dungeon.visible[mob.pos] === true)
      .toSorted((a, b) => LevelGrid.distance(pos, a.pos) - LevelGrid.distance(pos, b.pos))[0];
  }

  tap(cell: number): void {
    // 英雄死了以后不再操作。
    if (!Dungeon.hero.isAlive()) {
      return;
    }
    GameInput.tapCell(cell);
    this.settle();
  }

  act(item: Item, action: string): void {
    if (!Dungeon.hero.isAlive()) {
      return;
    }
    GameInput.useItem(itemRef(item), action);
    this.settle();
  }

  rest(): void {
    if (!Dungeon.hero.isAlive()) {
      return;
    }
    GameInput.rest(false);
    this.settle();
  }

  private use(item: Item, step: number): void {
    const actions = item.actions(Dungeon.hero);
    const wanted = ['EAT', 'DRINK', 'READ', 'ZAP', 'EQUIP'].find((one) => actions.includes(one));
    // 每隔几次改成扔出去或者丢下。
    const action = step % 5 === 0 ? 'THROW' : step % 7 === 0 ? 'DROP' : (wanted ?? 'THROW');
    this.act(item, action);
  }

  /** 往下走的一步：打身边的怪，用背包里的东西，捡看得见的东西，搜索、休息，走向出口。 */
  explore(step: number): void {
    this.onFloor += 1;
    const { hero, level } = Dungeon;
    const mob = this.nearestMob();
    const heap = [...level.heaps.values()].find(
      (one) => one.type === 'HEAP' && Dungeon.visible[one.pos] === true,
    );
    const { items } = hero.belongings.backpack;
    // 第几次用东西就用背包里的第几件，轮着来。
    const item = items[Math.floor(step / 4) % Math.max(items.length, 1)];
    if (mob !== undefined && LevelGrid.adjacent(hero.pos, mob.pos)) {
      this.tap(mob.pos);
    } else if (step % 4 === 1 && item !== undefined) {
      this.use(item, step);
    } else if (step % 9 === 2) {
      GameInput.search();
      this.settle();
    } else if (step % 13 === 3) {
      GameInput.rest(false);
      this.settle();
    } else if (heap !== undefined && this.onFloor < 12) {
      this.tap(heap.pos);
    } else if (mob !== undefined && this.onFloor < 16) {
      this.tap(mob.pos);
    } else {
      // 走了很多步还没下去时（出口锁着，或者路被挡住），直接放到出口旁边。
      if (this.onFloor > 24) {
        hero.pos = level.exit;
        hero.sprite.place(hero.pos);
        Dungeon.observe();
      }
      this.tap(level.exit);
    }
  }

  /** 上一层再回来，读写两层的关卡。 */
  goUp(): void {
    const { hero, level } = Dungeon;
    hero.pos = level.entrance;
    hero.sprite.place(hero.pos);
    Dungeon.observe();
    for (let i = 0; i < 5 && Dungeon.level === level; i += 1) {
      this.tap(level.entrance);
    }
  }

  /** 只剩一点血，不还手，把一只怪放到身边，原地休息到死。 */
  waitForDeath(): void {
    const { hero, level } = Dungeon;
    hero.HP = Math.min(hero.HP, 3);
    const mob = [...level.mobs].find((one) => one.hostile);
    const cell = LevelGrid.NEIGHBOURS8.map((ofs) => hero.pos + ofs).find(
      (pos) => LevelGrid.passable[pos] === true && Actor.findChar(pos) === null,
    );
    if (mob !== undefined && cell !== undefined && !LevelGrid.adjacent(hero.pos, mob.pos)) {
      Actor.freeCell(mob.pos);
      mob.pos = cell;
      Actor.occupyCell(mob);
      mob.sprite.place(cell);
      mob.beckon(hero.pos);
    }
    GameInput.rest(false);
    this.settle();
  }
}
