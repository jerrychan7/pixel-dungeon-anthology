// 给 mutate 的测试当被改的源文件用，和游戏无关。
export function gate(value: number, max: number): number {
  return value > max ? max : value;
}
