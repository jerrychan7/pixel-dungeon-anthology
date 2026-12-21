// 把错误对象写成一句话里的那段文字。调研覆盖、移植清单里写「为什么算不出来」「哪里对不上」的原因时都用它。

/**
 * Error 取 message，别的值用 String()。
 * 结尾的句号、问号、叹号去掉：索引库、git 给的错误信息常以「.」结尾，接进中文句子、后面再接「。」或别的下文时，
 * 会出现「.。」两个句号相接。去掉以后两头的空白也去掉；去掉以后什么都不剩时照原文给。
 */
export function errorText(error: unknown): string {
  const text = (error instanceof Error ? error.message : String(error)).trim();
  const stripped = text.replace(/[.!?]+$/, '').trim();
  return stripped.length === 0 ? text : stripped;
}
