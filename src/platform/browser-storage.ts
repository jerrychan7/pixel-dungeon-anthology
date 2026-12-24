// 浏览器的 localStorage。新写的。

/** 浏览器禁止存储时，读 localStorage 这个属性本身就抛错，这时是 null；不在浏览器里也是。 */
export function browserStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}
