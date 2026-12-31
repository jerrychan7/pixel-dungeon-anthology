// 测试用的内存里的一局和 Port：固定种子，同步推进，动画下一帧当场交还，换层自己做完。全新编写。
// 用法：const game = startFakeGame({ seed: 1 }); const agent = createAgent(game.port, { rev: 1 }); game.connect(agent);

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { GameEvent, QuestionId } from '@logic/GameEvent';
import type { Question } from '@logic/questions';
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { FakeView } from '@logic/testing/FakeView';
import { Play } from '@logic/testing/play';
import type { Agent, Port } from '../types';

class ForwardingView extends FakeView {
  agent: Agent | null = null;
  /** 收到 leave 以后、下一帧换层之前记着去向 */
  leaving: Extract<GameEvent, { kind: 'leave' }> | null = null;

  override notify(event: GameEvent): void {
    super.notify(event);
    if (event.kind === 'leave') {
      this.leaving = event;
    }
    this.agent?.notify(event);
  }

  override ask(question: Question): void {
    super.ask(question);
    this.agent?.ask(question);
  }

  override withdraw(question: QuestionId): void {
    super.withdraw(question);
    this.agent?.withdraw(question);
  }
}

export interface FakeGameOptions {
  readonly seed?: number;
  readonly heroClass?: HeroClass;
}

export interface FakeGame {
  readonly play: Play;
  readonly port: Port;
  /** 测试里改它来模拟暂停、真人操作、页面在后台、时间流逝 */
  readonly outside: { interrupted: 'human' | 'paused' | null; hidden: boolean; now: number };
  /** 通关或走到地面，地牢已经关掉 */
  ended: boolean;
  connect(agent: Agent): void;
}

export function startFakeGame({ seed = 1, heroClass = 'WARRIOR' }: FakeGameOptions = {}): FakeGame {
  const view = new ForwardingView();
  const play = new Play(seed, 12, view);
  play.start(heroClass);

  const enter = (begin: () => void): void => {
    GameInput.closeLevel();
    begin();
    GameInput.enterLevel();
    GameInput.process();
  };
  const step = (): void => {
    const left = view.leaving;
    view.leaving = null;
    if (game.ended) {
      return;
    }
    if (left === null) {
      play.frame();
    } else if (left.to === 'surface' || left.to === 'amulet') {
      if (left.to === 'surface') {
        GameInput.reachSurface();
      }
      GameInput.closeLevel();
      game.ended = true;
      return;
    } else {
      enter(() => {
        GameInput.changeLevel();
      });
    }
    view.agent?.frame();
  };

  const port: Port = {
    input: GameInput,
    step: () => {
      step();
      return Promise.resolve();
    },
    answer: (question, answer) => {
      GameInput.answer(question, answer);
    },
    start: (next) => {
      enter(() => {
        GameInput.startGame(next, 0, false);
      });
      game.ended = false;
      return Promise.resolve(null);
    },
    resume: (next) => {
      try {
        enter(() => {
          GameInput.loadGame(next);
        });
      } catch (error) {
        return Promise.resolve(error instanceof Error ? error.message : String(error));
      }
      game.ended = false;
      return Promise.resolve(null);
    },
    frozen: () => view.leaving !== null,
    save: () => {
      if (Dungeon.heroOrNull !== null) {
        GameInput.save();
      }
    },
    interrupted: () => game.outside.interrupted,
    hidden: () => game.outside.hidden,
    now: () => game.outside.now,
  };

  const game: FakeGame = {
    play,
    port,
    outside: { interrupted: null, hidden: false, now: 0 },
    ended: false,
    connect: (agent) => {
      view.agent = agent;
      agent.frame();
    },
  };
  return game;
}
