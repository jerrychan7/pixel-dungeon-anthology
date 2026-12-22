// 判断一次点击算不算点在窗口外面。新写的。
// 按下和抬起在不同元素上时，浏览器把 click 发给两者的共同祖先，也就是 <dialog>，
// 所以按下和抬起都要记下来，两次都在外面才算。

export function createOutsideClick() {
  let pressed = false;
  let released = false;
  return {
    down(outside: boolean): void {
      pressed = outside;
      released = false;
    },
    up(outside: boolean): void {
      released = outside;
    },
    click(outside: boolean): boolean {
      const result = outside && pressed && released;
      pressed = false;
      released = false;
      return result;
    },
  };
}
