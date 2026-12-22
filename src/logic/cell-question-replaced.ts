// 选格子被别的问题顶掉时要做的事。提问的 questions.ts 在运行时不能 import QuickSlot.ts，
// 而 QuickSlot.ts 要在加载时登记，所以登记和调用单独放在这个不 import 别的文件的文件里。
// 登记的是函数，不是游戏状态，测试重置时保留。

let cellReplaced: () => void = () => {};

export function onCellQuestionReplaced(then: () => void): void {
  cellReplaced = then;
}

export function cellQuestionReplaced(): void {
  cellReplaced();
}
