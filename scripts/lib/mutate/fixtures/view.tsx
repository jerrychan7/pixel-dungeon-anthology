// 给 mutate 的测试当被改的界面源文件用。界面代码会被 Solid 的插件转换，用来确认改法用在转换之前。
export function View(props: { readonly n: number }): string {
  const big = props.n > 1;
  const element = <div class="a">{big ? 'x' : 'y'}</div>;
  return element === null ? '' : big ? 'big' : 'small';
}
