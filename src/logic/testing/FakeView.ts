// 测试用的假画面，见 [测试](/docs/architecture/logic-core.md#测试)。只把收到的东西记下来，不在收到时交还或者回答。

import type { GameEvent, QuestionId } from '@logic/GameEvent';
import type { GameOutput } from '@logic/outside';
import type { Question } from '@logic/questions';

export class FakeView implements GameOutput {
  readonly events: GameEvent[] = [];
  readonly questions: Question[] = [];
  readonly withdrawn: QuestionId[] = [];

  notify(event: GameEvent): void {
    this.events.push(event);
  }

  ask(question: Question): void {
    this.questions.push(question);
  }

  withdraw(question: QuestionId): void {
    this.withdrawn.push(question);
  }
}
