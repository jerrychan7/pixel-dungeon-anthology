// 设置窗口里缩放的判断。
// 对应 [WndSettings.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndSettings.java#zoom,updateEnabled)。

/** 缩放的减和加两个按钮能不能点。 */
export function zoomButtons(zoom: number, min: number, max: number) {
  return { out: zoom > min, in: zoom < max };
}

/**
 * 点一下加减以后的倍数。current 和上下限要在点的时候读：窗口开着时改浏览器大小，它们会变。
 */
export function steppedZoom(current: number, delta: number, min: number, max: number): number {
  return Math.min(Math.max(current + delta, min), max);
}

/** 存进设置的是和默认倍数的差，向零截断。 */
export function zoomOffset(zoom: number, defaultZoom: number): number {
  return Math.trunc(zoom - defaultZoom);
}
