// 测试开始前要把全局状态恢复成刚启动时的样子。每个文件用 onReset 登记怎样恢复自己的那一份，
// 测试的 resetLogic 逐个调用。这个文件不 import 任何逻辑文件，所以别的文件加载时就能用它。

const resets: (() => void)[] = [];

// 在模块顶层调用。只能改自己文件里的状态，不能发事件、取随机数。
export function onReset(reset: () => void): void {
  resets.push(reset);
}

// 只给测试的统一重置函数用。
export function resetAll(): void {
  for (const reset of resets) {
    reset();
  }
}
