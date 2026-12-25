// wiki 的词条都是本项目自己写和自己译的，每条的出处是同一句原因，不用逐条手写。新写的。

/** 每个字符串的键 → { own: reason }。复数词条的每种形式各一条。 */
export function ownSources(
  messages: unknown,
  reason: string,
  prefix = '',
): Record<string, { readonly own: string }> {
  if (typeof messages !== 'object' || messages === null) {
    return { [prefix]: { own: reason } };
  }
  return Object.fromEntries(
    Object.entries(messages).flatMap(([key, value]: [string, unknown]) =>
      Object.entries(ownSources(value, reason, prefix === '' ? key : `${prefix}.${key}`)),
    ),
  );
}
