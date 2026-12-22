import type { Answer, QuestionContent } from './questions';
import { beforeEach, expect, test } from 'vitest';
import {
  answerCellQuestion,
  answerQuestion,
  ask,
  cancelCellQuestion,
  clearQuestions,
  questionOf,
  withdraw,
  withdrawCellQuestion,
} from './questions';
import { FakeView } from './testing/FakeView';
import { resetLogic } from './testing/reset-logic';

let view: FakeView;
let answers: [string, Answer][] = [];
const record = (name: string) => (answer: Answer) => {
  answers.push([name, answer]);
};

const CELL: QuestionContent = { kind: 'cell', prompt: 'Choose direction of throw' };
const ITEM: QuestionContent = { kind: 'item', mode: 'all', title: 'Select an item' };
const REFORGE: QuestionContent = { kind: 'reforge', char: { kind: 'blacksmith' } };
const dialog = (closable: boolean): QuestionContent => ({
  kind: 'dialog',
  icon: null,
  title: 'title',
  text: 'text',
  options: [
    { label: 'yes', enabled: true },
    { label: 'no', enabled: false },
  ],
  closable,
});

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  answers = [];
});

// 先问一次选格子，再按先后记下界面收到的和执行的后续规则。
function recordOrder(): string[] {
  const order: string[] = [];
  resetLogic({
    seed: 1,
    output: {
      notify: () => {},
      ask: (question) => {
        order.push(`ask ${question.kind}`);
      },
      withdraw: () => {
        order.push('withdraw');
      },
    },
  });
  ask(CELL, (answer) => {
    order.push(`old ${JSON.stringify(answer)}`);
  });
  order.length = 0;
  return order;
}

test('提问时把内容和编号交给界面，回答以后执行一次后续规则，不发 withdraw', () => {
  const id = ask(ITEM, record('item'));
  expect(view.questions).toEqual([{ ...ITEM, id }]);
  expect(answers).toEqual([]);
  answerQuestion(id, { item: 7 });
  answerQuestion(id, { item: 8 });
  expect(answers).toEqual([['item', { item: 7 }]]);
  expect(view.withdrawn).toEqual([]);
});

test('不认识的编号不做事', () => {
  answerQuestion(123456, { cell: 1 });
  withdraw(123456);
  expect(view.withdrawn).toEqual([]);
});

test('按编号取问题的内容，回答以后取不到', () => {
  const id = ask(REFORGE, record('reforge'));
  expect(questionOf(id)).toEqual({ ...REFORGE, id });
  answerQuestion(id, null);
  expect(questionOf(id)).toBeNull();
});

test('几个窗口可以同时开着，各自回答', () => {
  const below = ask(ITEM, record('below'));
  const above = ask(dialog(true), record('above'));
  expect(above).toBeGreaterThan(below);
  answerQuestion(below, null);
  answerQuestion(above, { option: 0 });
  expect(answers).toEqual([
    ['below', null],
    ['above', { option: 0 }],
  ]);
});

test('收回以后通知界面一次，不执行后续规则，再回答也没有作用', () => {
  const id = ask(ITEM, record('item'));
  withdraw(id);
  withdraw(id);
  answerQuestion(id, { item: 1 });
  expect(view.withdrawn).toEqual([id]);
  expect(answers).toEqual([]);
});

test('选格子时打开窗口：先用 null 执行旧的后续规则，再收回，再提新的', () => {
  const order = recordOrder();
  ask(ITEM, () => {});
  expect(order).toEqual(['old null', 'withdraw', 'ask item']);
});

test('选格子时又问选格子：只收回旧的，不执行它的后续规则', () => {
  const order = recordOrder();
  ask(CELL, () => {});
  expect(order).toEqual(['withdraw', 'ask cell']);
});

test('取消选格子：用 null 执行后续规则，再收回；没有在选格子时返回假', () => {
  const order = recordOrder();
  expect(cancelCellQuestion()).toBe(true);
  expect(cancelCellQuestion()).toBe(false);
  expect(order).toEqual(['old null', 'withdraw']);
});

test('用目标那一格回答：执行后续规则，再收回；没有在选格子时返回假', () => {
  const order = recordOrder();
  expect(answerCellQuestion(130)).toBe(true);
  expect(answerCellQuestion(130)).toBe(false);
  expect(order).toEqual(['old {"cell":130}', 'withdraw']);
});

test('英雄准备好时只收回选格子，不执行后续规则', () => {
  const order = recordOrder();
  withdrawCellQuestion();
  withdrawCellQuestion();
  expect(order).toEqual(['withdraw']);
});

test('结束选格子不影响开着的窗口', () => {
  const item = ask(ITEM, record('item'));
  expect(cancelCellQuestion()).toBe(false);
  withdrawCellQuestion();
  const cell = ask(CELL, record('cell'));
  cancelCellQuestion();
  expect(view.withdrawn).toEqual([cell]);
  answerQuestion(item, null);
  expect(answers).toEqual([
    ['cell', null],
    ['item', null],
  ]);
});

test('后续规则里可以接着提问', () => {
  const first = ask(CELL, () => {
    ask(CELL, record('second'));
  });
  answerQuestion(first, { cell: 5 });
  expect(view.questions).toHaveLength(2);
  expect(view.withdrawn).toEqual([]);
});

test('回答的种类和问题对不上时抛错，问题保留', () => {
  const cases: [QuestionContent, Answer, Answer][] = [
    [ITEM, { cell: 1 }, { item: 1 }],
    [REFORGE, { item: 1 }, { items: [1, 2] }],
    [dialog(true), { item: 1 }, { option: 0 }],
    // 按钮不能点，或者没有这个按钮。
    [dialog(true), { option: 1 }, null],
    [dialog(true), { option: 2 }, null],
    // 不能关掉的窗口。
    [dialog(false), null, { option: 0 }],
    [CELL, { option: 0 }, { cell: 0 }],
  ];
  for (const [content, wrong, right] of cases) {
    answers = [];
    const id = ask(content, record('it'));
    expect(() => {
      answerQuestion(id, wrong);
    }).toThrow('不能回答');
    expect(answers).toEqual([]);
    answerQuestion(id, right);
    expect(answers).toEqual([['it', right]]);
  }
});

test('清空以后不执行后续规则，也不通知界面，编号接着数', () => {
  const old = ask(ITEM, record('item'));
  clearQuestions();
  answerQuestion(old, { item: 1 });
  expect(answers).toEqual([]);
  expect(view.withdrawn).toEqual([]);
  expect(ask(ITEM, record('item'))).toBeGreaterThan(old);
});

test('测试的重置清掉问题，编号从头数', () => {
  const first = ask(ITEM, record('old'));
  ask(ITEM, record('old'));
  resetLogic({ seed: 1, output: view });
  answerQuestion(first, null);
  expect(ask(ITEM, record('new'))).toBe(first);
  answerQuestion(first, null);
  expect(answers).toEqual([['new', null]]);
});
