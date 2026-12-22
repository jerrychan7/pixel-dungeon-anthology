// 按钮收到按键时做什么。新写的。
// 按住 Enter 会连续触发 keydown：浏览器默认每次都点一下按钮，新开窗口的焦点在第一个按钮上，
// 下一个问题就被自动选掉了。所以重复的 Enter 一律拦掉。

export function keyAction(
  event: { readonly key: string; readonly shiftKey: boolean; readonly repeat: boolean },
  hasLongPress: boolean,
): 'long' | 'block' | 'default' {
  if (event.key !== 'Enter') {
    return 'default';
  }
  if (event.repeat) {
    return 'block';
  }
  return event.shiftKey && hasLongPress ? 'long' : 'default';
}
