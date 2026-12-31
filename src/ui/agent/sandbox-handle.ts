// 扔掉沙箱 iframe 的办法。开关关掉时要马上扔，而沙箱那部分代码是用到才载入的：没载入过时没有
// iframe，什么也不用做。全新编写。

let dispose = (): void => {};

/** 沙箱载入时交进来 */
export function setSandboxDisposer(disposer: () => void): void {
  dispose = disposer;
}

export function disposeSandbox(): void {
  dispose();
}
