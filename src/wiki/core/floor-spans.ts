/** 把从小到大的层数里连着的写成一段：[1, 2, 3, 6] 变成 ['1–3', '6']。 */
export function floorSpans(depths: readonly number[]): string[] {
  const found: [first: number, last: number][] = [];
  for (const depth of depths) {
    const open = found.at(-1);
    if (open !== undefined && depth === open[1] + 1) {
      open[1] = depth;
    } else {
      found.push([depth, depth]);
    }
  }
  return found.map(([first, last]) => (first === last ? `${first}` : `${first}–${last}`));
}
