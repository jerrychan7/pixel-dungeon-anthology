// 改法文件的读取与核对，以及把一条改法用到源码上。

/** 一条改法：把源码里的 from 换成 to。 */
export interface Mutation {
  readonly from: string;
  readonly to: string;
}

function isMutation(value: unknown): value is Mutation {
  return (
    typeof value === 'object' &&
    value !== null &&
    'from' in value &&
    typeof value.from === 'string' &&
    'to' in value &&
    typeof value.to === 'string'
  );
}

/** 解析改法文件的内容。形状不对时抛错，说明是第几条。 */
export function parseMutations(text: string): Mutation[] {
  const data: unknown = JSON.parse(text);
  if (!Array.isArray(data) || data.length === 0)
    throw new Error('改法文件要是一个不为空的 JSON 数组。');
  return data.map((item: unknown, index) => {
    if (!isMutation(item))
      throw new Error(`第 ${index + 1} 条改法的形状不对，要写成 {"from": "原文", "to": "改成"}。`);
    return item;
  });
}

/** 改法为什么用不了；能用时返回 null。原文必须恰好出现一次，否则不知道改的是哪一处。 */
export function mutationProblem(source: string, mutation: Mutation): string | null {
  if (mutation.from === '') return '原文是空的';
  if (mutation.from === mutation.to) return '原文和改成的内容一样';
  // 从下一个字符接着找，重叠的也数进去：((( 里有两处 ((。
  let count = 0;
  for (let i = source.indexOf(mutation.from); i !== -1; i = source.indexOf(mutation.from, i + 1))
    count += 1;
  if (count === 0) return '源文件里找不到原文';
  if (count > 1) return `原文在源文件里出现了 ${count} 次，要写长一点，只对上一处`;
  return null;
}

/** 用函数当替换内容，to 里的 $& 这类写法才不会被当成特殊符号。 */
export function applyMutation(source: string, mutation: Mutation): string {
  return source.replace(mutation.from, () => mutation.to);
}
