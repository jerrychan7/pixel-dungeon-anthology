// 测试用的假应用入口和假画面循环：登记全部类，开一局，把动画一律当场放完。跑整局的测试和换层的测试共用。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { GameEvent, WaitId } from '@logic/GameEvent';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { isLeaving } from '@logic/leaving';
import { registerAll, storedClasses } from '@logic/register-all';
import { FakeView } from '@logic/testing/FakeView';
import { registerStored } from '@logic/testing/register-stored';
import { resetLogic } from '@logic/testing/reset-logic';

export class Play {
  // 已经看过等待编号的事件个数。
  private seen = 0;

  constructor(
    seed = 1,
    hour = 12,
    readonly view: FakeView = new FakeView(),
  ) {
    resetLogic({ seed, output: this.view, hour });
    registerAll();
    registerStored(storedClasses());
    Badges.loadGlobal();
  }

  // 执行 call，返回这期间发出的事件。
  eventsOf(call: () => void): GameEvent[] {
    const before = this.view.events.length;
    call();
    return this.view.events.slice(before);
  }

  private pending(): WaitId[] {
    const waits = this.view.events
      .slice(this.seen)
      .flatMap((event) => ('wait' in event && event.wait !== undefined ? [event.wait] : []));
    this.seen = this.view.events.length;
    return waits;
  }

  // 推进一帧：把上一帧要等的动画当场交还，再让行动者走。
  frame(): void {
    for (const wait of this.pending()) {
      GameInput.finish(wait);
    }
    GameInput.process();
  }

  // 推进到轮到玩家操作、要离开这一层，或者英雄死了为止。
  settle(): void {
    for (let frame = 0; frame < 10_000; frame += 1) {
      this.frame();
      if (this.view.events.length === this.seen) {
        if (isLeaving() || !Dungeon.hero.isAlive() || Dungeon.hero.ready) {
          return;
        }
      }
    }
    throw new Error('推进了一万帧还没有停下。');
  }

  start(heroClass: HeroClass = 'WARRIOR', challenges = 0): void {
    GameInput.startGame(heroClass, challenges, false);
    this.enter();
  }

  enter(): void {
    GameInput.enterLevel();
    this.settle();
  }

  // 收到 leave 以后界面做的三步。
  change(): void {
    GameInput.closeLevel();
    GameInput.changeLevel();
    this.enter();
  }
}
