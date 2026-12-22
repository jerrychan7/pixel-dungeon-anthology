import { expect, test, vi } from 'vitest';
import type { GameOutput } from '@logic/outside';
import { gameOutput, setGameOutput } from './game-output';

const event = { kind: 'heroTurn' } as const;
const question = { kind: 'cell', id: 1, prompt: '' } as const;

test('默认丢掉事件，遇到问题抛错', () => {
  gameOutput.notify(event);
  gameOutput.withdraw(1);

  expect(() => {
    gameOutput.ask(question);
  }).toThrow('cell');
});

test('换上接收者以后转给它，不传参数时换回默认的', () => {
  const output = {
    notify: vi.fn<GameOutput['notify']>(),
    ask: vi.fn<GameOutput['ask']>(),
    withdraw: vi.fn<GameOutput['withdraw']>(),
  };

  setGameOutput(output);
  gameOutput.notify(event);
  gameOutput.ask(question);
  gameOutput.withdraw(1);

  expect(output.notify).toHaveBeenCalledExactlyOnceWith(event);
  expect(output.ask).toHaveBeenCalledExactlyOnceWith(question);
  expect(output.withdraw).toHaveBeenCalledExactlyOnceWith(1);

  setGameOutput();
  gameOutput.notify(event);
  expect(output.notify).toHaveBeenCalledOnce();
});
