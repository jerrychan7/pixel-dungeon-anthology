import type { Answer } from '@logic/questions';
import { Key, Keys } from '@platform/Keys';
import { afterEach, expect, test } from 'vitest';
import { type WindowQuestion, WindowStack } from './window-stack';

afterEach(() => {
  Keys.event.removeAll();
});

const dialog = (id: number, closable: boolean): WindowQuestion => ({
  kind: 'dialog',
  id,
  icon: null,
  title: '',
  text: '',
  options: [{ label: 'a', enabled: true }],
  closable,
});

function setUp() {
  const answers: [number, Answer][] = [];
  const stack: WindowStack<string> = new WindowStack<string>((id, answer) => {
    // 回答时窗口必须已经收起。
    expect(stack.entries.some((entry) => entry.question === id)).toBe(false);
    answers.push([id, answer]);
  });
  return { stack, answers };
}

const press = (code: 'back' | 'menu', pressed = true) => {
  Keys.processTouchEvents([new Key(code, pressed)]);
};

test('回答先收起窗口，只回答一次', () => {
  const { stack, answers } = setUp();
  let resolve: (answer: Answer) => void = () => {};
  stack.ask(dialog(7, true), (r) => {
    resolve = r;
    return { label: 'q', content: 'q' };
  });
  expect(stack.top).toMatchObject({ question: 7, closable: true, content: 'q' });
  resolve({ option: 0 });
  resolve({ option: 0 });
  expect(answers).toEqual([[7, { option: 0 }]]);
  expect(stack.entries).toEqual([]);
});

test('返回键一次只关最上面一层，问题用 null 回答', () => {
  const { stack, answers } = setUp();
  const log: string[] = [];
  stack.ask(dialog(1, true), () => ({ label: 'a', content: 'a' }));
  stack.open({ label: 'b', content: 'b', onDismiss: () => log.push('b') });
  press('back');
  expect(log).toEqual(['b']);
  expect(answers).toEqual([]);
  press('back', false);
  expect(stack.entries).toHaveLength(1);
  press('back');
  expect(answers).toEqual([[1, null]]);
  expect(stack.entries).toEqual([]);
});

test('不能关的问题窗口不理返回键', () => {
  const { stack, answers } = setUp();
  stack.ask(dialog(1, false), () => ({ label: 'a', content: 'a' }));
  stack.back();
  expect(stack.entries).toHaveLength(1);
  expect(answers).toEqual([]);
});

test('withdraw 收起对应的窗口，不回答，不管在不在最上面', () => {
  const { stack, answers } = setUp();
  stack.ask(dialog(1, false), () => ({ label: 'a', content: 'a' }));
  stack.ask(dialog(2, true), () => ({ label: 'b', content: 'b' }));
  stack.withdraw(1);
  stack.withdraw(99);
  expect(stack.entries.map((entry) => entry.content)).toEqual(['b']);
  expect(answers).toEqual([]);
});

test('清空不回答问题，也不调用回调', () => {
  const { stack, answers } = setUp();
  const log: string[] = [];
  stack.ask(dialog(1, true), () => ({ label: 'a', content: 'a', onDismiss: () => log.push('a') }));
  stack.open({ label: 'b', content: 'b', onDismiss: () => log.push('b') });
  stack.clear();
  expect(stack.entries).toEqual([]);
  expect(answers).toEqual([]);
  expect(log).toEqual([]);
});

test('有窗口时按键拦在最上面，没有窗口时传给场景', () => {
  const { stack } = setUp();
  const scene: string[] = [];
  Keys.event.add({ onSignal: (key) => scene.push(`${key.code} ${key.pressed}`) });
  const log: string[] = [];
  stack.open({ label: 'a', content: 'a', onMenu: () => log.push('menu') });
  press('menu');
  press('menu', false);
  expect(log).toEqual(['menu']);
  expect(scene).toEqual([]);
  stack.clear();
  press('back');
  expect(scene).toEqual(['back true']);
});

test('开关窗口时通知订阅者', () => {
  const { stack } = setUp();
  let changes = 0;
  const stop = stack.subscribe(() => {
    changes += 1;
  });
  const key = stack.open({ label: 'a', content: 'a' });
  expect(stack.close(key)).toBe(true);
  expect(stack.close(key)).toBe(false);
  expect(changes).toBe(2);
  stop();
  stack.open({ label: 'a', content: 'a' });
  expect(changes).toBe(2);
});

test('回答途中又提问，新窗口留着', () => {
  let next = () => {};
  const stack: WindowStack<string> = new WindowStack<string>(() => {
    next();
  });
  let resolve: (answer: Answer) => void = () => {};
  stack.ask(dialog(1, true), (r) => {
    resolve = r;
    return { label: 'a', content: 'a' };
  });
  next = () => {
    stack.ask(dialog(2, true), () => ({ label: 'b', content: 'b' }));
  };
  resolve({ option: 0 });
  expect(stack.entries.map((entry) => entry.question)).toEqual([2]);
});

test('clear 或 withdraw 以后再 resolve，不回答', () => {
  const { stack, answers } = setUp();
  const resolves: ((answer: Answer) => void)[] = [];
  for (const id of [1, 2]) {
    stack.ask(dialog(id, true), (r) => {
      resolves.push(r);
      return { label: 'a', content: 'a' };
    });
  }
  stack.withdraw(1);
  resolves[0]?.({ option: 0 });
  stack.clear();
  resolves[1]?.({ option: 0 });
  expect(answers).toEqual([]);
});

test('回答不合法时窗口留在原处，还能再回答', () => {
  let reject = true;
  const answers: Answer[] = [];
  const stack = new WindowStack<string>((_id, answer) => {
    if (reject) {
      throw new Error('不能回答');
    }
    answers.push(answer);
  });
  let resolve: (answer: Answer) => void = () => {};
  stack.ask(dialog(1, true), (r) => {
    resolve = r;
    return { label: 'a', content: 'a' };
  });
  stack.open({ label: 'b', content: 'b' });
  expect(() => {
    resolve({ option: 9 });
  }).toThrow('不能回答');
  expect(stack.entries.map((entry) => entry.content)).toEqual(['a', 'b']);
  reject = false;
  resolve({ option: 0 });
  expect(answers).toEqual([{ option: 0 }]);
  expect(stack.entries.map((entry) => entry.content)).toEqual(['b']);
});
