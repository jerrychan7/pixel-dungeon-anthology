// 逻辑发出的事件和问题交给谁。启动时还没有地牢画面，接收者由地牢页用 setGameOutput 换上。

import type { GameOutput } from '@logic/outside';

const nobody: GameOutput = {
  notify: () => {},
  // 问题没人回答，游戏会一直停着，所以抛错。
  ask: (question) => {
    throw new Error(`还没有界面能回答这个问题：${question.kind}。`);
  },
  withdraw: () => {},
};

let target = nobody;

/** 交给逻辑的那一个，只转给现在的接收者。 */
export const gameOutput: GameOutput = {
  notify: (event) => {
    target.notify(event);
  },
  ask: (question) => {
    target.ask(question);
  },
  withdraw: (question) => {
    target.withdraw(question);
  },
};

/** 不传参数时换回默认的：丢掉事件，遇到问题抛错。 */
export function setGameOutput(output: GameOutput = nobody): void {
  target = output;
}
