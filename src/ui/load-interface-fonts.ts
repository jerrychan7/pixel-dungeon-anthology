// 进页面以前按语言载字体的次序：等语言定下来，记下选字体用哪种语言，再下载。新写的。

import { setFontLanguage } from './font-language';

/**
 * ready 在语言定下来时兑现，值是界面实际显示的语言；语言文件没载到时是 'en'，不下载别的语言的字体。
 * load 收到这个语言，它给的结果原样返回。
 */
export async function loadInterfaceFonts<T>(
  ready: () => Promise<string>,
  load: (code: string) => T,
): Promise<Awaited<T>> {
  const code = await ready();
  setFontLanguage(code);
  return await load(code);
}
