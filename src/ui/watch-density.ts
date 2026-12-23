// 窗口拖到另一块屏幕上时屏幕密度会变，窗口大小不一定变，浏览器不发 resize。新写的。

interface DensityWindow {
  readonly devicePixelRatio: number;
  matchMedia(query: string): {
    addEventListener(type: 'change', listener: () => void, options: { once: true }): void;
  };
}

/** 屏幕密度每变一次调用一次 onChange。 */
export function watchDensity(win: DensityWindow, onChange: () => void): void {
  // 查询只匹配现在的密度，变了以后要按新的密度重新监听。
  win.matchMedia(`(resolution: ${win.devicePixelRatio}dppx)`).addEventListener(
    'change',
    () => {
      watchDensity(win, onChange);
      onChange();
    },
    { once: true },
  );
}
